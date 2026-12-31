const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');

const script = readFileSync(join(__dirname,'../china/share-view.js'),'utf8');
function setup(search, {path='china/', startup, ...overrides}={}) {
  const input = new URL('https://example.org/shanhai-chronicle/' + path + search);
  const base = path === '' ? new URL('./china/',input) : input;
  const timers = new Map();
  const writes = [], clips = [], attempts = [];
  const state = {year:1142,showCities:true,showModernBoundaries:true,showHistoricalCities:false,
    activeFeatures:[{title:'南宋'}],cityControlMarkers:[],highlighted:null};
  const view = {lon:105.5,lat:35.7,zoom:1};
  const elements = {
    'share-status':{},
    'share-map':{addEventListener(event,fn) {this[event] = fn;}},
    'modern-boundary-toggle':{click(){state.showModernBoundaries = false;}},
    'historical-city-toggle':{click(){state.showHistoricalCities = true;}},
  };
  const env = {
    location:input,URL,URLSearchParams,window:{addEventListener(){}},
    history:{replaceState(a,b,url) {input.href = new URL(url,base).href; writes.push(input.hash);}},
    navigator:{clipboard:{async writeText(text) {clips.push(text);}}},
    $(id){return elements[id];},MIN_YEAR:-403,MAX_YEAR:1945,
    mapLimits:{west:66,east:143,south:13,north:57},limitPan(){},
    shortYear:y=>y+'年',state,view,
    cities:[{name:'杭州',fullName:'杭州市',lon:120.16,lat:30.25}],
    setCityMode:on=>{state.cityMode = on;},
    selectModernCity:city=>{state.selectedCity = city;},
    showModernCities:show=>{state.showCities = show;},
    heritage:{async restore(c,id) {
      attempts.push([c,id]); this.category=c; if (id) this.selected={nationalId:id}; return true;
    }},
    async changeYear(year) {state.year = year; state.activeFeatures = [{title:'唐'}]; return true;},
    renderLegend(){},renderPeriodSelection(){},scheduleMap(){},
    setTimeout(fn) {timers.set(fn,fn);return fn;},clearTimeout(fn) {timers.delete(fn);},
    ...overrides,
  };
  env.startup = startup;
  const api = vm.runInNewContext(script+';createMapSharing(startup)',env);
  return {api,env,writes,clips,attempts,input,state,view,share:elements['share-map'].click,
    flush(){for (const fn of timers.values()) fn(); timers.clear();}};
}

test('timeline updates preserve the entry path and query even with a different document base',async()=>{
  for (const path of ['', 'china/']) {
    const mock=setup('?utm_source=news#year=889',{path});
    await mock.api.ready;
    mock.state.year=900;
    mock.api.sync();
    mock.flush();
    assert.equal(mock.input.href,'https://example.org/shanhai-chronicle/'+path+'?utm_source=news#year=900');
    await mock.share();
    assert.deepEqual(mock.clips,['https://example.org/shanhai-chronicle/'+path+'#year=900']);
  }
});

test('shared views carry map, year, layers, focus, city changes and national ID without tracking parameters', async () => {
  const mock=setup('?utm_source=news#year=889&city=杭州市&map=120.5,30.5,18.2&mode=changes&history=1&boundaries=0&focus=唐&category=2&site=1-0072-3-025');
  await mock.api.ready;
  assert.equal(mock.api.restoring,false);
  assert.equal(mock.state.year,889);
  assert.equal(mock.state.cityMode,true);
  assert.equal(mock.state.selectedCity.name,'杭州');
  assert.equal(mock.state.highlighted,'唐');
  assert.equal(mock.state.showModernBoundaries,false);
  assert.equal(mock.state.showHistoricalCities,true);
  assert.deepEqual(mock.view,{lon:120.5,lat:30.5,zoom:18.2});
  assert.deepEqual(mock.attempts,[[2,'1-0072-3-025']]);
  await mock.share();
  assert.equal(mock.clips.length,1);
  const link=new URL(mock.clips[0]);
  assert.equal(link.search,'');
  assert.equal(link.pathname,'/shanhai-chronicle/china/');
  const reopened=setup(link.hash);
  await reopened.api.ready;
  assert.deepEqual(reopened.state,mock.state);
  assert.deepEqual(reopened.view,mock.view);
  assert.deepEqual(reopened.attempts,mock.attempts);
});

test('invalid dates and unchecked input cannot redirect or request arbitrary records', async () => {
  for(const year of [0,-404,1946,'1.3','NaN']) {
    const bad=setup('#year='+year+'&category=2&city=杭州');
    await bad.api.ready;
    assert.equal(bad.state.year,1142);
    assert.equal(bad.state.selectedCity,undefined);
    assert.deepEqual(bad.attempts,[]);
  }
  const bad=setup('?year=-403&map=1,2,100&city=xxx&focus=%3Cs%3E&category=999&site=malicious');
  await bad.api.ready;
  assert.equal(bad.state.year,-403);
  assert.equal(bad.state.highlighted,null);
  assert.deepEqual(bad.view,{lon:105.5,lat:35.7,zoom:1});
  assert.deepEqual(bad.attempts,[]);
  const valid=setup('#year=1945&category=0&site=../x&modern=0');
  await valid.api.ready;
  assert.deepEqual(valid.attempts,[[0,undefined]]);
  assert.equal(valid.state.showCities,false);
});

test('pending restoration neither replaces URL nor overwrites newer selections', async () => {
  let resolve;
  const mock=setup('#year=889&focus=唐&city=杭州',{changeYear:()=>new Promise(r=>{resolve=r;})});
  assert.ok(mock.api.restoring);
  mock.api.sync();mock.flush();
  assert.equal(mock.writes.length,0);
  mock.state.year=500;mock.state.selectedCity=null;mock.view.lon=110;
  resolve(false);
  await mock.api.ready;
  assert.equal(mock.state.highlighted,null);
  assert.equal(mock.state.selectedCity,null);
  assert.equal(mock.view.lon,110);
  for(let i=1;i<=60;i++){ mock.state.year=500+i;mock.api.sync(); }
  mock.flush();
  assert.deepEqual(mock.writes,['#year=560&map=110%2C30.25%2C2.1']);
  mock.api.sync();mock.flush();
  assert.equal(mock.writes.length,1);
});

test('canceling native share never writes to clipboard',async()=>{
  const mock=setup('');
  mock.env.navigator.share=async()=>{throw Object.assign(new Error(),{name:'AbortError'});};
  await mock.api.ready;
  await mock.share();
  assert.deepEqual(mock.clips,[]);
});

test('a slow city index cannot drop changes mode from the shared URL',async()=>{
  let finish;
  const mock=setup('#year=1142&city=杭州&mode=changes',{
    setCityMode:()=>new Promise(resolve=>{finish=resolve;}),
  });
  await new Promise(resolve=>setImmediate(resolve));
  mock.api.sync();
  mock.flush();
  assert.equal(mock.api.restoring,true);
  assert.equal(mock.writes.length,0);
  mock.state.cityMode=true;
  finish();
  await mock.api.ready;
  mock.flush();
  assert.match(mock.input.hash,/mode=changes/);
});


test('a shared view arriving after an early zoom and year change preserves both',async()=>{
  const mock=setup('#year=889&city=杭州&history=1&map=120,31,3&focus=唐',{
    startup:{moved:true,changedYear:true},
    changeYear(){throw new Error('should not load 889 again');},
  });
  await mock.api.ready;
  assert.equal(mock.state.year,1142);
  assert.equal(mock.state.selectedCity.name,'杭州');
  assert.equal(mock.state.showHistoricalCities,true);
  assert.equal(mock.state.highlighted,null);
  assert.deepEqual(mock.view,{lon:105.5,lat:35.7,zoom:1});
  mock.flush();
  assert.match(mock.writes[0],/^#year=1142&city=/);
});

test('a share made before the directory arrives retains only the matching year selection',async()=>{
  const hash='year=1127&chapter=song&step=6&events=1&story=0';
  const mock=setup('#'+hash,{storyLink:new URLSearchParams(hash),storyPinsDefault:false});
  await mock.api.ready;
  await mock.share();
  const selection = i => new URLSearchParams(new URL(mock.clips[i]).hash.slice(1));
  assert.deepEqual([...selection(0)].sort(),[...new URLSearchParams(hash)].sort());
  mock.state.year=1128;
  await mock.share();
  assert.equal(selection(1).has('chapter'),false);
  assert.equal(selection(1).has('step'),false);
  assert.equal(selection(1).get('events'),'1');
});

test('a same-year event preserves city tracking, overlays and map coordinates in a single link',async()=>{
  const mock=setup('#year=1127&city=杭州&map=120.5,30.5,2&mode=changes&history=1',
    {chronicle:{appendSelection(p){p.set('chapter','song');p.set('step','6');}}});
  await mock.api.ready;
  await mock.share();
  const p=new URLSearchParams(new URL(mock.clips[0]).hash.slice(1));
  assert.deepEqual(['year','chapter','step','city','map','mode','history'].map(k=>p.get(k)),
    ['1127','song','6','杭州','120.5,30.5,2','changes','1']);
});

test('shared heritage links preserve multiple categories, layer visibility and selected monuments', async () => {
  for (const on of [true,false]) {
    const key=on ? 'category' : 'catalogue';
    const heritage={
      async restore(indices,id,show){
        this.catalogueCategory=indices.join(',');
        this.category=show ? this.catalogueCategory : null;
        if (id) this.selected={nationalId:id};
        return true;
      }
    };
    const mock=setup('#year=1279&'+key+'=3,2,3&site=1-0072-3-025',{heritage});
    await mock.api.ready;
    assert.equal(heritage.catalogueCategory,'2,3');
    assert.equal(heritage.category,on?'2,3':null);
    await mock.share();
    const params=new URLSearchParams(new URL(mock.clips[0]).hash.slice(1));
    assert.equal(params.get(key),'2,3');
    assert.equal(params.get('site'),on?'1-0072-3-025':null);
    assert.ok(!params.has(on?'catalogue':'category'));
  }
  for (const invalid of ['1,6','0,','1,a','1,2,3,4,5,0,2']) {
    const mock=setup('#year=1142&category='+invalid);
    await mock.api.ready;
    assert.equal(mock.attempts.length,0);
  }
});
