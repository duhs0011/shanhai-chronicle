const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {loadMap,buildIndex,audit,output,unknown} = require('../tools/city-history.cjs');

const index = JSON.parse(readFileSync(output,'utf8'));
const titleAt = (name,year) => index.titles[index.cities[name].findLast(([from]) => from <= year)[1]];

test('the published city history is in sync with every year of the map', () => {
  const map = loadMap();
  const fresh = buildIndex(map);
  // Compare as text to avoid printing two complete indexes when a change is missing.
  assert.ok(JSON.stringify(fresh) === JSON.stringify(index), 'Regenerate with node tools/city-history.cjs');
  assert.equal(Object.keys(index.cities).length,315);
  assert.equal(new Set(index.titles).size,index.titles.length);
  assert.ok(index.titles.includes(unknown));
  for (const [name,spans] of Object.entries(index.cities)) {
    assert.equal(spans[0][0],-403,name);
    for (let i=0; i<spans.length; ++i) {
      const [from,id] = spans[i];
      assert.ok(Number.isInteger(from) && from !== 0 && from <= 1945,name);
      assert.ok(Number.isInteger(id) && index.titles[id],name);
      if (i === 0) continue;
      assert.ok(spans[i-1][0] < from,name);
      assert.notEqual(spans[i-1][1],id,name);
    }
  }
});

test('city steps skip unchanged national frames and retain independently dated city labels', () => {
  assert.deepEqual(index.cities.福州.filter(([from]) => from>=885 && from<=909).map(([from])=>from),
    [885,892,893,896,898,909]);
  assert.equal(titleAt('福州',889),'福建观察使（陈岩）');
  assert.equal(titleAt('杭州',1142),'南宋');
  assert.equal(titleAt('武汉',1937),'中华民国');
  assert.equal(titleAt('武汉',1938),'日军占领');
  assert.equal(titleAt('武汉',1945),'中华民国');
});

test('annual source records take precedence over coarse outlines in the published index', () => {
  for (const [name,year,title] of [
    ['襄阳',379,'前秦'], ['洛阳',755,'唐'], ['洛阳',756,'大燕（安禄山）'],
    ['洛阳',757,'唐'], ['洛阳',761,'大燕（史朝义）'], ['洛阳',762,'唐'],
    ['杭州',1351,'元'], ['苏州',1351,'元'], ['福州',1645,'南明'], ['南京',1851,'清'],
  ]) assert.equal(titleAt(name,year),title,name + ' ' + year);
});

test('the index skips year zero, preserves gaps and catches changes inside one frame', () => {
  const state = {};
  const map = {
    state, cities:[{name:'示例'}], ranges:[{from:-3,to:3}], layerFor:()=>[],
    regimeAt:()=>state.year===0 ? assert.fail('year zero') :
      state.year===1 ? null : {title:state.year===3 ? '乙' : '甲'},
  };
  assert.deepEqual(buildIndex(map),{
    titles:['甲',unknown,'乙'], cities:{示例:[[-3,0],[1,1],[2,0],[3,2]]},
  });
});

test('cross-check merges adjacent differences, excludes ambiguous matches, aliases and gaps', () => {
  const map = {
    matchModernCity:loadMap().matchModernCity,
    cities:[{name:'福州',lon:119.3,lat:26.07}],
    ranges:[{from:909,to:911},{from:912,to:915}],
    layerFor:()=>[{title:'闽'}],
    historicalCitiesByPolity:new Map([['闽',[{name:'福州',polity:'闽',modern:'今福建福州',lon:119.3,lat:26.08,from:909,to:914}]]]),
  };
  const sample={titles:['闽（王审知）',unknown,'其他'],cities:{福州:[[909,0],[911,2],[914,1]]}};
  assert.deepEqual(audit(map,sample),[{from:911,to:913,city:'福州',place:'福州',history:'闽',selected:'其他'}]);
  map.historicalAtYear = (place,year) => {
    assert.equal(place.linkedCity.name,'福州');
    return year >= 911 ? {...place,polity:'其他'} : place;
  };
  assert.deepEqual(audit(map,sample),[]);
  assert.equal(audit(map,sample,{raw:true}).length,1);
  delete map.historicalAtYear;
  map.cities.push({name:'福建',lon:119.3,lat:26.08});
  assert.deepEqual(audit(map,sample),[]);
});

test('historical labels that link to a modern city use the same documented control as its card', () => {
  const map = loadMap();
  assert.deepEqual(audit(map,index),[]);
  const changes = audit(map,index,{raw:true});
  assert.ok(changes.some(r=>r.city==='西安' && r.from===881));
  assert.ok(changes.some(r=>r.city==='杭州' && r.from===1861));
});

test('a broad map does not retroactively attribute cities to a future polity', () => {
  const map=loadMap();
  function titles(year) {
    return map.layerFor(map.ranges.find(r=>r.from<=year && r.to>=year)).map(f=>f.title);
  }
  assert.equal(titleAt('西安',614),'隋');
  assert.equal(titleAt('苏州',1356),'周（张士诚）');
  assert.ok(titles(1357).includes('张士诚（奉元）'));
  assert.ok(titles(1360).includes('汉（陈友谅）'));
  assert.ok(titles(1363).includes('吴（张士诚）'));
  assert.ok(!titles(1367).includes('吴（张士诚）'));
  assert.ok(!titles(1351).includes('天完 · 陈友谅'));
  assert.equal(titleAt('商丘',1127),'南宋');
  assert.equal(titleAt('福州',1646),'清');
});
