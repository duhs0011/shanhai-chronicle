const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {gzipSync} = require('node:zlib');
const {createHash} = require('node:crypto');
const {execFileSync} = require('node:child_process');
const root = path.join(__dirname,'..');
const read = name => fs.readFileSync(path.join(root,name),'utf8');
const page = read('china/index.html');

test('the first mapped event fits in 14 KiB and the complete directory loads independently',()=>{
  const calendar=vm.runInNewContext(read('china/chronicles.js')+'\neventCalendar(chronicles)');
  for(const html of [page,read('index.html')]) {
    const early=html.indexOf('<!-- end opening-story -->');
    const painted=html.indexOf('<!-- end first-paint -->');
    const ready=html.indexOf("performance.mark?.('atlas-events-ready')");
    assert.ok(painted>0 && painted<early);
    assert.ok(html.indexOf('const storyIndexURL =')>early);
    assert.ok(early>0 && early<html.indexOf("performance.mark?.('atlas-first-map')"));
    assert.ok(ready>html.indexOf("performance.mark?.('atlas-timeline-ready')"));
    assert.doesNotMatch(html,/<link[^>]+rel="stylesheet"|<script\s+[^>]*\ssrc=/);
    assert.ok(gzipSync(html.slice(0,html.indexOf('</header>'))).length<4096);
    assert.ok(gzipSync(html.slice(0,painted)).length<10*1024);
    assert.ok(gzipSync(html.slice(0,early)).length<14*1024);
    assert.ok(gzipSync(html).length<112*1024);
    assert.ok(html.includes('id="event-total">'+calendar.entries.length.toLocaleString('en-US')+'</span>'));
    const index=read('china/chronicles.js');
    const hash=createHash('sha256').update(index).digest();
    assert.ok(!html.includes(index.trim()));
    assert.ok(html.includes("const storyIndexURL = 'chronicles.js?v="+hash.toString('hex').slice(0,16)+"';"));
    assert.ok(html.includes('sha256-'+hash.toString('base64')));
    assert.ok(html.includes(read('china/event-panel.js').trim()));
    const boot=JSON.parse(html.match(/^const openingStories = (.*);$/m)[1]);
    assert.equal(boot[0].year,-403);
    boot.push(...JSON.parse(html.match(/^const nextStories = (.*);$/m)[1]));
    const firstEnd=JSON.parse(html.match(/^const ATLAS = (.*);$/m)[1]).slices[0][1];
    const expected=calendar.entries.filter(e=>e.event.year<=firstEnd);
    assert.deepEqual(boot.map(row=>row.title),Array.from(expected,e=>e.event.title));
    for(const [i,{chapter,index}] of expected.entries()){
      const row=JSON.parse(read('china/'+chapter.pack.split('?')[0]))[chapter.id][index];
      assert.deepEqual([boot[i].cause,boot[i].outcome,boot[i].sources,boot[i].note],row);
    }
  }
});

test('a delayed directory keeps opening steps local and only resumes a still-current selection',()=>{
  const requests=[], moves=[], status={};
  const api={
    storyIndexURL:'chronicles.js?v=0123456789abcdef',storyIndexDigest:'sha256-abc',
    storyLink:new URLSearchParams(), openingStories:[{year:-403},{year:-386},{year:-356}],
    yearRequest:1, yearPending:false, state:{year:-403,timer:123},
    step:dir=>moves.push(dir), advancePlayback:timer=>moves.push(timer),
    document:{head:{append:s=>requests.push(s)},createElement:()=>({remove(){}}),getElementById:()=>status},
    stopPlaying(){api.state.timer=null;},pendingStoryButton:null,
  };
  api.window=api;
  const {wait,finish}=vm.runInNewContext(read('china/story-loader.js')+
    '\n({wait:waitForStories,finish:()=>pendingAdvance?.()})',api);
  assert.equal(requests.length,1);
  assert.equal(wait(1,true),false);
  api.state.year=-356;
  assert.equal(wait(-1,false),false);
  assert.equal(wait(1,true),true);
  api.state.timer=null;
  finish();
  assert.deepEqual(moves,[]);
  api.state.year=1127;
  assert.equal(wait(1,false),true);
  ++api.yearRequest;
  finish();
  assert.deepEqual(moves,[]);
  assert.equal(requests.length,1);
  requests[0].onerror();
  assert.match(status.textContent,/重试/);
  api.state.year=1945;
  assert.equal(wait(1,false),true);
  assert.equal(requests.length,2);
  api.chronicle={};
  finish();
  assert.deepEqual(moves,[1]);
  assert.equal(wait(1,false),false);
});

test('both entries paint a real, self-contained first frame before loading more data',()=>{
  execFileSync(process.execPath,['tools/version-assets.cjs','--check'],{cwd:root});
  for (const html of [page,read('index.html')]) {
    const first = html.indexOf("performance.mark?.('atlas-first-map')");
    const interactive = html.indexOf("performance.mark?.('atlas-timeline-ready')");
    assert.ok(first > 0 && interactive > first);
    const until = pos => html.slice(0,html.indexOf('</script>',pos)+9);
    assert.doesNotMatch(until(interactive), /location\.replace\(|<link[^>]+rel="stylesheet"|<script\s+[^>]*\ssrc=/);
    assert.ok(gzipSync(until(first)).length <= 46*1024,'first canvas over 46 KiB gzip');
    assert.ok(gzipSync(until(interactive)).length <= 56*1024,'timeline over 56 KiB gzip');
    assert.match(until(first),/state\.activeFeatures = layerFor\(openingRange\)/);
    assert.ok(interactive < html.indexOf('const additionalAtlas ='));
    assert.ok(interactive < html.indexOf('const toolsURL ='));
  }
});

test('compiled periods, features and shapes reconstruct the complete dated source',()=>{
  const data = JSON.parse(read('tools/atlas.json'));
  const ranges = vm.runInNewContext(read('china/late-tang.js')+'\nbuildMapRanges(data)',{data});
  const get = key => JSON.parse(page.match(new RegExp('^const '+key+' = (.*);$','m'))[1]);
  const start = get('ATLAS'), more = get('additionalAtlas');
  const slice = start.slices[0];
  assert.equal(slice[0],-403);
  const pack = JSON.parse(read('china/'+get('atlasRingChunks')[slice[2]].url));
  const rings = slice[3].flatMap(id=>start.features[id][3]);
  for (const id of rings) {
    if (!(id in data.rings)) data.rings[id]=pack[id];
    assert.ok(start.rings[id] && !(id in more.rings),'missing/duplicated ring '+id);
  }
  assert.deepEqual({...start.rings,...more.rings},data.rings);
  const preview=JSON.parse(page.match(/^const openingMap = paintOpeningMap\((.*)\);$/m)[1]);
  const {decode,mass}=vm.runInNewContext(read('china/map-codec.js')+
    page.slice(page.indexOf('const mass ='),page.indexOf('function ringData('))+'\n({decode,mass})');
  assert.ok(preview.land.length && preview.lakes.length);
  assert.equal(preview.features.length,slice[3].length);
  for(const [title,role,anchor,area,color,paths] of preview.features) {
    const feature=Object.values(start.features).find(f=>f[0]===title);
    assert.deepEqual([title,role,anchor],feature.slice(0,3));
    assert.match(color,/^#[0-9a-f]{6}$/i);
    assert.equal(paths.length,feature[3].length);
    const drawnArea=Math.abs(paths.reduce((s,path)=>s+mass(decode(path,10)),0));
    assert.ok(Math.abs(drawnArea/area-1)<.05,title);
  }
  assert.deepEqual(Object.values({...start.features,...more.features}),structuredClone(data.features));
  assert.deepEqual(more.rivers,data.rivers);
  assert.equal(JSON.stringify(start.slices),JSON.stringify(ranges.map(r=>[r.from,r.to,r.dynasty,r.ids])));
});
