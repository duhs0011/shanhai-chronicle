// Validate every map against the generated metadata and the story index.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const base=path.resolve(process.argv[2]||__dirname);
const read=f=>fs.readFileSync(path.join(base,f),'utf8');
const a=vm.runInNewContext(['atlas-data.js','names.js','content.js'].map(read).join('\n')+'\n;({DATA,overview,labelFor,trails,chapters})');
const {DATA:d,overview,labelFor,trails,chapters}=a;
const years=Object.keys(d.maps).map(Number).sort((a,b)=>a-b);
assert.deepEqual(Object.keys(overview).sort(),Object.keys(d.maps).sort());
assert.equal(years.at(-1),1945);
assert.deepEqual(fs.readdirSync(path.join(base,'shapes')).filter(f=>f.endsWith('.json')).sort(),years.filter(y=>!d.geoms[y]).map(y=>y+'.json').sort());
assert.ok(Object.keys(d.lookup).every(y=>+y<=1945));
assert.ok(Object.keys(d.geoms).every(y=>+y<=1945));
assert.ok(trails.every(r=>r.end<=1945));
let points=0,shapes=0;
for(const y of years){
 const g=d.geoms[y]||JSON.parse(read('shapes/'+y+'.json'));
 assert.equal(d.maps[y].length,g.length);
 assert.equal(d.cities.length,d.lookup[y].length);
 for(const k of d.lookup[y])assert.ok(k===null||d.maps[y][k]);
 g.forEach((geom,i)=>{
  const [n,,,area,box,center]=d.maps[y][i];
  assert.ok(labelFor(n,y));assert.ok(Number.isFinite(area));assert.ok([...box,...center].every(Number.isFinite));assert.ok(geom.length);shapes++;
  for(const poly of geom)for(const ring of poly){
   assert.ok(ring.length>=8&&ring.length%2===0);points+=ring.length/2;
   ring.forEach((v,k)=>assert.ok(Math.abs(v)<=(k%2?90:180)+.01&&Number.isFinite(v)));
  }
 });
}
for(const f of [...d.events,...d.sites]){assert.ok(f.year&&f.year<=1945&&f.text&&f.name&&Math.abs(f.lon)<=180&&Math.abs(f.lat)<=90);assert.ok(new URL(f.source).protocol==='https:')}
for(const url of d.sources)assert.ok(new URL(url).hostname);
for(const r of trails){assert.ok(new URL(r.url).hostname);assert.ok(r.pts.length>2)}
for(const [y] of chapters)assert.ok(years.includes(y));
assert.equal(new Set(d.cities.map(c=>c[0])).size,d.cities.length);
for(const [name,x,y,en,r] of d.cities){
 assert.ok(name&&en&&Math.abs(x)<=180&&Math.abs(y)<=90);
 let prior=-10000;
 for(const [a,b,n,p] of r){assert.ok(a&&b&&a<=b&&b<=1945&&a>prior&&n&&p,name);prior=b}
}
assert.deepEqual([labelFor('Jin',400),labelFor('Sui Empire',700),labelFor('White Russia',1930)],['东晋','武周','苏联']);
assert.ok(d.maps[400].some(([k])=>labelFor(k,400)==='莫切文化'));
assert.ok(d.maps[1500].some(([k])=>labelFor(k,1500)==='明'));
console.log({years:years.length,shapes,points,cities:d.cities.length,cityRecords:d.cities.flatMap(c=>c[4]).length,events:d.events.length,sites:d.sites.length,routes:trails.length});
