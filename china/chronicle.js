// A dated annotation in the existing map. The atlas owns the year, view and playback.
(() => {
  const calendar=eventCalendar(chronicles);
  const originalLabel=canvas.getAttribute('aria-label');
  const panel=$('legend').parentElement;
  const params=fragment.has('year') || fragment.has('chapter') ? fragment : new URLSearchParams(location.search);
  const eventLayer=eventMapLayer(params);
  let folded=params.get('story')==='0';
  let current, following, progress, detailTicket=0, details;
  const svg=d=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const list=svg('M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5');
  const loc=svg('M12 22S4.5 15.5 4.5 10a7.5 7.5 0 0 1 15 0C19.5 15.5 12 22 12 22ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0');
  const down=svg('m6 9 6 6 6-6'), right=svg('m9 5 7 7-7 7');
  const book=svg('M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14');
  const flag=svg('M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0');
  $('heritage-layer-control').insertAdjacentHTML('beforebegin',`
    <button id="event-toggle" type="button" class="city-toggle" aria-pressed="false" aria-controls="pin"
      title="显示或隐藏当年的历史事件">${flag}历史事件</button>`);
  const close='<form method="dialog"><button aria-label="关闭">×</button></form>';
  $('heritage-panel').insertAdjacentHTML('afterend',`
    <section id="chronicle" aria-label="政权更替">
      <div class="event-head">
        <button id="event-menu" aria-haspopup="dialog" aria-controls="event-list" title="浏览所有事件">
          ${list}<span id="chapter-name"></span><small id="chapter-count"></small>
        </button>
        <button id="event-fold" aria-controls="event-card"><span></span>${down}</button>
      </div>
      <div id="near-events" hidden></div>
      <article id="event-card" tabindex="-1" aria-labelledby="event-title" hidden>
        <div class="event-banner">
          <span id="event-progress" aria-hidden="true"></span>
          <div class="event-meta"><span id="event-year"></span><span id="event-time"></span>
            <button id="other-events" aria-haspopup="dialog" hidden></button>
          </div>
          <h2 id="event-title"></h2>
          <button id="event-place" title="在地图上定位此事">${loc}<span></span></button>
        </div>
        <div class="event-copy">
          <div id="event-people"></div>
          <p id="event-cause"></p>
          <button id="retry-story" hidden>重新加载</button>
          <h3 id="outcome-label">局势之变</h3>
          <p id="event-outcome"></p>
        </div>
        <footer class="event-links">
          <button id="event-sources" aria-haspopup="dialog">${book}史料与注记</button>
          <button id="event-next"><span></span>${right}</button>
        </footer>
      </article>
      <span id="event-live" class="sr-only" aria-live="polite"></span>
    </section>`);
  $('map').insertAdjacentHTML('beforeend',`
    <div id="pin" hidden>
      <svg class="event-leader" aria-hidden="true"><line/></svg>
      <button id="event-callout" type="button" aria-controls="event-card">
        <b></b><small></small>${right}
      </button>
    </div>
    <div id="event-notice" role="status" hidden></div>`);
  document.body.insertAdjacentHTML('beforeend',`
    <dialog id="event-list" aria-labelledby="list-heading">
      <div class="dialog-title"><h2 id="list-heading">政权更替</h2><small>${chronicles.length} 章 · ${calendar.entries.length} 个事件</small>${close}</div>
      <label class="directory-search">
        ${svg('M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0')}
        <input type="search" id="event-query" aria-label="搜索历史事件" placeholder="搜索事件、人物、地点或年份" autocomplete="off">
      </label>
      <div id="event-eras" role="group" aria-label="按时期浏览"></div>
      <div id="match-count" role="status" hidden></div>
      <div id="chapter-list"></div>
    </dialog>
    <dialog id="story-notes" aria-labelledby="notes-heading">
      <div class="dialog-title"><h2 id="notes-heading">史料与注记</h2>${close}</div>
      <strong id="notes-title"></strong><p id="note-detail"></p>
      <div id="note-links"></div><p id="period-note"></p>
      <p>开启「历史事件」后，地图会标出当年事件的相关地点。标注位置为概略位置。</p>
    </dialog>`);
  const root=$('chronicle'), card=$('event-card'), menu=$('event-menu'), fold=$('event-fold');
  const pin=$('pin'), picker=$('event-list');
  const toggle=$('event-toggle'), callout=$('event-callout'), notice=$('event-notice');
  const leader=pin.querySelector('line');
  const pad=i=>String(i).padStart(2,'0');
  const key=create('span','event-key');
  const caption=document.querySelector('.map-caption');
  const disclaimer=document.querySelector('.map-disclaimer');
  const sliceDate=create('span','event-slice');
  caption.append(key);
  disclaimer.append(sliceDate);
  const exact=()=>current && current.event.year===state.year;
  const directory=$('chapter-list'), eraStrip=$('event-eras'), query=$('event-query');
  const periodAt=y=>navigationPeriods[ranges[sliceIndexFor(y)].dynasty];
  const eraButtons=new Map();
  let selectedEra;
  function eventRow(entry,searching) {
    const {event,chapter}=entry;
    const row=create('button','chapter-row');
    const name=create('strong','',event.title);
    if(searching) name.append(create('small','',chapter.title));
    row.append(create('span','',shortYear(event.year)),name,create('small','',event.place[0]));
    if(entry===current && exact()) row.setAttribute('aria-current','step');
    row.onclick=()=>{picker.close();visit(entry);};
    return row;
  }
  function showEntries() {
    const searching=Boolean(query.value.trim());
    const count=$('match-count');
    count.hidden=!searching;
    eraStrip.hidden=searching;
    directory.replaceChildren();
    directory.scrollTop=0;
    if(searching) {
      const matches=calendar.search(query.value);
      count.textContent=matches.length ? '找到 '+matches.length+' 个事件' : '没有匹配的事件，试试人物名或年份，如「前221年」';
      directory.append(...matches.map(entry=>eventRow(entry,true)));
      return;
    }
    for(const [era,button] of eraButtons) button.setAttribute('aria-pressed',String(era===selectedEra));
    const groups=[];
    for(const chapter of chronicles) {
      const rows=calendar.byChapter.get(chapter.id).filter(e=>periodAt(e.event.year)===selectedEra);
      if(rows.length) groups.push({chapter,rows});
    }
    groups.sort((a,b)=>a.rows[0].event.year-b.rows[0].event.year);
    const focus=groups.find(g=>g.rows.includes(current)) || groups[0];
    for(const group of groups) {
      const {chapter,rows}=group;
      const section=create('details','chapter-section');
      const heading=create('summary');
      heading.append(create('strong','',chapter.title),create('span','',yearRange(rows[0].event.year,rows.at(-1).event.year)));
      section.append(heading,create('p','',chapter.question),...rows.map(entry=>eventRow(entry,false)));
      section.open=group===focus;
      directory.append(section);
    }
    const active=directory.querySelector('[aria-current]') || directory.querySelector('details[open]');
    if(active) active.scrollIntoView({block:'nearest'});
  }
  for(const era of new Set(navigationPeriods)) {
    if(!calendar.entries.some(e=>periodAt(e.event.year)===era)) continue;
    const button=create('button','',era.name);
    button.onclick=()=>{selectedEra=era;showEntries();button.scrollIntoView({inline:'nearest',block:'nearest'});};
    eraButtons.set(era,button);
    eraStrip.append(button);
  }
  query.oninput=showEntries;
  function showDirectory(keyword='') {
    stopPlaying();
    selectedEra=periodAt(state.year);
    if(!eraButtons.has(selectedEra)) selectedEra=eraButtons.keys().next().value;
    query.value=keyword;
    picker.showModal();
    showEntries();
    if(!keyword) eraButtons.get(selectedEra)?.scrollIntoView({inline:'center',block:'nearest'});
  }
  function renderNearby() {
    const nearby=$('near-events');
    nearby.hidden=Boolean(current) || folded;
    nearby.replaceChildren();
    if(nearby.hidden) return;
    for(const dir of [-1,1]) {
      const entry=calendar.near(state.year,dir);
      if(!entry) continue;
      const target=create('button');
      const {year,title}=entry.event;
      target.append(create('span','',dir===1?'此后':'此前'),create('time','',shortYear(year)),create('b','',title));
      target.insertAdjacentHTML('beforeend',right);
      target.onclick=()=>visit(entry);
      nearby.append(target);
    }
  }
  function position(force=false) {
    const [,,lon,lat]=current.event.place;
    const [x,y]=project(lon,lat);
    if(!force && (state.selectedCity || heritage?.enabled ||
      (x>42 && x<view.width-(narrowLayout.matches?42:94) && y>60 && y<view.height-34))) return;
    Object.assign(view,{lon,lat,zoom:force?Math.max(1.65,view.zoom):view.zoom});
    hideTooltip();
    scheduleMap();
  }
  async function visit(entry,locate=false) {
    if(!entry) return;
    const ok=await jumpTo(entry.event.year,entry);
    if(!ok || current!==entry) return;
    if(folded) setFolded(false);
    if(!heritage?.enabled) panel.scrollTop=0;
    if(locate || eventLayer.enabled) position(locate);
    if(narrowLayout.matches && $('map').getBoundingClientRect().bottom<110)
      $('map').scrollIntoView({block:'start'});
  }
  let noticeTimer;
  function notify(message,action,run) {
    clearTimeout(noticeTimer);
    notice.hidden=!message;
    notice.textContent=message || '';
    if(action) {
      const button=create('button','',action+' ›');
      button.onclick=()=>{notify();run();};
      notice.append(button);
    }
    if(message) noticeTimer=setTimeout(()=>{
      if(!notice.contains(document.activeElement)) notice.hidden=true;
    },action ? 5500 : 3200);
  }
  function updateLayer() {
    const event=eventLayer.annotation(state.year,current);
    toggle.setAttribute('aria-pressed',String(eventLayer.enabled));
    canvas.setAttribute('aria-label',event ?
      shortYear(state.year)+'，'+event.title+'，'+event.mapPlace+'。'+originalLabel : originalLabel);
    if(!event) { pin.hidden=true; return; }
    callout.querySelector('b').textContent=event.title;
    callout.querySelector('small').textContent=event.mapPlace;
    callout.setAttribute('aria-label','查看事件，'+event.title+'，'+event.mapPlace);
  }
  function markPlace(claim,buildings) {
    const event=eventLayer.annotation(state.year,current);
    if(!event) return;
    const [,,lon,lat]=event.place;
    const [x,y]=project(lon,lat);
    const reserve=(l,t,w,h)=>!buildings.some(b=>
      Math.hypot(b.x-clamp(b.x,l,l+w),b.y-clamp(b.y,t,t+h)) < b.radius
    ) && claim(l,t,w,h);
    if(!reserve(x-8,y-8,16,16)) {pin.hidden=true;return;}
    pin.hidden=false;
    pin.style.transform=`translate(${x}px,${y}px)`;
    // Keep the point fixed and move only the label around controls and other markers.
    pin.classList.remove('point-only');
    const w=callout.offsetWidth, h=callout.offsetHeight;
    const mid=clamp(x-w/2,10,view.width-w-10);
    const besideCompass=clamp(x-w/2,10,view.width-w-40);
    const positions=[
      [mid,y-h-15],[besideCompass,y-h-15],[besideCompass,y-h-11],
      [mid,y+19],
      [x-w-15,y-h/2],[x+15,y-h/2],
      [x-w-15,y-h/3],[x+15,y-h/3],
      [x-w-15,y-2*h/3],[x+15,y-2*h/3],
      [x-w-8,y+19],[x+8,y+19],[x-w-8,y-h-12],[x+8,y-h-12]
    ];
    // Prefer spare space over the names of the contemporary regimes. The
    // point is fixed, so fall back to the usual label priority in tight areas.
    const size=view.width>570 ? 21 : 15;
    const names=state.activeFeatures.filter(f=>f.role>0 && f.anchor).map(f=>{
      const [cx,cy]=project(...labelAnchor(f));
      const width=f.title.length*size+10;
      return {x:cx-width/2,y:cy-size/2-1,width,height:size+3};
    });
    const fits=([l,t])=>reserve(l-2,t-2,w+4,h+4);
    const fit=positions.find(pos=>!overlaps(names,pos[0]-2,pos[1]-2,w+4,h+4) && fits(pos))
      || positions.find(fits);
    pin.classList.toggle('point-only',!fit);
    if(!fit) return;
    const [l,t]=fit;
    callout.style.setProperty('--dx',(l-x)+'px');
    callout.style.setProperty('--dy',(t-y)+'px');
    leader.setAttribute('x2',clamp(x,l+7,l+w-7)-x);
    leader.setAttribute('y2',clamp(y,t+7,t+h-7)-y);
  }
  function labelAnchor(f) {
    if(pin.hidden) return f.anchor;
    if(f.title==='金' && state.year===1115) return [121.15,45.8];
    if(f.title==='元' && state.year>=1271 && state.year<1276) return [107.4,40.4];
    if(f.title==='大蒙古国' && state.year===1259) return [108.4,40.4];
    if(f.title==='大蒙古国' && state.year===1206) return [98.1,47.1];
    return f.anchor;
  }
  function legendTitle(title) {
    return (!card.hidden && exact() && current.event.legend?.[title]) || title;
  }
  function renderKey() {
    caption.classList.toggle('has-key',!card.hidden);
    key.replaceChildren();
    sliceDate.textContent=card.hidden ? '' : $('slice-range').textContent;
    if(!card.hidden) {
      const prominent=state.activeFeatures.filter(f=>f.role>0 && !outsidePeriod(f.title,state.year));
      const labels=new Map(prominent.map(f=>[f.title,f]));
      const crowded=labels.size>6 || [...labels.keys()].join('').length>15;
      if(crowded) {
        // At e.g. the start of the Warring States, keep the original compact
        // period caption instead of stacking every polity over the map.
        caption.classList.remove('has-key');
        sliceDate.textContent='';
      }
      for(const [title,f] of crowded ? [] : labels) {
        const short=title==='南宋（闽广行朝）' ? '南宋行朝' : title;
        const label=legendTitle(title);
        const item=create('span','',label===title?short:label);
        item.prepend(swatch(f.color));
        key.append(item);
      }
    }
    for(const row of $('legend').querySelectorAll('.legend-button')) {
      const title=row.dataset.title, text=row.querySelector('.legend-name')?.firstChild;
      if(text) text.nodeValue=legendTitle(title);
    }
  }
  function fillDetails(entry) {
    const ticket=++detailTicket;
    details=undefined;
    $('event-sources').disabled=true;
    $('event-cause').textContent='正在加载事件…';
    $('event-outcome').hidden=$('outcome-label').hidden=$('retry-story').hidden=true;
    storyDetails(entry,loadAtlasJSON).then(data=>{
      if(ticket!==detailTicket) return;
      details=data;
      $('event-cause').textContent=data.cause;
      $('event-outcome').textContent=data.outcome;
      $('event-outcome').hidden=$('outcome-label').hidden=false;
      $('event-sources').disabled=false;
    }).catch(()=>{
      if(ticket!==detailTicket) return;
      $('event-cause').textContent='事件详情暂时无法加载，仍可浏览地图和目录。';
      $('retry-story').hidden=false;
    });
  }
  $('retry-story').onclick=()=>fillDetails(current);
  function render() {
    ++detailTicket;
    renderNearby();
    card.hidden=!current || folded;
    fold.hidden=!current;
    root.classList.toggle('has-event',Boolean(current));
    root.classList.toggle('open',!card.hidden);
    menu.setAttribute('aria-label',current?'事件目录，'+current.chapter.title:'政权更替目录');
    $('chapter-name').textContent=current?.chapter.title ?? '政权更替目录';
    $('chapter-count').textContent=current ? pad(current.index+1)+' / '+pad(current.chapter.events.length) :
      calendar.entries.length+' 个事件';
    updateLayer();
    renderKey();
    $('event-live').textContent='';
    if(!current) return;
    const {event,chapter}=current;
    fold.setAttribute('aria-expanded',String(!folded));
    fold.setAttribute('aria-label',folded?'展开事件，'+event.title:'收起事件');
    fold.firstElementChild.textContent=folded ? event.title : '收起';
    if(folded) return;
    const when=exact() ? '' : '回看 ';
    $('event-year').textContent=when+fullYear(event.year);
    $('event-time').textContent=event.time || eraName(event.year,ranges[sliceIndexFor(event.year)].dynasty);
    const simultaneous=calendar.sameYear(state.year).length;
    $('other-events').hidden=!exact() || simultaneous<2;
    $('other-events').textContent='同年 '+simultaneous+' 事 ›';
    card.classList.toggle('long-title',event.title.length>7);
    $('event-title').textContent=event.title;
    $('event-place').lastElementChild.textContent=event.place[0]+' · '+event.place[1];
    $('event-people').replaceChildren(...event.people.map(([name,role])=>{
      const person=create('span');
      person.append(create('b','',name),role);
      return person;
    }));
    fillDetails(current);
    following=calendar.byChapter.get(chapter.id)[current.index+1];
    const label=following ? shortYear(following.event.year)+' · '+following.event.title : '浏览其他章节';
    $('event-next').firstElementChild.textContent=label;
    $('event-next').setAttribute('aria-label',following?'本章下一事件，'+label:label);
    $('event-live').textContent=when+shortYear(event.year)+'，'+event.title+'，'+event.place[0];
  }
  let lastSlice, wasExact=false;
  function onYear(year,entry) {
    const before=current;
    current=calendar.at(year,entry);
    if(before===current && current && wasExact===exact() && lastSlice===state.sliceIndex) return;
    notify();
    wasExact=exact();
    lastSlice=state.sliceIndex;
    render();
    if(current!==before && !heritage?.enabled) panel.scrollTop=0;
    scheduleMap();
  }
  function setFolded(hide) {
    stopPlaying();
    folded=hide;
    render();
    updateStepButtons();
    updatePlayButton(false);
    scheduleMap();
  }
  toggle.onclick=()=>{
    eventLayer.toggle();
    updateLayer();
    notify();
    scheduleMap();
    if(!eventLayer.enabled) return;
    if(!exact()) {
      notify('当年暂无事件','查看目录',showDirectory);
      return;
    }
    requestAnimationFrame(()=>{
      if(eventLayer.enabled && exact() && pin.hidden)
        notify(current.event.title,'定位',()=>visit(current,true));
    });
  };
  callout.onclick=()=>{
    stopPlaying();
    if(folded) setFolded(false);
    card.focus({preventScroll:true});
    root.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
  menu.onclick=()=>showDirectory();
  $('other-events').onclick=()=>showDirectory(shortYear(state.year));
  fold.onclick=()=>setFolded(!folded);
  $('event-place').onclick=async()=>{
    const target=current;
    await visit(target,true);
    if(current===target && exact() && !eventLayer.enabled) notify('已定位至'+target.event.place[0]+'，开启「历史事件」可查看标记');
  };
  $('event-next').onclick=()=>following ? visit(following) : showDirectory();
  $('event-sources').onclick=()=>{
    stopPlaying();
    const {event}=current, range=ranges[sliceIndexFor(event.year)];
    if(!details) return;
    $('notes-title').textContent=shortYear(event.year)+' · '+event.title;
    $('note-detail').textContent=details.note;
    $('note-detail').hidden=!details.note;
    $('period-note').textContent='该事件所在的地图以'+yearRange(range.from,range.to)+'概括疆域，无法精确反映每次战役或同年内的边界变化。';
    $('note-links').replaceChildren(...details.sources.map(([label,url])=>{
      if(!url) return create('span','book-citation',label);
      const a=create('a','',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
    }));
    $('story-notes').showModal();
  };
  $('open-sources').addEventListener('click',stopPlaying);
  window.chronicle={
    onYear,markPlace,labelAnchor,legendTitle,
    adjacent:(year,dir,slice,start)=>folded && !eventLayer.enabled ? undefined : calendar.adjacent(year,dir,current,slice,start),
    showProgress(ms) {
      progress?.cancel();
      if(ms && !folded && exact() && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        progress=$('event-progress').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],ms);
      }
    },
    playLabel:()=>folded && !eventLayer.enabled?'播放疆域演变':'播放疆域与事件',
    appendSelection(p) {
      eventLayer.appendSelection(p);
      if(folded) p.set('story','0');
      if(exact()) calendar.appendShare(p,current);
    }
  };
  const saved=calendar.fromShare(params);
  const initialEntry=yearRequest===initialYearRequest && saved?.event.year===Number(linkedYear) ? saved : undefined;
  render();
  onYear(state.year,initialEntry);
  updateStepButtons();
  updatePlayButton(state.timer!==null);
  if(!linkedYear && yearRequest===initialYearRequest) {
    const first=saved || calendar.entries[0];
    jumpTo(first.event.year,first);
  } else if(initialEntry && initialChange) {
    initialChange.then(ok=>{
      if(ok && yearRequest===initialYearRequest && state.year===initialEntry.event.year) {
        onYear(state.year,initialEntry);
        updateStepButtons();
      }
    });
  }
})();
