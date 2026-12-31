const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {gzipSync} = require('node:zlib');
const vm = require('node:vm');
const images = JSON.parse(readFileSync(join(__dirname,'../china/heritage-images.json'),'utf8'));

async function click(button) {
  button.click();
  // Wait for the mock loader and its handlers without counting microtasks.
  await new Promise(setImmediate);
}

function harness(loader) {
  const elements = new Map();
  function element(tag, className, textContent) {
    return {
      after(node) { this.nextSibling = node; },
      tag, textContent, value: '', children: [], attributes: {}, dataset: {}, style: {}, listeners: {},
      scrollTop: 0, offsetTop: 0, offsetHeight: 36, clientHeight: 480,
      set id(value) { this._id = value; elements.set(value, this); },
      get id() { return this._id; },
      getBoundingClientRect() { return {left:500, top:370, right:560, bottom:410, width:230, height:310}; },
      querySelector(selector) {
        for (const child of this.children) {
          const match = child.tag === selector ? child : child.querySelector?.(selector);
          if (match) return match;
        }
      },
      click() {return this.listeners.click?.({target:this});},
      append(...nodes) { this.children.push(...nodes); },
      prepend(...nodes) { this.children.unshift(...nodes); },
      replaceChildren(...nodes) { this.children = nodes; },
      setAttribute(name, value) {
        this.attributes[name] = String(value);
        if (name.startsWith('data-')) this.dataset[name.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase())] = String(value);
      },
      hasAttribute(name) {return Object.hasOwn(this.attributes,name);},
      getAttribute(name) {return this.attributes[name] ?? null;},
      removeAttribute(name) { delete this.attributes[name]; },
      addEventListener(name, handler) { this.listeners[name] = handler; },
      classList: {toggle() {}},
      showModal() { this.open = true; }, close() { this.open = false; },
      scrollIntoView() {}, focus() {}
    };
  }
  const get = id => {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  };
  const state = {year:1142};
  get('heritage-panel').hidden = true;
  get('heritage-category-menu').hidden = true;
  get('catalogue-choices').hidden = true;
  const view = {width:1200, height:800, lon:108, lat:35, zoom:1};
  const project = (lon,lat) => [view.width/2+(lon-view.lon)*view.zoom*12,view.height/2-(lat-view.lat)*view.zoom*12];
  const context = vm.createContext({
    async loadAtlasJSON(file,validate) {
      const rows = JSON.parse(readFileSync(join(__dirname,'../china',file),'utf8'));
      validate(rows);
      return rows;
    },
    create:element, $:get, state, view, project, MIN_YEAR:-403, MAX_YEAR:1945,
    document:{documentElement:{clientWidth:1200,clientHeight:800},addEventListener() {}}, window:{addEventListener() {}},
    atlasHandheld:{matches:false, addEventListener() {}}, setTimeout, clearTimeout, AbortController,
    clamp:(n,a,b)=>Math.max(a,Math.min(b,n)),
    shortYear: n => n+'年', indexFor: n => n+402, numberOfSteps:2347,
    narrowLayout:{matches:false}, hideTooltip() {}, scheduleMap() {}, stopPlaying() {},
    jumpTo: year => {state.year=year; layer.updateYear();}, maximumZoom: () => layer.enabled ? 64 : 6
  });
  for (const file of ['heritage-data.js','heritage-catalogue.js','heritage-places.js','heritage-wikidata.js','heritage-catalogue-view.js','heritage-menu.js','heritage.js']) {
    vm.runInContext(readFileSync(join(__dirname,'../china',file),'utf8'),context);
  }
  const packed = vm.runInContext('heritagePacks',context).map(({file},category) => {
    context.data = JSON.parse(readFileSync(join(__dirname,'../china',file),'utf8'));
    return vm.runInContext('decodeHeritagePack(data, '+category+')',context);
  });
  // Most tests use the decoded fixtures. Pass null for the production fetch path.
  if (loader !== null) context.load = category => loader ? loader(category,packed[category]) : packed[category];
  const layer = vm.runInContext(loader === null ? 'createHeritageLayer()' : 'createHeritageLayer(load)',context);
  const sites = vm.runInContext('heritageBuildings',context);
  const catalogue = vm.runInContext('buildHeritageCatalogue()',context);
  const find = value => {
    get('heritage-back').listeners.click();
    const search = get('heritage-search');
    search.value = value;
    search.listeners.input();
    const result = get('heritage-list').children[0]?.children[0];
    assert.ok(result,value);
    result.listeners.click();
  };
  const at = year => {state.year=year; layer.updateYear();};
  // Replace the selection when setting up a single-category test. Interactive
  // toggles (including the menu staying open) are exercised separately below.
  const choose = category => layer.setCategory(category === '' ? null : category);
  const visible = () => layer.markers().flatMap(m => m.sites ?? []).map(site => site.id);
  const siteIds = new Map(catalogue.map(site => [site.nationalId,site.id]));
  const photos = [...vm.runInContext('heritagePhotographs',context),
    ...images.map(([number,page,,author,license,caption,,link]) => [siteIds.get(number),page,caption,author,license,link])];
  return {layer, sites, catalogue, packed, context, photos, find, get, state, view, project, at, choose, visible};
}

test('single-category selection replaces the previous filter and clearing it turns off the layer', async () => {
  const {layer,catalogue,get,at,choose,find,view} = harness();
  const options = get('heritage-category-menu').children;
  assert.deepEqual(options.map(option => option.dataset.heritageCategory),['0','1','2','3','4','5','all','']);
  assert.ok(options.slice(0,6).every(option => option.getAttribute('role') === 'menuitemcheckbox' &&
    option.getAttribute('aria-checked') === 'false'));
  assert.equal(options.at(-1).getAttribute('role'),'menuitem');
  assert.equal(layer.enabled,false);
  assert.equal(layer.markers().length,0);
  assert.equal(get('heritage-panel').hidden,true);
  at(1945);

  const check = async (category,label) => {
    await choose(category);
    const pins = layer.markers().flatMap(marker => marker.sites ?? []);
    assert.ok(pins.length);
    assert.ok(pins.every(site => site.category === category));
    const count = catalogue.filter(site => site.category === category).length;
    assert.equal(get('heritage-results').textContent,'找到 ' + count.toLocaleString('zh-CN') + ' 条');
    assert.equal(get('heritage-category-label').textContent,label);
    assert.equal(get('heritage-layer-control').attributes['data-active'],'true');
    assert.deepEqual(options.filter(option => option.attributes['aria-checked'] === 'true'),[options[category]]);
  };
  await check(0,'古遗址');
  await check(2,'古建筑');
  find('六和塔');
  await choose(4);
  assert.equal(get('heritage-category-label').textContent,'近现代');
  assert.equal(layer.selected,null);
  assert.equal(get('heritage-detail').hidden,true);
  view.zoom = 16;
  await choose('');
  assert.equal(layer.enabled,false);
  assert.equal(get('heritage-layer-control').attributes['data-active'],'false');
  assert.equal(get('heritage-category-label').textContent,'国保文物');
  assert.equal(get('heritage-panel').hidden,true);
  assert.equal(layer.markers().length,0);
  assert.equal(view.zoom,6);
});

test('the map menu combines categories and supports deselecting one, the last, or all', async () => {
  const {layer,get,at,visible} = harness();
  const menu = get('heritage-category-menu');
  const options = menu.children;
  const checked = () => options.slice(0,6).filter(o => o.getAttribute('aria-checked') === 'true')
    .map(o => Number(o.dataset.heritageCategory));
  at(1945);
  get('heritage-layer-control').click();
  await click(options[0]);
  const ruins = visible();
  assert.ok(ruins.length);
  assert.equal(menu.hidden,false);
  await click(options[2]);
  assert.equal(menu.hidden,false);
  assert.deepEqual(checked(),[0,2]);
  assert.deepEqual([...layer.categories],[0,2]);
  assert.deepEqual([...layer.catalogueCategories],[0,2]);
  assert.equal(layer.category,'0,2');
  assert.equal(get('heritage-results').textContent,'找到 3,348 条');
  const combined = visible();
  at(1142);
  assert.ok(!visible().includes('liuhe'));
  at(1156);
  assert.ok(visible().includes('liuhe'));
  assert.deepEqual(checked(),[0,2]);
  at(1945);
  await click(options[0]);
  assert.equal(layer.category,2);
  assert.deepEqual(checked(),[2]);
  const buildings = visible();
  assert.ok(buildings.length);
  assert.deepEqual([...combined].sort(),[...ruins,...buildings].sort());
  assert.equal(get('heritage-results').textContent,'找到 2,149 条');
  await click(options[2]);
  assert.equal(layer.enabled,false);
  assert.deepEqual(checked(),[]);
  assert.equal(visible().length,0);
  if (menu.hidden) layer.openMenu();
  await click(options[6]);
  assert.deepEqual(checked(),[0,1,2,3,4,5]);
  assert.equal(get('heritage-results').textContent,'找到 5,108 条');
  await click(options[7]);
  assert.equal(layer.enabled,false);
  assert.deepEqual(checked(),[]);
  assert.deepEqual([...layer.catalogueCategories],[0,1,2,3,4,5]);
});

test('the catalogue can edit several categories independently while map labels are off', async () => {
  const {layer,get,at,context,visible} = harness();
  context.atlasHandheld.matches = true;
  context.narrowLayout.matches = true;
  at(1945);
  await layer.restore([0,2],undefined,false);
  assert.equal(layer.enabled,false);
  assert.deepEqual([...layer.categories],[]);
  assert.deepEqual([...layer.catalogueCategories],[0,2]);
  assert.equal(get('heritage-results').textContent,'找到 3,348 条');
  const toggle = get('m-catalogue-category');
  toggle.click();
  assert.equal(toggle.getAttribute('aria-expanded'),'true');
  assert.equal(get('catalogue-choices').hidden,false);
  const options = get('catalogue-options').children;
  assert.equal(options.length,6);
  await click(options[1]);
  await click(options[0]);
  assert.deepEqual([...layer.catalogueCategories],[1,2]);
  assert.equal(get('heritage-results').textContent,'找到 2,574 条');
  assert.equal(visible().length,0);
  const map = get('m-catalogue-map');
  await click(map);
  assert.deepEqual([...layer.categories],[1,2]);
  assert.equal(map.getAttribute('aria-checked'),'true');
  assert.ok(visible().includes('liuhe'));
  await click(map);
  assert.equal(map.getAttribute('aria-checked'),'false');
  assert.equal(visible().length,0);
  assert.deepEqual([...layer.catalogueCategories],[1,2]);
  await click(get('catalogue-all'));
  assert.deepEqual([...layer.catalogueCategories],[0,1,2,3,4,5]);
  assert.equal(get('heritage-results').textContent,'找到 5,108 条');
  assert.equal(layer.enabled,false);
});

test('each building has individual coordinates, ordered events and traceable sources', () => {
  const {sites} = harness();
  assert.equal(new Set(sites.map(s => s.id)).size,sites.length);
  for (const site of sites) {
    assert.ok(site.name && site.unit && site.location && site.sources.length && site.events.length,site.id);
    assert.ok(site.lon >= 73 && site.lon <= 135 && site.lat >= 18 && site.lat <= 54,site.id);
    const urls = [site.coordinateSource,...site.sources.map(s => s[1])];
    assert.ok(urls.every(url => new URL(url).protocol === 'https:'),site.id);
    let previous = -Infinity;
    for (const e of site.events) {
      assert.ok(Number.isInteger(e.year) && e.description && e.type && e.year > previous,site.id);
      assert.ok(!e.until || Number.isInteger(e.until) && e.until >= e.year,site.id);
      previous = e.until ?? e.year;
    }
  }
});

test('markers follow exact years, rebuilding gaps, and the end of an uncertain period', async () => {
  const {layer,choose,visible,at,sites,catalogue} = harness();
  const categoryOf = id => catalogue.find(record => record.id === id).category;
  assert.equal(layer.enabled,false);
  assert.equal(visible().length,0);
  for (const [year,id,shown] of [
    [117,'taishi',false],[118,'taishi',true],[597,'anji',false],[605,'anji',true],
    [781,'nanchan',false],[782,'nanchan',true],[1120,'liuhe',true],[1121,'liuhe',false],
    [1155,'liuhe',false],[1156,'liuhe',true],[1739,'chengtian',false],[1820,'chengtian',true]
  ]) {
    await choose(categoryOf(id));
    at(year);
    assert.equal(visible().includes(id),shown,year+' '+id);
  }
  at(1945);
  for (const site of sites) {
    await choose(categoryOf(site.id));
    assert.ok(visible().includes(site.id),site.id);
  }
  await choose('');
  assert.equal(visible().length,0);
});

test('all catalogue records are reachable, milestone buttons jump and out-of-range years stay readable', async () => {
  const {choose,at,get,layer,sites,state,catalogue,find} = harness();
  for (const site of sites) {
    const record = catalogue.find(entry => entry.id === site.id);
    await choose(record.category);
    find(record.nationalId);
    assert.equal(layer.selected.id,site.id);
    assert.equal(get('heritage-name').textContent,site.name);
    for (let i=0;i<site.events.length;i++) {
      const event = site.events[i];
      const year = event.until ?? event.year;
      const row = get('heritage-events').children[i];
      const date = row.children[0];
      if (year > 1945) {
        assert.equal(date.tag,'span');
        continue;
      }
      assert.equal(date.tag,'button');
      date.listeners.click();
      assert.equal(state.year,year);
      assert.equal(row.attributes['aria-current'],'date');
      assert.ok(get('heritage-status').textContent.includes(event.description));
    }
  }
  at(1142);
  await choose('');
  assert.equal(layer.selected,null);
  assert.equal(get('heritage-ticks').hidden,true);
  // The off-map catalogue remains readable until the user exits the detail.
  assert.equal(get('heritage-detail').hidden,false);
  get('heritage-back').click();
  assert.equal(get('heritage-detail').hidden,true);
});

test('clusters open a disambiguation list and their geographic anchor stays on a member', async () => {
  const {choose,at,layer,project,get} = harness();
  await choose(2);
  at(1945);
  const groups = layer.markers();
  const group = groups.find(g => g.sites?.length > 1);
  assert.ok(group);
  const [x,y] = project(group.sites[0].lon,group.sites[0].lat);
  assert.equal(layer.hit(x,y),group);
  layer.openMarker(group);
  const choices = get('heritage-nearby');
  assert.equal(choices.hidden,false);
  choices.children[2].listeners.click();
  assert.equal(layer.selected,group.sites[1]);
  assert.equal(choices.hidden,true);
});

test('full catalogue preserves national and merged counts across all six categories', async () => {
  const {catalogue,choose,get,find,layer} = harness();
  assert.equal(catalogue.length,5108);
  assert.equal(catalogue.filter(site => !site.nationalId.startsWith('8-0000-')).length,5058);
  assert.equal(new Set(catalogue.map(site => site.nationalId)).size,5108);
  assert.equal(new Set(catalogue.map(site => site.province)).size,31);
  assert.equal(new Set(catalogue.map(site => site.category)).size,6);
  assert.ok(catalogue.filter(site => site.coordinateSource).length > 4900);
  assert.ok(catalogue.filter(site => site.coordinateSource).every(site =>
    site.lon >= 73 && site.lon <= 135 && site.lat >= 15 && site.lat <= 54));
  await choose(4);
  assert.equal(get('heritage-list').children.length,12);
  const first = get('heritage-list').children[0].children[0].textContent;
  get('heritage-next').listeners.click();
  assert.notEqual(get('heritage-list').children[0].children[0].textContent,first);
  find('7-1991-5-330');
  assert.equal(layer.selected.name,'北京市八宝山革命公墓');
  const regionOnly = catalogue.find(site => !site.coordinateSource);
  await choose(regionOnly.category);
  find(regionOnly.nationalId);
  assert.equal(get('heritage-location-note').hidden,false);
  const sources=get('heritage-links').children.map(link => link.textContent);
  assert.ok(sources.includes('国家文物局名录'));
  assert.ok(!sources.includes('位置出处') && !sources.some(label => label.includes('OpenStreetMap')));
});

test('regional counts have a distinct marker and open the matching catalogue entries', async () => {
  const {choose,layer,get} = harness();
  await choose(2);
  const regions = layer.markers().filter(m => m.provinces);
  assert.ok(regions.length);
  const marker = regions[0];
  assert.ok(marker.count > 0 && !marker.sites);
  layer.openMarker(marker);
  assert.ok(get('heritage-clear-region').textContent);
  assert.equal(get('heritage-clear-region').hidden,false);
  assert.equal(get('heritage-results').textContent,'找到 ' + marker.count.toLocaleString('zh-CN') + ' 条');
  get('heritage-clear-region').listeners.click();
  assert.equal(get('heritage-clear-region').hidden,true);
});

test('details load small previews, retain photo credit and only open the chosen full image on demand', async () => {
  const {choose,get,find,packed,photos} = harness();
  await choose(2);
  find('六和塔');
  assert.equal(get('heritage-photo').hidden,false);
  const imageNote = get('heritage-photo').nextSibling;
  const searchImages = imageNote.nextSibling;
  assert.equal(imageNote.hidden,true);
  assert.equal(searchImages.hidden,true);
  const thumbnails = get('heritage-thumbnails').children;
  assert.equal(thumbnails.length,2);
  assert.match(thumbnails[1].children[0].src,/thumbs\/.+\.webp$/);
  assert.equal(get('heritage-photo-image').src,undefined);
  thumbnails[1].listeners.click();
  assert.equal(get('heritage-viewer').open,true);
  assert.equal(get('heritage-photo-number').textContent,'2 / 2');
  get('heritage-photo-next').listeners.click();
  assert.equal(get('heritage-photo-number').textContent,'1 / 2');
  assert.equal(get('heritage-photo-image').src,'heritage-photos/Hangzhou_Liuhe_Ta_20120518-03.jpg');
  assert.equal(get('heritage-photo-credit').children[0].textContent,'Zhangzhugang');
  assert.match(get('heritage-photo-credit').children[1].href,/creativecommons/);
  get('heritage-photo-image').listeners.error();
  assert.equal(get('heritage-photo-fallback').hidden,false);
  assert.match(get('heritage-photo-credit').children[2].href,/commons.wikimedia.org/);
  get('heritage-viewer').close();
  await choose(4);
  const illustrated = new Set(photos.map(([id]) => id));
  const missing = packed[4].sites.find(site => !site.album && !illustrated.has(site.id));
  find(missing.nationalId);
  assert.equal(get('heritage-photo').hidden,true);
  assert.equal(get('heritage-thumbnails').children.length,0);
  assert.equal(imageNote.hidden,true);
  assert.equal(searchImages.hidden,false);
  const url = new URL(searchImages.href);
  assert.equal(url.hostname,'image.baidu.com');
  assert.equal(url.searchParams.get('word'),missing.location.replaceAll(' · ',' ') + ' ' + missing.unit + ' 文保');
  assert.match(searchImages.rel,/noreferrer/);
});

test('each credited photograph belongs to a catalogue site and ships with a lightweight thumbnail', async () => {
  const {catalogue,photos} = harness();
  const ids = new Set(catalogue.map(site => site.id));
  const pages = new Set();
  for (const [number,page,title,author,license,,source] of images) {
    assert.ok(Number.isSafeInteger(page) && page > 0 && !pages.has(page),number);
    assert.ok(title && author && license && source,number);
    pages.add(page);
  }
  for (const [id,file,caption,author,license] of photos) {
    assert.ok(ids.has(id) && author && license,String(file));
    if (pages.has(file)) {
      const full = readFileSync(join(__dirname,'../china/heritage-photos/full',file+'.webp'));
      assert.equal(full.toString('ascii',8,12),'WEBP',String(file));
      assert.equal(full.readUInt32LE(4)+8,full.length);
      assert.ok(full.length <= 180000,String(file));
    } else {
      assert.ok(caption,file);
      const path = join(__dirname,'../china/heritage-photos',file);
      assert.equal(readFileSync(path).readUInt16BE(),0xffd8,file);
    }
    const thumbnail = readFileSync(join(__dirname,'../china/heritage-photos/thumbs',file+'.webp'));
    assert.equal(thumbnail.toString('ascii',8,12),'WEBP',String(file));
    assert.equal(thumbnail.readUInt32LE(4)+8,thumbnail.length);
    assert.ok(thumbnail.length < (pages.has(file) ? 12000 : 30000),String(file));
  }
});

test('new photos use same-site WebPs on demand and link to the credited Commons page', async () => {
  const {choose,get,find,catalogue} = harness();
  const [number,page,,author,license] = images.find(row => !row[5] && row[4].startsWith('CC BY'));
  const site = catalogue.find(site => site.nationalId === number);
  await choose(site.category);
  assert.equal(get('heritage-thumbnails').children.length,0);
  find(number);
  const [thumb] = get('heritage-thumbnails').children;
  assert.equal(thumb.children[0].src,'heritage-photos/thumbs/'+page+'.webp');
  assert.equal(thumb.children[0].loading,'lazy');
  const full = get('heritage-photo-image');
  assert.equal(full.src,undefined);
  thumb.listeners.click();
  assert.equal(full.src,'heritage-photos/full/'+page+'.webp');
  assert.equal(full.alt,site.unit);
  full.listeners.load();
  assert.equal(full.hidden,false);
  assert.equal(get('heritage-photo-fallback').hidden,true);
  const credits = get('heritage-photo-credit').children;
  assert.equal(credits[0].textContent,author);
  assert.equal(credits[1].textContent,license);
  assert.match(credits[1].href,/creativecommons\.org\/licenses/);
  assert.equal(credits[2].href,'https://commons.wikimedia.org/?curid='+page);
});

test('all six category packs stay small and keep credits aligned with their sites', async () => {
  const {context,packed} = harness();
  const manifest = vm.runInContext('heritagePacks',context);
  for (const [category,{file}] of manifest.entries()) {
    const bytes = readFileSync(join(__dirname,'../china',file));
    assert.ok(gzipSync(bytes).length < 110 * 1024,file);
    const data = JSON.parse(bytes);
    assert.equal(data.covers.length,data.rows.length);
    assert.ok(data.covers.some(Boolean));
    assert.ok(packed[category].photos.every(([id]) => typeof id === 'string'));
    context.data = data;
    data.covers.pop();
    assert.throws(() => vm.runInContext('decodeHeritagePack(data,'+category+')',context),/photo index/);
  }
});

test('the photo filter exposes credited entries in the selected category', async () => {
  const {at,catalogue,choose,find,get,photos} = harness();
  const withPhoto = new Set(photos.map(([id]) => id));
  const filteredCount = catalogue.filter(site => site.category === 2 && withPhoto.has(site.id)).length;
  await choose(2);
  at(1945);
  get('heritage-photo-filter').listeners.click();
  assert.equal(get('heritage-photo-filter').attributes['aria-pressed'],'true');
  assert.equal(get('heritage-results').textContent,'找到 ' + filteredCount.toLocaleString('zh-CN') + ' 条');
  assert.ok(get('heritage-list').children.every(row => !row.children[0].children[0].textContent.includes('有配图')));
  find('瑞光塔');
  assert.equal(get('heritage-thumbnails').children.length,2);
  await choose(4);
  find('中山陵');
  assert.equal(get('heritage-photo').hidden,false);
});

test('unfiltered results show the place, date and year status without a photo label', async () => {
  const {choose,get,at} = harness();
  await choose(4);
  at(-403);
  const search = get('heritage-search');
  search.value = '北京大学地质学馆旧址';
  search.listeners.input();
  const row = get('heritage-list').children[0].children[0];
  assert.equal(row.children[0].textContent,'北京市 · 1935年 · 当年未标注');
  row.listeners.click();
  assert.equal(get('heritage-photo').hidden,false);
});

test('search and the photo filter include matches from every checked category', async () => {
  const {catalogue,choose,find,get,photos,layer} = harness();
  await choose([2,4]);
  get('heritage-photo-filter').click();
  const withPhoto = new Set(photos.map(([id]) => id));
  const count = catalogue.filter(site => [2,4].includes(site.category) && withPhoto.has(site.id)).length;
  assert.equal(get('heritage-results').textContent,'找到 ' + count.toLocaleString('zh-CN') + ' 条');
  for (const [name,category] of [['瑞光塔',2],['中山陵',4]]) {
    find(name);
    assert.equal(layer.selected.category,category);
    assert.equal(get('heritage-photo').hidden,false);
    assert.equal(get('heritage-photo-filter').getAttribute('aria-pressed'),'true');
    assert.deepEqual([...layer.categories],[2,4]);
  }
});

test('category packs retain every original position, national ID, date, event, credit and photo', () => {
  const {catalogue,packed,photos} = harness();
  const bundled = new Map(packed.flatMap(pack => pack.sites).map(site => [site.nationalId,site]));
  assert.equal(bundled.size,5108);
  for (const site of catalogue) {
    const copy = bundled.get(site.nationalId);
    for (const field of ['id','unit','name','category','province','location','era','from','lon','lat','coordinateSource']) {
      assert.equal(copy[field] ?? null, site[field] ?? null, site.unit + ' ' + field);
    }
    assert.equal(!!copy.regionalSource,!!site.regionalSource);
    assert.equal(JSON.stringify(copy.events),JSON.stringify(site.events));
    assert.equal(JSON.stringify(copy.sources),JSON.stringify(site.sources));
  }
  const creditKeys = records => Array.from(records,row => JSON.stringify(row)).sort();
  assert.deepEqual(creditKeys(packed.flatMap(pack => pack.photos)),creditKeys(photos));
  for (const pack of packed) {
    const ids = new Set(pack.sites.map(s => s.id));
    assert.ok(pack.photos.every(([id]) => ids.has(id)));
  }
});

test('full register and visible-year lists are independent of the map, with contextual jumps', async () => {
  const {choose,get,find,state,visible,at} = harness();
  const [mode,note] = get('heritage-browse').children;
  const [all,current] = mode.children;
  await choose(4);
  assert.equal(note.hidden,false);
  assert.equal(visible().length,0);
  assert.equal(get('heritage-list').children.length,12);
  current.listeners.click();
  assert.equal(get('heritage-list').children.length,0);
  note.children[1].listeners.click();
  assert.equal(state.year,1945);
  assert.equal(note.hidden,true);
  assert.ok(visible().length);
  await choose(2);at(1142);
  const before=visible();
  assert.equal(current.attributes['aria-pressed'],'true');
  assert.equal(get('heritage-results').textContent,'找到 234 条');
  all.listeners.click();
  assert.equal(get('heritage-results').textContent,'找到 2,149 条');
  assert.deepEqual(before,visible());
  find('六和塔');
  assert.equal(visible().includes('liuhe'), false);
  at(1156);
  assert.equal(visible().includes('liuhe'),true);
});

test('prioritizes only same-province city matches while keeping other locations accessible', async () => {
  const {layer,choose,get,state} = harness();
  await choose(2);
  const [, ,priority] = get('heritage-browse').children;
  state.selectedCity = {province:'浙江省',name:'杭州',fullName:'杭州市'};
  layer.updateCity();
  assert.equal(priority.hidden,false);
  assert.ok(get('heritage-list').children[0].children[0].children[0].textContent.includes('浙江省'));
  state.selectedCity.province = '江苏省';
  layer.updateCity();
  assert.equal(priority.hidden,true);
  assert.ok(get('heritage-list').children[0].children[0].children[0].textContent.includes('北京市'));
});

test('out-of-order category loads and restore cancellation never change the active selection', async () => {
  const pending = [];
  const {layer,view} = harness((category,pack) => new Promise(resolve => pending.push(() => resolve(pack))));
  const original = {...view};
  const stale = layer.restore(0);
  assert.equal(layer.pending,true);
  const current = layer.restore(2,'1-0072-3-025');
  pending[1]();
  assert.equal(await current,true);
  pending[0]();
  assert.equal(await stale,false);
  assert.equal(layer.selected.id,'liuhe');
  assert.equal(layer.category,2);
  assert.equal(layer.pending,false);
  assert.deepEqual(view,original);
  const abandoned = layer.restore(1);
  await layer.restore(null);
  pending[2]();
  assert.equal(await abandoned,false);
  assert.equal(layer.enabled,false);
  assert.equal(layer.selected,null);
});

test('a late multi-category response cannot replace newer data or the selected monument', async () => {
  const pending = new Map();
  const {layer,get,at,visible} = harness((category,pack) => new Promise(resolve => {
    pending.set(category,() => resolve(pack));
  }));
  at(1945);
  const stale = layer.setCategory([1,4]);
  const current = layer.restore([0,2],'1-0072-3-025');
  assert.equal(layer.pending,true);
  pending.get(2)();
  pending.get(0)();
  assert.equal(await current,true);
  assert.equal(layer.selected.id,'liuhe');
  pending.get(4)();
  pending.get(1)();
  assert.equal(await stale,false);
  assert.equal(layer.pending,false);
  assert.equal(layer.selected.id,'liuhe');
  assert.equal(layer.category,'0,2');
  assert.deepEqual([...layer.catalogueCategories],[0,2]);
  assert.equal(get('heritage-results').textContent,'找到 3,348 条');
  assert.ok(visible().includes('liuhe'));
});

test('a failed pack leaves the other category usable and retry requests only the missing pack', async () => {
  const {context,layer,at,get,visible} = harness(null);
  const calls = [];
  context.fetch = async (file,{cache}) => {
    const category = Number(file.match(/heritage-packs\/(\d+)\./)[1]);
    calls.push([category,cache]);
    if (category === 2 && cache === 'force-cache') return {ok:false,status:503};
    return {ok:true,json:async()=>JSON.parse(readFileSync(join(__dirname,'../china',file),'utf8'))};
  };
  at(1945);
  await layer.setCategory([0,2]);
  assert.equal(layer.pending,false);
  assert.deepEqual([...layer.categories],[0,2]);
  assert.equal(get('heritage-retry').hidden,false);
  assert.match(get('heritage-count').textContent,/古建筑/);
  assert.equal(get('heritage-results').textContent,'找到 1,199 条');
  assert.ok(visible().length);
  assert.ok(!visible().includes('liuhe'));
  await click(get('heritage-retry'));
  assert.deepEqual(calls,[[0,'force-cache'],[2,'force-cache'],[2,'reload']]);
  assert.equal(get('heritage-retry').hidden,true);
  assert.equal(get('heritage-results').textContent,'找到 3,348 条');
  assert.ok(visible().includes('liuhe'));
});

test('category fetch deduplicates concurrent requests, retries failures, and keeps valid cached data', async () => {
  const {context,layer} = harness(null);
  let calls = 0;
  context.fetch = async (file,options) => {
    ++calls;
    assert.equal(options.cache,calls === 1 ? 'force-cache' : 'reload');
    assert.match(file,/^heritage-packs\/2\.[a-f0-9]+\.json$/);
    if (calls === 1) return {ok:false,status:503};
    return {ok:true,json:async()=>JSON.parse(readFileSync(join(__dirname,'../china',file),'utf8'))};
  };
  assert.equal(calls,0);
  assert.equal(await layer.restore(2),false);
  assert.equal(layer.pending,false);
  const superseded = layer.restore(2);
  const result = layer.restore(2,'1-0072-3-025');
  assert.equal(await result,true);
  assert.equal(await superseded,false);
  assert.equal(layer.selected.id,'liuhe');
  await layer.restore(null);
  assert.equal(await layer.restore(2),true);
  assert.equal(calls,2);
});

test('explicit years separated by tilde and 至 are indexed by the end of the range',()=>{
  const {context} = harness();
  for (const [date,end] of [['1924～1926年',1926],['1943年至1945年',1945],['公元前2000年~公元前1500年',-1500]]) {
    assert.equal(vm.runInContext('heritagePeriodEnd('+JSON.stringify(date)+')',context),end);
  }
});

test('every registered monument has a short profile and optional direct article, independent of marker visibility', async () => {
  const {packed,get,layer,find} = harness();
  const sites=packed.flatMap(pack=>pack.sites);
  const source = JSON.parse(readFileSync(join(__dirname,'../china/heritage-profiles.json'),'utf8'));
  const chunks = new Map();
  for (const site of sites) {
    if (!chunks.has(site.profileFile)) {
      const bytes = readFileSync(join(__dirname,'../china',site.profileFile));
      assert.ok(gzipSync(bytes).length < 25000);
      chunks.set(site.profileFile,JSON.parse(bytes));
    }
    site.profile = chunks.get(site.profileFile)[site.nationalId];
    assert.deepEqual(site.profile,source[site.nationalId]);
    const [brief,article,revision] = site.profile;
    assert.ok(brief.length>=15 && brief.length<=120,site.nationalId);
    assert.doesNotMatch(brief,/(?:<[^>]*>|待补充|资料缺失|消歧义|本列表|&#x|\uFFFD)/);
    if (article) {
      assert.match(article,/^(zh|de|en|ja|zh-yue|th|fr|ru):[^:]+$/);
      assert.doesNotMatch(article,/搜索|Special:|消歧义|全国重点文物保护单位列表/);
    }
    if (revision) assert.ok(article.startsWith('zh:') && Number.isSafeInteger(revision));
  }
  const plain=sites.find(s=>!s.profile[1]);
  const quoted=sites.find(s=>s.profile[2]);
  await layer.restore([0,1,2,3,4,5],undefined,false);
  find('1-0091-3-044');
  await new Promise(setImmediate);
  assert.match(get('heritage-intro').textContent,/薄伽教藏殿/);
  const link=get('heritage-reading').children[0];
  assert.match(decodeURIComponent(link.href),/^https:\/\/zh.wikipedia.org\/wiki\/华严寺_\(大同\)/);
  assert.equal(link.target,'_blank');
  assert.match(link.rel,/noopener/);
  find(quoted.nationalId);
  await new Promise(setImmediate);
  assert.equal(get('heritage-reading').children[1].children[0].textContent,'CC BY-SA 4.0');
  assert.ok(get('heritage-links').children.some(el=>el.href.endsWith('oldid='+quoted.profile[2])));
  find(plain.nationalId);
  await new Promise(setImmediate);
  assert.equal(get('heritage-intro').textContent,plain.profile[0]);
  assert.equal(get('heritage-reading').hidden,true);
  assert.equal(get('heritage-reading').children.length,0);
});

test('late introductions are ignored and failed requests can be retried in place', async () => {
  const {context,choose,find,get,packed} = harness();
  const requests = [];
  context.loadAtlasJSON = () => new Promise((resolve,reject) => requests.push({resolve,reject}));
  await choose(4);
  assert.equal(requests.length,0);
  const [first,second] = packed[4].sites;
  find(first.nationalId);
  find(second.nationalId);
  requests[1].reject(new Error('offline'));
  await new Promise(setImmediate);
  assert.match(get('heritage-intro').textContent,/无法加载/);
  await click(get('heritage-reading').children[0]);
  requests[2].resolve({[second.nationalId]:['第二处简介']});
  requests[0].resolve({[first.nationalId]:['第一处简介','zh:第一处']});
  await new Promise(setImmediate);
  assert.equal(get('heritage-intro').textContent,'第二处简介');
  assert.equal(get('heritage-reading').hidden,true);
});

test('an external album opens the verified entry and does not count as a local photo', async () => {
  const {choose,packed,get,find,photos} = harness();
  const illustrated = new Set(photos.map(([id]) => id));
  const site = packed.flatMap(pack => pack.sites).find(s=>s.album && !illustrated.has(s.id));
  const albums = JSON.parse(readFileSync(join(__dirname,'../china/heritage-albums.json')));
  await choose(site.category);
  find(site.nationalId);
  assert.equal(get('heritage-photo').hidden,true);
  const imageNote = get('heritage-photo').nextSibling;
  assert.equal(imageNote.hidden,false);
  assert.equal(imageNote.textContent,'暂未获得图片授权，');
  const link = imageNote.nextSibling;
  assert.equal(link.hidden,false);
  assert.equal(link.textContent,'查看站外图文 ↗');
  assert.equal(link.href,'https://www.iwenbo.fun/index.php/index/heritage/'+albums[site.nationalId]+'.html');
  assert.equal(link.target,'_blank');
  assert.match(link.rel,/noreferrer/);
  get('heritage-back').click();
  get('heritage-photo-filter').click();
  assert.equal(get('heritage-results').textContent,'没有符合条件的配图项目');
  const withPhoto = packed.flatMap(pack => pack.sites).find(s=>s.album && illustrated.has(s.id));
  await choose(withPhoto.category);
  find(withPhoto.nationalId);
  assert.equal(get('heritage-photo').hidden,false);
  assert.equal(imageNote.hidden,true);
  assert.equal(link.hidden,false);
  assert.equal(link.textContent,'查看站外图文 ↗');
});

test('archive images link to their original records, and a component article names its subject', async () => {
  const {choose,get,find,catalogue} = harness();
  const [number,,,,,caption,,source] = images.find(row=>row[7]?.startsWith('https://codh.rois.ac.jp/'));
  await choose(catalogue.find(site=>site.nationalId===number).category);
  find(number);
  get('heritage-thumbnails').children[0].click();
  assert.equal(get('heritage-photo-caption').textContent,caption);
  assert.equal(get('heritage-photo-credit').children[2].href,source);
  get('heritage-viewer').close();
  await choose(2);
  find('7-1459-3-757');
  await new Promise(setImmediate);
  const article = get('heritage-reading').children[0];
  assert.match(article.textContent,/高家祠堂/);
  assert.equal(decodeURIComponent(article.href),'https://zh.wikipedia.org/wiki/高家祠堂');
});
