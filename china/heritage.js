'use strict';

function createHeritageLayer(load = loadHeritageCategory,menu) {
  const heritageCategories = heritagePacks.map(pack => pack.name);
  let heritageProvinces;
  let requestId = 0;
  let loading = false;

  const categoryControl = $('heritage-layer-control');
  const categoryLabel = $('heritage-category-label');
  const ticks = $('heritage-ticks');
  const eventList = $('heritage-events');
  const nearby = $('heritage-nearby');
  const search = $('heritage-search');
  const province = $('heritage-province');
  const photoFilter = $('heritage-photo-filter');
  const photosBySite = new Map();
  const list = $('heritage-list');
  const pageSize = 12;
  const compactCategoryLabels = {'石窟寺及石刻':'石窟石刻','近现代史迹及建筑':'近现代'};
  const sourceLink = (label, url) => {
    const link = create('a', '', label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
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
  // The catalogue is readable even with its markers switched off.
  let activeCategories = [], catalogueYear, failures = [];
  const packs = new Map();
  let onMap = false;
  const panel = $('heritage-panel');
  const chooser = $('m-catalogue-category');
  const mapSwitch = $('m-catalogue-map');
  let selected = null;
  let introRequest = 0;
  let matched = [];
  let active = [];
  let drawn = [];
  let exact = [];
  let regionCounts = [];
  let regionScope;
  let listOrigin;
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

  const browse = $('heritage-browse');
  const count = $('heritage-count');
  const mode = create('div','heritage-mode');
  const allButton = create('button','','全部名录');
  const currentButton = create('button','','当年可见');
  const priority = create('p','heritage-priority');
  const note = create('div','heritage-notice');
  const jump = create('button','heritage-secondary');
  const retry = create('button','heritage-secondary','重新加载');
  const peek = create('button','heritage-peek');
  const peekStatus = create('span');
  peek.append(peekStatus,'查看名录 ›');
  mode.setAttribute('role','group');
  mode.setAttribute('aria-label','名录范围');
  for (const button of [allButton,currentButton,retry,jump,peek]) button.type = 'button';
  allButton.id = 'heritage-all';
  currentButton.id = 'heritage-current';
  jump.id = 'heritage-jump';
  retry.id = 'heritage-retry';
  peek.id = 'heritage-peek';
  retry.hidden = jump.hidden = peek.hidden = note.hidden = priority.hidden = true;
  mode.append(allButton,currentButton);
  browse.prepend(mode,note,priority);
  count.after(retry);
  $('heritage-status').after(jump);
  // Cached documents from before the shared action row only have #map.
  ($('map-prompts') || $('map')).append(peek);
  let currentOnly = false;
  let localCount = 0;
  let jumpYear;
  let savedRestore;
  let visible = new Set();
  let listChanged = true;
  function chooseScope(onlyCurrent) {
    if (regionScope && onlyCurrent && narrowLayout.matches) return;
    currentOnly = onlyCurrent;
    regionScope = undefined;
    refreshMatches();
  }
  allButton.addEventListener('click', () => chooseScope(false));
  currentButton.addEventListener('click', () => chooseScope(true));
  retry.addEventListener('click', () => setCategory(activeCategories,savedRestore,undefined,onMap));
  peek.addEventListener('click', () => {
    $('heritage-panel').scrollIntoView({block:'start'});
    $('heritage-heading').tabIndex = -1;
    $('heritage-heading').focus({preventScroll:true});
  });
  function jumpToMap(year) {
    jumpTo(year);
    if (narrowLayout.matches) $('map').scrollIntoView({block:'start'});
  }
  jump.addEventListener('click', () => jumpToMap(jumpYear));
  function availableAt(site, year) {
    if (!site.events.length) return site.from !== null && site.from <= year;
    const event = latestAt(site,year);
    return Boolean(event && event.type !== '毁失');
  }
  function nextVisibleYear(site) {
    if (!site.events.length) return site.from;
    const next = site.events.find(event => dateOf(event) > state.year && event.type !== '毁失');
    return next ? dateOf(next) : null;
  }
  // Match only unambiguous administrative area text in the correct province.
  // A site name or a nearby point alone does not establish city membership.
  function localSite(site) {
    const city = state.selectedCity;
    if (!city || city.province !== heritageProvinces[site.province][0]) return false;
    if (city.province === city.fullName) return true;
    const name = city.fullName.endsWith('市') ? city.fullName : city.fullName + '市';
    return site.area.split(/[、，,]/).some(part => {
      const area = part.replace(/[\s·]/g,'');
      return area.startsWith(name) || area.startsWith(city.province + name);
    });
  }
  function updateCity() {
    if (!catalogue || !activeCategories.length) return;
    refreshMatches();
  }
  function renderNotice() {
    note.hidden = Boolean(active.length || !matched.length || regionScope);
    if (note.hidden) return;
    const text = create('span','','本年暂无可标注文物');
    // A few modern monuments are much older buildings. When browsing
    // the category, offer the latest map rather than the first medieval exception.
    const modernOverview = activeCategories.length === 1 && activeCategories[0] === 4 && !search.value.trim() &&
      matched.some(site => availableAt(site,MAX_YEAR));
    const future = modernOverview ? MAX_YEAR : matched.reduce((min,site) => {
      const y = nextVisibleYear(site);
      return y > state.year && y <= MAX_YEAR ? Math.min(min,y) : min;
    },Infinity);
    note.replaceChildren(text);
    if (future !== Infinity) {
      const go = create('button','','查看 ' + shortYear(future) + ' →');
      go.type = 'button';
      go.addEventListener('click', () => jumpToMap(future));
      note.append(go);
    } else if (currentOnly) {
      const show = create('button','','查看全部名录');
      show.type = 'button';
      show.addEventListener('click', () => chooseScope(false));
      note.append(show);
    }
  }
  function updatePeek() {
    peek.hidden = !onMap || !!selected;
    if (peek.hidden) return;
    let msg = active.length ? '当年可见 ' + active.length.toLocaleString('zh-CN') + ' 条' :
      matched.length ? '本年暂无标注' : '无匹配结果';
    if (loading) msg = '加载中…';
    if (!retry.hidden) msg = catalogue ? '部分未加载' : '未能加载';
    peekStatus.textContent = msg + ' · ';
    peek.setAttribute('aria-label',msg + '，查看名录');
  }

  function renderResults() {
    const scoped = Boolean(regionScope || currentOnly);
    const results = regionScope ? active.filter(site => !site.coordinateSource) : currentOnly ? active : matched;
    allButton.setAttribute('aria-pressed',String(!scoped));
    currentButton.setAttribute('aria-pressed',String(scoped));
    allButton.textContent = '全部名录 ' + matched.length.toLocaleString('zh-CN');
    currentButton.textContent = regionScope && narrowLayout.matches
      ? '地区索引 ' + results.length.toLocaleString('zh-CN')
      : '当年可见 ' + active.length.toLocaleString('zh-CN');
    const locals = scoped ? active.filter(localSite).length : localCount;
    priority.hidden = !locals || !!regionScope;
    if (!priority.hidden) priority.textContent = '优先显示' + state.selectedCity.fullName + '的 ' + locals + ' 条记录';
    renderNotice();
    const totalPages = Math.ceil(results.length / pageSize);
    page = Math.min(page, Math.max(0,totalPages - 1));
    const entries = results.slice(page * pageSize, (page + 1) * pageSize);
    $('heritage-results').textContent = results.length
      ? '找到 ' + results.length.toLocaleString('zh-CN') + ' 条'
      : currentOnly && matched.length ? '本年可见 0 条' : onlyWithPhotos ? '没有符合条件的配图项目' : '没有匹配的国保项目';
    list.replaceChildren(...entries.map((site,index) => {
      const row = create('li');
      const button = create('button','heritage-result',site.name);
      button.type = 'button';
      const yearNote = !scoped && !visible.has(site) ? ' · 当年未标注' : '';
      button.append(create('small','',heritageProvinces[site.province][0] + ' · ' + site.era + (activeCategories.length > 1 ? ' · ' + heritageCategories[site.category] : '') + yearNote));
      button.addEventListener('click', () => {
        listOrigin={site,index,top:$('atlas-panel').scrollTop};
        select(site,true);
      });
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
    if (!catalogue) return;
    const words = search.value.normalize('NFKC').trim().toLowerCase().split(/\s+/).filter(Boolean);
    matched = catalogue.filter(site =>
      (!onlyWithPhotos || photosBySite.has(site.id)) &&
      (province.value === '' || site.province === Number(province.value)) &&
      (!regionScope || regionScope.has(site.province)) &&
      words.every(word => site.search.includes(word))
    );
    localCount = 0;
    if (state.selectedCity && !regionScope) {
      const local = [], other = [];
      for (const site of matched) (localSite(site) ? local : other).push(site);
      localCount = local.length;
      matched = local.concat(other);
    }
    page = 0;
    listChanged = true;
    updateYear();
    hideTooltip();
    scheduleMap();
  }

  function updateYear() {
    if (!catalogue) return;
    catalogueYear = state.year;
    active = matched.filter(site => availableAt(site,state.year));
    if (active.length !== visible.size || active.some(site => !visible.has(site))) {
      visible = new Set(active);
      listChanged = true;
    }
    if (listChanged) {
      exact = active.filter(site => site.coordinateSource);
      const counts = new Map();
      for (const site of active) {
        if (!site.coordinateSource) counts.set(site.province,(counts.get(site.province) ?? 0)+1);
      }
      regionCounts = [...counts].sort((a,b) => b[1]-a[1]);
    }
    const pointCount = exact.length;
    $('heritage-count').textContent = shortYear(state.year) + ' · ' + pointCount + ' 处参考点位 · ' + (active.length - pointCount).toLocaleString('zh-CN') + ' 条地区记录' +
      (loading ? ' · 加载中…' : failures.length ? ' · ' + names(failures) + '加载失败' : '');
    drawn = [];
    nearby.hidden = true;
    updatePeek();
    if (regionScope || listChanged) {
      renderResults();
      listChanged = false;
    }
    if (!selected) return;
    const current = latestAt(selected, state.year);
    const next = selected.events.find(event => dateOf(event) > state.year);
    jumpYear = nextVisibleYear(selected);
    jump.hidden = visible.has(selected) || !(jumpYear > state.year && jumpYear <= MAX_YEAR);
    if (!jump.hidden) jump.textContent = '跳至 ' + shortYear(jumpYear) + ' · ' + (next?.type ?? '开始标注') + ' →';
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
  const imageNote = create('span','heritage-image-note','暂未获得图片授权，');
  imageNote.hidden = true;
  const findImages = sourceLink('查找相关图片 ↗', '');
  findImages.className = 'heritage-image-search';
  findImages.hidden = true;
  $('heritage-photo').after(imageNote);
  imageNote.after(findImages);
  const photoImage = $('heritage-photo-image');
  const photoFallback = $('heritage-photo-fallback');
  photoImage.addEventListener('load', () => {
    photoImage.hidden = false;
    photoFallback.hidden = true;
  });
  photoImage.addEventListener('error', () => {
    photoImage.hidden = true;
    photoFallback.textContent = '图片暂时无法显示，可查看原图';
    photoFallback.hidden = false;
  });

  function renderPhoto() {
    const row = photos[photoIndex];
    if (!row) return;
    const [,file,description,author,license,link] = row;
    const caption = description || selected.unit;
    const webp = typeof file === 'number';
    const filename = encodeURIComponent(file);
    const original = link ?? (webp ? 'https://commons.wikimedia.org/?curid=' + file :
      'https://commons.wikimedia.org/wiki/File:' + filename);
    $('heritage-photo-caption').textContent = caption;
    $('heritage-photo-number').textContent = (photoIndex + 1) + ' / ' + photos.length;
    $('heritage-photo-nav').hidden = photos.length < 2;
    const credit = [sourceLink(author,original)];
    const cc = license.match(/^CC (BY(?:-SA)?) (\d\.\d)(?: ([a-z]{2}))?$/);
    const licenseUrl = cc ? 'https://creativecommons.org/licenses/' + cc[1].toLowerCase() + '/' + cc[2] + '/' + (cc[3] ? cc[3] + '/' : '') :
      license === 'CC0 1.0' ? 'https://creativecommons.org/publicdomain/zero/1.0/' : '';
    credit.push(licenseUrl ? sourceLink(license,licenseUrl) : create('span','',license));
    credit.push(sourceLink('查看原图', original));
    credit.push(create('span','','本站已缩放压缩'));
    $('heritage-photo-credit').replaceChildren(...credit);
    photoImage.hidden = true;
    photoFallback.textContent = '正在加载大图…';
    photoFallback.hidden = false;
    photoImage.alt = caption;
    photoImage.src = webp ? 'heritage-photos/full/' + filename + '.webp' : 'heritage-photos/' + filename;
  }

  function renderThumbnails(site) {
    photos = photosBySite.get(site.id) ?? [];
    $('heritage-photo').hidden = photos.length === 0;
    const caption = photos[0]?.[2] || '';
    // Identify related material before the user opens the full-size image.
    $('heritage-photo-label').textContent = caption.startsWith('相关人物') ? '相关人物' :
      /出土|遗址采集|标本/.test(caption) ? '出土文物' :
      /国保碑|文保碑|文保标志|保护标志|保护单位标志/.test(caption) ? '保护标志' :
      /历史照片|档案卡/.test(caption) ? '历史照片' : '图片';
    imageNote.hidden = photos.length > 0 || !site.album;
    findImages.hidden = photos.length > 0 && !site.album;
    if (!findImages.hidden) {
      const query = site.location.replaceAll(' · ',' ') + ' ' + site.unit + ' 文保';
      findImages.textContent = site.album ? '查看站外图文 ↗' : '查找相关图片 ↗';
      findImages.href = site.album ? 'https://www.iwenbo.fun/index.php/index/heritage/' + site.album + '.html' :
        'https://image.baidu.com/search/index?tn=baiduimage&word=' + encodeURIComponent(query);
    }
    thumbnails.replaceChildren(...photos.map(([,file,description], index) => {
      const caption = description || site.unit;
      const button = create('button','photo-thumb');
      button.type = 'button';
      button.setAttribute('aria-label', '查看图片：' + caption);
      button.setAttribute('aria-haspopup','dialog');
      button.title = caption;
      const img = create('img');
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => { button.textContent = '图片 ' + (index + 1); });
      img.src = 'heritage-photos/thumbs/' + encodeURIComponent(file) + '.webp';
      button.append(img);
      button.addEventListener('click', () => {
        photoIndex = index;
        renderPhoto();
        $('heritage-viewer-title').textContent = site.name + ' · 图片';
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

  // Only link to a reviewed article. A Wikidata point, a page listing sites in
  // a province, or an unverified search for a name is not an article match.
  function renderIntro(site,links,profile) {
    const [text,article,revision,sources] = profile;
    const intro = $('heritage-intro');
    const reading = $('heritage-reading');
    if (!intro || !reading) return;
    intro.textContent = text || '';
    intro.hidden = !text;
    reading.replaceChildren();
    reading.hidden = true;
    for (const [i,url] of (sources ?? []).entries()) {
      if (/^https?:\/\//.test(url)) links.push(sourceLink('简介资料' + (sources.length > 1 ? ' ' + (i+1) : ''),url));
    }
    const languages = {zh:'',en:'英文',ja:'日文',de:'德文','zh-yue':'粤语',fr:'法文',ru:'俄文',th:'泰文'};
    const match = article?.match(/^([a-z-]+):(.+)$/);
    if (!match || !Object.hasOwn(languages,match[1])) return;
    const [,lang,title] = match;
    const origin = 'https://' + lang + '.wikipedia.org';
    const path = encodeURIComponent(title.replace(/ /g,'_'));
    const label = '维基百科' + (languages[lang] ? '（' + languages[lang] + '）' : '');
    const titleName = title.replace(/_/g,' ').replace(/ [（(].+[）)]$/,'');
    const subject = titleName === site.unit ? '' : ' · ' + titleName;
    const link = sourceLink(label + subject + ' ↗',origin + '/wiki/' + path);
    link.setAttribute('aria-label',label + '，' + title + '，在新标签页打开');
    reading.append(link);
    reading.hidden = false;
    if (revision) {
      const credit = create('span','','节编 · ');
      credit.append(sourceLink('CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans'));
      reading.append(credit);
      links.push(sourceLink('维基百科原文',origin + '/w/index.php?oldid=' + revision),
        sourceLink('条目贡献者',origin + '/w/index.php?title=' + path + '&action=history'));
    }
  }

  // Load the text and credit links only after a site is opened. A slow response
  // must never replace the current site's introduction or its references.
  async function loadIntro(site) {
    const request = ++introRequest;
    const intro = $('heritage-intro');
    const reading = $('heritage-reading');
    reading.replaceChildren();
    reading.hidden = true;
    intro.hidden = false;
    intro.textContent = '正在加载简介…';
    let data;
    try {
      data = await loadAtlasJSON(site.profileFile, rows => {
        if (!rows?.[site.nationalId] || Object.values(rows).some(row =>
          !Array.isArray(row) || typeof row[0] !== 'string' || !row[0])) throw new Error('Invalid heritage profile');
      });
      if (!data[site.nationalId]) throw new Error('Missing heritage profile');
    } catch {
      if (selected !== site || request !== introRequest) return;
      intro.textContent = '简介暂时无法加载';
      const reload = create('button','heritage-secondary','重试');
      reload.type = 'button';
      reload.addEventListener('click', () => loadIntro(site));
      reading.replaceChildren(reload);
      reading.hidden = false;
      return;
    }
    if (selected !== site || request !== introRequest) return;
    const links = [];
    renderIntro(site,links,data[site.nationalId]);
    $('heritage-links').append(...links);
  }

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
        date.addEventListener('click', () => jumpToMap(year));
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
    loadIntro(site);
  }

  function select(site, center = false, restoring = false) {
    if (!site || listOrigin?.site!==site) listOrigin=undefined;
    selected = site;
    $('heritage-detail').hidden = !site;
    $('heritage-browse').hidden = Boolean(site);
    ticks.hidden = !onMap || !site?.events.length;
    nearby.hidden = true;
    if (site) {
      expandChoices(false);
      stopPlaying();
      if (center && onMap) {
        const [,regionLon,regionLat] = heritageProvinces[site.province];
        const zoom = narrowLayout.matches ? view.zoom : site.coordinateSource ? Math.max(view.zoom,4) : 2;
        Object.assign(view,{lon:site.lon ?? regionLon,lat:site.lat ?? regionLat,zoom});
      }
      renderHistory(site);
      if (!restoring) {
        $('heritage-name').focus({preventScroll:true});
        $('heritage-panel').scrollIntoView({block:'nearest'});
      }
    }
    if (activeCategories.length) updateYear();
    hideTooltip();
    scheduleMap();
  }

  function markers() {
    drawn = [];
    if (!onMap || !catalogue) return drawn;
    // Only the selected point has precedence when assigning cluster anchors.
    const priority = selected?.coordinateSource && visible.has(selected) ? selected : null;
    const onScreen = (x,y,r) => x >= r && y >= r && x <= view.width-r && y <= view.height-r;
    const spacing = view.zoom < 2 ? 34 : 21;
    const columns = Math.ceil(view.width / spacing) + 2;
    const neighborCells = [0,-1,1,-columns,columns,-columns-1,-columns+1,columns-1,columns+1];
    const buckets = new Map();
    for (let i = priority ? -1 : 0; i < exact.length; i++) {
      const site = i === -1 ? priority : exact[i];
      if (i >= 0 && site === priority) continue;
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

    const regions = [];
    for (const [index,count] of regionCounts) {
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
    if (marker.provinces) return [...marker.provinces].map(index => heritageProvinces[index][0]).join('、') + ' · ' + marker.count + ' 条地区记录' +
      (loading ? ' · 加载中…' : failures.length ? ' · ' + names(failures) + '加载失败' : '');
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
    if (!onMap) return;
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
    Object.assign(view,{lon:anchor.lon,lat:anchor.lat});
    if (!narrowLayout.matches) view.zoom=Math.min(maximumZoom(),view.zoom*2.5);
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

  const allCategories = heritageCategories.map((_,i) => i);
  const choices = $('catalogue-choices');
  const catalogueOptions = [];
  const all = $('catalogue-all');
  const names = categories => categories.map(index => heritageCategories[index]).join('、');
  const categoryValue = () => activeCategories.length > 1 ? activeCategories.join(',') : activeCategories[0] ?? null;

  function syncLayer() {
    const size = activeCategories.length;
    const summary = size === 0 ? '选择类别' : size === 1 ? names(activeCategories) :
      size === heritageCategories.length ? '全部类别' : '已选 ' + size + ' 类';
    const status = loading ? '，加载中' : failures.length ? '，' + names(failures) + '加载失败' : '';
    categoryLabel.textContent = onMap ? compactCategoryLabels[summary] || summary : '国保文物';
    categoryControl.setAttribute('aria-label',onMap ? '国保文物类别，' + names(activeCategories) + status : '国保文物类别');
    categoryControl.setAttribute('data-active',String(onMap));
    if (onMap && loading) categoryControl.setAttribute('aria-busy','true');
    else categoryControl.removeAttribute('aria-busy');
    for (const index of allCategories) {
      const option = categoryOptions[index];
      const checked = activeCategories.includes(index);
      option.setAttribute('aria-checked',String(onMap && checked));
      if (onMap && failures.includes(index)) option.setAttribute('data-retry','重试');
      else option.removeAttribute('data-retry');
      catalogueOptions[index]?.setAttribute('aria-pressed',String(checked));
    }
    categoryOptions.at(-2).setAttribute('aria-disabled',String(onMap && size === allCategories.length));
    // Cached desktop pages may still have a mobile-only tab bar.
    panel.hidden = !onMap && !(chooser && (atlasHandheld.matches || panel.parentElement?.hasAttribute('data-tab')));
    if (chooser) {
      const label = $('m-catalogue-label');
      if (label) label.textContent = summary;
      chooser.setAttribute('aria-label','文物类别，可多选，' + (names(activeCategories) || '未选择'));
      if (all) all.disabled = size === allCategories.length;
      mapSwitch.disabled = !size;
      mapSwitch.setAttribute('aria-checked',String(onMap));
    }
    ticks.hidden = !onMap || !selected?.events.length;
    updatePeek();
  }

  function showOnMap(show) {
    onMap = show && activeCategories.length > 0;
    drawn = [];
    if (!onMap) view.zoom = Math.min(view.zoom,maximumZoom());
    else if (catalogueYear !== state.year) updateYear();
    syncLayer();
    hideTooltip();
    scheduleMap();
  }

  // Filter a union of the requested packs, keeping already available sites visible
  // while the rest arrive. A failed pack can be retried without clearing the rest.
  function mergePacks() {
    const available = activeCategories.map(i => packs.get(i)).filter(Boolean);
    catalogue = available.length ? available.flatMap(pack => pack.sites) : null;
    photosBySite.clear();
    for (const pack of available) {
      if (!heritageProvinces) {
        heritageProvinces = pack.provinces;
        addOptions(province,heritageProvinces.map(([label]) => label));
      }
      for (const photo of pack.photos) {
        const [id] = photo;
        if (!photosBySite.has(id)) photosBySite.set(id,[]);
        photosBySite.get(id).push(photo);
      }
    }
    retry.hidden = !failures.length;
    browse.hidden = !catalogue || Boolean(selected);
    if (catalogue) refreshMatches();
    else {
      matched = active = exact = regionCounts = drawn = [];
      visible.clear();
      list.replaceChildren();
      count.textContent = loading ? '正在加载' + names(activeCategories) + '…' :
        failures.length ? names(failures) + '加载失败，请重试。' : '请选择文物类别';
    }
    const live = $('heritage-load-status');
    if (live) live.textContent = count.textContent;
    syncLayer();
    scheduleMap();
  }

  async function setCategory(category, restore, preloaded, show = true) {
    if (category === null) {
      showOnMap(false);
      return true;
    }
    const next = [...new Set(Array.isArray(category) ? category : [category])].sort((a,b) => a-b);
    if (next.some(index => !allCategories.includes(index))) return false;
    if (next.join() === activeCategories.join() && !restore && retry.hidden) {
      if (show !== onMap) showOnMap(show);
      return !loading;
    }
    const ticket = ++requestId;
    savedRestore = restore;
    activeCategories = next;
    onMap = Boolean(show && next.length);
    if (!onMap) view.zoom = Math.min(view.zoom,maximumZoom());
    if (panel.parentElement?.dataset.tab === 'heritage') panel.parentElement.scrollTop = 0;
    regionScope = undefined;
    if (restore) {
      search.value = province.value = '';
      onlyWithPhotos = currentOnly = false;
      photoFilter.setAttribute('aria-pressed','false');
    }
    catalogue = null;
    failures = [];
    const missing = next.filter(index => !packs.has(index));
    loading = Boolean(missing.length);
    select(null);
    mergePacks();
    if (loading) {
      const results = await Promise.allSettled(missing.map(async index =>
        next.length === 1 && preloaded ? preloaded : load(index)));
      if (ticket !== requestId) return false;
      results.forEach((result,i) => {
        if (result.status === 'fulfilled') packs.set(missing[i],result.value);
        else failures.push(missing[i]);
      });
      loading = false;
      mergePacks();
    }
    if (ticket !== requestId || show !== onMap) return false;
    if (restore?.nationalId && onMap) {
      const site = catalogue?.find(item => item.nationalId === restore.nationalId);
      if (!site) return false;
      select(site,false,true);
    }
    return !failures.length;
  }

  function toggleCategory(index, fromMap) {
    if (index === null) return setCategory(null);
    const current = fromMap && !onMap ? [] : activeCategories;
    if (index === 'all') return setCategory(allCategories,undefined,undefined,fromMap || onMap);
    if (fromMap && onMap && failures.includes(index)) return setCategory(current,savedRestore);
    const next = current.includes(index) ? current.filter(i => i !== index) : [...current,index];
    if (!next.length && fromMap) return setCategory(null);
    return setCategory(next,undefined,undefined,fromMap || onMap);
  }

  const {categoryOptions,openMenu} = menu ?? createHeritageMenu(() => onMap ? activeCategories[0] : null,
    index => toggleCategory(index,true));
  function expandChoices(open) {
    if (!choices) return;
    choices.hidden = !open;
    chooser.setAttribute('aria-expanded',String(open));
  }
  if (chooser) {
    for (const index of allCategories) {
      const button = create('button','',heritageCategories[index]);
      button.type = 'button';
      button.style.setProperty?.('--category-color',pinColors[index]);
      button.addEventListener('click',() => toggleCategory(index,false));
      catalogueOptions.push(button);
      $('catalogue-options')?.append(button);
    }
    chooser.addEventListener('click',() => expandChoices(choices?.hidden));
    all?.addEventListener('click',() => toggleCategory('all',false));
    panel.addEventListener('keydown',event => {
      if (event.key !== 'Escape' || choices?.hidden) return;
      event.stopPropagation();
      expandChoices(false);
      chooser.focus({preventScroll:true});
    });
    mapSwitch.addEventListener('click', () => showOnMap(!onMap));
    atlasHandheld.addEventListener('change',syncLayer);
    syncLayer();
  }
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
    const origin=listOrigin;
    select(null);
    // Return to the record without bringing up the software keyboard.
    $('atlas-panel').scrollTop=origin?.top ?? 0;
    const row=origin && list.children[origin.index]?.querySelector('button');
    (row || (currentOnly || regionScope ? currentButton : allButton)).focus({preventScroll:true});
  });
  for (const [id,step] of [['heritage-prev',-1],['heritage-next',1]]) {
    $(id).addEventListener('click', () => {
      page += step;
      renderResults();
      $('heritage-results').scrollIntoView({block:'start'});
      list.querySelector('button')?.focus({preventScroll:true});
    });
  }
  for (const [id,step] of [['heritage-photo-prev',-1],['heritage-photo-next',1]]) {
    $(id).addEventListener('click', () => stepPhoto(step));
  }

  return {
    get enabled(){return onMap;},
    get category(){return onMap ? categoryValue() : null;},
    get catalogueCategory(){return categoryValue();},
    get categories(){return onMap ? [...activeCategories] : [];},
    get catalogueCategories(){return [...activeCategories];},
    openCatalogue(){
      if (!activeCategories.length) return setCategory(heritageCategories.indexOf('古建筑'),undefined,undefined,false);
      // Skip per-year list work while both the layer and the drawer are closed.
      if (catalogueYear !== state.year) updateYear();
    },
    get selected(){return onMap ? selected : null;},
    get pending(){return onMap && loading;},
    restore(category,nationalId,show=true){return setCategory(category,{nationalId},undefined,show);},
    setCategory, updateYear, updateCity, markers, draw, hit, openMarker, caption, openMenu,
  };
}
