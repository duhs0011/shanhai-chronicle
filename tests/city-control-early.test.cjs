const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInNewContext} = require('node:vm');

const {at, records} = runInNewContext(
  readFileSync(join(__dirname,'../china/city-control-early.js'),'utf8') +
  '\n({at:earlyControlAt, records:earlyCityControlPeriods})'
);

test('each point correction covers a bounded period with a source and an explanation', () => {
  for (const [city,rows] of records) {
    let previous = -Infinity;
    for (const [start,end,title] of rows) {
      assert.ok(previous < start && start <= end,city);
      for (const year of [start,end]) {
        const value = at(city,year);
        assert.equal(value.title,title);
        assert.ok(value.note.length > 0);
        assert.equal(new URL(value.source).protocol,'https:');
      }
      previous = end;
    }
  }
  assert.equal(at('洛阳',1142),null);
  assert.equal(at('福州',1645),null);
  assert.equal(at('杭州',889),null);
});

test('Luoyang uses independent control dates even within a single map frame', () => {
  for (const [year,title] of [
    [618,'隋（杨侗）'],[619,'郑（王世充）'],[620,'郑（王世充）'],[621,'唐'],
    [755,'唐'],[756,'大燕（安禄山）'],[757,'唐'],[758,'唐'],
    [759,'大燕（史思明）'],[760,'大燕（史思明）'],[761,'大燕（史朝义）'],[762,'唐'],
    [880,'黄巢军'],[884,'唐（李罕之）'],[887,'河南尹（张全义）'],
    [888,'佑国军（张全义）'],[903,'佑国军（张全义）'],[904,'唐（朱温掌权）'],[906,'唐（朱温掌权）'],
  ]) assert.equal(at('洛阳',year)?.title,title,String(year));
  for (const year of [881,882,883,885,886]) {
    assert.match(at('洛阳',year).note,/待考|尚缺/);
  }
  assert.equal(at('洛阳',907),null);
});

test('local transitions do not always coincide with a kingdom’s beginning or end', () => {
  for (const [city,year,title] of [
    ['北京',-226,'秦'],['广州',-207,'南海郡（赵佗）'],['广州',-204,'南越'],
    ['襄阳',378,'东晋'],['襄阳',379,'前秦'],['襄阳',383,'前秦'],['襄阳',384,'东晋'],
    ['敦煌',785,'唐'],['敦煌',786,'吐蕃'],['敦煌',847,'吐蕃'],
    ['福州',909,'闽（王审知）'],['福州',925,'闽'],['大同',1122,'金'],['大同',1124,'金'],
  ]) assert.equal(at(city,year)?.title,title,city+' '+year);
  assert.equal(at('敦煌',848),null);
  assert.equal(at('大同',1121),null);
});

test('Jinyang was in Qin before the fall of the Zhao capital', () => {
  assert.equal(at('太原',-248),null);
  for (let year = -247; year <= -229; year++) assert.equal(at('太原',year).title,'秦');
  assert.equal(at('太原',-228),null);
});

test('Chang’an control changes on entry and recovery, independently of dynastic dates', () => {
  for (const [year,title] of [
    [384,'前秦'],[385,'西燕（慕容冲）'],[386,'后秦'],
    [614,'隋'],[615,'隋'],[616,'隋'],[617,'隋（李渊掌权）'],[618,'唐'],
    [880,'唐'],[881,'大齐（黄巢）'],[882,'大齐（黄巢）'],[883,'唐'],[884,'唐'],
  ]) assert.equal(at('西安',year)?.title,title,String(year));
  for (const year of [383,387,613,619,879,885]) assert.equal(at('西安',year),null);
});
