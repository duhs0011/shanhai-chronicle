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
  '({cities,layerFor,featureAt,outsidePeriod,independentControlAt,seatAt,datedSeats,relief:window.atlasRelief})'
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
// Validate the actual marker resolver against independently bounded windows.
// Stationary seats and moving cities retain their original geographic points.
// A gap must have an explicit reason. Never fill an interval by interpolation.
const catalog = JSON.parse(read('../tools/historic-places.json'));
const source = read('map-tools.js');
const state = {};
const places = runInNewContext([
  part('const historicalCitiesByPolity','function refreshHistoricalCities()',source),
  part('function regimeAt(','function independentControlAt(',source),
  part('function matchModernCity(','function showModernCities(',source),
  'const availableCities = () => cities;',
  'linkCityRecords();',
  '({currentHistoricPlaces,historicSites,historicEntry,placeFor,historicSearchNames,isCapital})',
].join('\n'),{...api,state});
const {historicSites:sites} = places;
assert.deepEqual([...sites.keys()].sort(),Object.keys(catalog).sort(),'City index changed');
for (const [key,{window:[from,to],spans,breaks=[],sources}] of Object.entries(catalog)) {
  assert(from && to && from<=to && from>=-403 && to<=1945,key);
  if (spans.length) assert(sources?.length && sources.every(s => s.startsWith('https://') || s.startsWith('http://')),key);
  for (const list of [spans,breaks]) {
    let previous = from-1;
    for (const [a,b,name,lon,lat] of list) {
      assert(Number.isInteger(a) && Number.isInteger(b) && a && b && a>previous && b>=a && b<=to && name,key+' '+a);
      assert((lon==null && lat==null) || (lon>=60 && lon<=150 && lat>=10 && lat<=60),key+' '+name);
      previous=b;
    }
  }
}
let cityYears=0;
const errors = new Set(), points = new Map();
for (const r of ranges) {
  state.activeFeatures = api.layerFor(r);
  for(let year=r.from;year<=r.to;year++) {
    if (!year) continue;
    state.year=year;
    const visible=places.currentHistoricPlaces();
    const seen = new Set();
    for (const place of visible) {
      const key=place.linkedCity?.name ?? '*'+place.lon+','+place.lat;
      assert(!seen.has(key) && sites.has(key),key+' '+year);
      assert(place.polity && place.kind && place.name && place.from<=year && place.to>=year,key);
      assert(Number.isFinite(place.lon) && Number.isFinite(place.lat),key);
      seen.add(key);
      cityYears++;
      points.set(key+'@'+year,place);
    }
    for (const [key,site] of sites) {
      const {window:[first,last],breaks=[]}=catalog[key];
      const expected=year>=first && year<=last && !breaks.some(([a,b])=>a<=year && year<=b);
      if (expected!==seen.has(key)) errors.add(key+' '+year+' coverage '+expected);
      if (site.city) {
        const mark=points.get(key+'@'+year);
        const name=places.historicEntry(site,year)?.name;
        if (mark?.name!==name) errors.add(key+' '+year+' '+name+' vs '+mark?.name);
      }
    }
  }
}
assert.equal(errors.size,0,[...errors].slice(0,20).join(', '));
console.log({sites:sites.size,cityYears,documentedBreaks:Object.values(catalog).flatMap(c=>c.breaks??[]).length});
// Transitions include calendar-year renames with no change of ruler, a new
// dynasty with no rename, and a change of site with an unchanged name.
for (const [key,year,name,polity,lon] of [
  ['苏州',690,'苏州','武周'],['苏州',906,'苏州','两浙（钱镠）'],['苏州',907,'苏州','吴越'],
  ['苏州',1112,'苏州','北宋'],['苏州',1113,'平江府','北宋'],['苏州',1126,'平江府','北宋'],
  ['苏州',1127,'平江府','南宋'],['苏州',1275,'平江府','南宋'],['苏州',1276,'平江路','元'],
  ['苏州',1356,'隆平府','周（张士诚）'],['苏州',1357,'平江路','张士诚（奉元）'],
  ['杭州',1128,'杭州'],['杭州',1129,'临安府'],['南京',1128,'江宁府'],['南京',1129,'建康府'],
  ['绍兴',1130,'越州'],['绍兴',1131,'绍兴府'],['扬州',742,'广陵郡'],['镇江',1113,'镇江府'],
  ['宁波',1194,'庆元府'],['福州',1276,'福安府'],['广州',690,'广州','武周'],
  ['武汉',1100,'鄂州'],['鄂州',1100,'武昌县'],['上海',1925,'上海'],
  ['太原',978,'太原府',null,112.47],['太原',979,'唐明镇',null,112.55],
  ['洛阳',604,'洛阳',null,112.69],['洛阳',605,'东都洛阳',null,112.46],
  ['许昌',220,'许县',null,114.00971],['许昌',423,'颍阴县',null,113.81975],
  ['重庆',1188,'恭州'],['重庆',1189,'重庆府'],['成都',1000,'益州'],
]) {
  const point=points.get(key+'@'+year);
  assert.equal(point?.name,name,key+' '+year);
  if(polity) assert.equal(point.polity,polity,key+' '+year);
  if(lon) assert.equal(point.lon,lon,key+' '+year);
}
assert(!places.isCapital(points.get('*126.56,37.97@1232')));
assert(places.isCapital(points.get('*126.56,37.97@1270')));
assert(!places.isCapital(points.get('*129.17,44.12@790')));
for (const year of [1112,1113,1127,1276]) {
  state.year = year;
  const aliases = places.historicSearchNames().get(sites.get('苏州').city) ?? [];
  assert.equal(aliases.includes('平江城'),year===1113 || year===1127);
}

// A plate is a regional snapshot, a seat records local control at year-end,
// and a story describes a moment. Compare each against reviewed expectations,
// never force all three to agree or silently move a point to the nearest city.
const reviews=JSON.parse(read('../tools/event-sites.json'));
const bySite=new Map(reviews.map(([key,...row])=>[key,row]));
const seats=JSON.parse(read('../tools/dated-seats.json'));
assert.equal(JSON.stringify(api.datedSeats),JSON.stringify(seats));
const cityMap=new Map(api.cities.map(c=>[c.name,c]));
const assigned=new Set();
let seatYears=0;
for(const [place,x,y,a,b,title,note,source,city] of seats) {
  assert(a && b && a>=-403 && b<=1945 && b>=a && Number.isInteger(a) && Number.isInteger(b));
  assert(place && title && note && source && x>50 && x<155 && y>5 && y<62,place);
  if(city) assert(cityMap.has(city),place+' → '+city);
  for(let year=a;year<=b;year++) {
    if(!year) continue;
    seatYears++;
    const key=place+' '+year;
    for(const target of [[x,y].join(','),city].filter(Boolean)) {
      const code=year+'@'+target;
      assert(!assigned.has(code),'Overlapping seat '+key+' '+target);
      assigned.add(code);
    }
    assert.equal(api.seatAt({lon:x,lat:y},year)?.title,title,key);
    if(city) {
      assert.equal(api.independentControlAt(cityMap.get(city),year)?.title,title,key);
      const span=history.cities[city].findLast(([start])=>start<=year);
      assert.equal(history.titles[span[1]],title,'Stale city display '+key);
    }
  }
}
const {calendar,pins}=runInNewContext(read('chronicles.js')+
  '\n({calendar:eventCalendar(chronicles), pins:eventMapLayer(new URLSearchParams("events=1"))})',{URLSearchParams});
assert.equal(bySite.size,reviews.length);
assert.equal(calendar.entries.length,bySite.size,'Review every event, including inline chapters');
const packs=new Map(), eventYears=new Set(), reviewedKeys=new Set();
let unmapped=0, local=0;
function plateAt(year,lon,lat) {
  const r=ranges.find(s=>s.from<=year && year<=s.to);
  return api.featureAt(lon,lat,api.layerFor(r))?.title ?? null;
}
for(const entry of calendar.entries) {
  const {chapter,index,event}=entry;
  const key=chapter.id+':'+(index+1);
  assert(!reviewedKeys.has(key) && bySite.has(key),key);
  reviewedKeys.add(key);
  const [year,title,label,reason,,[name,x,y,expected,seat]]=bySite.get(key);
  const [then,now,lon,lat]=event.place;
  assert.equal(event.year,year,key);
  assert.equal(event.title,title,key);
  assert.equal(event.siteLabel,label,key);
  assert.equal(then,name,key);
  assert(now && year && label && reason && Number.isFinite(lon) && Number.isFinite(lat),key);
  assert.equal(lon,x,key); assert.equal(lat,y,key);
  const area=plateAt(year,lon,lat);
  assert.equal(area,expected,'Review plate change at '+key+' '+year+' '+then);
  const record=api.seatAt({lon,lat},year);
  assert.equal(record?.title ?? null,seat,'Review local control at '+key);
  if(!area) unmapped++;
  if(record) local++;
  eventYears.add(year);
  let {siteNote,sources,cause,outcome}=event;
  if(chapter.pack) {
    if(!packs.has(chapter.pack)) packs.set(chapter.pack,JSON.parse(read(chapter.pack.split('?')[0])));
    [cause,outcome,sources,,siteNote]=packs.get(chapter.pack)[chapter.id][index];
  }
  assert(cause && outcome && sources?.length && siteNote?.startsWith(reason),key+' missing documentation');
  if(!area && !seat) assert(siteNote.includes('仅标事件地点'),key);
  assert.equal(pins.annotation(year,entry),event);
  assert.equal(pins.annotation(year===-1 ? 1 : year+1,entry),null,'Stale pin '+key);
  assert.equal(calendar.fromLink(chapter.id,index+1),entry);
}
for(const [key,,,x,y,why] of JSON.parse(read('../tools/site-revisions.json'))) {
  const rest=bySite.get(key);
  const geo=rest.at(-1);
  assert(why.includes('https://') && x===geo[1] && y===geo[2],key+' site revision');
}
for(const [lon,lat,changes] of [
  [108.85,37.99,[[981,'党项（定难军）'],[982,'北宋'],[984,'北宋'],[985,'宋与党项争夺'],[997,'党项（定难军）']]],
  [106.2,37.99,[[979,'北宋'],[1001,'北宋'],[1002,'党项（定难军）']]],
  [100.45,38.93,[[1027,'甘州回鹘'],[1028,'党项（定难军）']]],
  [102.63,37.93,[[1003,'凉州（六谷部）'],[1032,'党项（定难军）']]],
  [119.3,26.08,[[945,'李仁达部'],[946,'李仁达部'],[947,'吴越']]],
  [118.78,32.06,[[937,'齐（徐知诰）'],[939,'南唐']]],
  [116.35,39.89,[[1122,'金'],[1123,'燕云（金、宋）'],[1125,'金']]],
  [89.53,42.85,[[866,'高昌回鹘'],[979,'高昌回鹘'],[1037,'高昌回鹘']]],
]) for(const [y,name] of changes) assert.equal(plateAt(y,lon,lat),name,lon+' '+lat+' '+y);
assert.equal(points.get('北京@1123')?.name,'燕山府');
assert.equal(points.get('北京@1123')?.polity,'北宋');
assert.equal(points.get('襄阳@1273')?.polity,'元');
assert.equal(points.get('开封@1127')?.polity,'南宋');
assert.equal(calendar.sameYear(982).length,2);
assert.equal(new Set(calendar.sameYear(1127).filter(e=>e.event.place[0]==='汴京').map(e=>e.event.siteLabel)).size,3);
console.log({events:reviewedKeys.size,eventYears:eventYears.size,periods:seats.length,seatYears,local,unmapped});
