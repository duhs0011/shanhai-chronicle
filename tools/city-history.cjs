#!/usr/bin/env node
'use strict';

// Run `node tools/city-history.cjs` after editing map geometry or city rules.
// --audit checks labels after corrections. --audit-raw checks the underlying
// historical entries instead. Both modes leave the published file untouched.
const {readFileSync, writeFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInNewContext} = require('node:vm');
const {gzipSync} = require('node:zlib');

const root = join(__dirname, '../china');
const output = join(root, 'atlas-data/city-history.json');
const read = file => readFileSync(join(root, file), 'utf8');
const unknown = '图幅未标注归属';
const nextYear = year => year === -1 ? 1 : year + 1;

// Evaluate the same assignment, decoding and point-in-polygon routines used
// by the browser. Only drawing into a canvas is omitted.
function loadMap() {
  const page = read('index.html') + '\n' + read('map-tools.js');
  const between = (start, end) => {
    const a = page.indexOf(start);
    const b = page.indexOf(end,a + start.length);
    if (a < 0 || b < 0) throw new Error('Cannot locate map code: ' + start + ' … ' + end);
    return page.slice(a,b);
  };
  const data = name => {
    const prefix = 'const ' + name + ' = ';
    const line = page.split('\n').find(row => row.startsWith(prefix));
    if (!line) throw new Error('Missing inline map data: ' + name);
    return JSON.parse(line.slice(prefix.length).trimEnd().replace(/;$/, ''));
  };
  const atlas = JSON.parse(read('../tools/atlas.json'));
  for (const chunk of data('atlasRingChunks')) {
    if (!chunk) continue;
    const rings = JSON.parse(read(chunk.url));
    for (const id of chunk.ids) {
      const ring = rings[id];
      if (!ring || (atlas.rings[id] !== undefined && atlas.rings[id] !== ring)) {
        throw new Error('Invalid ring ' + id + ' in ' + chunk.url);
      }
      atlas.rings[id] = ring;
    }
  }
  const assignment = between('function regimeAt(', 'function showModernCities(');
  const source = [
    read('modern-cities.js'),
    read('late-tang.js'),
    read('city-control-early.js'),
    read('city-control-late.js'),
    'let legendChronology;',
    between('const polityYears =','for (const [rank, encoded]'),
    between('function outsidePeriod(', 'function formatLegendChronology('),
    between('const historicalCitiesByPolity =','function isCapital('),
    between('const importantColors =','const $ ='),
    read('map-codec.js'),
    between('const ringCache =', 'let landPath ='),
    assignment,
    'const state = {}; const ranges = buildMapRanges(ATLAS);',
    '({state, ranges, cities, historicalCitiesByPolity, layerFor, regimeAt,',
    '  matchModernCity, historicalAtYear: typeof historicalAtYear === "function" ? historicalAtYear : null})',
  ].join('\n');
  return runInNewContext(source, {
    ATLAS:atlas, Path2D:class { lineTo() {} moveTo() {} closePath() {} },
  });
}

function buildIndex({state, ranges, cities, layerFor, regimeAt}) {
  const titles = new Map();
  const changes = Object.fromEntries(cities.map(({name}) => [name,[]]));
  if (Object.keys(changes).length !== cities.length) throw new Error('Duplicate modern city name');
  let expected = ranges[0].from;
  for (const range of ranges) {
    if (range.from !== expected) throw new Error('Gap or overlap before ' + range.from);
    state.activeFeatures = layerFor(range);
    // The city-level record can change within one map frame (e.g. wartime occupation).
    for (let year = range.from; year <= range.to; year = nextYear(year)) {
      state.year = year;
      for (const city of cities) {
        const title = regimeAt(city)?.title ?? unknown;
        if (!titles.has(title)) titles.set(title,titles.size);
        const id = titles.get(title);
        const spans = changes[city.name];
        if (spans.at(-1)?.[1] !== id) spans.push([year,id]);
      }
    }
    expected = nextYear(range.to);
  }
  return {titles:[...titles.keys()],cities:changes};
}

// Only collapse known aliases. Stripping all parentheticals would conflate
// separate regimes and holders of the same military governorship.
const aliases = new Map([['闽（王审知）','闽']]);
function audit(map,index,{raw = false} = {}) {
  const {ranges,cities,layerFor,historicalCitiesByPolity} = map;
  const issues = new Map();
  for (const range of ranges) {
    const names = new Set(layerFor(range).map(feature => feature.title));
    for (const title of names) {
      for (const place of historicalCitiesByPolity.get(title) ?? []) {
        if (range.from > place.to || range.to < place.from) continue;
        // Require an explicit mention of the city AND nearby coordinates. This
        // intentionally excludes ambiguous matches and distant county seats.
        const match = map.matchModernCity(place,cities);
        if (!match) continue;
        const linked = {...place,linkedCity:match};
        const city = match.name;
        const spans = index.cities[city];
        const end = Math.min(range.to,place.to);
        for (let y = Math.max(range.from,place.from); y <= end; y = nextYear(y)) {
          const history = !raw && map.historicalAtYear ? map.historicalAtYear(linked,y) : place;
          if (!history) continue;
          const label = index.titles[spans.findLast(([from]) => from <= y)[1]];
          if (label === unknown || (aliases.get(label) ?? label) === (aliases.get(history.polity) ?? history.polity)) continue;
          const key = JSON.stringify([city,history.name,history.polity,label]);
          if (!issues.has(key)) issues.set(key,[]);
          const rows = issues.get(key);
          const last = rows.at(-1);
          if (last && nextYear(last.to) === y) last.to = y;
          else rows.push({from:y,to:y,city,place:history.name,history:history.polity,selected:label});
        }
      }
    }
  }
  return [...issues.values()].flat().sort((a,b) => a.from-b.from);
}

if (require.main === module) {
  const map = loadMap();
  const index = buildIndex(map);
  const contents = JSON.stringify(index) + '\n';
  if (['--audit','--audit-raw'].includes(process.argv[2])) {
    const raw = process.argv[2] === '--audit-raw';
    const rows = audit(map,index,{raw});
    console.log((raw ? '原始历史标注' : '页面历史标注') +
      '与城市归属存在 ' + rows.length + ' 组差异（含名义归属与实际控制差异）');
    if (rows.length) console.table(rows);
  } else if (!process.argv[2]) {
    writeFileSync(output,contents);
    console.log(map.cities.length + ' 个城市，' + Buffer.byteLength(contents) + ' 字节，gzip ' +
      gzipSync(contents).length + ' 字节');
  } else {
    throw new Error('Usage: node tools/city-history.cjs [--audit|--audit-raw]');
  }
}

module.exports = {loadMap,buildIndex,audit,output,unknown};
