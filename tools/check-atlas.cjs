'use strict';
// node tools/check-atlas.cjs [--write] — exercise the same point-in-polygon,
// chronology, and documented city exceptions used by the browser, offline.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {runInNewContext} = require('node:vm');
const dir = path.join(__dirname,'../china');
const read = file => fs.readFileSync(path.join(dir,file),'utf8');
const page = read('index.html');
function part(first,last,source=page) {
  const a = source.indexOf(first), b = source.indexOf(last,a);
  assert(a >= 0 && b > a,first);
  return source.slice(a,b);
}
const data = JSON.parse(read('../tools/atlas.json'));
const ranges = runInNewContext(read('late-tang.js')+'\nbuildMapRanges(data)',{data});
const chunks = JSON.parse(page.match(/^const atlasRingChunks = (.*);$/m)[1]);
const inline = new Set(Object.keys(data.rings).map(Number));
for (const chunk of chunks) if (chunk) Object.assign(data.rings,JSON.parse(read(chunk.url)));
for (const r of ranges) {
  for (const id of r.ids) for (const ring of data.features[id][3]) {
    assert(inline.has(ring) || chunks[r.dynasty]?.ids.includes(ring),'Missing geometry in '+r.from+' ring '+ring);
    assert(data.rings[ring]);
  }
}
const api = runInNewContext([
  read('late-tang.js'), read('map-codec.js'), read('modern-cities.js'),
  read('city-control-early.js'), read('city-control-late.js'), read('relief.js'),
  part('const importantColors =','const $ ='),part('const ringCache =','function makePath('),
  'function makePath() {}',part('function getFeature(','let landPath = openingMap'),
  'let legendChronology;',part('const polityYears =','for (const [rank, encoded]'),
  part('function outsidePeriod(','function formatLegendChronology('),
  part('function independentControlAt(','function matchModernCity(',read('map-tools.js')),
  '({cities,layerFor,featureAt,outsidePeriod,independentControlAt,relief:window.atlasRelief})'
].join('\n'),{ATLAS:data,window:{}});
const history = {titles:[],cities:{}};
const titleIDs = new Map();
const gaps = new Map();
let previous, years = 0, deferred = 0;
for (const r of ranges) {
  const layer = api.layerFor(r);
  const areas = api.cities.map(c=>api.featureAt(c.lon,c.lat,layer));
  for (let y = r.from; y <= r.to; y++) {
    if (!y) continue;
    assert.equal(y,previous ? previous.y + (previous.y === -1 ? 2 : 1) : -403);
    years++;
    const colors = new Map(), expired = new Set();
    for (const f of layer) {
      if (api.outsidePeriod(f.title,y)) {
        expired.add(f.title);
        deferred++;
        const start = gaps.get(f.title)?.[0] ?? y;
        gaps.set(f.title,[start,y]);
      }
      const pair = [f.color,api.relief.color(f.colorTitle ?? f.title,f.color)];
      const key = f.lineage || f.title;
      const prior = previous?.colors.get(key) || colors.get(key);
      if (prior) assert.deepEqual(pair,prior,'Unexpected colour change '+y+' '+key);
      colors.set(key,pair);
    }
    for (const [i,city] of api.cities.entries()) {
      const area = areas[i]?.title;
      const title = api.independentControlAt(city,y)?.title ??
        (expired.has(area) ? '当年归属待考' : area ?? '图幅未标注归属');
      if (!titleIDs.has(title)) titleIDs.set(title,history.titles.push(title)-1);
      const id = titleIDs.get(title);
      const spans = history.cities[city.name] ??= [];
      if (spans.at(-1)?.[1] !== id) spans.push([y,id]);
    }
    previous = {y,colors};
  }
}
assert.equal(previous.y,1945);
assert.equal(years,2348);
console.log({years,transitions:years-1,ranges:ranges.length,cities:api.cities.length,deferred},Object.fromEntries(gaps));
assert.equal(deferred,0,'A plate uses a title outside its documented period');
function named(year,title) {
  const r = ranges.find(r=>r.from<=year && r.to>=year);
  const f = api.layerFor(r).find(f=>f.title===title);
  assert(f,year+' lacks '+title);
  return f;
}
// Guard both against dropping an essential link and joining two different
// rulers of the same region. A colour match by itself is not sufficient.
for (const [year,from,to] of [
  [220,'曹操','曹魏'],[221,'刘备','蜀汉'],[222,'孙权','孙吴'],
  [618,'隋（李渊掌权）','唐'],[907,'宣武（朱温）','后梁'],
  [907,'河东（李克用）','晋'],[907,'两浙（钱镠）','吴越'],[907,'西川（王建）','前蜀'],
  [907,'武安军（马殷）','楚（马楚）'],[909,'威武军（王审知）','闽'],
  [918,'大越（刘岩）','南汉'],[924,'荆南（高季兴）','荆南（南平）'],
  [947,'契丹','辽'],[1127,'北宋','南宋'],[1271,'大蒙古国','元'],
  [1368,'吴（朱元璋）','明'],[1636,'后金','清'],
]) {
  const a = named(year-1,from), b = named(year,to);
  assert(a.lineage && a.lineage===b.lineage,from+' → '+to);
}
assert.notEqual(named(1366,'吴（张士诚）').lineage,named(1367,'吴（朱元璋）').lineage);
assert.notEqual(named(316,'晋').lineage,named(907,'晋').lineage);
for (const [city,year,title] of [
  ['广州',907,'清海军（刘隐）'],['荆州',907,'荆南（高季昌）'],['宝鸡',907,'岐（李茂贞）'],
  ['昆明',906,'大长和'],['福州',907,'威武军（王审知）'],['成都',220,'刘备'],
  ['西安',616,'隋'],['南京',1351,'元'],['苏州',1356,'周（张士诚）'],
]) {
  const span = history.cities[city].findLast(([from])=>from<=year);
  assert.equal(history.titles[span[1]],title,city+' '+year);
}
const filename = 'atlas-data/city-history.json';
const output = JSON.stringify(history)+'\n';
if (process.argv.includes('--write')) fs.writeFileSync(path.join(dir,filename),output);
else assert(read(filename).trim()===output.trim(),'Regenerate city history with node tools/check-atlas.cjs --write');
