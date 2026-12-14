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
  const slice = start.slices.find(([a,b])=>a<=1142 && 1142<=b);
  const rings = [...start.land,...start.lakes,...slice[3].flatMap(id=>start.features[id][3])];
  for (const id of rings) assert.ok(start.rings[id] && !(id in more.rings),'missing/duplicated ring '+id);
  assert.deepEqual({...start.rings,...more.rings},data.rings);
  assert.deepEqual(Object.values({...start.features,...more.features}),structuredClone(data.features));
  assert.deepEqual(more.rivers,data.rivers);
  assert.equal(JSON.stringify(start.slices),JSON.stringify(ranges.map(r=>[r.from,r.to,r.dynasty,r.ids])));
});
