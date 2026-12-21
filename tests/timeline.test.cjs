const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');

const read = path => readFileSync(join(__dirname,'../china',path),'utf8');
const html = read('index.html') + '\n' + read('map-tools.js');
function section(start,end) {
  const a = html.indexOf(start), b = html.indexOf(end,a+start.length);
  assert.ok(a>=0 && b>a,'Missing timeline code: '+start);
  return html.slice(a,b);
}

// Keep real dates, chunk validation, step targets and DOM event handlers.
// Rendering is stubbed. Each request only returns when the test releases it.
const source = new vm.Script([
  section('const ATLAS =','</script>'),
  section('const atlasRingChunks =','function clearOrFocus('),
  section('const [MIN_YEAR, MAX_YEAR]', 'const view ='),
  "const slider = $('year-slider');",
  section('const atlasDataPromises =','let prefecturePending'),
  section('function commitYear(', 'function updatePlayButton('),
  section('function updatePlayButton(', 'const yearInput ='),
  section('let cityHistory,', 'function cityEvidence('),
  'function finishIndex() {',
  section('const additionalAtlas =', 'const lateTangRegionNotes ='),
  'completeIndex(); }',
  'changeYear(state.year); ({state, slider, jumpTo, indexFor, setCityMode, finishIndex})',
].join('\n'));

function setup(complete=true,chronicle) {
  const elements = {}, requests = [], timers = new Set();
  const $ = id => elements[id] ??= {
    style:{setProperty(){}}, parentElement:{}, setAttribute(){}, removeAttribute(){},
    addEventListener(type,fn) { this[type]=fn; },
  };
  const api = source.runInNewContext({
    chronicle, makePath:()=>[], openingStories:['openingStories','nextStories'].flatMap(
      name=>JSON.parse(html.match(new RegExp('^const '+name+' = (.*);$','m'))[1])),
    storyLink:new URLSearchParams(),
    $, heritage:null, mapSharing:null, availableCities:()=>[{name:'福州'}], controlAtCity:()=>null, layerFor:()=>[],
    hideTooltip(){}, scheduleMap(){}, renderLegend(){}, renderPeriodSelection(){}, updateCitySummary(){},
    setTimeout(fn,delay) { fn.delay=delay; timers.add(fn); return fn; }, clearTimeout(fn) {timers.delete(fn);},
    fetch(url) {
      return new Promise(resolve => requests.push({url,resolve}));
    },
  });
  if (complete) api.finishIndex();
  async function reply(i,status=200,data) {
    const {url,resolve} = requests[i];
    resolve({ok:status===200,status,json:()=>data ?? JSON.parse(read(url.split('?')[0]))});
    await new Promise(resolve => setImmediate(resolve));
  }
  function drag(year) {
    api.slider.value = api.indexFor(year);
    api.slider.input();
  }
  return {...api,$,requests,reply,drag,timers};
}

test('playing while the index is streaming advances through the opening stories offline',async()=>{
  const {state,$,requests}=setup(false);
  $('play').click();
  for (const year of [-386,-379,-378]) {
    assert.equal(state.timer.delay,750);
    await state.timer();
    assert.equal(state.year,year);
  }
  $('prev-slice').click();
  assert.equal(state.year,-379);
  assert.equal(state.timer,null);
  assert.equal(requests.length,0);
});

test('autoplay keeps the map pace when an event and its text appear',async()=>{
  const progress=[];
  const entry={event:{year:-386,title:'田氏列侯'}};
  let current;
  const {state,$}=setup(true,{
    adjacent:(year,dir)=>year===-403 && dir===1 ? {year:-386,entry} : undefined,
    onYear:(_,e)=>{current=e;},
    showProgress:ms=>progress.push(ms),
    playLabel:()=>'播放疆域与事件',
  });
  $('play').click();
  assert.equal(state.timer.delay,750);
  await state.timer();
  assert.equal(current,entry);
  assert.equal(state.timer.delay,750);
  $('play').click();
  assert.equal(state.timer,null);
  assert.deepEqual(progress,[750,750,0]);
});

test('three rapid next presses advance three frames on a cold cache and share the same download',async()=>{
  const {state,$,requests,reply,jumpTo}=setup();
  await jumpTo(1276);
  for (let i=0;i<3;i++) $('next-slice').click();
  assert.equal(state.year,1276);
  assert.match($('active-year').textContent,/1351/);
  assert.equal(requests.length,1);
  await reply(0);
  assert.equal(state.year,1351);
  await jumpTo(1276);
  for (let i=0;i<3;i++) $('next-slice').click();
  assert.equal(state.year,1351);
  assert.equal(requests.length,1);
});

test('scrubbing only fetches on settle or release, and stale responses never replace the latest map',async()=>{
  const {state,drag,requests,timers,slider,reply}=setup();
  for (const year of [-403,-200,199,589,889]) drag(year);
  assert.equal(requests.length,0);
  assert.equal(timers.size,1);
  [...timers][0]();
  assert.match(requests[0].url,/tang\./);
  drag(1500);
  drag(1945);
  slider.pointerup();
  slider.change();
  assert.equal(timers.size,0);
  assert.equal(requests.length,2);
  assert.match(requests[1].url,/roc\./);
  await reply(1);
  assert.equal(state.year,1945);
  await reply(0);
  assert.equal(state.year,1945);
  drag(889);
  assert.equal(state.year,889);
  assert.equal(requests.length,2);
});

test('failed or malformed chunks restore the original year and retry without a poisoned cache',async()=>{
  const {state,$,jumpTo,slider,indexFor,requests,reply}=setup();
  const pending = jumpTo(889);
  await reply(0,503);
  assert.equal(await pending,false);
  assert.equal(slider.value,indexFor(-403));
  assert.equal($('retry-year').hidden,false);
  $('retry-year').click();
  await reply(1,200,{});
  assert.equal(state.year,-403);
  assert.equal($('retry-year').hidden,false);
  $('retry-year').click();
  await reply(2);
  assert.equal(new Set(requests.map(r=>r.url)).size,1);
  assert.equal(state.year,889);
  assert.equal($('atlas-progress').hidden,true);
});

test('Fuzhou mode skips unchanged national frames and returns to the original step behavior',async()=>{
  const {state,$,jumpTo,setCityMode,requests,reply}=setup();
  const loaded = jumpTo(889);
  await reply(0);
  await loaded;
  state.selectedCity = {name:'福州'};
  const switching = setCityMode(true);
  await reply(1);
  await switching;
  assert.equal(state.cityMode,true);
  $('play').click();
  assert.equal(state.timer.delay,1500);
  $('play').click();
  $('next-slice').click();
  assert.equal(state.year,892);
  $('prev-slice').click();
  assert.equal(state.year,885);
  await setCityMode(false);
  await jumpTo(889);
  $('next-slice').click();
  assert.equal(state.year,891);
  assert.equal(requests.length,2);
});

test('late history data cannot reactivate a canceled city mode and is reused on the next request',async()=>{
  const {state,setCityMode,reply,requests}=setup();
  state.selectedCity = {name:'福州'};
  const pending = setCityMode(true);
  await setCityMode(false);
  await reply(0);
  await pending;
  assert.equal(state.cityMode,false);
  await setCityMode(true);
  assert.equal(state.cityMode,true);
  assert.equal(requests.length,1);
});


test('an early click waits for the metadata, while zoom and the opening slice stay usable',async()=>{
  const page=setup(false);
  await page.jumpTo(-386);
  assert.equal(page.state.year,-386);
  const first=page.jumpTo(889);
  assert.match(page.requests[0].url,/tang\./);
  await page.reply(0);
  assert.equal(page.state.year,-386);
  const last=page.jumpTo(1276);
  page.finishIndex();
  assert.equal(await first,false);
  assert.equal(await last,true);
  assert.equal(page.state.year,1276);
  assert.equal(page.requests.length,1);
});
