'use strict';
// Editor format in tools/stories/NN.json, each row is
// [year, title, historical place, present-day reference, lon, lat, people,
//  cause, outcome, citation, URL?, editorial note?, short map caption?].
// Small, searchable records belong in the calendar. Narrative and sources
// are downloaded by era, using the same cache and retry logic as the atlas.
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const assert=require('node:assert/strict');
const source=path.join(__dirname,'stories');
const volumes=require('./tongjian-years.json');
// Ranges from https://zh.wikisource.org/wiki/資治通鑑_(維基文庫點校本)
// Volume 131 is Song Mingdi Taishi 2 (466). A year can span several volumes.
function annals(year) {
  return volumes.flatMap((span,i)=>{
    if(year<span[0] || year>span.at(-1)) return [];
    const num=String(i+1).padStart(3,'0');
    return [['同期编年 · 《资治通鉴》卷'+(i+1),'https://zh.wikisource.org/zh-hans/資治通鑑/卷'+num]];
  });
}
function write(file,text,check) {
  if(fs.existsSync(file) && fs.readFileSync(file,'utf8')===text) return;
  if(check) throw Error('Rebuild '+file+' with node tools/version-assets.cjs');
  fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file,text);
}
function buildStories(root,check) {
  const ids=new Set(['song','yuan']);
  const lines=['// generate story index'];
  // Labels ship with the calendar. Prose and links stay in lazy era packs.
  // Check the event identity as well as the ordinal before attaching a note.
  const sites = require('./event-sites.json');
  const map = new Map(sites.map(([id,...row])=>[id,row]));
  assert.equal(sites.length,map.size,'Duplicate site review');
  const revisions=new Map(require('./site-revisions.json').map(([key,,,,,why])=>[key,why]));
  // Last column binds the review to [place, lon, lat, plate, year-end seat].
  // Do not infer an event participant or a city's ruler from the plate.
  function context(key) {
    const row=map.get(key);
    assert(row,'Missing site review '+key);
    const [,,label,note,,[,,,area,seat]]=row;
    if (seat && seat!==area && !label.includes(seat)) return note+' 年末记录为“'+seat+'”。';
    if (!area && !seat) return note+' 此处仅标事件地点，图幅未划出当地疆界。';
    return note;
  }
  const inline={};
  for(const [key,[year,name,siteLabel,siteNote,url]] of map) {
    assert(name && siteLabel && siteNote && (!url || new URL(url).protocol==='https:'),key);
    if (/^(song|yuan):/.test(key)) inline[key]=[year,name,siteLabel,context(key),url];
  }
  lines.push('const inlineSites = '+JSON.stringify(inline)+';');
  for(const file of fs.readdirSync(source).filter(f=>/^\d+\.json$/.test(f)).sort()) {
    const chapters=JSON.parse(fs.readFileSync(path.join(source,file),'utf8'));
    const body={};
    const compact=[];
    for(const {id,title,question,events} of chapters) {
      assert(!ids.has(id) && /^[a-z0-9_-]+$/.test(id),file+' duplicate or invalid slug '+id);
      ids.add(id);
      assert(title && question && events.length,id);
      body[id]=[];
      const records=events.map((row,index)=>{
        const [year,name,place,now,lon,lat,who,cause,outcome,citation,url='',note='',mapPlace]=row;
        const label=file+' '+id+' '+index+' '+name;
        assert(row.length>=10 && row.length<=13,label);
        assert(Number.isInteger(year) && year!==0 && year>=-403 && year<=1945,label);
        assert(index===0 || year>=events[index-1][0],label+' is not chronological');
        assert([name,place,now,who,cause,outcome,citation].every(t=>typeof t==='string' && t.trim()),label);
        assert(Number.isFinite(lon) && Number.isFinite(lat) && Math.abs(lon)<=180 && Math.abs(lat)<=90,label);
        const people=who.split('；').map(p=>p.split('|').map(s=>s.trim()));
        assert(people.every(pair=>pair.length===2 && pair.every(Boolean)),label+' '+who);
        assert(!url || new URL(url).protocol==='https:',label);
        const sources=[[citation,url],...annals(year).filter(([,u])=>u!==url)];
        const key=id+':'+(index+1);
        const review=map.get(key);
        if(review) {
          assert(review[0]===year && review[1]===name,'Recheck event location '+key);
          if(review[4] && !sources.some(s=>s[1]===review[4])) sources.push(['地点与归属考证',review[4]]);
        }
        const geo=revisions.get(key)?.match(/https:\/\/\S+/)?.[0];
        if(geo && !sources.some(s=>s[1]===geo)) sources.push(['地点考证',geo]);
        body[id].push([cause,outcome,sources,note,context(key)]);
        const record=[year,name,place,now,lon,lat,people];
        if(mapPlace || review) record.push(mapPlace || null);
        if(review) record.push(review[2]);
        return record;
      });
      compact.push([id,title,question,records]);
    }
    const text=JSON.stringify(body)+'\n';
    const digest=createHash('sha256').update(text).digest('hex').slice(0,16);
    write(path.join(root,'story-data',file),text,check);
    lines.push("addChapters('story-data/"+file+"?v="+digest+"',[");
    for(const chapter of compact) lines.push('  '+JSON.stringify(chapter)+',');
    lines.push(']);');
  }
  // This order also covers the two original, inline chapters. The narrative
  // and URL indices within a chapter remain independent of calendar order.
  const order=JSON.parse(fs.readFileSync(path.join(source,'sequence.json'),'utf8'));
  const aliases=JSON.parse(fs.readFileSync(path.join(source,'aliases.json'),'utf8'));
  lines.push('const storyYearOrder = '+JSON.stringify(order)+';',
    'const storyAliases = '+JSON.stringify(aliases)+';','// end story index');
  const target=path.join(root,'chronicles.js');
  const content=fs.readFileSync(target,'utf8');
  const block=/\/\/ generate story index[\s\S]*?\/\/ end story index/;
  assert(block.test(content),'Missing story index markers');
  write(target,content.replace(block,()=>lines.join('\n')),check);
}
module.exports=buildStories;
