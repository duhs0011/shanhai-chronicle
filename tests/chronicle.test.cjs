const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.join(__dirname,'../china',name),'utf8');
const {chronicles,eventCalendar,storyDetails}=vm.runInNewContext(read('chronicles.js')+'\n({chronicles,eventCalendar,storyDetails})');
// Original links and the two standalone story sequences remain backwards compatible.
const chapters=chronicles.filter(c=>c.id==='song'||c.id==='yuan');
const data = JSON.parse(read('../tools/atlas.json'));
const ranges = vm.runInNewContext(read('late-tang.js')+'\nbuildMapRanges(data)', {data});
const names = y => ranges.find(r=>r.from<=y && y<=r.to).ids.map(id=>data.features[id][0]);
test('events supply ordered, sourced narratives and mappable places', ()=>{
  assert.equal(new Set(chapters.map(c=>c.id)).size, chapters.length);
  for(const chapter of chapters) {
    const events=chapter.events;
    assert.ok(events.length >= 9);
    for(const [i,e] of events.entries()) {
      assert.ok(i===0 || e.year >= events[i-1].year);
      assert.ok(names(e.year).length);
      const [then,now,x,y]=e.place;
      assert.ok(then && now && x>70 && x<140 && y>15 && y<55);
      assert.ok(e.title && e.time && e.cause && e.outcome);
      assert.ok(e.people.length && e.people.every(([name,role])=>name && role));
      assert.ok(e.sources.length && e.sources.every(([name,url])=>name && new URL(url).protocol==='https:'));
    }
  }
});
test('distinct changes of court in a single year stay independently addressable', ()=>{
  for(const [id,year,titles,places] of [['song',1127,'靖康之变/赵构即位','汴京/应天府'],['yuan',1276,'临安降元/福州立帝','临安/福州']]) {
    const pair=chapters.find(c=>c.id===id).events.filter(e=>e.year===year);
    assert.equal(pair.map(e=>e.title).join('/'),titles);
    assert.equal(pair.map(e=>e.place[0]).join('/'),places);
  }
});
test('naming Yuan in 1271 does not move the fall of the Southern Song', ()=>{
  assert.ok(names(1270).includes('大蒙古国'));
  for(const year of [1271,1273,1275,1276,1278]) {
    assert.ok(names(year).includes('元') && !names(year).includes('大蒙古国'));
    assert.ok(names(year).some(n=>n.startsWith('南宋')));
  }
  assert.ok(!names(1279).some(n=>n.startsWith('南宋')));
});
test('a period map identifies courts that formed only after the current event', ()=>{
  for (const chapter of chapters) {
    const pair=chapter.events.filter((e,i,all)=>all[i+1]?.year===e.year);
    for (const event of pair) {
      assert.ok(names(event.year).some(name=>event.legend?.[name]?.includes('同年五月立')));
    }
  }
});

const calendar=eventCalendar(chapters);
test('free year selection never invents a new event in a gap or in another era',()=>{
  assert.equal(calendar.at(1127).event.title,'靖康之变');
  assert.equal(calendar.at(1128).event.title,'赵构即位');
  assert.equal(calendar.at(1142).event.year,1141);
  for (const year of [618,1114,1143,1205,1280,1936]) assert.equal(calendar.at(year),undefined);
  assert.equal(calendar.at(1276,calendar.fromLink('yuan','8')).event.title,'福州立帝');
  assert.equal(calendar.at(1127,calendar.fromLink('yuan','8')).event.title,'靖康之变');
});
test('one timeline encounters every event and every intervening map slice in both directions',()=>{
  function walk(from,to,dir,first) {
    let year=from, current=first;
    const log=[];
    for(let i=0;i<50;i++) {
      log.push(year+' '+(current?.event.year===year?current.event.title:'地图'));
      if(year===to) return log;
      const slice=ranges.findIndex(r=>r.from<=year && r.to>=year);
      const fallback=ranges[slice+dir]?.from;
      const frame=calendar.adjacent(year,dir,current,fallback,ranges[slice].from);
      current=frame.entry || calendar.at(frame.year);
      year=frame.year;
    }
    assert.fail('timeline stalled');
  }
  const forward=walk(1115,1279,1,calendar.at(1115));
  assert.deepEqual(forward.slice(0,6),['1115 阿骨打建金','1120 海上之盟','1125 辽朝覆亡','1126 两围汴京','1127 靖康之变','1127 赵构即位']);
  assert.ok(forward.includes('1215 地图'));
  assert.deepEqual(forward.filter(x=>!x.endsWith('地图')),Array.from(calendar.entries,e=>e.event.year+' '+e.event.title));
  assert.deepEqual(walk(1279,1115,-1,calendar.at(1279)),forward.reverse());
});

const layerFor = vm.runInNewContext(read('chronicles.js')+'\neventMapLayer');
test('event pins opt in separately from the article, other layers, and chapter links',()=>{
  const entry=calendar.at(1115);
  const params=new URLSearchParams('year=1115&chapter=song&step=1&history=1&category=2');
  const layer=layerFor(params);
  assert.equal(layer.enabled,false);
  assert.equal(layer.annotation(1115,entry),null);
  layer.toggle();
  assert.equal(layer.annotation(1115,entry).title,'阿骨打建金');
  assert.equal(layer.annotation(1115,entry).mapPlace,'今哈尔滨阿城一带');
  assert.match(layer.annotation(1120,calendar.at(1120)).mapPlace,/争夺目标/);
  assert.equal(layer.annotation(1142,calendar.at(1142)),null);
  assert.equal(layer.annotation(-125,calendar.at(-125)),null);
  assert.equal(layer.annotation(1127,calendar.fromLink('song',6)).title,'赵构即位');
  params.set('story','0');
  layer.appendSelection(params);
  assert.equal(params.get('events'),'1');
  assert.equal(layerFor(params).annotation(1115,entry).title,'阿骨打建金');
  layer.toggle();
  const next=new URLSearchParams('year=1115');
  layer.appendSelection(next);
  assert.equal(next.has('events'),false);
  assert.equal(layer.annotation(1115,entry),null);
});

const full=eventCalendar(chronicles);
test('edited same-year sequences contain all and only the actual events in that year',()=>{
  const order=JSON.parse(read('../tools/stories/sequence.json'));
  for(const [year,titles] of Object.entries(order)){
    assert.deepEqual(Array.from(full.sameYear(Number(year)),i=>i.event.title),titles,year);
  }
  for(const [year,first,last] of [
    [-207,'赵高弑二世','子婴出降'],[207,'白狼山破乌桓','辽东公孙康杀二袁'],
    [453,'太子弑父夺位','刘骏平定刘劭之乱'],[618,'江都兵变','宇文化及称帝建许'],
    [979,'宋灭北汉','高梁河之战'],[1127,'张邦昌还政孟太后','赵构即位'],
    [1279,'钓鱼城降元','崖山海战'],[1388,'捕鱼儿海之战','北元汗位易手'],
    [1644,'弘光帝即位','张献忠在成都称帝'],[1911,'武昌起义','昆明重九起义'],
    [1945,'日本宣布投降','伪满洲国覆灭'],[1945,'平津区北平受降','台湾受降与接收']
  ]){
    const list=full.sameYear(year).map(i=>i.event.title);
    assert.ok(list.includes(first) && list.indexOf(first)<list.indexOf(last),year+' '+list);
  }
});
test('all map eras and the transition from divided states through 1945 are represented',()=>{
  for(const [,name,from,to] of data.dynasties) {
    assert.ok(full.entries.some(i=>i.event.year>=from && i.event.year<=to),name);
  }
  const titles=new Map(full.entries.map(i=>[i.event.title,i.event.year]));
  for(const [year,title] of [
    [-403,'三家列为诸侯'],[-221,'秦灭齐称帝'],[-209,'秦废卫君角'],[9,'王莽建新'],
    [25,'刘秀称帝'],[208,'赤壁之战'],[220,'曹丕代汉'],[222,'孙权与魏决裂'],
    [280,'晋军入建业'],[314,'张寔继掌凉州'],[460,'柔然灭高昌北凉'],
    [534,'高欢另立东魏'],[557,'陈霸先代梁'],[589,'隋军攻入建康'],
    [705,'神龙政变'],[902,'郑买嗣灭南诏建大长和'],[907,'朱温代唐'],
    [960,'陈桥兵变'],[1137,'金废刘豫'],[1218,'蒙古灭屈出律'],[1233,'蒙古灭东夏'],
    [1264,'阿里不哥归降'],[1279,'崖山海战'],[1354,'帕竹取代萨迦'],[1368,'徐达入大都'],
    [1619,'后金灭叶赫'],[1644,'大顺入北京'],[1662,'永历帝遇害'],[1683,'郑克塽降清'],
    [1864,'天京陷落'],[1912,'清帝退位'],[1928,'东北易帜'],[1933,'福建事变'],
    [1945,'汪伪政府解散'],[1945,'中国战区南京受降'],[1945,'台湾受降与接收']
  ]) assert.equal(titles.get(title),year,title);
});
test('aliases always reference a real entry and find it without fetching story packs',()=>{
  const aliases=JSON.parse(read('../tools/stories/aliases.json'));
  const events=new Map(full.entries.map(e=>[e.event.year+' '+e.event.title,e]));
  for(const [key,words] of Object.entries(aliases)){
    assert.ok(events.has(key),key);
    for(const term of words.split(' ')) assert.ok(full.search(term).includes(events.get(key)),key+' '+term);
  }
  for(const [term,year] of [['秦朝灭亡',-207],['三国归晋',280],['隋灭陈',589],['清军入关',1644],['辛亥革命',1911],['抗战胜利',1945]]) {
    assert.equal(full.search(term)[0].event.year,year,term);
  }
});
test('shared URLs survive the revised Wang Mang and Cao Cao chapters',()=>{
  for(const [year,id,step,title] of [
    [-36,'wang-mang',1,'郅支单于败亡'],[9,'wang-mang',5,'王莽建新'],
    [23,'wang-mang',9,'昆阳之战'],[23,'wang-mang',10,'新朝覆亡'],
    [207,'cao-north',10,'白狼山破乌桓'],[205,'cao-north',10,'袁谭败亡']
  ]) assert.equal(full.fromShare(new URLSearchParams({year,chapter:id,step})).event.title,title);
  for(const entry of full.entries){
    const params=new URLSearchParams({year:entry.event.year});
    full.appendShare(params,entry);
    assert.equal(full.fromShare(params),entry,params.toString());
  }
});
const packs=new Map();
async function load(file,validate) {
  if(!packs.has(file)) packs.set(file, JSON.parse(read(file.split('?')[0])));
  const data=packs.get(file);
  validate(data);
  return data;
}

test('all periods supply sourced narratives, people, mappable places and a link to each event',async()=>{
  assert.equal(full.byChapter.size,chronicles.length);
  for(const item of full.entries) {
    const {event:e,chapter,index}=item;
    assert.ok(chapter.events.length>=2 && chapter.title && chapter.question,chapter.id);
    assert.ok(!index || chapter.events[index-1].year<=e.year);
    assert.ok(names(e.year).length && e.year!==0);
    assert.equal(full.at(e.year,full.fromLink(chapter.id,String(index+1))),item);
    const [then,now,x,y]=e.place;
    assert.ok(then && now && x>40 && x<150 && y>0 && y<65,e.title);
    assert.ok(e.title && e.people.length && e.people.every(([person,role])=>person && role));
    if(chapter.pack) assert.match(chapter.pack,/^story-data\/\d+\.json\?v=[0-9a-f]{16}$/);
    const detail=await storyDetails(item,load);
    assert.ok(detail.cause && detail.outcome,e.title);
    assert.ok(detail.sources.length && detail.sources.every(([name,url])=>
      name && (!url || new URL(url).protocol==='https:')),e.title);
  }
  const keys=full.entries.map(e=>e.event.year+' '+e.event.title);
  assert.equal(new Set(keys).size,keys.length);
});
test('no event marker is invented between dates or at year zero',()=>{
  const layer=layerFor(new URLSearchParams('events=1'));
  for(let year=-403;year<=1945;year++) {
    const mark=layer.annotation(year,full.at(year));
    if(!full.sameYear(year).length) assert.equal(mark,null);
    else assert.equal(mark.year,year);
  }
  assert.equal(full.sameYear(0).length,0);
});
test('full timeline is reversible down to every event and every intervening map slice',()=>{
  const all=full.entries, steps=[];
  for(const y of [...new Set([...ranges.map(r=>r.from),...all.map(e=>e.event.year)])].sort((a,b)=>a-b)) {
    const events=full.sameYear(y);
    if(events.length) steps.push(...events.map(e=>[y,e]));
    else steps.push([y,undefined]);
  }
  for(const dir of [1,-1]) {
    const ordered=dir===1?steps:steps.slice().reverse();
    for(const [i,[year,entry]] of ordered.entries()) {
      const slice=ranges.findIndex(r=>r.from<=year && r.to>=year);
      const frame=full.adjacent(year,dir,full.at(year,entry),ranges[slice+dir]?.from,ranges[slice].from);
      assert.equal(frame.year,ordered[i+1]?.[0],'direction '+dir+' from '+year+' '+entry?.event.title);
      assert.equal(frame.entry?.position,ordered[i+1]?.[1]?.position,'entry at '+year);
    }
  }
});
test('search by event, person, old and modern places or exact BCE year',()=>{
  assert.equal(full.entries[0].event.year,-403);
  assert.equal(full.entries.at(-1).event.year,1945);
  assert.equal(full.search('公元前 ４０３ 年')[0].event.year,-403);
  assert.ok(full.search('前221年').some(e=>/秦/.test(e.event.title)));
  assert.ok(full.search('阿骨打 哈尔滨').some(e=>e.event.year===1115));
  assert.ok(full.search('按出虎水').some(e=>e.event.year===1115));
  assert.ok(full.search('临安').some(e=>e.event.year===1276));
  for(const item of full.entries) assert.ok(full.search(String(item.event.year)).includes(item));
  assert.equal(full.search('不存在的事件名字').length,0);
});
test('a damaged event file can be retried without substituting a different chapter',async()=>{
  const item=full.at(-403);
  await assert.rejects(storyDetails(item,async(_,validate)=>validate({})),/Incomplete chapter/);
  const first=await storyDetails(item,load);
  assert.match(first.cause,/韩|三家/);
  assert.match(first.outcome,/晋/);
  assert.ok(first.sources.some(([name])=>name.includes('资治通鉴')));
});
