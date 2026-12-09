const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');

const dir = join(__dirname,'../china');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(dir,'late-tang.js'),'utf8'),context);
const {lateTangCityAt,buildMapRanges} = vm.runInContext('({lateTangCityAt,buildMapRanges})',context);
const page = readFileSync(join(dir,'index.html'),'utf8');
const atlas = JSON.parse(page.match(/^const ATLAS = (.*);$/m)[1]);
const ranges = buildMapRanges(atlas);
const rangeAt = year => ranges.find(range => year >= range.from && year <= range.to);
const titlesAt = year => rangeAt(year).ids.map(id => atlas.features[id][0]);

test('Fuzhou changes hands and changes military designation at separate dates', () => {
  for (const [year,title] of [
    [889,'福建观察使（陈岩）'],[891,'福建观察使（陈岩）'],[892,'福建留后（范晖）'],
    [893,'福建观察使（王潮）'],[895,'福建观察使（王潮）'],[896,'威武军（王潮）'],
    [897,'威武军（王潮）'],[898,'威武军（王审知）'],[907,'威武军（王审知）'],
    [908,'威武军（王审知）'],[909,'闽（王审知）'],
  ]) assert.equal(lateTangCityAt('福州',year)?.title,title,year);
  assert.ok(titlesAt(889).includes('福建诸州'));
  assert.ok(!titlesAt(889).some(title => title.includes('威武')));
  assert.ok(titlesAt(908).includes('威武军（王审知）'));
  assert.ok(titlesAt(909).includes('闽'));
});

test('verified Tang military seats avoid early and late attribution to their rulers', () => {
  for (const [name,year,title] of [
    ['成都',889,'西川（陈敬瑄）'],['成都',891,'西川（王建）'],
    ['扬州',889,'淮南（孙儒）'],['扬州',892,'淮南（杨行密）'],['扬州',905,'淮南（杨渥）'],
    ['杭州',889,'杭州刺史（钱镠）'],['杭州',893,'镇海军（钱镠）'],
    ['绍兴',889,'威胜军（董昌）'],['绍兴',896,'镇东军（钱镠）'],
    ['长沙',889,'武安军（周岳）'],['长沙',894,'湖南留后（刘建锋）'],['长沙',898,'武安军（马殷）'],
    ['荆州',902,'荆南（成汭）'],['荆州',903,'荆南（赵匡明）'],['荆州',906,'荆南（高季昌）'],
    ['广州',889,'岭南东道（唐）'],['广州',901,'清海军（刘隐）'],
    ['武汉',889,'武昌军（杜洪）'],['武汉',905,'武昌军（淮南）'],
  ]) assert.equal(lateTangCityAt(name,year)?.title,title,name+' '+year);
  assert.equal(lateTangCityAt('杭州',907),null);
  assert.equal(lateTangCityAt('福州',1142),null);
});

test('timeline cuts reflect changes while retaining source geometry and other years', () => {
  for (let i=1;i<ranges.length;i++) {
    const end = ranges[i-1].to;
    assert.equal(ranges[i].from,end === -1 ? 1 : end+1);
  }
  for (const year of [885,886,887,888,891,892,893,894,895,896,898,901,903,905,907,909]) {
    assert.equal(rangeAt(year).from,year);
  }
  for (const year of [884,909,923,1142,1936]) {
    assert.equal(rangeAt(year).ids,atlas.slices.find(([from,to])=>year>=from && year<=to)[3]);
  }
  const feature = atlas.features[rangeAt(896).ids.find(id => atlas.features[id][0] === '威武军（王潮）')];
  const original = atlas.features[atlas.slices.find(([from])=>from===885)[3]
    .find(id => atlas.features[id][0] === '威武（王审知）')];
  assert.equal(feature[3],original[3]);
  assert.equal(feature[4],original[0]);
});
