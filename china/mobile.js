// The mobile surface shares the desktop timeline, map and story controllers.
function syncMobileDate(year) {
  if (!atlasHandheld.matches) return;
  const field = $('m-year');
  field.innerHTML = (year < 0 ? '<small>前</small>' : '') + Math.abs(year) + '<small>年</small>';
  field.setAttribute('aria-label',shortYear(year)+'，跳到指定年份');
  $('m-era').firstElementChild.textContent = eraName(year,ranges[sliceIndexFor(year)].dynasty);
  globalThis.syncAtlasRuler?.(year);
}

function mobileSummary() {
  if (!atlasHandheld.matches) return;
  const {event,count} = window.chronicle?.summary() || {event:activeOpeningStory};
  const title = $('m-read').querySelector('b');
  const same = event && event.year === state.year;
  title.textContent = event ? event.title : '政权图例';
  $('m-place').textContent = event ? (same ? event.place[0] : '回看 ' + shortYear(event.year)) : $('slice-range').textContent;
  $('m-same').firstElementChild.textContent = count > 1 ? '同年 ' + count + ' 件' : '展开';
  $('m-same').setAttribute('aria-label',count>1?'查看同年 '+count+' 件事件':'展开详情');
  $('m-same').dataset.list = String(count>1);
  $('m-read').dataset.panel = event ? 'story' : 'legend';
}

// A drawer overlays the map without changing its scale or geographic centre.
function initMobileAtlas() {
  const body = document.body, panel = $('atlas-panel');
  const more = $('m-more'), menu = $('m-menu'), layers = $('m-layers'), controls = $('map-controls');
  const bar = panel.querySelector('.m-sheet-bar');
  const grip = $('m-grip');
  const expanded = () => panel.classList.contains('m-expanded');
  let returnTo;
  function closeSheet() {
    if (!expanded()) return;
    panel.classList.remove('m-expanded');
    grip.setAttribute('aria-expanded','false');
    if (panel.contains(document.activeElement)) returnTo?.focus({preventScroll:true});
    returnTo = null;
  }
  function popover(which) {
    const before = !menu.hidden || controls.classList.contains('m-open');
    menu.hidden = which !== more;
    more.setAttribute('aria-expanded',String(!menu.hidden));
    controls.classList.toggle('m-open',which===layers);
    layers.setAttribute('aria-expanded',String(which===layers));
    if (which || before) scheduleMap();
    return before;
  }
  function showSheet(tab = $('m-read').dataset.panel) {
    if (!atlasHandheld.matches) return;
    if (tab==='heritage' && $('heritage-panel').hidden) return;
    stopPlaying();
    popover();
    if (tab==='story') {
      if (!window.chronicle && $('chronicle').hidden) { $('event-directory').click(); return; }
      window.chronicle?.expand();
    }
    if (!expanded()) returnTo = document.activeElement;
    panel.dataset.tab=tab;
    panel.classList.add('m-expanded');
    grip.setAttribute('aria-expanded','true');
    for (const item of bar.querySelectorAll('[data-show]')) item.setAttribute('aria-pressed',String(item.dataset.show===tab));
    panel.scrollTop=0;
    $('m-close').focus({preventScroll:true});
  }
  function immersive(enabled) {
    closeSheet();
    popover();
    body.classList.toggle('m-immersive',enabled);
    if (enabled) canvas.focus({preventScroll:true});
    resizeMap();
    scheduleMap();
  }
  window.mobileAtlas = {
    showSheet, closeSheet,
    blank() {
      if (popover()) return;
      if (expanded()) closeSheet();
      else immersive(!body.classList.contains('m-immersive'));
    }
  };
  function fitLabel() {
    const full = view.zoom===1 && view.lon===105.5 && view.lat===35.7;
    const fit = $('m-fit');
    const label = full ? '复位' : '全图';
    if (fit.lastElementChild.textContent!==label) {
      fit.lastElementChild.textContent=label;
      fit.setAttribute('aria-label',full?'恢复初始视野':'显示全图');
    }
  }
  window.mobileAtlas.fitLabel=fitLabel;
  $('m-fit').onclick=()=>{
    if (view.zoom===1 && view.lon===105.5 && view.lat===35.7) resetView();
    else { Object.assign(view,{lon:105.5,lat:35.7,zoom:1}); hideTooltip(); scheduleMap(); }
  };
  more.onclick=()=>popover(menu.hidden?more:null);
  layers.onclick=()=>popover(controls.classList.contains('m-open')?null:layers);
  $('m-directory').onclick=()=>$('event-directory').click();
  $('m-immersive').onclick=()=>immersive(true);
  $('m-read').onclick=grip.onclick=()=>showSheet();
  $('m-same').onclick=()=>{
    if ($('m-same').dataset.list==='true') $('other-events').click();
    else showSheet();
  };
  $('m-close').onclick=closeSheet;
  for (const entry of document.querySelectorAll('[data-show]')) entry.onclick=()=>showSheet(entry.dataset.show);
  for (const entry of menu.querySelectorAll('[data-use]')) entry.onclick=()=>{
    popover();
    $(entry.dataset.use).click();
  };
  document.addEventListener('click',e=>{
    if (!atlasHandheld.matches) return;
    const target = e.target;
    if (target.closest('#heritage-peek')) showSheet('heritage');
    if (target.closest('#legend .legend-button,#period-dialog .compare-row,#event-place,#heritage-jump,#heritage-events button')) closeSheet();
    if (target.closest('#event-callout')) showSheet('story');
    if (target.closest('#event-fold') && $('event-card').hidden) closeSheet();
    if (target.closest('.chapter-row')) closeSheet();
    if (target.closest('#heritage-category-menu button')) popover();
    if (!target.closest('#m-stack,#m-menu,#m-more,#map-controls,#heritage-category-menu,#map-canvas')) popover();
    if (expanded() && target.closest('#map') && !target.closest('#event-callout,#heritage-peek,#map-canvas,#m-menu [data-show]')) closeSheet();
  });
  document.addEventListener('keydown',e=>{
    if (e.key!=='Escape' || !atlasHandheld.matches || document.querySelector('dialog[open]') || !$('heritage-category-menu').hidden) return;
    if (popover()) return;
    if (expanded()) closeSheet();
    else if (body.classList.contains('m-immersive')) immersive(false);
  });
  const heritagePanel=$('heritage-panel');
  const heritageState=()=>{
    for(const b of document.querySelectorAll('[data-show="heritage"]')) b.hidden=heritagePanel.hidden;
    if(heritagePanel.hidden && panel.dataset.tab==='heritage') closeSheet();
  };
  new MutationObserver(heritageState).observe(heritagePanel,{attributes:true,attributeFilter:['hidden']});
  for (const id of ['heritage-detail','heritage-nearby']) {
    const section=$(id);
    new MutationObserver(()=>{
      if (!section.hidden) showSheet('heritage');
    }).observe(section,{attributes:true,attributeFilter:['hidden']});
  }
  heritageState();

  // Pull the handle up to read, or pull the sticky title bar down to dismiss.
  for(const el of [grip,$('m-summary'),bar]) {
    let origin, ignoreClick = false;
    el.addEventListener('pointerdown',e=>{
      ignoreClick=false;
      if (!e.isPrimary || e.button!==0) return;
      origin={x:e.clientX,y:e.clientY,id:e.pointerId};
    });
    el.addEventListener('pointermove',e=>{
      if (e.pointerId!==origin?.id) return;
      const dy=e.clientY-origin.y;
      if(Math.abs(dy)<8 || Math.abs(dy)<Math.abs(e.clientX-origin.x)) return;
      el.setPointerCapture(e.pointerId);
      ignoreClick=true;
    });
    el.addEventListener('pointerup',e=>{
      if (e.pointerId!==origin?.id) return;
      const delta=e.clientY-origin.y;
      origin=null;
      if (!ignoreClick) return;
      if (el===bar && delta>24) closeSheet();
      else if (el!==bar && delta< -24) showSheet();
    });
    el.addEventListener('pointercancel',()=>{origin=null;});
    el.addEventListener('click',e=>{
      if (ignoreClick && e.detail!==0) {e.preventDefault();e.stopImmediatePropagation();ignoreClick=false;}
    },true);
  }

  const dialog=$('m-jump'), form=$('year-form');
  const originalFormParent=form.parentElement;
  function openJump(type) {
    stopPlaying();
    popover();
    dialog.append(form,periods);
    yearInput.value=state.year<0?'前'+Math.abs(state.year):String(state.year);
    yearInput.removeAttribute('aria-invalid');
    $('year-error').hidden=true;
    dialog.showModal();
    if(type==='year') {yearInput.focus();yearInput.select();}
    else currentPeriodButton().focus({preventScroll:true});
  }
  $('m-year').onclick=()=>openJump('year');
  $('m-era').onclick=()=>openJump('era');
  form.addEventListener('submit',()=>{if(dialog.open && $('year-error').hidden) dialog.close();});
  periods.addEventListener('click',e=>{if(dialog.open && e.target.closest('button')) dialog.close();});
  dialog.addEventListener('close',()=>{
    originalFormParent.append(form);
    if(narrowLayout.matches) $('city-tools').before(periods);
    else timeline.append(periods);
    orderPageSections();
  });
  initAtlasRuler();
  initMobileLookup();
  function refresh() {
    if(dialog.open) dialog.close();
    popover();
    closeSheet();
    body.classList.remove('m-immersive');
    syncMobileDate(yearFor(+slider.value));
    mobileSummary();
    fitLabel();
    renderLegend();
    resizeMap();
    scheduleMap();
  }
  atlasHandheld.addEventListener('change',()=>{
    const untouched=[view.lon,view.lat,view.zoom].every((n,i)=>n===initialView[i]);
    initialView.splice(0,3,...atlasStartView());
    if(untouched) resetView();
    refresh();
  });
  mapOverlays.push($('m-head'),more,$('m-stack'),$('m-directory'),menu,$('city-summary'));
  new ResizeObserver(()=>scheduleMap()).observe($('city-summary'));
  refresh();
}
initMobileAtlas();
