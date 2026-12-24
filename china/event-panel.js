// A dated annotation in the existing map. The atlas owns the year, view and playback.
(() => {
  const calendar=eventCalendar(chronicles);
  const originalLabel=canvas.getAttribute('aria-label');
  const panel=$('atlas-panel');
  const resetStoryScroll=()=>{
    if(panel.dataset.tab==='story') panel.scrollTop=0;
  };
  const params=storyLink;
  const eventLayer=eventMapLayer(params);
  if(storyPinsDefault || (typeof atlasHandheld!=='undefined' && atlasHandheld.matches && !params.has('events') && !params.has('map') && params.get('story')!=='0')) eventLayer.toggle();
  let folded=params.get('story')==='0';
  let current, following, progress, detailTicket=0, details;
  const svg=d=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const right=svg('m9 5 7 7-7 7');
  const close='<form method="dialog"><button aria-label="关闭">×</button></form>';
  $('map').insertAdjacentHTML('beforeend',`
    <div id="pin" hidden>
      <svg class="event-leader" aria-hidden="true"><line/></svg>
      <button id="event-callout" type="button" aria-controls="event-card">
        <b></b><small></small>${right}
      </button>
    </div>`);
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
  query.oninput=()=>{
    showEntries();
    if(!eraStrip.hidden) eraButtons.get(selectedEra)?.scrollIntoView({inline:'nearest',block:'nearest'});
  };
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
    Object.assign(view,{lon,lat});
    if (force && !narrowLayout.matches) view.zoom=Math.max(1.65,view.zoom);
    hideTooltip();
    scheduleMap();
  }
  async function visit(entry,locate=false) {
    if(!entry) return;
    const ok=await jumpTo(entry.event.year,entry);
    if(!ok || current!==entry) return;
    if(folded) setFolded(false);
    if(!atlasHandheld.matches && panel.dataset.tab!=='story') globalThis.mobileAtlas?.showSheet('story');
    resetStoryScroll();
    if(locate || eventLayer.enabled) position(locate);
    if(narrowLayout.matches && $('map').getBoundingClientRect().bottom<110)
      $('map').scrollIntoView({block:'start'});
  }
  let noticeTimer;
  function notify(message,action,run) {
    clearTimeout(noticeTimer);
    notice.hidden=!message;
    notice.replaceChildren();
    if(message) notice.append(create('span','',message));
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
    // The red label describes this event, never an inferred owner of the
    // surrounding territory. A contemporary caption can differ from year-end.
    const site = event.place[0]+' · '+(event.siteLabel || shortYear(event.year));
    callout.querySelector('b').textContent=event.title;
    callout.querySelector('small').textContent=site;
    callout.setAttribute('aria-label','查看事件，'+event.title+'，'+site+'，'+event.mapPlace);
  }
  if(typeof atlasHandheld!=='undefined') atlasHandheld.addEventListener('change',updateLayer);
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
    const size=view.width>570 ? 21 : view.zoom>1.25 ? 19 : 15;
    const names=state.activeFeatures.filter(f=>f.role>0 && f.anchor).map(f=>{
      const [cx,cy]=project(...labelAnchor(f));
      const width=polityLabel(f,view.width>570).length*size+4;
      return {x:cx-width/2,y:cy-size/2-1,width,height:size+3,weight:f.lineage || f.role===2 ? 2 : 1};
    });
    const fits=([l,t])=>reserve(l-2,t-2,w+4,h+4);
    // Reserve the label before polity text is painted. The geographic point
    // stays fixed, including near the edge of a narrow phone.
    const cost=([l,t])=>names.reduce((n,box)=>n+(overlaps([box],l-2,t-2,w+4,h+4) ? box.weight : 0),0);
    const fit=positions.map(pos=>({pos,n:cost(pos)})).sort((a,b)=>a.n-b.n)
      .find(({pos})=>fits(pos))?.pos;
    pin.classList.toggle('point-only',!fit);
    if(!fit) return;
    const [l,t]=fit;
    pin.classList.toggle('above',t<y-h && Math.abs(l+w/2-x)<2);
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
        item.prepend(swatch(displayPolityColor(f)));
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
    const context=$('event-context');
    context.hidden=true;
    context.firstElementChild.textContent='';
    context.lastElementChild.textContent='';
    $('event-sources').disabled=true;
    $('event-cause').textContent='正在加载事件…';
    $('event-outcome').hidden=$('outcome-label').hidden=$('retry-story').hidden=true;
    const local=openingStories.find(e=>e.year===entry.event.year && e.title===entry.event.title);
    (local ? Promise.resolve(local) : storyDetails(entry,loadAtlasJSON)).then(data=>{
      if(ticket!==detailTicket) return;
      details=data;
      if(data.siteNote && entry.event.siteLabel) {
        context.firstElementChild.textContent=entry.event.place[0]+' · '+entry.event.siteLabel;
        context.lastElementChild.textContent=data.siteNote;
        context.hidden=false;
      }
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
    globalThis.mobileSummary?.();
    ++detailTicket;
    renderNearby();
    card.hidden=!current || folded;
    fold.hidden=!current;
    root.classList.toggle('has-event',Boolean(current));
    root.classList.toggle('open',!card.hidden);
    menu.setAttribute('aria-label',current?'事件目录，'+current.chapter.title:'政权更替目录');
    if(!current) {
      $('chapter-name').textContent='政权更替目录';
      $('chapter-count').textContent=calendar.entries.length+' 个事件';
    }
    updateLayer();
    renderKey();
    $('event-live').textContent='';
    if(!current) return;
    const {event,chapter}=current;
    fold.setAttribute('aria-expanded',String(!folded));
    fold.setAttribute('aria-label',folded?'展开事件，'+event.title:'收起事件');
    fold.firstElementChild.textContent=folded ? event.title : '收起';
    following=calendar.byChapter.get(chapter.id)[current.index+1];
    const when=exact() ? '' : '回看 ';
    showStoryHeading(event,chapter.title,current.index,chapter.events.length,
      eraName(event.year,ranges[sliceIndexFor(event.year)].dynasty),when+fullYear(event.year),
      following && [following.event.year,following.event.title]);
    if(folded) return;
    const simultaneous=calendar.sameYear(state.year).length;
    $('other-events').hidden=!exact() || simultaneous<2;
    $('other-events').textContent='同年 '+simultaneous+' 事 ›';
    fillDetails(current);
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
    if(current!==before) resetStoryScroll();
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
    if(!atlasHandheld.matches) globalThis.mobileAtlas?.showSheet('story',false);
    card.focus({preventScroll:true});
    root.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
  $('event-directory').onclick=menu.onclick=()=>showDirectory();
  $('other-events').onclick=()=>showDirectory(shortYear(state.year));
  fold.onclick=()=>{
    setFolded(!folded);
    if(folded && !atlasHandheld.matches) globalThis.mobileAtlas?.showSheet('legend');
  };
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
    $('period-note').textContent='红标说明事件当时的地点和局势。城市归属按年末记录，底色概括'+yearRange(range.from,range.to)+'的区域形势。同年多次易手时，以事件先后为准。';
    $('note-links').replaceChildren(...details.sources.map(([label,url])=>{
      if(!url) return create('span','book-citation',label);
      const a=create('a','',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
    }));
    $('story-notes').showModal();
  };
  $('open-sources').addEventListener('click',stopPlaying);
  window.chronicle={
    onYear,markPlace,labelAnchor,legendTitle,visit,search:calendar.search,
    summary:()=>({event:current?.event,count:calendar.sameYear(state.year).length}),
    expand:()=>{if(folded)setFolded(false);},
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
  root.hidden=false;
  onYear(state.year,initialEntry);
  updateStepButtons();
  updatePlayButton(state.timer!==null);
  if(!linkedYear && saved && yearRequest===initialYearRequest && state.timer===null) {
    jumpTo(saved.event.year,saved);
  } else if(initialEntry && initialChange) {
    initialChange.then(ok=>{
      if(ok && yearRequest===initialYearRequest && state.year===initialEntry.event.year) {
        onYear(state.year,initialEntry);
        updateStepButtons();
      }
    });
  }
  performance.mark?.('atlas-events-ready');
  document.removeEventListener('click',queueStoryClick,true);
  if($('tools-status').textContent==='正在载入事件目录…') $('tools-status').textContent='';
  if(pendingStoryButton) {
    pendingStoryButton.removeAttribute('aria-busy');
    pendingStoryButton.click();
  }
  if(typeof pendingAdvance==='function') {
    pendingAdvance();
    pendingAdvance=null;
  }
})();
