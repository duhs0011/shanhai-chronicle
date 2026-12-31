// The mobile surface shares the desktop timeline, map and story controllers.
function syncMobileDate(year) {
  const era=eraName(year,ranges[sliceIndexFor(year)].dynasty);
  $('m-legend-date').textContent = shortYear(year)+' · '+era;
  if (!atlasHandheld.matches) return;
  const field = $('m-year');
  field.innerHTML = (year < 0 ? '<small>前</small>' : '') + Math.abs(year) + '<small>年</small>';
  field.setAttribute('aria-label',shortYear(year)+'，跳到指定年份');
  $('m-era').firstElementChild.textContent = era;
  globalThis.syncAtlasRuler?.(year);
}

function mobileSummary() {
  if (!atlasHandheld.matches) return;
  const {event,count} = window.chronicle?.summary() || {event:activeOpeningStory};
  const title = $('m-read').querySelector('b');
  const same = event && event.year === state.year;
  title.textContent = event ? event.title : '政权图例';
  $('m-read').classList.toggle('replay',Boolean(event && !same));
  $('m-read').classList.toggle('long-event',Boolean(event && (event.title.length>7 ||
    (count>1 && event.title.length+event.place[0].length>8))));
  $('m-place').textContent = event ? (same ? event.place[0] : '回看 ' + shortYear(event.year)) : $('slice-range').textContent;
  $('m-same').hidden = !(count > 1);
  $('m-same').textContent = count > 1 ? '同年 ' + count + ' 件' : '';
  $('m-read').dataset.panel = event ? 'story' : 'legend';
  $('m-read').setAttribute('aria-label',event ? (same ? '查看' : '回看')+shortYear(event.year)+'，'+event.title+'，'+event.place[0] : '政权图例');
}

// The same tabs occupy the desktop sidebar and the mobile drawer.
function initMobileAtlas() {
  const body = document.body, panel = $('atlas-panel');
  const more = $('m-more'), menu = $('m-menu'), layers = $('m-layers');
  const dialog = $('m-jump'), head = $('m-sheet-head');
  const bar = panel.querySelector('.m-sheet-bar');
  const tabs = [...$('m-tabs').querySelectorAll('[role=tab]')];
  for (const tab of tabs) {
    const content=$(tab.getAttribute('aria-controls'));
    content.setAttribute('role','tabpanel');
    content.setAttribute('aria-labelledby',tab.id);
  }
  $('heritage-panel').hidden=false;
  const grip = $('m-grip');
  const expanded = () => panel.classList.contains('m-expanded');
  const catalogueVisible = () => panel.dataset.tab==='heritage' && (!atlasHandheld.matches || expanded());
  let returnTo;
  function closeSheet() {
    if (!expanded()) return;
    panel.classList.remove('m-expanded');
    grip.setAttribute('aria-expanded','false');
    if (panel.contains(document.activeElement)) returnTo?.focus({preventScroll:true});
    returnTo = null;
  }
  function popover(which) {
    const before = !menu.hidden;
    menu.hidden = which !== more;
    more.setAttribute('aria-expanded',String(!menu.hidden));
    if (which || before) scheduleMap();
    return before;
  }
  function selectTab(tab) {
    panel.dataset.tab=tab;
    for (const item of tabs) {
      const selected=item.dataset.show===tab;
      item.setAttribute('aria-selected',String(selected));
      item.tabIndex=selected?0:-1;
    }
    panel.scrollTop=0;
  }
  function showSheet(tab = $('m-read').dataset.panel, focus=true) {
    const active=tabs.find(item=>item.dataset.show===tab);
    if (!active) return;
    stopPlaying();
    popover();
    if (tab==='story') {
      if (!window.chronicle && $('chronicle').hidden) loadDirectory();
      window.chronicle?.expand();
    }
    if (atlasHandheld.matches) {
      if (!expanded()) returnTo = menu.contains(document.activeElement) ? more : document.activeElement;
      panel.classList.add('m-expanded');
      grip.setAttribute('aria-expanded','true');
    }
    selectTab(tab);
    if (tab==='heritage') openCatalogue();
    if (focus) active.focus({preventScroll:true});
    fitKeyboard();
  }
  $('m-tabs').addEventListener('keydown',e=>{
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    const visible=tabs.filter(item=>!item.hidden);
    const index=visible.indexOf(e.target);
    if (index<0) return;
    let next;
    switch (e.key) {
      case 'ArrowLeft': next=(index+visible.length-1)%visible.length; break;
      case 'ArrowRight': next=(index+1)%visible.length; break;
      case 'Home': next=0; break;
      case 'End': next=visible.length-1; break;
      default: return;
    }
    e.preventDefault();
    showSheet(visible[next].dataset.show);
  });
  function immersive(enabled) {
    closeSheet();
    popover();
    body.classList.toggle('m-immersive',enabled);
    resizeMap();
    scheduleMap();
  }
  window.mobileAtlas = {
    showSheet, closeSheet, catalogueVisible,
    blank() {
      if (popover()) return;
      if (expanded()) closeSheet();
      else immersive(!body.classList.contains('m-immersive'));
    }
  };
  $('m-fit').onclick=resetView;
  more.onclick=()=>popover(menu.hidden?more:null);
  layers.onclick=()=>openPicker('layers');
  $('m-directory').onclick=()=>$('event-directory').click();
  $('m-immersive').onclick=()=>immersive(true);
  $('m-read').onclick=grip.onclick=()=>showSheet();
  $('m-same').onclick=()=>$('other-events').click();
  $('m-close').onclick=closeSheet;
  for (const entry of document.querySelectorAll('[data-show]')) entry.onclick=()=>showSheet(entry.dataset.show);
  for (const entry of menu.querySelectorAll('[data-use]')) entry.onclick=()=>{
    if (!entry.closest('#m-zoom')) popover();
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
    if (!target.closest('#m-stack,#m-menu,#m-more,#map-controls,#map-canvas')) popover();
    if (expanded() && target.closest('#map') && !target.closest('#event-callout,#heritage-peek,#map-canvas,#m-menu [data-show],#m-transition')) closeSheet();
  });
  document.addEventListener('keydown',e=>{
    if (e.key!=='Escape' || !atlasHandheld.matches || document.querySelector('dialog[open]') || !$('heritage-category-menu').hidden) return;
    if (popover()) return;
    if (expanded()) closeSheet();
    else if (body.classList.contains('m-immersive')) immersive(false);
  });
  const catalogueTools=$('m-catalogue-tools'), catalogueRetry=$('m-catalogue-retry');
  let catalogueTimer, layerTimer, toolsFailed=false;
  function catalogueUnavailable() {
    $('heritage-count').textContent='国保名录暂时无法加载，请重试。';
    catalogueRetry.hidden=false;
  }
  function openCatalogue() {
    clearTimeout(catalogueTimer);
    catalogueRetry.hidden=true;
    if (heritage?.openCatalogue) {
      catalogueTools.hidden=false;
      heritage.openCatalogue();
      return;
    }
    // The drawer can open before the deferred map tools have finished loading.
    $('heritage-count').textContent='正在载入国保名录…';
    catalogueTimer=setTimeout(catalogueUnavailable,12000);
    loadMapTools();
  }
  window.mobileAtlas.toolsReady=()=>{
    clearTimeout(catalogueTimer);
    clearTimeout(layerTimer);
    toolsFailed=!heritage;
    if (dialog.open && dialog.dataset.mode==='layers') syncCategories();
    if (!catalogueVisible()) return;
    if (heritage?.openCatalogue) openCatalogue();
    else catalogueUnavailable();
  };
  catalogueRetry.onclick=()=>{
    if (toolsLoading && !heritage?.openCatalogue) location.reload();
    else openCatalogue();
  };
  for (const id of ['heritage-detail','heritage-nearby']) {
    const section=$(id);
    new MutationObserver(()=>{
      if (section.hidden) return;
      if (!catalogueVisible()) showSheet('heritage',atlasHandheld.matches);
      else panel.scrollTop=0;
    }).observe(section,{attributes:true,attributeFilter:['hidden']});
  }

  // Pull the handle up to read, or pull the sticky title bar down to dismiss.
  for(const el of [grip,$('m-summary'),bar,head]) {
    let origin, ignoreClick = false;
    el.addEventListener('pointerdown',e=>{
      ignoreClick=false;
      if (!atlasHandheld.matches || !e.isPrimary || e.button!==0) return;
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
      if (el===head) { if (delta>24) dismissPicker(); }
      else if (el===bar) { if (delta>24) closeSheet(); }
      else if (delta< -24) showSheet();
    });
    el.addEventListener('pointercancel',()=>{origin=null;});
    el.addEventListener('click',e=>{
      if (ignoreClick && e.detail!==0) {e.preventDefault();e.stopImmediatePropagation();ignoreClick=false;}
    },true);
  }

  // Keep the original map toggles and period buttons, including their async states.
  const layerList=$('m-layer-list'), toggles=$('map-controls').querySelector('.map-layers');
  const categoryMenu=$('heritage-category-menu'), categories=$('m-categories');
  const categoryButton=$('m-heritage'), categoryControl=$('heritage-layer-control');
  const categoryChoice=$('m-category-choice');
  function syncCategories() {
    const options=[...categoryMenu.querySelectorAll('button')];
    if (categories.children.length!==options.length) {
      categories.replaceChildren(...options.map(option=>{
        const button=create('button','',option.dataset.heritageCategory==='' ? '不显示国保文物' : option.textContent);
        button.type='button';
        button.onclick=()=>{
          option.click();
          syncCategories();
        };
        return button;
      }));
    }
    const selected=heritage?.categories ?? [];
    let current=selected.length>1 ? '已选 '+selected.length+' 类' : '未显示';
    options.forEach((option,i)=>{
      const button=categories.children[i];
      if (option.dataset.heritageCategory==='all') {
        button.disabled=selected.length===6;
        button.textContent=button.disabled ? '已全选' : '全选';
      } else if (option.dataset.heritageCategory==='') button.disabled=!selected.length;
      else {
        const checked=option.getAttribute('aria-checked')==='true';
        button.setAttribute('aria-pressed',String(checked));
        if (checked && selected.length===1) current=option.textContent;
      }
    });
    const busy=categoryControl.hasAttribute('aria-busy') || (!heritage && !toolsFailed && !categories.hidden);
    const failed=toolsFailed || (!busy && heritage?.enabled && $('heritage-retry')?.hidden===false);
    if (busy) current='加载中…';
    else if (failed) current='加载失败，点此重试';
    categoryButton.dataset.active=String(heritage?.category!=null && !failed);
    categoryChoice.hidden=categories.hidden && heritage?.category==null && !busy && !failed;
    $('m-heritage-state').textContent=current;
  }
  const categoryChanges=new MutationObserver(syncCategories);
  function expandCategories(open) {
    categories.hidden=!open;
    categoryButton.setAttribute('aria-expanded',String(open));
    categoryChoice.setAttribute('aria-expanded',String(open));
    if (open && !heritage) {
      toolsFailed=false;
      clearTimeout(layerTimer);
      layerTimer=setTimeout(()=>{
        if (!heritage) { toolsFailed=true; syncCategories(); }
      },12000);
      loadMapTools();
    }
    syncCategories();
  }
  categoryButton.onclick=()=>expandCategories(categories.hidden);
  categoryChoice.onclick=()=>{
    if (toolsFailed && toolsLoading) location.reload();
    else if (toolsFailed) expandCategories(true);
    else if (heritage?.enabled && $('heritage-retry')?.hidden===false) $('heritage-retry').click();
    else expandCategories(categories.hidden);
  };

  const yearForm=$('m-year-form'), number=$('m-year-input'), hint=$('m-year-error');
  let bce;
  function setSign(before) {
    bce=before;
    $('m-bce').setAttribute('aria-pressed',String(before));
    $('m-ce').setAttribute('aria-pressed',String(!before));
    number.removeAttribute('aria-invalid');
    hint.textContent=before ? fullYear(MIN_YEAR)+'至公元前 1 年' : '公元 1 年至'+fullYear(MAX_YEAR);
  }
  for (const button of [$('m-bce'),$('m-ce')]) button.onclick=()=>{
    setSign(button.id==='m-bce');
    number.focus({preventScroll:true});
    number.select();
  };
  number.oninput=()=>{
    // Also accept pasted dates from the map, such as 前221年.
    const text=number.value.normalize('NFKC').trim();
    const pasted=parseYear(text);
    if(pasted!==null && /[^0-9]/.test(text)) {
      number.value=String(Math.abs(pasted));
      if (/^(公元|前|[-−+])/.test(text)) bce=pasted<0;
    }
    setSign(bce);
  };
  yearForm.onsubmit=e=>{
    e.preventDefault();
    const digits=number.value.normalize('NFKC').trim();
    const year=/^\d{1,4}$/.test(digits) ? parseYear((bce?'-':'')+digits) : null;
    if (year===null) {
      number.setAttribute('aria-invalid','true');
      hint.textContent='请输入 1 至 '+(bce ? -MIN_YEAR : MAX_YEAR)+' 之间的年份';
      number.focus({preventScroll:true});
      number.select();
      return;
    }
    dismissPicker();
    jumpTo(year);
  };
  // iOS leaves the layout viewport unchanged while the keyboard covers it.
  const viewport=window.visualViewport;
  function fitKeyboard() {
    if (!viewport || !atlasHandheld.matches) return;
    const active=dialog.open && dialog.dataset.mode==='year' ? dialog :
      $('event-list')?.open ? $('event-list') :
      expanded() && panel.dataset.tab==='heritage' ? panel : null;
    if(!active) return;
    const overlap=Math.max(0,window.innerHeight-viewport.height-viewport.offsetTop);
    active.classList.toggle('m-short',viewport.height<230 && window.innerHeight-viewport.height>80);
    active.style.setProperty('--viewport-top',viewport.offsetTop+'px');
    active.style.setProperty('--keyboard',overlap+'px');
    active.style.setProperty('--available',viewport.height+'px');
    if(active===panel && document.activeElement===$('heritage-search') && overlap>0) {
      $('heritage-search').scrollIntoView({block:'nearest'});
    }
  }
  viewport?.addEventListener('resize',fitKeyboard);
  viewport?.addEventListener('scroll',fitKeyboard);
  document.addEventListener('focusin',e=>{
    if (e.target===number || e.target.id==='heritage-search' || e.target.closest('#event-list')) fitKeyboard();
  });
  function resetPicker() {
    if (dialog.open) return;
    categoryChanges.disconnect();
    dialog.classList.remove('m-short');
    dialog.style.removeProperty('--keyboard');
    dialog.style.removeProperty('--available');
    if (dialog.contains(toggles)) {
      layerList.prepend(categoryButton);
      $('map-controls').append(toggles);
    }
    if (dialog.contains(periods)) {
      if (narrowLayout.matches) $('city-tools').before(periods);
      else timeline.append(periods);
    }
    layers.setAttribute('aria-expanded','false');
  }
  function dismissPicker() {
    dialog.close();
    resetPicker();
  }
  function openPicker(type) {
    if (dialog.open) return;
    resetPicker();
    stopPlaying();
    popover();
    closeSheet();
    dialog.dataset.mode=type;
    $('m-jump-title').textContent={year:'跳转年份',era:'选择朝代',layers:'地图图层'}[type];
    $('m-dismiss').textContent=type==='layers'?'完成':'取消';
    yearForm.hidden=type!=='year';
    layerList.hidden=type!=='layers';
    if(type==='layers') {
      layers.setAttribute('aria-expanded','true');
      layerList.prepend(toggles);
      toggles.append(categoryButton);
      expandCategories(false);
      categoryChanges.observe(categoryMenu,{childList:true,subtree:true,attributeFilter:['aria-checked']});
      categoryChanges.observe(categoryControl,{attributes:true,attributeFilter:['aria-busy','data-active']});
    } else if(type==='era') {
      for(const [period,button] of periodButtons) button.dataset.year=shortYear(period.sample);
      $('m-options').append(periods);
    } else {
      const year=yearFor(+slider.value);
      number.value=String(Math.abs(year));
      setSign(year<0);
    }
    dialog.showModal();
    $('m-options').scrollTop=0;
    if(type==='year') {number.focus({preventScroll:true});number.select();}
    if(type==='era') currentPeriodButton().focus();
  }
  $('m-year').onclick=()=>openPicker('year');
  $('m-era').onclick=()=>openPicker('era');
  $('m-dismiss').onclick=dismissPicker;
  periods.addEventListener('click',e=>{if(dialog.contains(periods) && e.target.closest('button')) dismissPicker();});
  dialog.addEventListener('close',resetPicker);
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog) return;
    const box=dialog.getBoundingClientRect();
    if(e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) dismissPicker();
  });
  initAtlasRuler();
  initMobileLookup();
  function refresh() {
    if(dialog.open) dismissPicker();
    popover();
    closeSheet();
    body.classList.remove('m-immersive');
    if (catalogueVisible()) openCatalogue();
    fitKeyboard();
    syncMobileDate(yearFor(+slider.value));
    mobileSummary();
    renderLegend();
    resizeMap();
    scheduleMap();
  }
  // A shared folded event starts on the legend without expanding it or changing playback.
  if (storyLink.get('story')==='0' && !atlasHandheld.matches) selectTab('legend');
  atlasHandheld.addEventListener('change',refresh);
  mapOverlays.push($('m-head'),more,$('m-stack'),menu,$('city-summary'),$('event-notice'));
  const overlayResize=new ResizeObserver(()=>scheduleMap());
  for(const id of ['city-summary','event-notice','map-prompts']) overlayResize.observe($(id));
  refresh();
  // An embedded or cached catalogue can finish restoring the linked monument
  // before the observer above starts watching for a selection.
  if (!$('heritage-detail').hidden) showSheet('heritage',atlasHandheld.matches);
}
initMobileAtlas();
