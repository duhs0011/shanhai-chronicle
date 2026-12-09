const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');

const context = vm.createContext({});
for (const filename of ['modern-cities.js','city-search.js']) {
  vm.runInContext(readFileSync(join(__dirname,'../china',filename),'utf8'),context);
}
const {cities,searchModernCities,modernCityAt} = vm.runInContext('({cities,searchModernCities,modernCityAt})',context);

test('covers the official prefecture-level cities and municipalities with searchable modern names', () => {
  const official = cities.filter(city => city.code);
  assert.equal(official.filter(city => !city.code.endsWith('00')).length,293);
  assert.equal(official.filter(city => city.code.endsWith('00')).length,4);
  assert.equal(new Set(official.map(city => city.code)).size,297);
  assert.equal(new Set(cities.map(city => city.name)).size,cities.length);
  for (const city of official) {
    assert.equal(searchModernCities(cities,city.fullName)[0],city);
    assert.ok(city.province && city.lon > 73 && city.lon < 135 && city.lat > 16 && city.lat < 54,city.fullName);
  }
  assert.equal(searchModernCities(cities,'浙江杭州')[0].fullName,'杭州市');
  assert.equal(searchModernCities(cities,'广东 中山')[0].fullName,'中山市');
  assert.equal(searchModernCities(cities,'临安').length,0);
  assert.ok(searchModernCities(cities,'四川资阳')[0].lon < 105);
});

test('city selection is restricted to the rendered label and point area', () => {
  const city = cities[0];
  const mark = {x:20,y:20,radius:3,label:{left:24,top:13,width:28,height:14},city};
  assert.equal(modernCityAt([mark],20,22),city);
  assert.equal(modernCityAt([mark],35,19),city);
  assert.equal(modernCityAt([mark],30,31),undefined);
  assert.equal(modernCityAt([mark],12,20,3),undefined);
  assert.equal(modernCityAt([],20,20,3),undefined);
});
