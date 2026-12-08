const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');

function harness() {
  const elements = new Map();
  function element(tag, className, textContent) {
    return {
      tag, textContent, children: [], attributes: {}, style: {}, listeners: {},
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
  const view = {width:1200, height:800, lon:108, lat:35, zoom:1};
  const project = (lon,lat) => [view.width/2+(lon-view.lon)*view.zoom*12,view.height/2-(lat-view.lat)*view.zoom*12];
  const context = vm.createContext({
    create:element, $:get, state, view, project, MIN_YEAR:-403, MAX_YEAR:1945,
    shortYear: n => n+'年', indexFor: n => n+402, numberOfSteps:2347,
    narrowLayout:{matches:false}, hideTooltip() {}, scheduleMap() {}, stopPlaying() {},
    jumpTo: year => {state.year=year; layer.updateYear();}, maximumZoom: () => 64
  });
  for (const file of ['heritage-data.js','heritage.js']) {
    vm.runInContext(readFileSync(join(__dirname,'../china',file),'utf8'),context);
  }
  const layer = vm.runInContext('createHeritageLayer()',context);
  const sites = vm.runInContext('heritageBuildings',context);
  const at = year => {state.year=year; layer.updateYear();};
  const toggle = () => get('heritage-toggle').listeners.click();
  const visible = () => layer.markers().flatMap(m => m.sites).map(site => site.id);
  return {layer, sites, get, state, view, project, at, toggle, visible};
}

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
  const {layer,toggle,visible,at,sites} = harness();
  assert.equal(layer.enabled,false);
  assert.equal(visible().length,0);
  toggle();
  for (const [year,id,shown] of [
    [117,'taishi',false],[118,'taishi',true],[597,'anji',false],[605,'anji',true],
    [781,'nanchan',false],[782,'nanchan',true],[1120,'liuhe',true],[1121,'liuhe',false],
    [1155,'liuhe',false],[1156,'liuhe',true],[1739,'chengtian',false],[1820,'chengtian',true]
  ]) {
    at(year);
    assert.equal(visible().includes(id),shown,year+' '+id);
  }
  at(1945);
  assert.equal(visible().length,sites.length);
  toggle();
  assert.equal(visible().length,0);
});

test('all catalogue records are reachable, milestone buttons jump and out-of-range years stay readable', () => {
  const {toggle,at,get,layer,sites,state} = harness();
  toggle();
  const picker = get('heritage-picker');
  for (const site of sites) {
    picker.value = site.id;
    picker.listeners.change();
    assert.equal(layer.selected,site);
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
  toggle();
  assert.equal(layer.selected,null);
  assert.equal(get('heritage-ticks').hidden,true);
  assert.equal(get('heritage-detail').hidden,true);
});

test('clusters open a disambiguation list and their geographic anchor stays on a member', () => {
  const {toggle,at,layer,project,get} = harness();
  toggle();
  at(1945);
  const groups = layer.markers();
  const group = groups.find(g => g.sites.length > 1);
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
