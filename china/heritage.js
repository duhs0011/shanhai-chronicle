'use strict';

function createHeritageLayer() {
  const categoryControl = $('heritage-layer-control');
  const categoryLabel = $('heritage-category-label');
  const categoryMenu = $('heritage-category-menu');
  const ticks = $('heritage-ticks');
  const eventList = $('heritage-events');
  const nearby = $('heritage-nearby');
  const search = $('heritage-search');
  const province = $('heritage-province');
  const photoFilter = $('heritage-photo-filter');
  const photosBySite = new Map();
  for (const photo of heritagePhotographs) {
    const [id] = photo;
    if (!photosBySite.has(id)) photosBySite.set(id,[]);
    photosBySite.get(id).push(photo);
  }
  const list = $('heritage-list');
  const pageSize = 12;
  const pinColors = ['#855721','#694261','#21645d','#36588b','#8f4033','#4f5e60'];
  const compactCategoryLabels = {'石窟寺及石刻':'石窟石刻','近现代史迹及建筑':'近现代'};
  const sourceLink = (label, url) => {
    const link = create('a', '', label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    return link;
  };
  const dateOf = event => event.until ?? event.year;
  const dateLabel = event => event.until ? event.year + '–' + event.until + '年' : shortYear(event.year);
  const latestAt = (site, year) => {
    let latest;
    for (const event of site.events) {
      if (dateOf(event) > year) break;
      latest = event;
    }
    return latest;
  };
  let catalogue;
  let activeCategory = null;
  let selected = null;
  let matched = [];
  let active = [];
  let drawn = [];
  let regionScope;
  let page = 0;
  let onlyWithPhotos = false;
  let photoIndex = 0;
  let photos = [];

  function addOptions(select, labels) {
    labels.forEach((label,index) => {
      const option = create('option','',label);
      option.value = String(index);
      select.append(option);
    });
  }

  function renderResults() {
    const results = regionScope ? active.filter(site => !site.coordinateSource) : matched;
    const totalPages = Math.ceil(results.length / pageSize);
    page = Math.min(page, Math.max(0,totalPages - 1));
    const entries = results.slice(page * pageSize, (page + 1) * pageSize);
    $('heritage-results').textContent = results.length
      ? '找到 ' + results.length.toLocaleString('zh-CN') + ' 条'
      : onlyWithPhotos ? '没有符合条件的配图项目' : '没有匹配的国保项目';
    list.replaceChildren(...entries.map(site => {
      const row = create('li');
      const button = create('button','heritage-result',site.name);
      button.type = 'button';
      const photoNote = photosBySite.has(site.id) ? ' · 有实拍' : '';
      button.append(create('small','',heritageProvinces[site.province][0] + ' · ' + site.era + photoNote));
      button.addEventListener('click', () => select(site,true));
      row.append(button);
      return row;
    }));
    $('heritage-pages').hidden = totalPages <= 1;
    $('heritage-page-number').textContent = (page + 1) + ' / ' + totalPages;
    $('heritage-prev').disabled = page === 0;
    $('heritage-next').disabled = page + 1 >= totalPages;
    $('heritage-clear-region').hidden = !regionScope;
    if (regionScope) {
      const names = [...regionScope].map(index => heritageProvinces[index][0]);
      $('heritage-clear-region').textContent = shortYear(state.year) + ' · ' + names.join('、') + ' ×';
    }
  }

  function refreshMatches() {
    const words = search.value.normalize('NFKC').trim().toLowerCase().split(/\s+/).filter(Boolean);
    matched = catalogue.filter(site =>
      site.category === activeCategory &&
      (!onlyWithPhotos || photosBySite.has(site.id)) &&
      (province.value === '' || site.province === Number(province.value)) &&
      (!regionScope || regionScope.has(site.province)) &&
      words.every(word => site.search.includes(word))
    );
    page = 0;
    updateYear();
    if (!regionScope) renderResults();
    hideTooltip();
    scheduleMap();
  }

  function updateYear() {
    active = matched.filter(site => {
      if (!site.events.length) return site.from !== null && site.from <= state.year;
      const event = latestAt(site, state.year);
      return event && event.type !== '毁失';
    });
    const pointCount = active.filter(site => site.coordinateSource).length;
    $('heritage-count').textContent = shortYear(state.year) + ' · ' + pointCount + ' 处参考点位 · ' + (active.length - pointCount).toLocaleString('zh-CN') + ' 条地区记录';
    drawn = [];
    nearby.hidden = true;
    if (regionScope) renderResults();
    if (!selected) return;
    const current = latestAt(selected, state.year);
    const next = selected.events.find(event => dateOf(event) > state.year);
    let status;
    if (current) {
      status = (current.type === '毁失' ? '旧建筑已毁。' : '最近记载：') + dateLabel(current) + '，' + current.description;
    } else if (next?.until && state.year >= next.year) {
      status = '处于推定的营建时段，地图从' + shortYear(next.until) + '起标注。';
    } else if (next) {
      status = '此时尚未到最早的营建记录。';
    } else {
      status = '名录年代为' + selected.era + '。';
      if (selected.from === null) status += '确切年代待考，可在名录中查看。';
      else if (state.year < selected.from) status += '图幅从' + shortYear(selected.from) + '起计入。';
    }
    $('heritage-status').textContent = shortYear(state.year) + ' · ' + status;
    Array.from(eventList.children).forEach((row,index) => {
      const event = selected.events[index];
      row.classList.toggle('future', dateOf(event) > state.year);
      row.classList.toggle('latest', event === current);
      if (dateOf(event) === state.year) row.setAttribute('aria-current','date');
      else row.removeAttribute('aria-current');
    });
  }

  const viewer = $('heritage-viewer');
  const thumbnails = $('heritage-thumbnails');
  const photoImage = $('heritage-photo-image');
  const photoFallback = $('heritage-photo-fallback');
  photoImage.addEventListener('error', () => {
    photoImage.hidden = true;
    photoFallback.hidden = false;
  });

  function renderPhoto() {
    const row = photos[photoIndex];
    if (!row) return;
    const [,file,caption,author,license] = row;
    const filename = encodeURIComponent(file);
    const original = 'https://commons.wikimedia.org/wiki/File:' + filename;
    $('heritage-photo-caption').textContent = caption;
    $('heritage-photo-number').textContent = (photoIndex + 1) + ' / ' + photos.length;
    $('heritage-photo-nav').hidden = photos.length < 2;
    const credit = [sourceLink(author,original)];
    const cc = license.match(/^CC (BY(?:-SA)?) (\d\.\d)$/);
    const licenseUrl = cc ? 'https://creativecommons.org/licenses/' + cc[1].toLowerCase() + '/' + cc[2] + '/' :
      license === 'CC0 1.0' ? 'https://creativecommons.org/publicdomain/zero/1.0/' : '';
    credit.push(licenseUrl ? sourceLink(license,licenseUrl) : create('span','',license));
    credit.push(sourceLink('查看原图', original));
    credit.push(create('span','','本站已缩放压缩'));
    $('heritage-photo-credit').replaceChildren(...credit);
    photoImage.hidden = false;
    photoFallback.hidden = true;
    photoImage.alt = caption;
    photoImage.src = 'heritage-photos/' + filename;
  }

  function renderThumbnails(site) {
    photos = photosBySite.get(site.id) ?? [];
    $('heritage-photo').hidden = photos.length === 0;
    thumbnails.replaceChildren(...photos.map(([,file,caption], index) => {
      const button = create('button','photo-thumb');
      button.type = 'button';
      button.setAttribute('aria-label', '查看实拍：' + caption);
      button.setAttribute('aria-haspopup','dialog');
      button.title = caption;
      const img = create('img');
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => { button.textContent = '照片 ' + (index + 1); });
      img.src = 'heritage-photos/thumbs/' + encodeURIComponent(file) + '.webp';
      button.append(img);
      button.addEventListener('click', () => {
        photoIndex = index;
        renderPhoto();
        $('heritage-viewer-title').textContent = site.name + ' · 实拍';
        button.focus({preventScroll:true});
        viewer.showModal();
      });
      return button;
    }));
  }

  function stepPhoto(step) {
    if (photos.length < 2) return;
    photoIndex = (photoIndex + step + photos.length) % photos.length;
    renderPhoto();
  }

  viewer.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    stepPhoto(event.key === 'ArrowLeft' ? -1 : 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });

  function renderHistory(site) {
    eventList.replaceChildren();
    ticks.replaceChildren();
    let showedRangeNote = false;
    for (const event of site.events) {
      const year = dateOf(event);
      const row = create('li');
      const inRange = year >= MIN_YEAR && year <= MAX_YEAR;
      const date = create(inRange ? 'button' : 'span', 'event-date', dateLabel(event));
      if (inRange) {
        date.type = 'button';
        date.setAttribute('aria-label','跳至' + shortYear(year) + '，' + event.type);
        date.addEventListener('click', () => {
          jumpTo(year);
          if (narrowLayout.matches) $('map').scrollIntoView({block:'start'});
        });
        const tick = create('i');
        tick.style.left = (100 * indexFor(year) / numberOfSteps) + '%';
        ticks.append(tick);
      } else {
        date.title = '超出地图时间轴范围';
      }
      const info = create('div');
      info.append(create('strong','',event.type), create('p','',event.description));
      if (!inRange && !showedRangeNote) {
        showedRangeNote = true;
        info.append(create('small','','超出地图时间轴范围'));
      }
      row.append(date,info);
      eventList.append(row);
    }
    $('heritage-name').textContent = site.name;
    $('heritage-location').textContent = site.location;
    const batch = site.nationalId.split('-')[0];
    const addition = site.nationalId.startsWith('8-0000-');
    $('heritage-unit').textContent = [
      site.unit !== site.name ? site.unit : null, heritageCategories[site.category],
      addition ? '第八批合并项目' : '第' + batch + '批', site.nationalId
    ].filter(Boolean).join(' · ');
    $('heritage-references').open = false;
    const links = site.sources.map(([label,url]) => sourceLink(label,url));
    links.push(sourceLink('国家文物局名录','https://app.gjzwfw.gov.cn/jmopen/webapp/html5/gjwwjqgzdwwbhdwmlcx/index.html'));
    if (site.coordinateSource) {
      links.push(
        sourceLink('位置出处',site.coordinateSource),
        sourceLink('查看点位（OpenStreetMap）','https://www.openstreetmap.org/?mlat=' + site.lat + '&mlon=' + site.lon + '#map=18/' + site.lat + '/' + site.lon)
      );
    }
    $('heritage-links').replaceChildren(...links);
    const locationNote = $('heritage-location-note');
    locationNote.hidden = Boolean(site.coordinateSource) && !site.regionalSource;
    locationNote.textContent = site.regionalSource
      ? '地图标出参考位置。建筑群和遗址的保护范围可查阅原始资料。'
      : '地图定位到所在省区，遗产本体坐标待核对。';
    renderThumbnails(site);
  }

  function select(site, center = false) {
    selected = site;
    $('heritage-detail').hidden = !site;
    $('heritage-browse').hidden = Boolean(site);
    ticks.hidden = !site?.events.length;
    nearby.hidden = true;
    if (site) {
      stopPlaying();
      if (center) {
        const [,regionLon,regionLat] = heritageProvinces[site.province];
        const zoom = site.coordinateSource ? Math.max(view.zoom,4) : 2;
        Object.assign(view,{lon:site.lon ?? regionLon,lat:site.lat ?? regionLat,zoom});
      }
      renderHistory(site);
      $('heritage-name').focus({preventScroll:true});
      $('heritage-panel').scrollIntoView({block:'nearest'});
    }
    if (activeCategory !== null) updateYear();
    hideTooltip();
    scheduleMap();
  }

  function markers() {
    drawn = [];
    if (activeCategory === null) return drawn;
    const exact = active.filter(site => site.coordinateSource);
    const ordered = exact.includes(selected) ? [selected, ...exact.filter(site => site !== selected)] : exact;
    const onScreen = (x,y,r) => x >= r && y >= r && x <= view.width-r && y <= view.height-r;
    const spacing = view.zoom < 2 ? 34 : 21;
    const columns = Math.ceil(view.width / spacing) + 2;
    const neighborCells = [0,-1,1,-columns,columns,-columns-1,-columns+1,columns-1,columns+1];
    const buckets = new Map();
    for (const site of ordered) {
      const [x,y] = project(site.lon,site.lat);
      if (!onScreen(x,y,9)) continue;
      const cell = Math.floor(y / spacing) * columns + Math.floor(x / spacing);
      let group;
      for (const offset of neighborCells) {
        group = buckets.get(cell+offset)?.find(marker =>
          (marker.x-x)**2 + (marker.y-y)**2 < spacing**2);
        if (group) break;
      }
      if (group) {
        group.sites.push(site);
        continue;
      }
      const marker = {x,y,radius:10,sites:[site]};
      drawn.push(marker);
      if (!buckets.has(cell)) buckets.set(cell,[]);
      buckets.get(cell).push(marker);
    }

    const counts = new Map();
    for (const site of active) {
      if (!site.coordinateSource) counts.set(site.province,(counts.get(site.province) ?? 0)+1);
    }
    const regions = [];
    for (const [index,count] of [...counts].sort((a,b) => b[1]-a[1])) {
      const [,lon,lat] = heritageProvinces[index];
      const [x,y] = project(lon,lat);
      if (!onScreen(x,y,16)) continue;
      const near = regions.find(marker => Math.hypot(marker.x-x,marker.y-y) < 35);
      if (near) {
        near.count += count;
        near.provinces.add(index);
      } else {
        regions.push({x,y,radius:15,count,provinces:new Set([index]),lon,lat});
      }
    }
    const offsets = [[0,0], [28,0], [-28,0], [0,28], [0,-28], [24,24], [-24,24], [24,-24], [-24,-24],
      [42,0], [-42,0], [0,42], [0,-42], [32,32], [-32,32], [32,-32], [-32,-32]];
    for (const region of regions) {
      let placement;
      let bestClearance = -Infinity;
      for (const [dx,dy] of offsets) {
        const x = region.x + dx;
        const y = region.y + dy;
        if (!onScreen(x,y,16)) continue;
        let clearance = Infinity;
        for (const marker of drawn) {
          const gap = Math.hypot(marker.x-x,marker.y-y) - marker.radius - region.radius;
          if (gap < 2 && (marker.provinces || selected && marker.sites?.[0] === selected)) {
            clearance = -Infinity;
            break;
          }
          clearance = Math.min(clearance,gap);
        }
        if (clearance <= bestClearance) continue;
        bestClearance = clearance;
        placement = {...region,x,y,anchorX:region.x,anchorY:region.y};
        if (clearance >= 2) break;
      }
      if (placement) drawn.push(placement);
    }
    return drawn;
  }

  function caption(marker) {
    if (marker.provinces) return [...marker.provinces].map(index => heritageProvinces[index][0]).join('、') + ' · ' + marker.count + ' 条地区记录';
    return marker.sites.length === 1 ? marker.sites[0].name : marker.sites.length + ' 处国保文物';
  }

  function draw(markers, claim, wide) {
    for (const marker of markers) {
      const {x,y,sites,provinces} = marker;
      ctx.save();
      ctx.translate(x,y);
      ctx.textAlign = 'center';
      if (provinces) {
        if (x !== marker.anchorX || y !== marker.anchorY) {
          ctx.beginPath();
          ctx.moveTo(0,0);
          ctx.lineTo(marker.anchorX-x,marker.anchorY-y);
          ctx.strokeStyle = '#407165';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(0,0,14,0,Math.PI*2);
        ctx.fillStyle = '#f7faf5';
        ctx.fill();
        ctx.lineWidth = 1.45;
        ctx.strokeStyle = '#407165';
        ctx.stroke();
        ctx.fillStyle = '#245c54';
        ctx.font = '600 10px sans-serif';
        ctx.fillText(String(marker.count),0,.5);
        ctx.restore();
        continue;
      }
      const site = sites[0];
      const chosen = site === selected;
      const color = chosen ? '#113e3e' : pinColors[site.category];
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(0,-8); ctx.lineTo(5,-3); ctx.lineTo(9,-2); ctx.lineTo(7,0);
      ctx.lineTo(6,0); ctx.lineTo(6,6); ctx.lineTo(-6,6); ctx.lineTo(-6,0);
      ctx.lineTo(-7,0); ctx.lineTo(-9,-2); ctx.lineTo(-5,-3); ctx.closePath();
      ctx.strokeStyle = '#fffbed';
      ctx.lineWidth = 2.7;
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.fillStyle = '#fffbed';
      if (sites.length > 1) {
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText(String(sites.length),0,1.2);
      } else {
        ctx.fillRect(-3,0,1.5,4);
        ctx.fillRect(1.5,0,1.5,4);
      }
      ctx.restore();
      if (!chosen && sites.length > 1) continue;
      ctx.font = (chosen ? '700 ' : '600 ') + (wide ? '12px' : '11px') + ' sans-serif';
      ctx.textAlign = 'left';
      const width = ctx.measureText(site.name).width + 6;
      for (const [left,top] of [[x+11,y-8],[x-11-width,y-8],[x-width/2,y+11],[x-width/2,y-26]]) {
        if (!claim(left,top,width,15)) continue;
        paintLabel(site.name,left+3,top+7.5,color,'#fffaeb',3.5);
        marker.label = {left,top,width};
        break;
      }
    }
  }

  function hit(x,y,radius = 11) {
    if (activeCategory === null) return;
    let nearest;
    let distance = Infinity;
    for (const marker of drawn) {
      const box = marker.label;
      if (box && x >= box.left && x <= box.left+box.width && y >= box.top && y <= box.top+15) return marker;
      const d = Math.hypot(marker.x-x, marker.y-y);
      if (d < distance && d <= Math.max(radius,marker.radius)) {
        nearest = marker;
        distance = d;
      }
    }
    return nearest;
  }

  function openMarker(marker) {
    if (marker.provinces) {
      select(null);
      regionScope = new Set(marker.provinces);
      refreshMatches();
      $('heritage-results').scrollIntoView({block:'nearest'});
      return;
    }
    if (marker.sites.length === 1) {
      select(marker.sites[0]);
      return;
    }
    stopPlaying();
    const anchor = marker.sites[0];
    const reachedLimit = view.zoom >= maximumZoom();
    Object.assign(view,{lon:anchor.lon,lat:anchor.lat,zoom:Math.min(maximumZoom(),view.zoom*2.5)});
    nearby.replaceChildren(create('span','','相邻国保点位'));
    for (const site of marker.sites) {
      const button = create('button','',site.name);
      button.type = 'button';
      button.addEventListener('click', () => select(site,true));
      nearby.append(button);
    }
    nearby.hidden = false;
    if (reachedLimit) nearby.scrollIntoView({block:'nearest'});
    hideTooltip();
    scheduleMap();
  }

  function setCategory(category) {
    if (activeCategory === category) return;
    activeCategory = category;
    const enabled = activeCategory !== null;
    const name = enabled ? heritageCategories[activeCategory] : '国保文物';
    categoryLabel.textContent = compactCategoryLabels[name] ?? name;
    categoryControl.setAttribute('aria-label',enabled ? '国保文物类别，当前显示' + name : '国保文物类别');
    categoryControl.setAttribute('data-active',String(enabled));
    categoryOptions.forEach((option,index) => {
      option.setAttribute('aria-checked',String(index === (activeCategory ?? heritageCategories.length)));
    });
    $('heritage-panel').hidden = !enabled;
    regionScope = undefined;
    if (!enabled) {
      view.zoom = Math.min(view.zoom,maximumZoom());
      matched = [];
      active = [];
      drawn = [];
      select(null);
      return;
    }
    if (!catalogue) {
      catalogue = buildHeritageCatalogue();
      addOptions(province,heritageProvinces.map(([name]) => name));
    }
    if (selected && selected.category !== activeCategory) select(null);
    refreshMatches();
  }

  const categoryOptions = [...heritageCategories,'关闭国保文物'].map((name,index) => {
    const category = index < heritageCategories.length ? index : null;
    const option = create('button','heritage-category-option');
    option.type = 'button';
    option.tabIndex = -1;
    option.setAttribute('role','menuitemradio');
    option.setAttribute('aria-checked',String(category === null));
    option.setAttribute('data-heritage-category',String(category ?? ''));
    const swatch = create('span','heritage-category-swatch');
    swatch.setAttribute('aria-hidden','true');
    swatch.style.backgroundColor = pinColors[index] ?? 'transparent';
    option.append(swatch,create('span','',name));
    option.addEventListener('click', () => {
      setCategory(category);
      closeCategoryMenu(true);
    });
    categoryMenu.append(option);
    return option;
  });

  function focusCategoryOption(option) {
    option.focus({preventScroll:true});
    if (option.offsetTop < categoryMenu.scrollTop) categoryMenu.scrollTop = option.offsetTop;
    const bottom = option.offsetTop + option.offsetHeight;
    if (bottom > categoryMenu.scrollTop + categoryMenu.clientHeight) categoryMenu.scrollTop = bottom - categoryMenu.clientHeight;
  }

  function openCategoryMenu(option = categoryOptions[activeCategory ?? 0]) {
    const edge = 8;
    const gap = 7;
    const {clientWidth,clientHeight} = document.documentElement;
    const anchor = categoryControl.getBoundingClientRect();
    categoryMenu.style.maxHeight = '';
    categoryMenu.hidden = false;
    categoryMenu.scrollTop = 0;
    const {width,height} = categoryMenu.getBoundingClientRect();
    const viewportLimit = Math.max(0,clientHeight - 2 * edge);
    let left = anchor.left - width - gap;
    let maxHeight = viewportLimit;
    let top = anchor.bottom - height;
    if (narrowLayout.matches || left < edge) {
      left = clamp(anchor.right - width,edge,Math.max(edge,clientWidth - width - edge));
      const above = anchor.top - gap - edge;
      const below = clientHeight - anchor.bottom - gap - edge;
      const opensAbove = height <= above || above >= below;
      maxHeight = clamp(opensAbove ? above : below,0,viewportLimit);
      top = opensAbove ? anchor.top - gap - Math.min(height,maxHeight) : anchor.bottom + gap;
    }
    top = clamp(top,edge,Math.max(edge,clientHeight - Math.min(height,maxHeight) - edge));
    categoryMenu.style.left = left + 'px';
    categoryMenu.style.top = top + 'px';
    categoryMenu.style.maxHeight = maxHeight + 'px';
    categoryControl.setAttribute('aria-expanded','true');
    hideTooltip();
    focusCategoryOption(option);
  }

  function closeCategoryMenu(restoreFocus = false) {
    if (categoryMenu.hidden) return;
    categoryMenu.hidden = true;
    categoryControl.setAttribute('aria-expanded','false');
    if (restoreFocus) categoryControl.focus({preventScroll:true});
  }

  function openMenu(key) {
    if (key === 'ArrowDown') openCategoryMenu(categoryOptions[0]);
    else if (key === 'ArrowUp') openCategoryMenu(categoryOptions.at(-1));
    else openCategoryMenu();
  }

  categoryControl.addEventListener('click', () => {
    if (categoryMenu.hidden) openMenu();
    else closeCategoryMenu(true);
  });
  categoryControl.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    openMenu(event.key);
  });
  categoryMenu.addEventListener('keydown', event => {
    const length = categoryOptions.length;
    const index = categoryOptions.indexOf(document.activeElement);
    let next;
    switch (event.key) {
      case 'ArrowDown': next = (index+1) % length; break;
      case 'ArrowUp': next = (index+length-1) % length; break;
      case 'Home': next = 0; break;
      case 'End': next = length-1; break;
      case 'Escape': event.preventDefault(); closeCategoryMenu(true); return;
      case 'Tab': closeCategoryMenu(true); return;
      default: return;
    }
    event.preventDefault();
    focusCategoryOption(categoryOptions[next]);
  });
  document.addEventListener('pointerdown', event => {
    if (!categoryMenu.contains(event.target) && !categoryControl.contains(event.target)) closeCategoryMenu();
  });
  window.addEventListener('scroll', () => closeCategoryMenu(), {passive:true});
  window.addEventListener('resize', () => closeCategoryMenu());
  for (const [control,event] of [[search,'input'],[province,'change']]) {
    control.addEventListener(event, () => {
      regionScope = undefined;
      refreshMatches();
    });
  }
  photoFilter.addEventListener('click', () => {
    onlyWithPhotos = !onlyWithPhotos;
    photoFilter.setAttribute('aria-pressed', String(onlyWithPhotos));
    regionScope = undefined;
    refreshMatches();
  });
  $('heritage-clear-region').addEventListener('click', () => {
    regionScope = undefined;
    refreshMatches();
  });
  $('heritage-back').addEventListener('click', () => {
    select(null);
    search.focus();
  });
  for (const [id,step] of [['heritage-prev',-1],['heritage-next',1]]) {
    $(id).addEventListener('click', () => {
      page += step;
      renderResults();
    });
  }
  for (const [id,step] of [['heritage-photo-prev',-1],['heritage-photo-next',1]]) {
    $(id).addEventListener('click', () => stepPhoto(step));
  }

  return {get enabled(){return activeCategory !== null;}, get selected(){return selected;}, updateYear, markers, draw, hit, openMarker, caption, openMenu};
}
