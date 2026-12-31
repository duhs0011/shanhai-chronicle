'use strict';

// Keep the map in the fragment so shared views reuse the same cached document.
function createMapSharing(startup = {}) {
  const button = $('share-map');
  const status = $('share-status');
  let noticeTimer, writeTimer, restoring = true;

  function notice(message) {
    clearTimeout(noticeTimer);
    status.textContent = message;
    noticeTimer = setTimeout(() => { status.textContent = ''; },3200);
  }

  function snapshot() {
    const params = new URLSearchParams({year:String(state.year)});
    if (globalThis.chronicle) globalThis.chronicle.appendSelection(params);
    else if (typeof storyLink !== 'undefined') {
      // The map tools can finish before the streamed event index. Keep a shared
      // same-year selection intact, unless the visitor already moved elsewhere.
      if (storyLink.get('story')==='0') params.set('story','0');
      if (storyLink.get('events')==='1' || storyPinsDefault) params.set('events','1');
      if (Number(storyLink.get('year'))===state.year && /^[\w-]+$/.test(storyLink.get('chapter') || '') &&
          /^[1-9]\d*$/.test(storyLink.get('step'))) {
        params.set('chapter',storyLink.get('chapter'));
        params.set('step',storyLink.get('step'));
      }
    }
    if (state.selectedCity) {
      params.set('city',state.selectedCity.name);
      if (state.cityMode) params.set('mode','changes');
    }
    if (!state.showCities) params.set('modern','0');
    if (!state.showModernBoundaries) params.set('boundaries','0');
    if (state.showHistoricalCities) params.set('history','1');
    if (state.highlighted) params.set('focus',state.highlighted);
    if (heritage?.category != null) {
      params.set('category',String(heritage.category));
      if (heritage.selected) params.set('site',heritage.selected.nationalId);
    } else if (heritage?.catalogueCategory != null) params.set('catalogue',String(heritage.catalogueCategory));
    const coords = [view.lon,view.lat,view.zoom].map(number => +number.toFixed(5)).join(',');
    if ((typeof atlasHandheld!=='undefined' && atlasHandheld.matches) || coords !== '105.5,35.7,1' || state.selectedCity) params.set('map',coords);
    return params.toString();
  }

  function write() {
    if (restoring || heritage?.pending) return;
    const hash = '#' + snapshot();
    if (location.hash === hash) return;
    try {
      // The root page uses <base href="./china/"> for assets only.
      history.replaceState(history.state,'',new URL(hash,location.href).href);
    } catch {
      // Some embedded browsers restrict history updates. Sharing still works.
    }
  }
  function sync() {
    if (restoring) return;
    clearTimeout(writeTimer);
    writeTimer = setTimeout(write,250);
  }
  window.addEventListener('pagehide',() => { if (writeTimer) write(); });

  async function restore() {
    const hash = new URLSearchParams(location.hash.slice(1));
    const query = new URLSearchParams(location.search);
    const params = hash.has('year') ? hash : query;
    const rawYear = params.get('year');
    if (!/^-?[1-9]\d{0,3}$/.test(rawYear)) return;
    const year = Number(rawYear);
    if (year < MIN_YEAR || year > MAX_YEAR) return;

    // Apply synchronous selections now. A user pan or city change must always
    // win while remote geometry or the heritage catalogue is being fetched.
    let modeReady;
    const cityName = params.get('city');
    const city = typeof cities !== 'undefined' && cities.find(c => c.name === cityName || c.fullName === cityName);
    if (params.get('modern') === '0') showModernCities(false);
    else if (city) {
      selectModernCity(city);
      if (params.get('mode') === 'changes' && typeof setCityMode === 'function') modeReady = setCityMode(true);
      if (!startup.moved) {
        Object.assign(view,{lon:city.lon,lat:city.lat});
        if (typeof atlasHandheld==='undefined' || !atlasHandheld.matches) view.zoom=2.1;
      }
    }
    if (params.get('boundaries') === '0') $('modern-boundary-toggle').click();
    if (params.get('history') === '1') $('historical-city-toggle').click();

    const category = params.get('category') ?? params.get('catalogue');
    const site = params.get('site');
    const valid = heritage && /^[0-5](?:,[0-5]){0,5}$/.test(category);
    const hasCategory = valid && params.has('category');
    const choices = valid ? [...new Set(category.split(',').map(Number))].sort() : [];
    const detail = valid && heritage.restore(choices.length === 1 ? choices[0] : choices,
      hasCategory && /^\d-\d{4}-\d-\d{3}$/.test(site) ? site : undefined, hasCategory);
    const map = startup.moved ? '' : params.get('map') || '';
    if (/^\d{1,3}(?:\.\d{1,6})?(?:,\d{1,3}(?:\.\d{1,6})?){2}$/.test(map)) {
      const [lon,lat,zoom] = map.split(',').map(Number);
      if (lon >= mapLimits.west && lon <= mapLimits.east && lat >= mapLimits.south && lat <= mapLimits.north &&
          zoom >= .78 && zoom <= (hasCategory ? 64 : 12)) {
        // Older mobile pages automatically put their cropped starting view
        // into the URL. Migrate that preset and keep deliberately shared views.
        const oldPreset = typeof atlasHandheld!=='undefined' && atlasHandheld.matches &&
          lon===112.5 && lat===34.5 && (zoom===2.66 || zoom===1.25 ||
            zoom===+((view.height-78)/Math.max(1,view.width)*1.9).toFixed(5));
        if (!oldPreset) {
          Object.assign(view,{lon,lat,zoom});
          // Old links and links from a different aspect ratio may expose
          // the clipped basemap. Preserve an intentional city lookup.
          if (!city || lon!==city.lon || lat!==city.lat) limitPan();
        }
      }
    }
    scheduleMap();

    const focus = !startup.changedYear && params.get('focus');
    const initialYear = state.year;
    // An incoming URL may have started loading before these tools arrived.
    // Reuse that request. A newer timeline selection always wins.
    const target = startup.changedYear ? Promise.resolve(true) :
      startup.initialChange || (year === initialYear ? Promise.resolve(true) : changeYear(year));
    const [committed,loaded] = await Promise.all([target.then(ok => {
      if (ok && state.year === year && !state.highlighted && focus &&
        state.activeFeatures.concat(state.cityControlMarkers).some(f => f.title === focus)) {
        state.highlighted = focus;
        renderLegend();
        renderPeriodSelection();
        scheduleMap();
      }
      return ok;
    }),detail,modeReady]);
    const yearReady = committed || state.year !== initialYear;
    const detailReady = !valid || loaded || String(hasCategory ? heritage.category : heritage.catalogueCategory) !== choices.join(',');
    if (yearReady && detailReady) {
      // Synchronize successful restores and newer choices. Keep failed links for retry.
      restoring = false;
      sync();
    }
  }

  function manualCopy(url) {
    let dialog = $('share-link-dialog');
    if (!dialog) {
      dialog = create('dialog');
      dialog.id = 'share-link-dialog';
      dialog.setAttribute('aria-labelledby','share-link-title');
      const heading = create('div','dialog-title');
      const title = create('h2','','复制地图链接');
      title.id = 'share-link-title';
      const close = create('button','','×');
      close.type = 'button';
      close.setAttribute('aria-label','关闭');
      close.addEventListener('click',() => dialog.close());
      heading.append(title,close);
      const field = create('input');
      field.type = 'text';
      field.readOnly = true;
      field.setAttribute('aria-label','地图链接');
      field.style.cssText = 'width:100%;min-height:44px;padding:8px;border:1px solid var(--line);border-radius:6px';
      field.addEventListener('click',() => field.select());
      dialog.append(heading,create('p','','请复制下方链接，分享当前年份和地图视野。'),field);
      document.body.append(dialog);
    }
    const field = dialog.querySelector('input');
    field.value = url;
    dialog.showModal();
    field.select();
  }

  button.addEventListener('click',async () => {
    if (restoring || heritage?.pending || (typeof yearPending !== 'undefined' && yearPending)) {
      notice('地图正在加载，请稍后分享');
      return;
    }
    write();
    const url = new URL(location.href);
    url.search = '';
    url.hash = snapshot();
    const title = ['山河纪',shortYear(state.year),state.selectedCity?.name,heritage?.selected?.name].filter(Boolean).join(' · ');
    if (navigator.share) {
      try {
        await navigator.share({title,url:url.href});
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url.href);
      notice('已复制当前地图链接');
    } catch {
      manualCopy(url.href);
    }
  });

  const ready = restore().catch(() => notice('未能完整恢复地图，请刷新重试'))
    .finally(() => { restoring = false; });
  return {sync,ready,snapshot,get restoring() { return restoring; }};
}
