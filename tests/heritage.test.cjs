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
      scrollIntoView() {}, focus() {}
    };
  }
  const get = id => {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  };
  const state = {year:1142};
  get('heritage-layer-menu').hidden = true;
  get('heritage-category-count').hidden = true;
  get('heritage-clear-categories').hidden = true;
  get('heritage-panel').hidden = true;
  const view = {width:1200, height:800, lon:108, lat:35, zoom:1};
  const project = (lon,lat) => [view.width/2+(lon-view.lon)*view.zoom*12,view.height/2-(lat-view.lat)*view.zoom*12];
  const context = vm.createContext({
    create:element, $:get, document:{addEventListener() {}}, state, view, project, MIN_YEAR:-403, MAX_YEAR:1945,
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
  const open = () => get('heritage-toggle').listeners.click({detail:1});
  const buttons = get('heritage-category-options').children;
  const choose = (category,pressed = true) => {
    const button = buttons[category];
    if (button.attributes['aria-pressed'] !== String(pressed)) button.listeners.click();
  };
  const chooseAll = () => buttons.forEach((_,category) => choose(category));
  const clear = () => get('heritage-clear-categories').listeners.click();
  const visible = () => layer.markers().flatMap(m => m.sites ?? []).map(site => site.id);
  return {layer, sites, catalogue, find, get, state, view, project, at, open, choose, chooseAll, clear, visible};
}

test('the layer stays off until categories are chosen and filters the map and catalogue together', () => {
  const {layer, catalogue, get, at, open, choose, find, clear, view} = harness();
  open();
  assert.equal(get('heritage-layer-menu').hidden,false);
  assert.equal(get('heritage-toggle').attributes['aria-expanded'],'true');
  assert.equal(layer.enabled,false);
  assert.equal(layer.markers().length,0);
  assert.equal(get('heritage-panel').hidden,true);
  assert.equal(get('heritage-category-count').hidden,true);
  assert.equal(get('heritage-clear-categories').hidden,true);
  at(1945);

  const check = (...categories) => {
    const pins = layer.markers().flatMap(marker => marker.sites ?? []);
    assert.ok(pins.length);
    assert.deepEqual([...new Set(pins.map(site => site.category))].sort(),categories);
    const count = catalogue.filter(site => categories.includes(site.category)).length;
    assert.equal(get('heritage-results').textContent,'找到 ' + count.toLocaleString('zh-CN') + ' 条');
  };
  choose(2);
  check(2);
  assert.equal(get('heritage-category-count').hidden,false);
  assert.equal(get('heritage-category-count').textContent,'1');
  choose(4);
  check(2,4);
  assert.equal(get('heritage-category-count').textContent,'2');
  open();
  assert.equal(get('heritage-layer-menu').hidden,true);
  check(2,4);

  find('六和塔');
  open();
  choose(2,false);
  assert.equal(layer.selected,null);
  assert.equal(get('heritage-detail').hidden,true);
  view.zoom = 16;
  clear();
  assert.equal(layer.enabled,false);
  assert.equal(get('heritage-toggle').attributes['data-active'],'false');
  assert.equal(get('heritage-layer-menu').hidden,false);
  assert.equal(get('heritage-category-count').hidden,true);
  assert.equal(get('heritage-clear-categories').hidden,true);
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
  const {layer,chooseAll,clear,visible,at,sites} = harness();
  assert.equal(layer.enabled,false);
  assert.equal(visible().length,0);
  chooseAll();
  for (const [year,id,shown] of [
    [117,'taishi',false],[118,'taishi',true],[597,'anji',false],[605,'anji',true],
    [781,'nanchan',false],[782,'nanchan',true],[1120,'liuhe',true],[1121,'liuhe',false],
    [1155,'liuhe',false],[1156,'liuhe',true],[1739,'chengtian',false],[1820,'chengtian',true]
  ]) {
    at(year);
    assert.equal(visible().includes(id),shown,year+' '+id);
  }
  at(1945);
  assert.ok(sites.every(site => visible().includes(site.id)));
  clear();
  assert.equal(visible().length,0);
});

test('all catalogue records are reachable, milestone buttons jump and out-of-range years stay readable', () => {
  const {chooseAll,clear,at,get,layer,sites,state,catalogue,find} = harness();
  chooseAll();
  for (const site of sites) {
    find(catalogue.find(record => record.id === site.id).nationalId);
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
  clear();
  assert.equal(layer.selected,null);
  assert.equal(get('heritage-ticks').hidden,true);
  assert.equal(get('heritage-detail').hidden,true);
});

test('clusters open a disambiguation list and their geographic anchor stays on a member', () => {
  const {chooseAll,at,layer,project,get} = harness();
  chooseAll();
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
  const {catalogue, chooseAll, get, find, layer} = harness();
  assert.equal(catalogue.length,5108);
  assert.equal(catalogue.filter(site => !site.nationalId.startsWith('8-0000-')).length,5058);
  assert.equal(new Set(catalogue.map(site => site.nationalId)).size,5108);
  assert.equal(new Set(catalogue.map(site => site.province)).size,31);
  assert.equal(new Set(catalogue.map(site => site.category)).size,6);
  assert.ok(catalogue.filter(site => site.coordinateSource).length > 4900);
  assert.ok(catalogue.filter(site => site.coordinateSource).every(site =>
    site.lon >= 73 && site.lon <= 135 && site.lat >= 15 && site.lat <= 54));
  chooseAll();
  assert.equal(get('heritage-list').children.length,12);
  const first = get('heritage-list').children[0].children[0].textContent;
  get('heritage-next').listeners.click();
  assert.notEqual(get('heritage-list').children[0].children[0].textContent,first);
  find('7-1991-5-330');
  assert.equal(layer.selected.name,'北京市八宝山革命公墓');
  const regionOnly = catalogue.find(site => !site.coordinateSource);
  find(regionOnly.nationalId);
  assert.equal(get('heritage-location-note').hidden,false);
  assert.equal(get('heritage-links').children.length,1);
});

test('regional counts have a distinct marker and open the matching catalogue entries', () => {
  const {chooseAll,layer,get} = harness();
  chooseAll();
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

test('real-photo cards rotate, give credit and retain a source link if the image fails', () => {
  const {chooseAll,get,find} = harness();
  chooseAll();
  find('六和塔');
  assert.equal(get('heritage-photo').hidden,false);
  assert.equal(get('heritage-photo-number').textContent,'1 / 2');
  assert.equal(get('heritage-photo-image').src,'heritage-photos/Hangzhou_Liuhe_Ta_20120518-03.jpg');
  get('heritage-photo-next').listeners.click();
  assert.equal(get('heritage-photo-number').textContent,'2 / 2');
  assert.equal(get('heritage-photo-credit').children[0].textContent,'Zhangzhugang');
  assert.match(get('heritage-photo-credit').children[1].href,/creativecommons/);
  get('heritage-photo-image').listeners.error();
  assert.equal(get('heritage-photo-fallback').hidden,false);
  assert.match(get('heritage-photo-original').href,/commons.wikimedia.org/);
  find('7-1991-5-330');
  assert.equal(get('heritage-photo').hidden,true);
});
