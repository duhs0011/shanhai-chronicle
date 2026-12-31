const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {transfer,previous} = require('../bridge.js');
const dir = path.join(__dirname,'..');
const read = p=>fs.readFileSync(path.join(dir,p),'utf8');
const ui = read('world/ui.js');
const maps = JSON.parse(read('world/atlas-data.js').replace(/^const DATA=/,'').replace(/;\s*$/,'')).maps;
const years = Object.keys(maps).map(Number).sort((a,b)=>a-b);
const pos = vm.runInNewContext(ui.slice(ui.indexOf('function datePosition'),ui.indexOf('function ruler()'))+';datePosition',{years});
let last=-1, overlap=0, outside=0;
for(let n=-3000;n<=1945;n++){
  if (n===0) continue;
  assert(pos(n)>last && pos(n)<=years.length-1);
  if(years.includes(n))assert.equal(pos(n),years.indexOf(n));
  last=pos(n);
  const p=new URLSearchParams(transfer('china',n,'year=1279&chapter=yuan&step=9&city=杭州&history=1&map=110,32,2'));
  assert.equal(p.get('city'),'杭州');
  assert.equal(p.get('map'),'110,32,2');
  assert.equal(p.has('step'),n===1279);
  const y=Number(p.get('year'));
  if(n>=-403&&n<=1945){
    assert.equal(y,n);
    assert.equal(previous(p),null);
    overlap++;
  }else{
    assert.equal(y,n<-403?-403:1945);
    assert.equal(previous(p),n);
    outside++;
  }
  const w = new URLSearchParams(transfer('world',previous(p)||y,'year=1279&item=land,23&layers=100110&view=32,20,4'));
  assert.equal(+w.get('year'),n);
  assert.equal(w.get('layers'),'100110');
  assert.equal(w.has('item'),n===1279);
  assert.equal(w.get('view'),'32,20,4');
}
for(const y of [0,1.5,-3001,1946])assert.throws(()=>transfer('world',y));
assert.equal(previous(new URLSearchParams('year=1127&returnYear=-3000')),null);
assert.equal(new URLSearchParams(transfer('world',-221,'year=1279&item=city,2')).get('item'),'city,2');
assert.equal(new URLSearchParams(transfer('world',-221,'year=1279&pair=1,2')).get('pair'),'1,2');
for(const p of ['world','china']){
  const html=read(p+'/index.html');
  assert.ok(html.includes('data-atlas-link="'+p+'" href="../'+p+'/" aria-label="'+(p==='china'?'中国':'世界')+'" aria-current="page"'));
  assert.ok(!html.includes('<b>历史</b>'));
  for (const label of ['中国','世界']) assert.ok(html.includes('>'+label+'</a>'));
  for(const [,file] of html.matchAll(/<script[^>]*\bsrc="([^"?]+)/g)){
    if(!file.startsWith('data:'))assert.ok(fs.existsSync(path.join(dir,p,file)),file);
  }
}
assert.ok(!ui.includes('duhs0011.github.io'));
assert.ok(!read('index.html').includes('<iframe'));
assert.equal(overlap,2348);
assert.equal(outside,2597);
assert.equal(years.at(-1),1945);
const parse=vm.runInNewContext(ui.slice(ui.indexOf('function parseYear'),ui.indexOf('function datePicker'))+';parseYear',{years});
assert.equal(parse('1945年'),1945);
assert.equal(parse('1946'),null);
assert.equal(parse('公元前 3000 年'),-3000);
assert.equal(parse('0'),null);
assert.match(read('world/index.html'),/aria-valuemax="1945"/);
assert.doesNotMatch(read('world/map.js'),/layers\.bounds/);
assert.ok(read('index.html').includes('<base href="./china/">'));
assert.ok(read('index.html').includes(read('bridge.js').trim()));
