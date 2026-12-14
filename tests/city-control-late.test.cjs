const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');

const path = join(__dirname,'../china/city-control-late.js');
const {lateControlAt,lateCityControlPeriods} = vm.runInNewContext(
  readFileSync(path,'utf8') + '\n({lateControlAt,lateCityControlPeriods})'
);

test('city records are disjoint, sourced and restricted to their stated years', () => {
  for (const [name, periods] of lateCityControlPeriods) {
    let previous = 0;
    for (const [from,to,title] of periods) {
      assert.ok(Number.isInteger(from) && Number.isInteger(to) && from > previous && from <= to,name);
      if (from > previous + 1) assert.equal(lateControlAt(name,from-1),null);
      for (let year=from; year<=to; year++) {
        const actual = lateControlAt(name,year);
        assert.equal(actual.title,title);
        assert.equal(new URL(actual.source).protocol,'https:');
        assert.ok(actual.note.length>0);
      }
      previous=to;
    }
    assert.equal(lateControlAt(name,previous+1),null);
  }
  assert.equal(lateControlAt('杭州',1142),null);
  assert.equal(lateControlAt('无记录',1351),null);
});

function check(name,entries) {
  for (const [year,title] of entries) {
    assert.equal(lateControlAt(name,year)?.title,title,name+' '+year);
  }
}

test('Liao, Song, Jin and Yuan cities follow local handovers within regional frames', () => {
  check('辽阳',[[1115,'辽'],[1116,'金']]);
  check('商丘',[[1127,'南宋'],[1128,'南宋'],[1129,'金'],[1130,'齐（刘豫）'],[1136,'齐（刘豫）'],[1137,'金'],[1138,'金'],[1139,'南宋'],[1140,'金']]);
  check('泉州',[[1277,'元'],[1278,'元']]);
  assert.equal(lateControlAt('南京',1127),null);
});

test('cities transition separately within the late Yuan regional frames', () => {
  check('杭州',[[1351,'元'],[1356,'元'],[1357,'元'],[1358,'张士诚（奉元）'],[1363,'吴（张士诚）'],[1366,'吴（朱元璋）']]);
  check('苏州',[[1351,'元'],[1355,'元'],[1356,'周（张士诚）'],[1357,'张士诚（奉元）'],[1366,'吴（张士诚）'],[1367,'吴（朱元璋）']]);
  check('南京',[[1355,'元'],[1356,'朱元璋（应天）'],[1364,'吴（朱元璋）']]);
});

test('Southern Ming and Three Feudatories city control follows the local chronology', () => {
  check('福州',[[1645,'南明'],[1646,'清'],[1673,'清'],[1674,'耿精忠'],[1676,'清']]);
  check('广州',[[1647,'清'],[1648,'南明'],[1649,'南明'],[1650,'清'],[1660,'清'],[1675,'清'],[1676,'尚之信'],[1677,'清']]);
});

test('late Qing records use city control at year end rather than the first year of a campaign', () => {
  check('南京',[[1851,'清'],[1852,'清'],[1853,'太平天国'],[1863,'太平天国'],[1864,'清']]);
  check('安庆',[[1852,'清'],[1853,'太平天国'],[1860,'太平天国'],[1861,'清']]);
  check('苏州',[[1860,'太平天国'],[1862,'太平天国'],[1863,'清']]);
  check('杭州',[[1860,'清'],[1861,'太平天国'],[1863,'太平天国'],[1864,'清']]);
  check('乌鲁木齐',[[1864,'妥明部'],[1869,'妥明部'],[1870,'阿古柏（哲德沙尔）'],[1876,'清']]);
});
