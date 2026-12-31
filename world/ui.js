'use strict';
const paths={
 search:'M15.5 15.5 21 21 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 link:'M10 13a5 5 0 0 0 7 .4l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7-.4l-3 3a5 5 0 0 0 7 7l2-2',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6M12 7h.01',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c6 6 6 14 0 20-6-6-6-14 0-20',
 layers:'m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
 expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
 shrink:'M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5',
 fit:'M3 8V4h5m8 0h5v4m0 8v4h-5m-8 0H3v-4M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',more:'M4 12h.01M12 12h.01M20 12h.01',
 next:'M6 5l10 7-10 7zM19 5v14',prev:'M18 5 8 12l10 7zM5 5v14',
 play:'M8 5v14l11-7Z',pause:'M7 5h3v14H7zm7 0h3v14h-3z',
 down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6',right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',close:'M6 6l12 12M18 6 6 18',
 pin:'M19 10c0 6-7 12-7 12S5 16 5 10a7 7 0 0 1 14 0M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',go:'M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 ship:'M2 16q9 1 20-2l-5 6H6zm10-14v12M10 5l-7 8h7zm4 1 6 6h-6z',
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="ico"><path '+(['play','pause','next','prev'].includes(k)?'fill="currentColor" ':'')+(k==='more'?'style="stroke-width:3.6" ':'')+'d="'+paths[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const esc=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const link=(url,name)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+'</a>';
const btn=(act,str,cls='',id='')=>'<button data-act="'+act+'" data-id="'+esc(id)+'" class="'+cls+'">'+str+'</button>';
const swatch=c=>'<span class="swatch" style="--c:'+c+'"></span>';
const line=(kind,id,name,sub='',front='',cl='')=>btn(kind,front+'<span class="desc"><b>'+esc(name)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</span>'+icon('right'),'listline '+cl,id);
const label=s=>'<div class="label">'+s+'</div>';
const head=(l,r='')=>'<div class="between aside-title"><h3>'+l+'</h3>'+r+'</div>';
const yearMark=y=>'<span class="yr">'+short(y)+'</span>';
const tabs=['同期世界','事件','政权','遗址'];
const mobile=matchMedia('(max-width:860px)');
let playing=0,toastId=0,saveId=0,filter='',momentum=0;
const dialog=$('dialog'),read=$('read');
const labelsLayer={states:'历史疆域与文化区',modern:'现代城市',ancient:'历史城市与都城',events:'历史事件',sites:'历史遗址',routes:'商路与航线'};
function toast(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toastId);toastId=setTimeout(()=>$('toast').hidden=true,2600)}
function switcher(k){return '<button class="row" role="switch" aria-checked="'+S.layers[k]+'" data-act="toggle" data-id="'+k+'">'+labelsLayer[k]+'<span class="switch"></span></button>'}
function modal(title,html){
 stop();$('title').textContent=title;$('dialogbody').innerHTML=html;
 if(!dialog.open)dialog.showModal();$('dialogbody').scrollTop=0;
}
dialog.onclick=e=>{if(e.target===dialog&&(!e.offsetX||e.offsetX<0||e.offsetX>dialog.offsetWidth||e.offsetY<0||e.offsetY>dialog.offsetHeight))dialog.close()};
function typePressed(type){return type==='全部'?!S.siteTypes.size:S.siteTypes.has(type)}
function categories(){
 return '<div class="site-types" role="group" aria-label="遗址类别，可多选">'+['全部',...siteTypes].map(type=>
  '<button type="button" data-act="cat" data-id="'+type+'" aria-pressed="'+typePressed(type)+'">'+type+'</button>'
 ).join('')+'</div>'
}
function sitePinCount(){return '类别可多选 · 当年已有 '+sites.filter(site=>matchesSite(site,true)).length+' 处'}
function chooseSiteType(type){
 toggleSiteType(type);
 if(S.detail?.kind==='site'&&!matchesSite(sites[S.detail.id],false))resetDetail();
 // Keep the actual buttons mounted so consecutive taps and keyboard focus stay put.
 for(const button of document.querySelectorAll('[data-act="cat"]'))button.setAttribute('aria-pressed',String(typePressed(button.dataset.id)));
 if($('site-map-count'))$('site-map-count').textContent=sitePinCount();
 if($('site-results')){
  $('site-results').innerHTML=siteResults();
  drawSoon();save();
 }else panel(false)
}
function layers(){
 const scroll=dialog.open?$('dialogbody').scrollTop:0;
 const focus=document.activeElement?.dataset?.id;
 modal('地图图层',Object.keys(labelsLayer).map(k=>switcher(k)+(k==='sites'&&S.layers.sites?categories()+'<p class="fine" id="site-map-count" role="status">'+sitePinCount()+'</p>':'')).join('')+'<p class="fine">菱形代表都城，圆点代表城市。事件标记对应当前图幅附近的年份。已选地点会单独高亮。</p><div class="between">'+btn('defaults','恢复默认','pill')+btn('close','完成','action')+'</div>');
 $('dialogbody').scrollTop=scroll;
 if(Object.hasOwn(labelsLayer,focus))$('dialogbody').querySelector('[data-id="'+focus+'"]')?.focus({preventScroll:true})
}
function about(){
 modal('地图与资料说明','<h3>山河纪 · 世界篇</h3><p>顶部切换中国与世界时，沿用你选择的年份。两张地图各自保留视野和图层。中国篇从公元前 403 年开始，世界篇从公元前 3000 年开始，两篇都截止到 1945 年。</p><p>世界篇收录 '+years.length+' 张世界图幅、'+cities.length+' 座现代城市、'+events.length+' 条事件与 '+sites.length+' 处遗址。选择任意年份时采用最接近的图幅，公元前和公元后之间没有 0 年。</p><h3>怎样读这张图</h3><p>不同颜色代表政权、属地或文化活动范围。空白处表示资料不足。早期文化区、草原和殖民时期的色块尤其粗略，同一颜色不表示同属一个政权。边界仅供历史阅读。</p><p>现代地名仅用于定位。城市条目优先采用独立的时段记录，缺失时按参考点读取图幅。古城可能在今日城区附近。年代为样本，不能据此断定建城或易手年份。</p><p>遗址按近似始建或最早遗存时间编排，并不表示建筑一直存续。商路与航线表示选取的节点和大致走向。</p><h3>操作</h3><p>拖动地图，双击或双指缩放。点年份输入纪年。横滑刻度可快进，播放按图幅前进。选中城市后可只播放该地变化。</p><h3>数据来源</h3><p>'+link('https://github.com/aourednik/historical-basemaps/tree/2bc211ee968eef5706857a171e68c199ae47c80f','Historical Basemaps')+' · André Ourednik，按 '+link('https://www.gnu.org/licenses/gpl-3.0.html','GPL-3.0')+' 使用。基于山河纪原世界篇图幅，补充年份并简化几何、校订部分地名。海岸线来自 '+link('https://www.naturalearthdata.com/','Natural Earth')+' 公共领域数据。</p><p>部分原图存在跨年代错位。700 年中国区域沿用旧图概形，1200 年宋金、1400 年明与北元仅合并示意。1492 年美洲以地方群体为主，和 1500 年图幅的政权口径不同。部分小区域保留原名。</p><p>事件、路线和遗址的具体来源见各自详情。</p>'+btn('refs','城市沿革参考资料','pill'))
}
function nearbyEvents(){return events.map((a,i)=>({a,i})).sort((x,y)=>byDate(x.a,y.a))}
const eventRow=i=>line('event',i,events[i].name,events[i].place,yearMark(events[i].year));
const siteRow=i=>line('site',i,sites[i].name,sites[i].place+' · '+sites[i].dating,icon('pin'));
const landRow=e=>line('land',e.id,e.label,e.note||((corrections[S.sy]?.[e.name]||e.label===e.name)?'':e.name),swatch(e.paint));
const routeRow=r=>line('route',trails.indexOf(r),r.name,r.time,'<span class="dash" style="--c:'+r.color+'"></span>');
const snippets={
 1500:[['明','大运河把江南的粮食运往北京。'],['奥斯曼帝国','扼守黑海通往地中海的海峡。'],['印加帝国','山道和驿站从库斯科通向各地。'],['桑海','尼日尔河接上跨撒哈拉商道。'],['阿兹特克帝国','湖上都城以堤道和独木舟通行。']],
 400:[['东晋','长江下游的建康是东晋都城。'],['莫切文化','北岸河谷的聚落依赖引水渠灌溉农田。'],['东罗马帝国','君士坦丁堡隔海对望小亚细亚。'],['西罗马帝国','西部皇帝和宫廷驻在意大利北部。']],
 800:[['唐','长安的市集汇集了沿丝路而来的货物。'],['阿拔斯王朝','巴格达靠近两河流域的重要商路。'],['加洛林帝国','查理曼在罗马加冕为皇帝。'],['瓦里文明','安第斯山地的中心与地方通过道路相连。']],
 100:[['东汉','雒阳是都城，向西可以经河西走廊到达西域。'],['罗马帝国','环地中海的港口向罗马输送粮食。'],['贵霜帝国','商旅经山口往来于中亚与南亚。'],['安息帝国','连接伊朗高原与两河流域。']]
};
function contemporaries(){
 const entries=frame(S.sy).items,chosen=[],used=new Set(),shortlist=snippets[S.sy]||[];
 for(let [n,t] of shortlist){let e=entries.find(a=>a.label===n);if(e){chosen.push([e,t]);used.add(n)}}
 const places=new Set();
 for(let e of entries){
  if(chosen.length>=6||shortlist.length&&chosen.length>=shortlist.length)break;
  if(e.c||used.has(e.label)||e.label.length>14)continue;
  let [x,y]=e.center;
  const territory=/俄罗斯|苏联|奥斯曼|蒙古帝国|拜占庭|东罗马|沙皇国/.test(e.label)?'欧亚大陆':
    /丹麦|大不列颠|荷兰|挪威|瑞典|莫斯科|卡尔马|英格兰/.test(e.label)?'欧洲':
    /埃及|迦太基|班图|马里|津巴布韦|桑海|努比亚/.test(e.label)?'非洲':
    x<-30?(y<-11?'北美洲':'南美洲'):y>-37&&x<40?'非洲':x>97&&y>0?'大洋洲':x<29?'欧洲':x<70?'西亚与中亚':'亚洲';
  if(places.has(territory))continue;
  const cap=cities.map(c=>hist(c,S.sy)).find(c=>c?.[4]&&c[3]===e.label);
  chosen.push([e,[territory,cap?.[2]||e.note].filter(Boolean).join(' · ')]);places.add(territory);used.add(e.label);
 }
 return chosen.map(([e,t])=>line('land',e.id,e.label,t,swatch(e.paint))).join('')
}
const cityId=name=>cities.findIndex(c=>c[0]===name);
const pairExamples=[[1500,'北京','库斯科'],[400,'南京','特鲁希略'],[800,'西安','巴格达'],[1200,'杭州','开罗'],[100,'洛阳','罗马']];
const pairTitle=()=>S.pair.map(i=>cities[i][0]).join('与');
function pairPicker(id){
 const def=pairExamples.slice().sort((a,b)=>Math.abs(a[0]-S.year)-Math.abs(b[0]-S.year))[0];
 const initial=S.pair||def.slice(1).map(cityId);
 let choices=initial.slice();if(id!==''&&id!=null)choices[0]=+id;
 if(choices[0]===choices[1])choices[1]=choices[0]===0?1:0;
 const opts=cities.map((c,i)=>[i,c[0]]).sort((a,b)=>a[1].localeCompare(b[1],'zh-Hans-CN'));
 const pickers=choices.map((id,index)=>'<label class="choose"><select aria-label="'+(index===0?'第一座城市':'第二座城市')+'" id="pick'+index+'">'+opts.map(([i,name])=>'<option value="'+i+'" '+(id===i?'selected':'')+'>'+name+'</option>').join('')+'</select>'+icon('down')+'</label>').join('与');
 modal('双城对照','<p>选择两座现代城市，沿时间轴对照当地的古名和政权。</p><div class="inline">'+pickers+'</div><p id="warnPair" class="fine"></p>'+btn('startPair','对照 '+yearText(S.year),'action')+head('选一组城市开始')+pairExamples.map(([y,a,b],i)=>line('example',i,a+'与'+b,overview[y][0],yearMark(y))).join(''))
}
function pairStart(ids,y){
 if(ids[0]===ids[1]){$('warnPair').textContent='请选择两座不同的城市。';return}
 dialog.close();resetDetail();S.tab=0;S.pair=ids;S.open=true;S.region=0;$('view').querySelector('span').textContent=regions[0][0];setYear(y);pairFit()
}
function pairFit(){
 const [a,b]=S.pair.map(i=>project(cities[i][1],cities[i][2]));
 const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=Math.max(18,Math.abs(a[0]-b[0])),dy=Math.max(20,Math.abs(a[1]-b[1]));
 fitBox([mx-dx/2,my-dy/2,mx+dx/2,my+dy/2],mobile.matches?1.8:1.55)
}
function pairCard(){
 const active=(i,k)=>{
  const c=cities[i],h=hist(c,S.year),name=h?h[2]:c[0],n=cityAt(i,S.year);
  return '<button data-act="city" data-id="'+i+'" class="pairItem"><span class="label">'+swatch(k?'#21716e':'#a63f30')+c[0]+'</span><b>'+name+'</b><span>'+esc(n)+'</span><small>'+(h?h[4]?'都城 · 城市记录':'历史地点 · 城市记录':short(S.sy)+' 年图幅参考')+'</small></button>'
 };
 const rows=years.filter(y=>Math.abs(years.indexOf(y)-years.indexOf(S.sy))<=5);
 return '<div class="between">'+btn('back',icon('left')+'同期世界','subtle')+btn('pair','更换城市','subtle accent')+'</div><h2>'+pairTitle()+'</h2>'+
 label(icon('clock')+yearText(S.year))+'<div class="pairNow">'+S.pair.map(active).join('')+'</div>'+
 head('前后图幅',btn('pairFit',icon('go')+'定位两城','subtle'))+'<p class="fine">有城市记录时优先采用。其余按图幅参考点读取，地点不一定已有同名城市。</p>'+
 '<div class="pairRows"><div><span>年份</span>'+S.pair.map(i=>'<span>'+cities[i][0]+'</span>').join('')+'</div>'+
 rows.map(y=>btn('pairYear',yearMark(y)+S.pair.map(i=>'<span>'+esc(cityAt(i,y))+'</span>').join(''),S.year===y?'selected':'',y)).join('')+'</div>'
}

function overviewCard(){
 if(S.pair)return pairCard();
 const [title,desc]=overview[S.sy];
 const related=onRoutes();
 return '<section><div class="between">'+label(icon('clock')+(S.sy===S.year?yearText(S.sy):short(S.sy)+' 年参考图幅'))+btn('pair','双城对照','pill accent')+'</div><h2>'+title+'</h2><p>'+desc+'</p></section>'+
 head('同时期的政权与地区',btn('tab','查看全部 '+icon('right'),'subtle',2))+contemporaries()+
 (related.length?head('商路与航线',icon('ship'))+related.map(routeRow).join(''):'')+
 head('前后发生了什么',btn('events','事件目录','subtle'))+nearbyEvents().slice(0,3).map(v=>eventRow(v.i)).join('')
}
function historyOf(i){
 const a=cities[i],rows=a[4],r=hist(a,S.year);
 const samples=changes(i);return label('城市沿革 · '+esc(a[3]))+'<h2>'+a[0]+'</h2><p>'+yearText(S.year)+' · '+esc(cityAt(i,S.year))+'</p><p class="fine">'+(r?esc(r[2])+' · '+(r[4]?'都城':'历史地点'):'按'+yearText(S.sy)+'图幅的城区参考点读取')+'</p>'+btn('solo',S.solo?'✓ 只看本城变化':'只看本城变化','pill '+(S.solo?'active':''))+' '+btn('pair','双城对照','pill accent',i)+
 (rows.length?head('古今地名')+rows.map(([a,b,n,p,c])=>line('cityYear',a,n+' · '+p,short(a)+'—'+short(b)+' 年'+(c?' · 都城':''),'',a<=S.year&&b>=S.year?'selected':'')).join(''):'')+
 head('本城沿革对照')+'<p class="fine">对照城市记录和图幅，实际变更可能更早。</p>'+samples.map(y=>line('cityYear',y,cityAt(i,y),'',yearMark(y))).join('')+btn('refs','城市参考资料','source accent')
}
function changes(i){
 let last=null;return [...new Set([...years,...cities[i][4].map(row=>row[0])])].filter(y=>y>=years[0]&&y<=years.at(-1)).sort((a,b)=>a-b).filter(y=>{let n=cityAt(i,y);if(n===last)return false;last=n;return true})
}
function detailCard(){
 const {kind,id}=S.detail;
 let s='<div class="detail"><div class="between">'+btn('back',icon('left')+tabs[S.tab],'subtle')+btn('locate',icon('go')+'定位','subtle accent')+'</div>';
 if(kind==='city')s+=historyOf(id);
 if(kind==='event'){
  const e=events[id];
  s+=label(((e.year===250||e.year<-403)?'约':'')+yearText(e.year)+' · '+e.place)+'<h2>'+e.name+'</h2><p>'+e.text+'</p>'+(S.year!==S.sy?'<p class="fine">此事发生于'+short(S.year)+' 年，地图参考 '+short(S.sy)+' 年的疆域。</p>':'')+'<div class="highlight">相关人物与群体<br><b>'+e.people+'</b></div>'+link(e.source,'史料与注记')+
  head('按时间继续阅读')+(id?line('event',id-1,events[id-1].name,'上一条',yearMark(events[id-1].year)):'')+(id+1<events.length?line('event',id+1,events[id+1].name,'下一条',yearMark(events[id+1].year)):'')
 }
 if(kind==='site'){
  const a=sites[id];
  const wiki=a.wiki?link(a.wiki,a.wiki.startsWith('https://en.')?'维基百科（英文）':'维基百科'):'';
  s+=label(esc(a.type+' · '+a.place))+'<h2>'+esc(a.name)+'</h2><p>'+esc(a.text)+'</p>'+
  btn('siteYear',esc(a.dating)+' · 查看当时','pill',Math.max(-3000,a.year))+
  '<div class="site-links">'+wiki+link(a.source,'查看遗址资料')+'</div>'+head('同类遗址')+sites.map((b,i)=>({b,i})).filter(t=>t.b.type===a.type&&t.i!==id).sort((x,y)=>Math.abs(x.b.year-a.year)-Math.abs(y.b.year-a.year)).slice(0,4).map(t=>siteRow(t.i)).join('')
 }
 if(kind==='land'){
  const e=frame(S.sy).index.get(id),near=cities.map((c,i)=>({c,i,r:hist(c,S.sy)})).filter(o=>o.r?.[3]===e.label||contains(e.path,...project(o.c[1],o.c[2]))).sort((a,b)=>(b.r?.[4]||0)-(a.r?.[4]||0));
  const sample=years.filter(y=>DATA.maps[y].some(f=>labelFor(f[0],y)===e.label));
  const rel=sites.map((a,i)=>({a,i})).filter(t=>matchesSite(t.a,true)&&contains(e.path,...project(t.a.lon,t.a.lat)));
  s+=label(swatch(e.paint)+yearText(S.sy)+'图幅')+'<h2>'+esc(e.label)+'</h2><p class="fine">'+esc([corrections[S.sy]?.[e.name]?'':e.name,e.note].filter(Boolean).join(' · '))+'</p>'+(snippets[S.sy]?.find(q=>q[0]===e.label)?.[1]||'')+head('图幅对照')+'<p class="fine">有相同名称的参考图幅，点选可看范围变化。</p><div class="seg">'+sample.map(y=>btn('compare',short(y),'pill '+(S.sy===y?'active':''),y)).join('')+'</div>'+
  (near.length?head('区域内的城市')+near.map(({c,i,r})=>line('city',i,c[0],r?r[2]+' · '+r[3]:'今日城市参考点',icon('pin'))).join(''):'')+
  (rel.length?head('区域内的遗址')+rel.map(t=>siteRow(t.i)).join(''):'')+head('同期对照')+contemporaries()
 }
 if(kind==='route'){
  let r=trails[id];s+=label(icon('ship')+r.time)+'<h2>'+r.name+'</h2><p>'+r.text+'</p>'+link(r.url,'路线资料')+head('沿途地点')+'<p class="fine">路线为示意，点选地点查看周边。</p>'+r.pts.map(([x,y,t],n)=>t?line('stop',n,t,'',icon('pin')):'').join('')
 }
 return s+'</div>'
}
function siteResults(){
 const picks=sites.map((a,i)=>({a,i})).filter(t=>matchesSite(t.a,S.eligible)).reverse();
 return '<p class="fine" role="status">可多选 · 共 '+picks.length+' 处 · 按始建或遗存年代排列</p>'+(picks.map(t=>siteRow(t.i)).join('')||'<p>暂无符合条件的遗址。</p>')
}
function listCard(){
 if(S.tab===0)return overviewCard();
 if(S.tab===1)return '<div class="between"><h3>前后事件</h3>'+btn('events','完整目录 '+icon('book'),'subtle accent')+'</div><p class="fine">按距所选年份的远近排列</p>'+nearbyEvents().map(t=>eventRow(t.i)).join('');
 if(S.tab===2)return '<div class="sticky"><div class="between"><h3>政权与文化区</h3><span class="fine">'+yearText(S.sy)+'</span></div><label class="field">'+icon('search')+'<input type="search" placeholder="筛选本图政权或地区" id="filter" value="'+esc(filter)+'"></label></div><div id="found">'+filtered()+'</div>';
 return '<div class="between"><h3>世界遗址</h3>'+btn('eligible',S.eligible?'✓ 当时已有':'只看当时已有','pill '+(S.eligible?'active':''))+'</div>'+categories()+'<div id="site-results">'+siteResults()+'</div>'
}
const norm=s=>String(s).trim().toLowerCase().replaceAll('默切','莫切').replaceAll('莫奇','莫切').replaceAll('·','').replaceAll(' ','');
function filtered(){
 const a=frame(S.sy).items.slice().sort((a,b)=>Number(a.c)-Number(b.c)||b.area-a.area).filter(e=>norm(e.label+e.name+e.note).includes(norm(filter)));
 return '<p class="fine">共 '+a.length+' 项 · 选中后聚焦范围</p>'+a.map(landRow).join('')
}
function summary(){
 if(S.pair)return pairTitle();
 if(S.detail){
  const {kind,id}=S.detail;
  return ({city:cities[id]?.[0],event:events[id]?.name,site:sites[id]?.name,route:trails[id]?.name,land:frame(S.sy).index.get(id)?.label})[kind]
 }
 if(S.tab===3)return '世界遗址 · '+sites.filter(site=>matchesSite(site,S.eligible)).length+' 处';
 return [overview[S.sy][0],nearbyEvents()[0].a.name,'政权与文化区 · '+frame(S.sy).items.length+' 项'][S.tab]
}
function panel(reset=true){
 let y=reset?0:read.scrollTop;
 $('sheet').classList.toggle('open',S.open&&mobile.matches);
 $('grip').setAttribute('aria-expanded',String(S.open));
 $('tabs').innerHTML=tabs.map((v,i)=>'<button role="tab" aria-selected="'+(i===S.tab)+'" data-act="tab" data-id="'+i+'">'+v+'</button>').join('');
 read.innerHTML=mobile.matches&&!S.open?btn('sheet','<span>'+esc(summary())+'</span><small>展开</small>'+icon('up'),'compact'):S.detail?detailCard():listCard();
 read.scrollTop=y;
 if($('filter'))$('filter').oninput=e=>{filter=e.target.value;$('found').innerHTML=filtered();read.scrollTop=0};
 $('focus').hidden=!S.detail&&!S.pair;
 $('focus').innerHTML=S.detail||S.pair?btn('back',esc(summary())+icon('close')):'';
 $('routes').innerHTML=S.layers.routes&&S.route===-1&&!S.detail&&!S.pair?onRoutes().slice(0,mobile.matches?2:3).map(r=>btn('route','<span class="dash" style="--c:'+r.color+'"></span>'+r.name,'',trails.indexOf(r))).join(''):'';
 $('credit').textContent=(S.sy!==S.year?'参考 ':'')+(S.sy<0?'公元前 ':'')+Math.abs(S.sy)+' 年图幅 · 历史疆域示意';
 drawSoon();save()
}
function resetDetail(){S.pair=null;const solo=S.solo;S.focus=null;S.solo=false;if(solo)renderTime();S.detail=null;S.route=-1;filter='';hot=null;$('tip').hidden=true}
function clearDetail(){resetDetail();S.open=false;panel()}
function locate(){
 if(!S.detail)return;
 let {kind,id}=S.detail;
 if(kind==='land')fitBox(frame(S.sy).index.get(id).box,1.65);
 if(kind==='city')focusPoint(cities[id][1],cities[id][2]);
 if(kind==='event'||kind==='site'){let a=(kind==='site'?sites:events)[id];focusPoint(a.lon,a.lat)}
 if(kind==='route'){let pts=trails[id].pts.map(a=>project(...a)),x=pts.map(a=>a[0]),y=pts.map(a=>a[1]);fitBox([Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)],1.42)}
}
function show(kind,id,focus=true,year){
 stop();dialog.close();resetDetail();S.tab=({land:2,city:0,event:1,site:3,route:0})[kind];
 if(year||kind==='event'||(kind==='site'&&sites[id].year>S.year))setYear(year||(kind==='event'?events[id].year:sites[id].year),false,true);
 S.detail={kind,id};S.open=true;
 if(kind==='land')S.focus=id;
 if(kind==='route'){S.layers.routes=true;S.route=id}
 if(focus)locate();
 refresh()
}
function search(directory=false){
 modal(directory?'事件目录':'搜索世界历史地图','<label class="field">'+icon('search')+'<input type="search" id="query" autocomplete="off" autofocus placeholder="'+(directory?'搜索事件、人物、地点或年份':'城市、政权、事件、遗址或年份')+'"></label><div id="results"></div>');
 const q=$('query'),box=$('results');
 function update(){
  const s=norm(q.value),out=[];
  const group=(title,list)=>{if(list.length)out.push('<div class="aside-title"><h3>'+title+'</h3></div>'+list.join(''))};
  const year=parseYear(s);
  if(!directory&&year)out.push(line('jump',year,yearText(year),'前往这一年',icon('clock')));
  if(!directory&&!s){
   out.push(btn('pair','双城对照','pill accent'));
   out.push('<div class="seg">'+['莫切','伊斯坦布尔','罗马','长安','印加','马丘比丘','1453年','达·伽马'].map(t=>btn('query',t,'pill',t)).join('')+'</div>');
   group('推荐查看',[line('city',cities.findIndex(c=>c[0]==='杭州'),'杭州','从吴越到南宋，看看临安府的沿革',icon('pin')),line('jump',400,'莫切与东晋','公元 400 年 · 同期世界',icon('globe')),line('jump',800,'长安与巴格达','公元 800 年 · 丝绸之路',icon('globe'))]);
  }else{
   if(!directory){
    group('古今城市',cities.flatMap(([n,x,y,en,r],i)=>{
     let f=r.find(t=>norm(t[2]+t[3]).includes(s));return norm(n+en).includes(s)||f?[line('city',i,n,(f?f[2]+' · '+f[3]+' · ':'')+en,icon('pin'))]:[]
    }).slice(0,15));
    let list=[],seen=new Set();
    for(const y of years.slice().sort((a,b)=>Math.abs(a-S.year)-Math.abs(b-S.year))){
     for(let [i,[n]] of DATA.maps[y].entries()){
      let k=labelFor(n,y);
      if(seen.has(k)||!norm(n+k).includes(s))continue;seen.add(k);
      list.push(line('landjump',y+','+i,k,y===S.sy?'当前图幅':yearText(y)+'图幅',swatch(color(k,isCulture(n)))));if(list.length===14)break;
     }if(list.length===14)break
    }
    group('政权与文化区',list);
    group('商路与航线',trails.flatMap((r,i)=>norm(r.name+r.title+r.text).includes(s)?[routeRow(r)]:[]));
    group('世界遗址',sites.flatMap((a,i)=>norm(a.name+a.place+a.text).includes(s)?[siteRow(i)]:[]))
   }
   group('历史事件',events.flatMap((a,i)=>(year===a.year||norm(a.name+a.people+a.text+a.place+short(a.year)).includes(s))?[eventRow(i)]:[]));
  }
  box.innerHTML=out.join('')||'<p>未找到对应条目，试试古名、今名或其他年份。</p>';box.scrollTop=0
 }
 q.oninput=update;q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)box.querySelector('.listline')?.click()};update();q.focus();
}
function parseYear(str){
 let m=str.trim().match(/^(?:公元)?(前|-)?\s*(\d{1,4})\s*年?$/);
 if(!m)return;let y=m[2]*(m[1]?-1:1);return y&&y>=years[0]&&y<=years.at(-1)?y:null
}
function datePicker(){
 let bc=S.year<0;
 modal('跳转年份','<form id="dateform"><button type="button" class="pill" id="sign">'+(bc?'公元前':'公元')+'</button><label class="field"><input type="text" inputmode="numeric" id="yearinput" maxlength="7" value="'+Math.abs(S.year)+'">年</label><button class="action">跳转</button></form><p id="warning" class="fine">公元前 3000 年至公元 1945 年。点左侧可切换纪年。</p><h3>全部图幅</h3><div class="seg">'+years.map(y=>btn('jump',short(y),'pill '+(y===S.sy?'active':''),y)).join('')+'</div>');
 $('sign').onclick=e=>{bc=!bc;e.target.textContent=bc?'公元前':'公元'};
 $('dateform').onsubmit=e=>{e.preventDefault();let v=$('yearinput').value.trim();let y=parseYear(bc&&/^\d+$/.test(v)?'-'+v:v);if(y){dialog.close();jump(y)}else $('warning').textContent='请输入公元前 3000 年至公元 1945 年之间的年份，没有公元 0 年。'};
}
// Interpolate a linked date between the two surrounding map ticks. Exclude year zero.
function datePosition(y){
 const upper=years.findIndex(n=>n>=y);
 if(upper<=0||years[upper]===y)return Math.max(0,upper);
 const ordinal=n=>n>0?n-1:n;
 const lo=ordinal(years[upper-1]),hi=ordinal(years[upper]);
 return upper-1+(ordinal(y)-lo)/(hi-lo)
}
function ruler(){
 const el=$('ruler'),r=el.getBoundingClientRect(),w=r.width,h=r.height;if(!w||!h)return;
 let d=C.dpr;el.width=Math.round(w*d);el.height=Math.round(h*d);let t=el.getContext('2d');t.scale(d,d);
 t.textAlign='center';t.textBaseline='middle';t.lineCap='round';
 let m=mobile.matches,p=m?20:28,step=(w-2*p)/(years.length-1),base=m?12:18,now=datePosition(S.year),x0=p+step*now;
 t.strokeStyle='#c4c4b7';t.lineWidth=1;t.beginPath();t.moveTo(p,base);t.lineTo(w-p,base);t.stroke();
 let indices=m?[0,8,15,23,33,39,years.length-1]:[0,2,5,8,11,15,19,23,26,29,32,35,38,41,years.length-1];
 let prev=-80;
 for(let i=0;i<years.length;i++){
  let x=p+step*i,major=indices.includes(i)||now===i;
  t.strokeStyle=i===now?'#a03e2b':'#8c948b';t.lineWidth=major?1.35:1;t.beginPath();t.moveTo(x,base-(major?5:2));t.lineTo(x,base+(major?9:5));t.stroke();
  if(major&&i!==now&&Math.abs(x-x0)>(m?46:54)&&x-prev>=(m?46:54)&&!(i!==years.length-1&&w-p-x<40)){
   t.font=(m?'12':'14')+'px Georgia,serif';t.fillStyle='#626960';t.fillText(short(years[i]),x,base+(m?23:26));prev=x
  }
 }
 t.font='bold '+(m?13:15)+'px Georgia,serif';t.fillStyle='#963a2a';
 const mark=short(S.year),half=t.measureText(mark).width/2+1;
 t.fillText(mark,clamp(x0,half,w-half),base+(m?23:26));
 t.beginPath();t.arc(x0,base,6.25,0,2*Math.PI);t.fillStyle='#9e3f2e';t.fill();t.strokeStyle='#fffcf6';t.lineWidth=2;t.stroke();t.beginPath();t.arc(x0,base,7.15,0,2*Math.PI);t.strokeStyle='#9e3f2e';t.lineWidth=1;t.stroke();
 el.setAttribute('aria-valuenow',S.year);el.setAttribute('aria-valuetext',yearText(S.year))
}
function range(){return S.solo&&S.detail?.kind==='city'?changes(S.detail.id):years}
function step(dir,loop=false){
 const a=range();let y=dir===1?a.find(y=>y>S.year):a.slice().reverse().find(y=>y<S.year);
 if(!y&&loop)y=a[0];if(y)setYear(y);else stop()
}
function renderTime(){
 $('date').innerHTML=(S.year<0?'公元前':'公元')+'<strong>'+Math.abs(S.year)+'</strong>年'+icon('down');
 const arr=range();$('prev').disabled=S.year<=arr[0];$('next').disabled=S.year>=arr.at(-1);
 const idx=chapters.findLastIndex(([y])=>y<=S.year);
 if($('eras').dataset.idx!==String(idx)){
  $('eras').dataset.idx=idx;$('eras').innerHTML=chapters.map(([y,name],i)=>btn('jump',name,i===idx?'active':'',({1200:1279,1492:1500})[y]||y)).join('');
  const a=$('eras').children[idx];$('eras').scrollLeft=a.offsetLeft-$('eras').offsetWidth/2+a.offsetWidth/2
 }
 ruler()
}
let warmTimer;
function refresh(){renderTime();panel();clearTimeout(warmTimer);warmTimer=setTimeout(warm,500)}
function setYear(y,render=true,keep=false){
 if(!Number.isInteger(y)||y===0||y<years[0]||y>years.at(-1))return;
 let next=nearest(y),previous=S.detail;
 if(!keep&&previous&&previous.kind!=='city'){
  let target=previous.kind==='land'?frame(S.sy).index.get(previous.id)?.label:null;
  resetDetail();
  if(target){const e=frame(next).items.find(e=>e.label===target);if(e){S.focus=e.id;S.detail={kind:'land',id:e.id}}}
 }
 S.year=y;S.sy=next;hot=null;$('tip').hidden=true;
 if(render)refresh();
}
function jump(y){stop();if(S.pair){setYear(y);return}S.open=false;if(S.detail?.kind!=='city'){resetDetail();S.tab=0}setYear(y)}
function stop(){
 cancelAnimationFrame(momentum);clearInterval(playing);playing=0;
 $('play').innerHTML=icon('play');$('play').title='播放';$('play').setAttribute('aria-label','播放')
}
function start(){
 stop();if(S.year>=range().at(-1))setYear(range()[0]);
 $('play').innerHTML=icon('pause');$('play').title='暂停';$('play').setAttribute('aria-label','暂停');
 playing=setInterval(()=>{step(1);if(S.year>=range().at(-1))stop()},1500)
}
function bindRuler(){
 const el=$('ruler');let startX,lastX,lastT,idx,v,moved;
 function move(x){let y=years[clamp(Math.round(x),0,years.length-1)];if(y!==S.year)setYear(y)}
 el.onpointerdown=e=>{
  if(e.button!==0)return;stop();el.setPointerCapture(e.pointerId);lastX=startX=e.clientX;lastT=performance.now();idx=datePosition(S.year);v=0;moved=false;
 };
 el.onpointermove=e=>{
  if(!el.hasPointerCapture(e.pointerId))return;
  if(Math.abs(e.clientX-startX)>4)moved=true;if(!moved)return;
  let t=performance.now(),dt=Math.max(t-lastT,6),dx=e.clientX-lastX;
  let speed=dx/dt;v=.65*v+.35*speed;
  idx=clamp(idx+dx/(mobile.matches?19:23)*(1+Math.min(1.8,Math.abs(v)*.65)),0,years.length-1);
  move(idx);lastX=e.clientX;lastT=t
 };
 el.onpointerup=e=>{
  if(!el.hasPointerCapture(e.pointerId))return;
  if(!moved){let r=el.getBoundingClientRect(),p=mobile.matches?20:28;move((e.clientX-r.left-p)/(r.width-2*p)*(years.length-1));return}
  if(Math.abs(v)<.45||performance.now()-lastT>100)return;
  let last=performance.now();
  function ease(t){let dt=Math.min(36,t-last);last=t;idx+=v*dt/21;move(idx);v*=Math.exp(-dt/150);if(Math.abs(v)>.045&&idx>0&&idx<years.length-1)momentum=requestAnimationFrame(ease)}
  momentum=requestAnimationFrame(ease)
 };
 el.onkeydown=e=>{if(e.key==='Home'||e.key==='End'){e.preventDefault();jump(e.key==='Home'?years[0]:years.at(-1))}};
}
function address(){
 let p=new URLSearchParams({year:S.year,tab:S.tab,layers:Object.values(S.layers).map(Number).join(''),view:[C.x,C.y,C.z].map(n=>n.toFixed(3)).join(','),region:S.region});
 if(S.pair)p.set('pair',S.pair.join(','));
 if(S.detail)p.set('item',S.detail.kind+','+S.detail.id);
 if(S.siteTypes.size)p.set('type',siteTypes.filter(type=>S.siteTypes.has(type)).join(','));
 if(S.solo)p.set('solo','1');if(S.eligible)p.set('old','1');if(S.open&&mobile.matches)p.set('open','1');
 return location.href.split('#')[0]+'#'+p
}
function save(){clearTimeout(saveId);saveId=setTimeout(()=>{try{history.replaceState(null,'',address())}catch{}},180)}
function restore(){
 let p=new URLSearchParams(location.hash.slice(1)||location.search.slice(1));const raw=p.get('year')||'';
 const clipped=/^(?:公元)?\s*\d+\s*年?$/.test(raw)&&Number(raw.replace(/\D/g,''))>years.at(-1);
 const y=clipped?years.at(-1):parseYear(raw)||1500;
 if(clipped){
  if(!p.get('item')?.startsWith('city,'))p.delete('item');
  const url=new URL(location.href);
  url.search='';p.set('year',y);url.hash=p.toString();
  try{history.replaceState(null,'',url)}catch{}
  toast('世界篇截至公元 1945 年，已显示最后一年');
 }
 resetDetail();setYear(y,false);S.tab=[0,1,2,3].includes(+p.get('tab'))?+p.get('tab'):0;
 let flags=p.get('layers')||'';
 if(/^[01]{7}$/.test(flags))flags=flags.slice(1); // old links included a boundary overlay
 if(/^[01]{6}$/.test(flags))Object.keys(S.layers).forEach((k,i)=>S.layers[k]=flags[i]==='1');
 restoreSiteTypes(p);S.eligible=p.get('old')==='1';
 S.open=p.get('open')==='1';
 const [kind,sid]=(p.get('item')||'').split(','),id=Number(sid);
 if(Number.isInteger(id)&&id>=0&&({land:frame(S.sy).items.length,city:cities.length,event:events.length,site:sites.length,route:trails.length})[kind]>id){
  S.detail={kind,id};if(kind==='land')S.focus=id;if(kind==='route')S.route=id;if(kind==='city')S.solo=p.get('solo')==='1';
 }
 const ids=(p.get('pair')||'').split(',').map(Number);
 if(!S.detail&&ids.length===2&&ids[0]!==ids[1]&&ids.every(i=>Number.isInteger(i)&&i>=0&&i<cities.length)){S.pair=ids;S.tab=0}
 S.region=Number.isInteger(+p.get('region'))&&regions[+p.get('region')]?+p.get('region'):0;
 const pos=(p.get('view')||'').split(',').map(Number);
 if(pos.length===3&&pos.every(Number.isFinite)){[C.x,C.y,C.z]=pos;limit();$('view').querySelector('span').textContent=regions[S.region][0]}else region(S.region,false);
 refresh()
}
async function share(){
 let url=address();
 try{if(location.protocol==='file:')throw Error();await navigator.clipboard.writeText(url);toast('已复制当前视图链接')}
 catch{modal('保留当前视图','<p>保存下方地址即可回到当前年份、图层与视野。</p><label class="field"><input id="copy" readonly></label>');$('copy').value=url;$('copy').select()}
}
function expand(){
 let v=document.body.classList.toggle('full');
 $('expand').innerHTML=icon(v?'shrink':'expand');$('expand').title=v?'退出沉浸':'沉浸看图';$('expand').setAttribute('aria-label',$('expand').title);
 if(!v)panel()
}
const actions={
 pair:pairPicker,pairFit,pairYear:y=>setYear(+y),
 startPair:()=>pairStart([+$('pick0').value,+$('pick1').value],S.year),
 example:k=>{const [y,a,b]=pairExamples[k];pairStart([cityId(a),cityId(b)],y)},
 about,layers,share,retry:retryFrame,search:()=>search(false),events:()=>search(true),date:datePicker,
 more:()=>modal('更多功能','<div class="options">'+btn('events','事件目录')+btn('pair','双城对照')+btn('share','分享当前视图')+btn('about','地图与资料')+btn('expand','沉浸看图')+'</div>'),
 refs:()=>modal('城市沿革参考资料','<p>按现代地名定位。样本只记录部分可供对照的时段，古城和新城可能相邻。</p>'+DATA.sources.map((s,i)=>'<p>'+link(s,(i+1)+' · '+new URL(s).hostname)+'</p>').join('')),
 close:()=>dialog.close(),query:id=>{$('query').value=id;$('query').oninput()},
 jump:id=>{const search=!!$('query')&&dialog.open;dialog.close();if(search){resetDetail();region(0)}jump(+id)},tab:id=>{stop();resetDetail();S.tab=+id;S.open=true;panel()},
 back:()=>{resetDetail();S.open=true;panel()},sheet:()=>{S.open=!S.open;panel()},
 view:()=>modal('选择视野','<div class="options">'+regions.map(([n],i)=>btn('region',n,i===S.region?'active':'',i)).join('')+'</div>'),
 region:id=>{dialog.close();clearDetail();region(+id)},plus:()=>zoomAt(C.w/2,C.h/2,1.5),minus:()=>zoomAt(C.w/2,C.h/2,1/1.5),
 expand:()=>{dialog.close();expand()},reset:()=>{resetDetail();S.tab=0;S.open=false;region(0);panel()},
 toggle:k=>{S.layers[k]=!S.layers[k];if(k==='states'&&!S.layers.states&&S.focus!=null)resetDetail();if(k==='routes'&&!S.layers.routes&&S.route>=0)resetDetail();layers();panel(false)},
 defaults:()=>{Object.assign(S.layers,{modern:false,ancient:true,events:false,sites:false,routes:true,states:true});S.siteTypes.clear();layers();panel()},
 cat:chooseSiteType,eligible:()=>{S.eligible=!S.eligible;panel()},
 prev:()=>{stop();step(-1)},next:()=>{stop();step(1)},play:()=>playing?stop():start(),
 solo:()=>{S.solo=!S.solo;panel(false);renderTime()},cityYear:id=>setYear(+id),
 siteYear:id=>{setYear(+id,true,true);if(mobile.matches){S.open=false;panel()}},
 locate:()=>{locate();if(mobile.matches){S.open=false;panel()}},
 stop:n=>{let [x,y]=trails[S.route].pts[n];focusPoint(x,y);if(mobile.matches){S.open=false;panel()}},
 compare:y=>{setYear(+y);locate()},
 landjump:key=>{let [y,id]=key.split(',').map(Number);show('land',id,true,y)},
 route:id=>{const r=trails[id];show('route',+id,true,onRoutes().includes(r)?S.year:Math.max(r.start,r===trails[2]?800:1500))},
 land:id=>show('land',+id),event:id=>show('event',+id),site:id=>show('site',+id),city:id=>show('city',+id)
};
document.addEventListener('click',e=>{
 let b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
 const a=b.dataset.act;
 clearTimeout(tapTimer);cancelAnimationFrame(momentum);
 if(a!=='play'&&a!=='plus'&&a!=='minus')stop();
 actions[a]?.(b.dataset.id)
});
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea'))return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search();return}
 if(dialog.open)return;
 if(e.key==='Escape'){if(document.body.classList.contains('full'))expand();else clearDetail();return}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stop();step(e.key==='ArrowLeft'?-1:1)}
 if(e.code==='Space'&&!e.target.closest('button,a')){e.preventDefault();actions.play()}
});
let gripY;
$('grip').onpointerdown=e=>{gripY=e.clientY;$('grip').setPointerCapture(e.pointerId)};
$('grip').onpointerup=e=>{let delta=e.clientY-gripY;if(Math.abs(delta)>12){S.open=delta<0;panel();$('grip').onclick=e=>{e.stopPropagation();$('grip').onclick=null}}};
new ResizeObserver(()=>{resize();ruler()}).observe($('globe'));
window.onhashchange=restore;mobile.addEventListener('change',()=>{S.open=false;refresh()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
resize();bindRuler();restore();
