const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');

function harness() {
  const elements = new Map();
  function element(tag, className, textContent) {
    return {
      tag, textContent, value: '', children: [], attributes: {}, style: {}, listeners: {},
      append(...nodes) { this.children.push(...nodes); },
      replaceChildren(...nodes) { this.children = nodes; },
      setAttribute(name, value) { this.attributes[name] = value; },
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
  const view = {width:1200, height:800, lon:108, lat:35, zoom:1};
  const project = (lon,lat) => [view.width/2+(lon-view.lon)*view.zoom*12,view.height/2-(lat-view.lat)*view.zoom*12];
  const context = vm.createContext({
    create:element, $:get, state, view, project, MIN_YEAR:-403, MAX_YEAR:1945,
    document:{addEventListener() {}}, window:{addEventListener() {}},
    shortYear: n => n+'年', indexFor: n => n+402, numberOfSteps:2347,
    narrowLayout:{matches:false}, hideTooltip() {}, scheduleMap() {}, stopPlaying() {},
    jumpTo: year => {state.year=year; layer.updateYear();}, maximumZoom: () => layer.enabled ? 64 : 6
  });
  for (const file of ['heritage-data.js','heritage-catalogue.js','heritage-places.js','heritage-wikidata.js','heritage-catalogue-view.js','heritage.js']) {
    vm.runInContext(readFileSync(join(__dirname,'../china',file),'utf8'),context);
  }
  const layer = vm.runInContext('createHeritageLayer()',context);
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
  const picker = get('heritage-category-menu');
  const choose = category => {
    const option = picker.children.find(item => item.attributes['data-heritage-category'] === String(category));
    option.listeners.click();
  };
  const visible = () => layer.markers().flatMap(m => m.sites ?? []).map(site => site.id);
  return {layer, sites, catalogue, photos:vm.runInContext('heritagePhotographs',context), find, get, state, view, project, at, choose, visible};
}

test('the picker switches between individual categories and turns the entire layer off', () => {
  const {layer,catalogue,get,at,choose,find,view} = harness();
  const options = get('heritage-category-menu').children;
  assert.deepEqual(options.map(option => option.attributes['data-heritage-category']),['0','1','2','3','4','5','']);
  assert.equal(options.at(-1).attributes['aria-checked'],'true');
  assert.equal(layer.enabled,false);
  assert.equal(layer.markers().length,0);
  assert.equal(get('heritage-panel').hidden,true);
  at(1945);

  const check = (category,label) => {
    choose(category);
    const pins = layer.markers().flatMap(marker => marker.sites ?? []);
    assert.ok(pins.length);
    assert.ok(pins.every(site => site.category === category));
    const count = catalogue.filter(site => site.category === category).length;
    assert.equal(get('heritage-results').textContent,'找到 ' + count.toLocaleString('zh-CN') + ' 条');
    assert.equal(get('heritage-category-label').textContent,label);
    assert.equal(get('heritage-layer-control').attributes['data-active'],'true');
    assert.deepEqual(options.filter(option => option.attributes['aria-checked'] === 'true'),[options[category]]);
  };
  check(0,'古遗址');
  check(2,'古建筑');
  find('六和塔');
  choose(4);
  assert.equal(get('heritage-category-label').textContent,'近现代');
  assert.equal(layer.selected,null);
  assert.equal(get('heritage-detail').hidden,true);
  view.zoom = 16;
  choose('');
  assert.equal(layer.enabled,false);
  assert.equal(get('heritage-layer-control').attributes['data-active'],'false');
  assert.equal(get('heritage-category-label').textContent,'国保文物');
  assert.equal(get('heritage-panel').hidden,true);
  assert.equal(layer.markers().length,0);
  assert.equal(view.zoom,6);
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

test('markers follow exact years, rebuilding gaps, and the end of an uncertain period', () => {
  const {layer,choose,visible,at,sites,catalogue} = harness();
  const categoryOf = id => catalogue.find(record => record.id === id).category;
  assert.equal(layer.enabled,false);
  assert.equal(visible().length,0);
  for (const [year,id,shown] of [
    [117,'taishi',false],[118,'taishi',true],[597,'anji',false],[605,'anji',true],
    [781,'nanchan',false],[782,'nanchan',true],[1120,'liuhe',true],[1121,'liuhe',false],
    [1155,'liuhe',false],[1156,'liuhe',true],[1739,'chengtian',false],[1820,'chengtian',true]
  ]) {
    choose(categoryOf(id));
    at(year);
    assert.equal(visible().includes(id),shown,year+' '+id);
  }
  at(1945);
  for (const site of sites) {
    choose(categoryOf(site.id));
    assert.ok(visible().includes(site.id),site.id);
  }
  choose('');
  assert.equal(visible().length,0);
});

test('all catalogue records are reachable, milestone buttons jump and out-of-range years stay readable', () => {
  const {choose,at,get,layer,sites,state,catalogue,find} = harness();
  for (const site of sites) {
    const record = catalogue.find(entry => entry.id === site.id);
    choose(record.category);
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
  choose('');
  assert.equal(layer.selected,null);
  assert.equal(get('heritage-ticks').hidden,true);
  assert.equal(get('heritage-detail').hidden,true);
});

test('clusters open a disambiguation list and their geographic anchor stays on a member', () => {
  const {choose,at,layer,project,get} = harness();
  choose(2);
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

test('full catalogue preserves national and merged counts across all six categories', () => {
  const {catalogue,choose,get,find,layer} = harness();
  assert.equal(catalogue.length,5108);
  assert.equal(catalogue.filter(site => !site.nationalId.startsWith('8-0000-')).length,5058);
  assert.equal(new Set(catalogue.map(site => site.nationalId)).size,5108);
  assert.equal(new Set(catalogue.map(site => site.province)).size,31);
  assert.equal(new Set(catalogue.map(site => site.category)).size,6);
  assert.ok(catalogue.filter(site => site.coordinateSource).length > 4900);
  assert.ok(catalogue.filter(site => site.coordinateSource).every(site =>
    site.lon >= 73 && site.lon <= 135 && site.lat >= 15 && site.lat <= 54));
  choose(4);
  assert.equal(get('heritage-list').children.length,12);
  const first = get('heritage-list').children[0].children[0].textContent;
  get('heritage-next').listeners.click();
  assert.notEqual(get('heritage-list').children[0].children[0].textContent,first);
  find('7-1991-5-330');
  assert.equal(layer.selected.name,'北京市八宝山革命公墓');
  const regionOnly = catalogue.find(site => !site.coordinateSource);
  choose(regionOnly.category);
  find(regionOnly.nationalId);
  assert.equal(get('heritage-location-note').hidden,false);
  assert.equal(get('heritage-links').children.length,1);
});

test('regional counts have a distinct marker and open the matching catalogue entries', () => {
  const {choose,layer,get} = harness();
  choose(2);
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

test('details load small previews, retain photo credit and only open the chosen full image on demand', () => {
  const {choose,get,find} = harness();
  choose(2);
  find('六和塔');
  assert.equal(get('heritage-photo').hidden,false);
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
  choose(4);
  find('7-1991-5-330');
  assert.equal(get('heritage-photo').hidden,true);
  assert.equal(get('heritage-thumbnails').children.length,0);
});

test('each credited photograph belongs to a catalogue site and ships with a lightweight thumbnail', () => {
  const {catalogue,photos} = harness();
  const ids = new Set(catalogue.map(site => site.id));
  for (const [id,file,caption,author,license] of photos) {
    assert.ok(ids.has(id) && caption && author && license,file);
    const path = join(__dirname,'../china/heritage-photos',file);
    assert.equal(readFileSync(path).readUInt16BE(),0xffd8,file);
    const thumbnail = readFileSync(join(__dirname,'../china/heritage-photos/thumbs',file+'.webp'));
    assert.equal(thumbnail.toString('ascii',8,12),'WEBP',file);
    assert.ok(thumbnail.length < 30000,file);
  }
});

test('the photo filter exposes credited entries in the selected category', () => {
  const {at,catalogue,choose,find,get,photos} = harness();
  const withPhoto = new Set(photos.map(([id]) => id));
  const filteredCount = catalogue.filter(site => site.category === 2 && withPhoto.has(site.id)).length;
  choose(2);
  at(1945);
  get('heritage-photo-filter').listeners.click();
  assert.equal(get('heritage-photo-filter').attributes['aria-pressed'],'true');
  assert.equal(get('heritage-results').textContent,'找到 ' + filteredCount + ' 条');
  assert.ok(get('heritage-list').children.every(row => row.children[0].children[0].textContent.endsWith('有实拍')));
  find('瑞光塔');
  assert.equal(get('heritage-thumbnails').children.length,2);
  choose(4);
  find('中山陵');
  assert.equal(get('heritage-photo').hidden,false);
});
