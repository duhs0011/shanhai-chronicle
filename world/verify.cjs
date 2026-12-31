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
// Check the generated data and the actual site cards, including external link destinations.
{
 const ui=read('ui.js'), S={tab:3};
 const detail=vm.runInNewContext([
  ui.slice(ui.indexOf('const paths='),ui.indexOf("document.querySelectorAll('[data-icon]')")),
  ui.slice(ui.indexOf('const esc='),ui.indexOf('const mobile=')),
  ui.slice(ui.indexOf('function detailCard('),ui.indexOf('function siteResults(')),
  'detailCard'
 ].join('\n'),{S,sites:d.sites,siteRow:()=>''});
 assert.equal(new Set(d.sites.map(a=>a.wiki)).size,d.sites.length);
 assert.equal(new Set(d.sites.map(a=>a.text)).size,d.sites.length);
 d.sites.forEach((a,id)=>{
  assert.ok(a.text.trim().length>=20&&a.text.length<=120,a.name);
  assert.match(a.wiki,/^https:\/\/(?:zh|en)\.wikipedia\.org\/wiki\/[^\s:?#/]+$/u);
  assert.doesNotMatch(a.wiki,/消歧|disambiguation/i);
  S.detail={kind:'site',id};
  const html=detail();
  assert.ok(html.includes('<p>'+a.text+'</p>'),a.name);
  for(const url of [a.wiki,a.source])assert.ok(html.includes('href="'+url+'" target="_blank" rel="noopener noreferrer"'),a.name);
  assert.ok(html.includes(a.wiki.startsWith('https://en.')?'>维基百科（英文）</a>':'>维基百科</a>'),a.name);
 });
}
// Use the same filter functions as the map and side panel, including the URL codec.
{
 const map=read('map.js'), ui=read('ui.js');
 const script=[map.slice(0,map.indexOf('const regions=')),
  ui.slice(ui.indexOf('function typePressed('),ui.indexOf('function layers(')),
  ui.slice(ui.indexOf('function siteResults('),ui.indexOf('function listCard(')),
  ui.slice(ui.indexOf('function address('),ui.indexOf('function save(')),
  '({S,siteTypes,toggleSiteType,restoreSiteTypes,matchesSite,categories,siteResults,address})'].join('\n');
 const {S,siteTypes,toggleSiteType,restoreSiteTypes,matchesSite,categories,siteResults,address}=vm.runInNewContext(script,{
  DATA:d,URLSearchParams,location:{href:'https://example.org/world/'},C:{x:0,y:0,z:1},mobile:{matches:false},siteRow:i=>'['+i+']'
 });
 assert.ok(d.sites.every(site=>siteTypes.includes(site.type)));
 const types=()=>new URLSearchParams(new URL(address()).hash.slice(1));
 const selected=()=>[...S.siteTypes];
 assert.equal(types().get('type'),null);
 restoreSiteTypes(new URLSearchParams('type=宗教'));
 assert.deepEqual(selected(),['宗教']);
 toggleSiteType('建筑');
 assert.equal(types().get('type'),'建筑,宗教');
 assert.equal(categories().match(/aria-pressed="true"/g).length,2);
 const shared=types();
 toggleSiteType('宗教');assert.deepEqual(selected(),['建筑']);
 toggleSiteType('建筑');assert.deepEqual(selected(),[]);
 restoreSiteTypes(shared);
 for(const year of years){
  S.year=year;
  for(const byYear of [true,false]){
   S.eligible=byYear;
   const rows=siteResults();
   d.sites.forEach((site,i)=>{
    const expected=['宗教','建筑'].includes(site.type)&&(!byYear||site.year<=year);
    assert.equal(matchesSite(site,byYear),expected);
    assert.equal(rows.includes('['+i+']'),expected);
   });
  }
 }
 toggleSiteType('全部');assert.equal(d.sites.filter(site=>matchesSite(site,false)).length,d.sites.length);
 restoreSiteTypes(new URLSearchParams('type=古城,古城,无效'));assert.deepEqual(selected(),['古城']);
}
console.log({years:years.length,shapes,points,cities:d.cities.length,cityRecords:d.cities.flatMap(c=>c[4]).length,events:d.events.length,sites:d.sites.length,routes:trails.length});
