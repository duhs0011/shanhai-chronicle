(() => {
  'use strict';
  const cnYear = n => Math.max(-403, Math.min(1945,n));
  const caption = n => (n < 0 ? '公元前 ' : '公元 ') + Math.abs(n) + ' 年';

  // An item index in a world snapshot identifies a different state in another year.
  // Only carry selections whose meaning survives the date change.
  function transfer(page, year, saved = '') {
    if (!Number.isInteger(year) || !year || year < -3000 || year > 1945) throw RangeError('无效年份');
    const p = new URLSearchParams(saved);
    const y = page === 'china' ? cnYear(year) : year;
    if (Number(p.get('year')) !== y) {
      if (page === 'china') {
        for (const key of ['step','chapter']) p.delete(key);
      } else if (!p.get('item')?.startsWith('city,')) {
        p.delete('item');
        p.delete('solo');
      }
    }
    p.set('year',y);
    p.delete('returnYear');
    if (year !== y) p.set('returnYear',year);
    return p.toString();
  }
  function previous(p) {
    const y = Number(p.get('returnYear'));
    return Number.isInteger(y) && y >= -3000 && y <= 1945 &&
      cnYear(y) !== y && cnYear(y) === Number(p.get('year')) ? y : null;
  }
  if (typeof document === 'undefined') {
    module.exports = {transfer,previous};
    return;
  }

  const page = document.body.dataset.atlas;
  const china = page === 'china';
  // The downloadable Chinese story edition has no sibling world page.
  if (document.body.hasAttribute('data-offline')) return;
  const other = china ? 'world' : 'china';
  const name = china ? '世界地图' : '中国地图';
  const start = new URLSearchParams(location.hash.slice(1) || location.search.slice(1));
  const readYear = () => china ? (yearPending ? targetYear : state.year) : S.year;
  const nav = () => document.querySelectorAll('a[data-atlas-link]');
  let back = china ? previous(start) : null;
  const key = 'shanhai.atlas.v1.';
  function read(kind) {
    try {return sessionStorage.getItem(key+kind) || ''} catch {return ''}
  }
  function remember() {
    let snapshot;
    if (china) {
      const raw = mapSharing && !mapSharing.restoring ? mapSharing.snapshot() : start.toString();
      const p = new URLSearchParams(transfer(page,readYear(),raw));
      const panel = document.getElementById('atlas-panel');
      if ((!atlasHandheld.matches || panel.classList.contains('m-expanded')) && panel.dataset.tab) {
        p.set('panel',panel.dataset.tab);
      } else p.delete('panel');
      snapshot = p.toString();
    } else snapshot = new URL(address()).hash.slice(1);
    try {sessionStorage.setItem(key+page, snapshot)} catch {}
  }
  function update() {
    const y = readYear();
    if (back && y !== cnYear(back)) {
      back = null;
      document.getElementById('range-tip')?.remove();
    }
    const to = back || y;
    const next = transfer(other,to,read(other));
    const href = '../'+other+'/#'+next;
    for (const a of nav()) {
      const active = a.dataset.atlasLink === page;
      a.setAttribute('href',active ? location.href : href);
      a.title = active ? '当前地图 · '+caption(y) : (back ? '返回' : '查看')+name+' · '+caption(+new URLSearchParams(next).get('year'));
    }
    if (!china) {
      const credit = document.getElementById('credit');
      credit.classList.toggle('is-reference',S.sy !== S.year);
      credit.title = S.sy === S.year ? '地图说明' : '已选 '+caption(y)+'，地图采用最接近的 '+caption(S.sy)+' 图幅';
    }
  }
  function handle(e) {
    const a = e.target.closest?.('a[data-atlas-link]');
    if (!a) return;
    if (a.dataset.atlasLink === page) {
      if (e.type === 'click') e.preventDefault();
      return;
    }
    if (e.type === 'click' || e.type === 'auxclick') {
      if (china) stopPlaying(); else stop();
      remember();
    }
    update();
  }
  for (const event of ['click','auxclick','focusin','pointerdown','contextmenu']) {
    document.addEventListener(event,handle,true);
  }
  new MutationObserver(update).observe(document.getElementById(china ? 'active-year' : 'date'),
    {childList:true,characterData:true,subtree:true});
  addEventListener('pageshow',update);
  if (china) {
    const search = document.getElementById('atlas-search');
    search.onclick = () => document.getElementById('m-search').click();
    document.addEventListener('keydown',e => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'k' ||
          document.querySelector('dialog[open]') || e.defaultPrevented) return;
      e.preventDefault();
      search.click();
    });
    const tab = start.get('panel');
    if (['story','legend','heritage'].includes(tab) && (tab !== 'story' || atlasHandheld.matches)) {
      const restore = () => mapSharing?.ready.then(() => {
        if (Number(start.get('year')) === readYear()) window.mobileAtlas?.showSheet(tab,false);
      });
      if (mapSharing) restore();
      else document.querySelector('script[src*="map-tools.js"]')?.addEventListener('load',restore,{once:true});
    }
    if (back) {
      const tip = document.createElement('div');
      tip.id = 'range-tip';
      tip.setAttribute('role','status');
      tip.textContent = caption(back)+' 超出中国篇范围，已显示'+caption(cnYear(back))+'。切回世界篇可返回原年份。';
      document.body.append(tip);
      setTimeout(()=>tip.remove(),6500);
    }
  }
  update();
})();
