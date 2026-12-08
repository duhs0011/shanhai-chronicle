'use strict';

function createHeritageLayer() {
  const toggle = $('heritage-toggle');
  const picker = $('heritage-picker');
  const ticks = $('heritage-ticks');
  const eventList = $('heritage-events');
  const clusterChoices = $('heritage-nearby');
  const buildings = new Map(heritageBuildings.map(site => [site.id, site]));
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
  const sourceLink = (label, url) => {
    const link = create('a', '', label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    return link;
  };
  let enabled = false;
  let selected = null;
  let active = [];
  let drawn = [];

  for (const site of [...buildings.values()].sort((a,b) => a.location.localeCompare(b.location,'zh-CN'))) {
    const option = create('option', '', site.location.split(' · ')[0] + ' · ' + site.name);
    option.value = site.id;
    picker.append(option);
  }

  function updateYear() {
    active = heritageBuildings.filter(site => {
      const event = latestAt(site, state.year);
      return event && event.type !== '毁失';
    });
    drawn = [];
    clusterChoices.hidden = true;
    $('heritage-count').textContent = shortYear(state.year) + '可见 ' + active.length + ' 处 · 已收录 ' + buildings.size + ' 处';
    if (!selected) return;
    const current = latestAt(selected, state.year);
    const next = selected.events.find(event => dateOf(event) > state.year);
    let status;
    if (current) {
      status = (current.type === '毁失' ? '旧建筑已毁。' : '最近记载：') + dateLabel(current) + '，' + current.description;
    } else if (next.until && state.year >= next.year) {
      status = '处于推定的营建时段。具体年份未详，地图从' + shortYear(next.until) + '起标注。';
    } else {
      status = '此时尚未到本建筑最早的营建记录。';
    }
    $('heritage-status').textContent = shortYear(state.year) + ' · ' + status;
    Array.from(eventList.children).forEach((row, index) => {
      const event = selected.events[index];
      row.classList.toggle('future', dateOf(event) > state.year);
      row.classList.toggle('latest', event === current);
      if (dateOf(event) === state.year) row.setAttribute('aria-current','date');
      else row.removeAttribute('aria-current');
    });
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
    $('heritage-unit').textContent = '国保名录 · ' + site.unit;
    $('heritage-references').open = false;
    $('heritage-links').replaceChildren(
      ...site.sources.map(([label,url]) => sourceLink(label,url)),
      sourceLink('位置出处',site.coordinateSource),
      sourceLink('查看地图点位（OpenStreetMap）','https://www.openstreetmap.org/?mlat=' + site.lat + '&mlon=' + site.lon + '#map=18/' + site.lat + '/' + site.lon)
    );
  }

  function select(site, center = false) {
    selected = site;
    picker.value = site?.id ?? '';
    $('heritage-detail').hidden = !site;
    ticks.hidden = !site;
    clusterChoices.hidden = true;
    if (site) {
      stopPlaying();
      state.selected = null;
      if (center) Object.assign(view, {lon:site.lon, lat:site.lat, zoom:Math.max(view.zoom,4)});
      renderHistory(site);
    }
    if (enabled) updateYear();
    hideTooltip();
    scheduleMap();
  }

  function markers() {
    drawn = [];
    if (!enabled) return drawn;
    // Keep the anchor on an actual building. Group neighbours only at this scale.
    const ordered = selected && active.includes(selected) ? [selected, ...active.filter(s => s !== selected)] : active;
    for (const site of ordered) {
      const [x,y] = project(site.lon,site.lat);
      if (x < 8 || y < 8 || x > view.width - 8 || y > view.height - 8) continue;
      const group = drawn.find(m => Math.hypot(m.x - x,m.y - y) < 22);
      if (group) {
        group.sites.push(site);
      } else {
        drawn.push({x,y,radius:10,sites:[site]});
      }
    }
    return drawn;
  }

  function caption(marker) {
    return marker.sites.length === 1 ? marker.sites[0].name : marker.sites.map(site => site.name).join('、');
  }

  function draw(markers, claim, wide) {
    for (const marker of markers) {
      const {x,y,sites} = marker;
      const chosen = sites[0] === selected;
      ctx.save();
      ctx.translate(x,y);
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(0,-8); ctx.lineTo(5,-3); ctx.lineTo(9,-2); ctx.lineTo(7,0);
      ctx.lineTo(6,0); ctx.lineTo(6,6); ctx.lineTo(-6,6); ctx.lineTo(-6,0);
      ctx.lineTo(-7,0); ctx.lineTo(-9,-2); ctx.lineTo(-5,-3); ctx.closePath();
      ctx.strokeStyle = '#fffbed';
      ctx.lineWidth = 2.7;
      ctx.stroke();
      ctx.fillStyle = chosen ? '#113e3e' : '#21645d';
      ctx.fill();
      ctx.fillStyle = '#fffbed';
      if (sites.length > 1) {
        ctx.textAlign = 'center';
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
      const width = ctx.measureText(sites[0].name).width + 6;
      for (const [left,top] of [[x+11,y-8],[x-11-width,y-8],[x-width/2,y+11],[x-width/2,y-26]]) {
        if (!claim(left,top,width,15)) continue;
        paintLabel(sites[0].name,left+3,top+7.5,'#124740','#fffaeb',3.5);
        marker.label = {left,top,width};
        break;
      }
    }
  }

  function hit(x,y,radius = 11) {
    if (!enabled) return;
    let nearest;
    let distance = radius;
    for (const marker of drawn) {
      const box = marker.label;
      if (box && x >= box.left && x <= box.left+box.width && y >= box.top && y <= box.top+15) return marker;
      const d = Math.hypot(marker.x-x, marker.y-y);
      if (d < distance) { nearest = marker; distance = d; }
    }
    return nearest;
  }

  function openMarker(marker) {
    if (marker.sites.length === 1) {
      select(marker.sites[0]);
      $('heritage-name').focus({preventScroll:true});
      $('heritage-panel').scrollIntoView({block:'nearest'});
      return;
    }
    stopPlaying();
    const anchor = marker.sites[0];
    const reachedLimit = view.zoom >= maximumZoom();
    Object.assign(view,{lon:anchor.lon,lat:anchor.lat,zoom:Math.min(maximumZoom(),view.zoom*2.5)});
    clusterChoices.replaceChildren(create('span','','相邻建筑'));
    for (const site of marker.sites) {
      const button = create('button','',site.name);
      button.type = 'button';
      button.addEventListener('click', () => {
        select(site,true);
        $('heritage-name').focus({preventScroll:true});
      });
      clusterChoices.append(button);
    }
    clusterChoices.hidden = false;
    if (reachedLimit) clusterChoices.scrollIntoView({block:'nearest'});
    hideTooltip();
    scheduleMap();
  }

  toggle.addEventListener('click', () => {
    enabled = !enabled;
    toggle.setAttribute('aria-pressed',String(enabled));
    $('heritage-panel').hidden = !enabled;
    if (enabled) updateYear();
    else {
      view.zoom = Math.min(view.zoom,maximumZoom());
      select(null);
      active = [];
      drawn = [];
    }
    hideTooltip();
    scheduleMap();
  });
  picker.addEventListener('change', () => select(buildings.get(picker.value) ?? null,true));
  return {get enabled(){return enabled;}, get selected(){return selected;}, updateYear, select, markers, draw, hit, openMarker, caption};
}
