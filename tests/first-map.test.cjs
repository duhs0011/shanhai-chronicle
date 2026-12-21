const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {gzipSync} = require('node:zlib');
const {execFileSync} = require('node:child_process');
const root = path.join(__dirname,'..');
const read = name => fs.readFileSync(path.join(root,name),'utf8');
const page = read('china/index.html');

test('the event directory and first article stream in without any additional file',()=>{
  const calendar=vm.runInNewContext(read('china/chronicles.js')+'\neventCalendar(chronicles)');
  for(const html of [page,read('index.html')]) {
    const early=html.indexOf("performance.mark?.('atlas-opening-story')");
    const ready=html.indexOf("performance.mark?.('atlas-events-ready')");
    assert.ok(early>0 && early<html.indexOf("performance.mark?.('atlas-first-map')"));
    assert.ok(ready>html.indexOf("performance.mark?.('atlas-timeline-ready')"));
    assert.doesNotMatch(html,/<link[^>]+rel="stylesheet"|<script\s+[^>]*\ssrc=/);
    assert.ok(gzipSync(html.slice(0,html.indexOf('</header>'))).length<4096);
    assert.ok(gzipSync(html.slice(0,early)).length<20*1024);
    assert.ok(html.includes('id="event-total">'+calendar.entries.length.toLocaleString('en-US')+'</span>'));
    assert.ok(html.includes(read('china/chronicles.js').trim()));
    assert.ok(html.includes(read('china/event-panel.js').trim()));
    const boot=JSON.parse(html.match(/^const openingStories = (.*);$/m)[1]);
    const firstEnd=JSON.parse(html.match(/^const ATLAS = (.*);$/m)[1]).slices[0][1];
    const expected=calendar.entries.filter(e=>e.event.year<=firstEnd);
    assert.deepEqual(boot.map(row=>row.title),Array.from(expected,e=>e.event.title));
    for(const [i,{chapter,index}] of expected.entries()){
      const row=JSON.parse(read('china/'+chapter.pack.split('?')[0]))[chapter.id][index];
      assert.deepEqual([boot[i].cause,boot[i].outcome,boot[i].sources,boot[i].note],row);
    }
  }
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
  const rings = [...start.land,...start.lakes,...slice[3].flatMap(id=>start.features[id][3])];
  for (const id of rings) {
    if (!(id in data.rings)) data.rings[id]=pack[id];
    assert.ok(start.rings[id] && !(id in more.rings),'missing/duplicated ring '+id);
  }
  assert.deepEqual({...start.rings,...more.rings},data.rings);
  assert.deepEqual(Object.values({...start.features,...more.features}),structuredClone(data.features));
  assert.deepEqual(more.rivers,data.rivers);
  assert.equal(JSON.stringify(start.slices),JSON.stringify(ranges.map(r=>[r.from,r.to,r.dynasty,r.ids])));
});
