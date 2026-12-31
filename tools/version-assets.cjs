'use strict';

// The root and /china/ are two entry points to the same document. Keep the
// first canvas and timeline independent of any secondary HTTP request.
const fs = require('node:fs');
const path = require('node:path');
const {runInNewContext} = require('node:vm');
const {createHash} = require('node:crypto');
const root = path.resolve(__dirname, '../china');
const read = name => fs.readFileSync(path.resolve(root,name),'utf8');
const hash = name => createHash('sha256').update(read(name)).digest('hex').slice(0,16);
require('./build-stories.cjs')(root,process.argv.includes('--check'));
const page = read('index.html');
function between(a,b) {
  const start = page.indexOf(a), end = page.indexOf(b, start);
  if (start < 0 || end < start) throw new Error('Missing section: '+a);
  return page.slice(start,end);
}
const script = body => '<script>\n'+body+'\n</script>';
const css = (...styles) => '<style>\n'+styles.map(text => text.trim()).join('\n')+'\n</style>';
const sources = files => files.map(file => '// '+file+'\n'+read(file).trim()).join('\n');
const constant = (name,data) => 'const '+name+' = '+JSON.stringify(data)+';';
const data = JSON.parse(read('../tools/atlas.json'));
const lateTang = read('late-tang.js');
const ranges = runInNewContext(lateTang+'\nbuildMapRanges(data)',{data});
const year = Number(between('const state = {','const view =').match(/year: (-?\d+)/)[1]);
const selected = ranges.find(range => range.from <= year && range.to >= year);
const initial = {
  dynasties:data.dynasties,
  slices:ranges.map(r => [r.from,r.to,r.dynasty,r.ids]),
  features:{}, rings:{}, land:data.land, lakes:data.lakes,
};
const remaining = {features:{},rings:{},rivers:data.rivers};
const firstRings = new Set([...data.land,...data.lakes]);
// Keep superseded source labels out of both entry points.
const usedFeatures = new Set(ranges.flatMap(r=>r.ids));
data.features.forEach((feature,id) => {
  if (!usedFeatures.has(id)) return;
  const early = selected.ids.includes(id);
  (early ? initial : remaining).features[id] = feature;
  if (early) for (const ring of feature[3]) firstRings.add(ring);
});
for (const [id,ring] of Object.entries(data.rings)) {
  (firstRings.has(+id) ? initial : remaining).rings[id] = ring;
}
// A dynasty pack can also supply the opening slice. Inline just its visible
// outlines, leaving the rest of the pack available for later dates.
const chunk = JSON.parse(page.match(/^const atlasRingChunks = (.*);$/m)[1])[selected.dynasty];
const outlines = chunk ? JSON.parse(read(chunk.url)) : {};
for (const id of firstRings) {
  initial.rings[id] ??= outlines[id];
  if (!initial.rings[id]) throw new Error('Missing opening ring '+id);
}
const chronology = runInNewContext(lateTang+'\nlet legendChronology;\n'+
  between('const polityYears =','// Control at the city center')+'\nlegendChronology');
const dates = Object.fromEntries(Object.values(initial.features).map(([title])=>[title,chronology(title,year)]));
const cities = runInNewContext(read('modern-cities.js')+'\ncities')
  .filter(city => city.priority <= 2).map(({name,lon,lat,priority})=>({name,lon,lat,priority}));
const heritage = read('heritage.css');
const cutoff = heritage.indexOf('.heritage-category-menu {');
if (cutoff < 0) throw new Error('Missing heritage menu styles');
const stories = read('chronicles.js');
const {entries} = runInNewContext(stories+'\neventCalendar(chronicles)');
if (entries[0].event.year !== year) throw new Error('Opening event and map must agree');
const packs = new Map();
const opening = entries.filter(e=>e.event.year<=selected.to).map(({event,chapter,index})=>{
  if (!packs.has(chapter.pack)) packs.set(chapter.pack,JSON.parse(read(chapter.pack.split('?')[0])));
  const [cause,outcome,sources,note,siteNote] = packs.get(chapter.pack)[chapter.id][index];
  const next = chapter.events[index+1];
  return {...event,cause,outcome,sources,note,siteNote,chapter:chapter.title,index,total:chapter.events.length,
    next:next && [next.year,next.title]};
});
const preview = require('./opening-map.cjs')(initial,selected,page);
// The interactive layer reuses the early coast and lakes until the exact
// outlines arrive. Keep all opening polity geometry available for picking.
const polityRings = new Set(Object.values(initial.features).flatMap(f=>f[3]));
for (const id of new Set([...initial.land,...initial.lakes])) {
  if (polityRings.has(id)) continue;
  remaining.rings[id] = initial.rings[id];
  delete initial.rings[id];
}
const eventStyles = read('event-layout.css');
const layoutStart = eventStyles.indexOf('/* One map, one year control.');
const dialogStart = eventStyles.indexOf('#event-list,#story-notes');
const adaptive = eventStyles.indexOf('@media(max-width:680px)');
if (layoutStart<0 || dialogStart<layoutStart || adaptive<dialogStart) throw new Error('Missing directory styles');
const sections = {
  'atlas-navigation':css(read('../linked.css')),
  'atlas-switch':script(read('../bridge.js')),
  'mobile-style':css(read('mobile.css'),read('ruler.css'),read('lookup.css')),
  'mobile-runtime':script(sources(['ruler.js','lookup.js','mobile.js'])),
  'mobile-relief':script(sources(['relief.js'])),
  navigation:css(read('../navigation.css'),read('header.css')),
  layout:css(read('map-layout.css')),
  'card-styles':css(read('story-card.css')),
  'first-paint':script(read('map-codec.js')+read('first-paint.js')+
    '\nconst openingMap = paintOpeningMap('+JSON.stringify(preview)+');'),
  'story-loader':script("const storyIndexURL = 'chronicles.js?v="+hash('chronicles.js')+"';\n"+
    "const storyIndexDigest = 'sha256-"+createHash('sha256').update(stories).digest('base64')+"';\n"+read('story-loader.js')),
  'event-styles':css(eventStyles.slice(layoutStart,dialogStart),eventStyles.slice(adaptive)),
  'event-secondary':css(eventStyles.slice(0,layoutStart),eventStyles.slice(dialogStart,adaptive)),
  'opening-story':script(constant('openingStories',opening.slice(0,1)).replaceAll('<','\\u003c')+'\n'+read('opening-story.js')),
  'opening-rest':script(constant('nextStories',opening.slice(1)).replaceAll('<','\\u003c')+
    '\nopeningStories.push(...nextStories);\nif(openingYear!==openingStories[0].year) showOpeningStory(openingYear);'+
    '\nif(pendingStoryButton && useOpeningControl(pendingStoryButton)) {\n'+
    "  pendingStoryButton.removeAttribute('aria-busy'); pendingStoryButton=null; document.getElementById('tools-status').textContent='';\n}"),
  // Neither script order nor connection speed should decide whether the
  // directory appears. Start it when both the index and the map are ready.
  events:script('installDirectory = () => {\n'+read('event-panel.js')+'\n};\nif (indexReadyForPanel) installDirectory();'),
  styles:css(heritage.slice(0,cutoff),read('modern-cities.css'),read('explore.css')),
  'secondary-styles':css(heritage.slice(cutoff)),
  initial:script([constant('ATLAS',initial),constant('openingDates',dates),constant('overviewCities',cities)].join('\n')),
  picking:script(sources(['city-search.js'])),
  remaining:script([
    constant('additionalAtlas',remaining),
    'Object.assign(ATLAS.features, additionalAtlas.features);',
    'Object.assign(ATLAS.rings, additionalAtlas.rings);',
    'landPath = makePath(ATLAS.land);',
    'lakePath = makePath(ATLAS.lakes);',
    'ATLAS.rivers = additionalAtlas.rivers;',
    lateTang.slice(lateTang.indexOf('const lateTangRegionNotes'),lateTang.indexOf('// The source also uses one name')).trim(),
  ].join('\n')),
};
let updated = page;
for (const [name,value] of Object.entries(sections)) {
  const start='<!-- generate '+name+' -->', end='<!-- end '+name+' -->';
  const old=between(start,end);
  updated = updated.replace(old,()=>start+'\n'+value+'\n');
}
// Set the native slider range before any user input, including the missing year zero.
const firstYear = ranges[0].from;
const lastYear = ranges.at(-1).to;
updated = updated.replace(/id="year-slider" type="range" min="0"(?: max="\d+" value="\d+")?/,
  'id="year-slider" type="range" min="0" max="'+(lastYear-firstYear-1)+'" value="'+(year-firstYear-(year>0?1:0))+'"');
updated = updated.replace(/id="event-total">[\d,]*</, 'id="event-total">'+entries.length.toLocaleString('en-US')+'<');
// Keep references and audit notes in the repository, off the initial render path.
const catalog = Object.entries(JSON.parse(read('../tools/historic-places.json')));
const placePeriods = Object.fromEntries(catalog.filter(([,c]) => c.spans.length).map(([id,c]) => [id,c.spans]));
const placeBreaks = Object.fromEntries(catalog.filter(([,c]) => c.breaks).map(([id,c]) => [id,c.breaks]));
const bundle = read('map-tools.js').replace(/(\/\/ generate tools)[\s\S]*?(\/\/ end tools)/,(_,start,end) =>
  start+'\n'+sources(['modern-cities.js','city-control-early.js','city-control-late.js','heritage-menu.js','heritage.js','share-view.js'])+'\n'+end)
  .replace(/(\/\/ generate dated seats)[\s\S]*?(\/\/ end dated seats)/,(_,start,end) =>
    start+'\n'+constant('datedSeats',JSON.parse(read('../tools/dated-seats.json')))+'\n'+end)
  .replace(/(\/\/ generate place periods)[\s\S]*?(\/\/ end place periods)/,(_,start,end) =>
    start+'\n'+constant('historicPeriods',placePeriods)+'\n'+constant('historicBreaks',placeBreaks)+'\n'+end)
  .replace(/atlas-data\/city-history\.json(?:\?v=[a-f0-9]+)?/g, () => 'atlas-data/city-history.json?v='+hash('atlas-data/city-history.json'));
const bundleHash = createHash('sha256').update(bundle).digest('hex').slice(0,16);
updated = updated.replace(/'map-tools\.js(?:\?v=[a-f0-9]+)?'/g, "'map-tools.js?v="+bundleHash+"'");
updated = updated.replace(/data-src="heritage\.js(?:\?v=[a-f0-9]+)?"/g, 'data-src="heritage.js?v='+hash('heritage.js')+'"');
for (const [name,html] of [
  ['map-tools.js',bundle],
  ['index.html',updated],
  ['../index.html',updated.replace('<head>', '<head>\n<base href="./china/">\n<!-- Generated from china/index.html by tools/version-assets.cjs -->')],
]) {
  if (read(name)===html) continue;
  if (process.argv.includes('--check')) throw new Error('Rebuild '+name+' with node tools/version-assets.cjs');
  fs.writeFileSync(path.resolve(root,name),html);
}

if (process.argv.includes('--check')) require('./check-atlas.cjs');
