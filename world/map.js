'use strict';
const $=id=>document.getElementById(id), clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const years=Object.keys(DATA.maps).map(Number).sort((a,b)=>a-b);
const {cities,events,sites}=DATA;
const nearest=y=>years.reduce((a,b)=>Math.abs(y-a)<=Math.abs(y-b)?a:b);
const yearText=y=>(y<0?'公元前 ':'公元 ')+Math.abs(y)+' 年',short=y=>y<0?'前'+-y:''+y;
const byDate=(a,b)=>Math.abs(a.year-S.year)-Math.abs(b.year-S.year);
const hist=(city,y)=>city[4].find(r=>r[0]<=y&&y<=r[1]);
const S={pair:null,year:1500,sy:1500,tab:0,detail:null,focus:null,open:false,region:0,solo:false,siteTypes:new Set(),eligible:false,
 layers:{modern:false,ancient:true,events:false,sites:false,routes:true,states:true},route:-1};
// An empty selection means no category restriction. Map pins always respect the
// current year, while the catalogue can also show later sites for comparison.
const siteTypes=['古城','建筑','宗教','遗址'];
function toggleSiteType(type){
 if(type==='全部')S.siteTypes.clear();
 else if(siteTypes.includes(type)&&!S.siteTypes.delete(type))S.siteTypes.add(type);
}
function restoreSiteTypes(params){
 const names=params.getAll('type').flatMap(value=>value.split(','));
 S.siteTypes=new Set(siteTypes.filter(type=>names.includes(type)));
}
function matchesSite(site,byYear){
 return (!S.siteTypes.size||S.siteTypes.has(site.type))&&(!byYear||site.year<=S.year);
}
const regions=[['全球视野',0,13,360,165],['东亚',112,34,76,61],['亚洲',89,33,133,95],['欧洲',15,50,60,49],['非洲',18,2,88,91],['北美洲',-99,38,120,100],['南美洲',-61,-21,81,87],['大洋洲',142,-21,89,71],['地中海',18,36,64,40],['安第斯山脉',-73,-13,40,62]];
const palette=['#d3a777','#a7bd86','#e7c579','#c1acc7','#8dbdb4','#de9c86','#a2b7ca','#c5c68b','#9cb5a1','#e5b889','#d3a6a3','#b6b2d1','#95b7b9','#e0bc85','#cfb896','#9bc1a4','#e1a374','#b8bb8b'];
const special={'明':'#e3986d','元':'#e8b274','清':'#e5a776','唐':'#dfa478','东汉':'#e3a16d','西汉':'#e5aa79','北宋':'#e59d6c','南宋':'#e59d6c','奥斯曼帝国':'#77ad92','桑海':'#e5b058','印加帝国':'#d99974','阿兹特克帝国':'#82b198','莫斯科大公国':'#b6abce','罗马帝国':'#d48e79','安息帝国':'#8bbba9','贵霜帝国':'#e0c377','莫切文化':'#d1876b','神圣罗马帝国':'#e5bc75','卡尔马联盟':'#99b7c6','阿拔斯王朝':'#86b79b','马穆鲁克苏丹国':'#cfab76','亚历山大帝国':'#d4a174','中国':'#df9a75','俄罗斯':'#b8b4d1','苏联':'#c9a6ae','俄罗斯帝国':'#b8b2ca','美国':'#8fb9b2','加拿大':'#d8b68b','巴西':'#a5bd86','蒙古帝国':'#e1b77d','阿契美尼德帝国':'#cc9d79','玛雅城邦':'#e7b358','西伯利亚诸族':'#ded4b6','澳大利亚原住民':'#d9c8a6','亚马孙狩猎采集人群':'#bfcaa3','亚北极森林狩猎采集人群':'#c5caa9','班图人群':'#b0c2a2','科伊桑人群':'#d7c39b','安第斯狩猎采集人群':'#d8be94'};
const isCulture=n=>/hunter|gather|pastoral|fishers|farmers|people|culture|Siberian|Khoisan|Saami|Ainu|Athabaskan|^Bantu|Dorset|Thule|tribes|aboriginal/i.test(n);
function color(n,c){let k=17;for(const ch of n)k=(k*31+ch.charCodeAt(0))|0;return special[n]||(c?['#cecaab','#ddd0b1','#bbcaaf','#d4c6ad','#d0d3b2','#c5c7aa'][Math.abs(k)%6]:palette[Math.abs(k)%palette.length])}
const canvas=$('map'),ctx=canvas.getContext('2d'),hit=document.createElement('canvas').getContext('2d');
const C={x:0,y:-15,z:1,w:0,h:0,scale:1,dpr:1}, cache=new Map();
const project=(x,y)=>[x*Math.cos(y*.0118),-y*(1.23-.000019*y*y)];
function outline(polys){
 const path=new Path2D();
 for(const rings of polys)for(const ring of rings){
  path.moveTo(...project(ring[0],ring[1]));
  for(let i=2;i<ring.length;i+=2)path.lineTo(...project(ring[i],ring[i+1]));
  path.closePath()
 }
 return path
}
const pending=new Map(),failed=new Set();
function obtain(y){
 if(!years.includes(y)||DATA.geoms[y]||pending.has(y)||failed.has(y))return;
 const task=fetch('./shapes/'+y+'.json').then(r=>{
  if(!r.ok)throw Error('HTTP '+r.status);return r.json()
 }).then(polys=>{
  if(polys.length!==DATA.maps[y].length)throw Error('图幅数据不完整');
  DATA.geoms[y]=polys;cache.delete(y)
 }).catch(()=>{failed.add(y)}).finally(()=>{
  pending.delete(y);
  if(y===S.sy){
   if(S.detail?.kind==='land'&&y===S.sy)panel(false);
   drawSoon();
  }
 });
 pending.set(y,task)
}
function retryFrame(){
 failed.delete(S.sy);obtain(S.sy)
 drawSoon()
}
function warm(){
 const i=years.indexOf(S.sy);
 if(!navigator.connection?.saveData){obtain(years[i+1]);obtain(years[i-1])}
}
function frame(y){
 if(cache.has(y))return cache.get(y);
 obtain(y);
 const items=DATA.maps[y].map(([name,sub,part,area,box,center],id)=>{
  let label=labelFor(name,y),c=isCulture(name),note=[...new Set([sub,part].filter(Boolean).map(x=>labelFor(x,y)))].filter(n=>n!==label&&!(y===1400&&name==='Great Khanate')).join(' · ');
  return {id,name,label,c,note,paint:color(label,c),area,box,center,path:DATA.geoms[y]?outline(DATA.geoms[y][id]):new Path2D()};
 }).sort((a,b)=>Number(b.c)-Number(a.c)||b.area-a.area);
 let result={items,top:[...items].reverse(),index:new Map(items.map(i=>[i.id,i]))};
 cache.set(y,result);return result;
}
const coast=outline(DATA.land);
const asPoint=(x,y)=>[(x-C.x)*C.scale+C.w/2,(y-C.y)*C.scale+C.h/2];
const geo=(x,y)=>asPoint(...project(x,y));
const world=(x,y)=>[(x-C.w/2)/C.scale+C.x,(y-C.h/2)/C.scale+C.y];
const contains=(path,x,y)=>hit.isPointInPath(path,x,y,'evenodd');
const base=()=>Math.min(C.w/365,C.h/175);
function limit(){
 C.z=clamp(C.z,1,32);C.scale=base()*C.z;
 const xlim=Math.max(0,183-C.w*.40/C.scale),ylim=Math.max(0,95-C.h*.36/C.scale);
 C.x=clamp(C.x,-xlim,xlim);C.y=clamp(C.y,-Math.max(15,ylim),Math.max(0,ylim));
}
let ani=0;
function fly(x,y,z,animated=true){
 cancelAnimationFrame(ani);const from=[C.x,C.y,C.z],start=performance.now();
 const tick=t=>{
  let a=animated&&!matchMedia('(prefers-reduced-motion:reduce)').matches?1-Math.pow(1-clamp((t-start)/330,0,1),3):1;
  C.x=from[0]+(x-from[0])*a;C.y=from[1]+(y-from[1])*a;C.z=from[2]+(z-from[2])*a;
  limit();drawSoon();if(a<1)ani=requestAnimationFrame(tick);else save();
 };tick(start);
}
function fitBox(box,pad=1.25){
 let [a,b,c,d]=box, z=Math.min(C.w/(Math.max(7,c-a)*pad),C.h/(Math.max(7,d-b)*pad))/base();
 fly((a+c)/2,(b+d)/2,clamp(z,1,18));
}
function region(i,animate=true){
 S.region=i;
 const [,x,y,w,h]=regions[i];
 const z=i?Math.min(C.w/w,C.h/h)/base():homeZoom();
 fly(...project(x,y),z,animate);$('view').querySelector('span').textContent=regions[i][0];
}
function homeZoom(){return clamp(C.h/C.w*1.48,1.025,1.42)}
function zoomAt(x,y,k){
 cancelAnimationFrame(ani);let [a,b]=world(x,y);C.z*=k;limit();let [u,v]=world(x,y);C.x+=a-u;C.y+=b-v;limit();drawSoon();save();
}
function focusPoint(x,y){fly(...project(x,y),clamp(36/base(),4,14))}
const recs=new Map();
function cityAt(i,y){
 let city=cities[i],r=hist(city,y);if(r)return r[3];
 const sy=nearest(y),key=i+':'+sy;
 if(!recs.has(key)){
  let raw=DATA.maps[sy][DATA.lookup[sy][i]];
  recs.set(key,raw?labelFor(raw[0],sy):'图幅未标明');
 }
 return recs.get(key);
}
function onRoutes(){return trails.filter(r=>S.year>=r.start&&S.year<=r.end)}
let objects=[],occupied=[],req=0,hot=null;
function drawSoon(){if(!req)req=requestAnimationFrame(()=>{req=0;draw()})}
function resize(){
 const {width:w,height:h}=canvas.getBoundingClientRect();if(!w||!h)return;
 C.w=w;C.h=h;C.dpr=Math.min(devicePixelRatio||1,2.5);canvas.width=Math.round(w*C.dpr);canvas.height=Math.round(h*C.dpr);
 limit();drawSoon();
}
const serif='"Songti SC","STSong","Noto Serif CJK SC",serif';
const sans='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
const ocean=()=>{let g=ctx.createRadialGradient(C.w*.52,C.h*.52,0,C.w*.5,C.h*.5,Math.max(C.w,C.h)*.73);g.addColorStop(0,'#dcebec');g.addColorStop(.72,'#c6dfe3');g.addColorStop(1,'#aecfd6');return g};
const graticule=new Path2D();
for(let x=-180;x<=180;x+=15){for(let y=-89;y<=89;y+=1){let p=project(x,y);if(y===-89)graticule.moveTo(...p);else graticule.lineTo(...p)}}
for(let y=-75;y<=75;y+=15){graticule.moveTo(-365,...project(0,y).slice(1));graticule.lineTo(365,project(0,y)[1])}
function stroke(p,c,w,pattern=[]){ctx.strokeStyle=c;ctx.lineWidth=w/C.scale;ctx.setLineDash(pattern.map(x=>x/C.scale));ctx.stroke(p);ctx.setLineDash([])}
const noise=(()=>{
 const p=document.createElement('canvas');p.width=p.height=170;let t=p.getContext('2d'),d=t.createImageData(170,170),seed=78;
 for(let i=0;i<d.data.length;i+=4){seed=(seed*16807)%2147483647;d.data[i]=d.data[i+1]=d.data[i+2]=seed%255;d.data[i+3]=10}t.putImageData(d,0,0);
 return ctx.createPattern(p,'repeat')
})();
const priority=['明','东晋','西晋','西罗马帝国','东罗马帝国','莫切文化','北魏','南齐','隋','武周','金','宋金地区','辽','商代中原地区','西周','东周诸国','周诸侯国','古埃及','埃及','查文文化','亚述','孔雀王朝','萨珊帝国','马其顿','蒙古诸部','莫卧儿帝国','印加帝国','奥斯曼帝国','阿兹特克帝国','桑海','莫斯科大公国','中华民国','东汉','西汉','唐','元','清','罗马帝国','北宋','南宋','安息帝国','阿拔斯王朝','吐蕃','马穆鲁克苏丹国','日本战国诸领','俄罗斯','巴西','加拿大','中国','美国','蒙古帝国','贵霜帝国','大津巴布韦','马里','班图人群','满者伯夷','神圣罗马帝国','德里苏丹国','中亚与蒙古诸部','哈萨克汗国','朝鲜王朝','西伯利亚诸族','澳大利亚原住民','亚马孙狩猎采集人群','北美平原野牛狩猎人群'];
const anchors={
 '丹麦':[10,56],'丹麦—挪威':[10,59],'明':[111,32],'奥斯曼帝国':[30,40],'印加帝国':[-72,-15],'阿兹特克帝国':[-102,18],'桑海':[-3,16],'莫斯科大公国':[46,60],'澳大利亚原住民':[134,-26],'亚马孙狩猎采集人群':[-54,-5],'神圣罗马帝国':[9,50],'西伯利亚诸族':[105,63],'莫切文化':[-80,-8],'唐':[109,34],'元':[104,42],'东汉':[111,32],'西汉':[111,32],'俄罗斯':[94,61],'苏联':[91,60],'罗马帝国':[11,44],'马穆鲁克苏丹国':[27,26],'卡尔马联盟':[17,62],'班图人群':[24,-5],'阿拔斯王朝':[49,30],'贵霜帝国':[70,32],'清':[107,39],'北宋':[113,32],'美国':[-101,39]
};
function free(x,y,w,h,force=false){
 if(!force && (x-w/2<2||x+w/2>C.w-2||y-h/2<3||y+h/2>C.h-3))return false;
 if(!force&&occupied.some(([a,b,c,d])=>Math.abs(x-a)<(w+c)*.5&&Math.abs(y-b)<(h+d)*.5))return false;
 occupied.push([x,y,w,h]);return true;
}
function printLabel(text,x,y,font,fill='#28372e',outline='#fffbedcc',width=3){
 ctx.font=font;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=width;ctx.strokeStyle=outline;ctx.strokeText(text,x,y);ctx.fillStyle=fill;ctx.fillText(text,x,y)
}
function dot(x,y,r,fill,border,w=1.7){
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();if(w){ctx.lineWidth=w;ctx.strokeStyle=border;ctx.stroke()}
}
function mark(kind,id,lng,lat,text,style,force=false){
 const [x,y]=geo(lng,lat);if(x<0||x>C.w||y<0||y>C.h)return;
 const cap=style==='cap',event=kind==='event',site=kind==='site',rt=kind==='route';
 const size=rt?12.5:13, font=(force||event?'600 ':'500 ')+size+'px '+sans;
 ctx.font=font;let w=ctx.measureText(text).width+6,dx=w/2+6,tx,ty;
 if(!force&&objects.some(o=>o.kind!=='land'&&Math.hypot(o.x-x,o.y-y)<(rt?8:14)))return;
 if(text)for(let [u,v] of [[dx,0],[-dx,0],[0,-16],[0,16]])if(free(x+u,y+v,w,17)){tx=x+u;ty=y+v;break}
 if(!tx&&!force&&!event&&!site&&!rt)return;
 if(!force&&rt&&C.z<2&&occupied.some(([a,b,w,h])=>Math.abs(a-x)<w/2&&Math.abs(b-y)<h/2))return;
 if(!force&&!site&&!event&&!rt&&occupied.some(([a,b,w,h])=>Math.abs(a-x)<w/2&&Math.abs(b-y)<h/2))return;
 const c=style==='A'?'#a63f30':style==='B'?'#21716e':style==='modern'?'#3d5863':event?'#ad3822':site?'#765431':rt?trails[id].color:cap?'#863d28':'#35493f';
 if(force||event||site){dot(x,y,10,c+'31',c+'70',1);dot(x,y,5,c,'#fff9e9',2)}
 else if(cap){ctx.save();ctx.translate(x,y);ctx.rotate(.785);ctx.fillStyle=c;ctx.fillRect(-3.7,-3.7,7.4,7.4);ctx.strokeStyle='#fff9e9';ctx.lineWidth=1.5;ctx.strokeRect(-3.7,-3.7,7.4,7.4);ctx.restore()}
 else dot(x,y,rt?3.4:3,c,'#fffdf4',1.45);
 if(tx)printLabel(text,tx,ty,font,c,'#fffdf3ef',3.3);
 objects.push({kind,id,x,y,text,tx,ty,w});
}
function routeLines(labelsOnly=false){
 for(let r of onRoutes()){
  if(S.route!==-1&&r!==trails[S.route])continue;
  const p=new Path2D(),pts=r.pts.map(k=>geo(...k));p.moveTo(...pts[0]);
  for(let i=1;i<pts.length;i++){
   const a=pts[i-1],b=pts[i],c=pts[i-2]||a,d=pts[i+1]||b;
   p.bezierCurveTo(a[0]+(b[0]-c[0])*.14,a[1]+(b[1]-c[1])*.14,b[0]-(d[0]-a[0])*.14,b[1]-(d[1]-a[1])*.14,...b)
  }
  if(!labelsOnly){ctx.lineWidth=3.6;ctx.strokeStyle='#fffdf2ab';ctx.stroke(p);ctx.lineWidth=1.85;ctx.strokeStyle=r.color;ctx.setLineDash([6,4]);ctx.stroke(p);ctx.setLineDash([]);continue}
  let i=trails.indexOf(r);for(const [a,b,t] of r.pts)if(t)mark('route',i,a,b,C.z>2||S.route===i||(i<2&&[r.pts[0][2],r.pts.at(-1)[2]].includes(t))?t:'',null)
 }
}
function draw(){
 if(!C.w||!C.h)return;
 const land=coast;const {w,h,scale:s,dpr}=C,F=frame(S.sy),selected=F.index.get(S.focus);
 const waiting=!DATA.geoms[S.sy],bad=failed.has(S.sy);
 const status=$('loading');status.hidden=!waiting;status.textContent=bad?'加载失败，点此重试':'正在加载图幅…';status.disabled=!bad;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle=ocean();ctx.fillRect(0,0,w,h);
 ctx.save();ctx.translate(w/2-C.x*s,h/2-C.y*s);ctx.scale(s,s);ctx.lineJoin='round';ctx.lineCap='round';
 stroke(graticule,'#497e8d33',.8,[2,4]);
 stroke(land,'#fafffb72',5);stroke(land,'#fafffbac',2);
 ctx.fillStyle='#eee6cf';ctx.fill(land,'evenodd');ctx.save();ctx.clip(land,'evenodd');
 if(S.layers.states||selected){
  for(let e of F.items){ctx.globalAlpha=(selected&&selected!==e)?.39:1;ctx.fillStyle=e.paint;ctx.fill(e.path,'evenodd');stroke(e.path,'#725b4187',C.z>3?.88:.62)}
  ctx.globalAlpha=1;
 }
 stroke(graticule,'#735d4112',.7,[3,4]);
 if(selected){ctx.fillStyle=selected.paint;ctx.fill(selected.path,'evenodd');stroke(selected.path,'#782e1f',2.2)}
 if(hot!=null&&F.index.has(hot)&&S.layers.states)stroke(F.index.get(hot).path,'#744227',1.85);
 ctx.restore();stroke(land,'#496873ab',.95);ctx.restore();
 ctx.fillStyle=noise;ctx.fillRect(0,0,w,h);
 occupied=[];objects=[];
 for(let el of document.querySelectorAll('#globe .overlay:not(.controls),.controls button')){
  const b=el.getBoundingClientRect(),a=canvas.getBoundingClientRect();if(b.width&&b.height)occupied.push([b.x+b.width/2-a.x,b.y+b.height/2-a.y,b.width+7,b.height+6]);
 }
 let d=S.detail;if(d&&['city','site','event'].includes(d.kind)){
  const a=({city:cities,event:events,site:sites})[d.kind][d.id];mark(d.kind,d.id,a.lon??a[1],a.lat??a[2],a.name??a[0],null,true)
 }
 if(S.pair)S.pair.forEach((i,k)=>{let c=cities[i],r=hist(c,S.year);mark('city',i,c[1],c[2],r?r[2]:c[0],k?'B':'A',true)});
 if(S.layers.routes&&!S.pair)routeLines();
 if(S.layers.events)for(let [i,a] of events.entries())if(nearest(a.year)===S.sy||a.year===S.year)mark('event',i,a.lon,a.lat,short(a.year)+' · '+a.name);
 if(S.layers.sites)for(let [i,a] of sites.entries())if(matchesSite(a,true))mark('site',i,a.lon,a.lat,C.z>=2.6?a.name:'');
 const list=F.items.slice().sort((a,b)=>rank(b)-rank(a));
 function rank(e){const i=priority.indexOf(e.label);return e===selected?1e9:i>=0?1e6-i:e.area*(e.c?.15:1)}
 const printed=new Set();
 function put(e){
  if(printed.has(e.label))return;
  if(!DATA.geoms[S.sy]||!S.layers.states&&e!==selected)return;
  if(C.z<1.8&&e.label==='刚果王国'&&e!==selected)return;
  const key=e.label,featured=priority.includes(key),p=anchors[key]&&e===list.find(v=>v.label===key)?project(...anchors[key]):e.center;
  let [x,y]=asPoint(...p);
  const en=/[A-Za-z]{3}/.test(key),small=C.w<600;
  const size=(e===selected?18:key.length===1?21:featured&&!e.c?15.5:e.c?12.5:13.3)-(small?1:0);
  let text=key.replace('狩猎采集人群','人群').replace('北美平原野牛狩猎人群','北美平原诸族');
  if((e!==selected&&!featured&&(e.area*s*s<Math.max(500,text.length*220)||(en&&C.z<3)))||(e.c&&!featured&&C.z<2.3))return;
  const font=(e.c?'500 ':'700 ')+size+'px '+serif;ctx.font=font;let width=ctx.measureText(text).width+10;
  if(x<0||y<0||x>w||y>h)return;
  if(featured&&w<600){x=clamp(x,width/2+4,w-width/2-4)}
  if(!free(x,y,width,size+7)){
   if(!featured||C.w<600&&e.c)return;
   let pos=[[0,-11],[0,12],[-13,0],[13,0],[-19,-8],[20,8]].find(([u,v])=>free(x+u,y+v,width,size+6));
   if(!pos)return;x+=pos[0];y+=pos[1]
  }
  printed.add(e.label);
  printLabel(text,x,y,font,e===selected?'#702711':e.c?'#62634c':'#32362e','#fff8e2b8',3.5);
  objects.push({kind:'land',id:e.id,x,y,tx:x,ty:y,w:width,text:key})
 }
 for(const e of list)if(priority.includes(e.label)||e===selected)put(e);
 if(S.layers.routes&&!S.pair)routeLines(true);
 if(!S.pair&&(S.layers.ancient||S.layers.modern)){
  let count=0;
  const arr=cities.map((a,i)=>({a,i,r:hist(a,S.year)})).sort((a,b)=>(b.r?.[4]||0)-(a.r?.[4]||0));
  for(const {a,i,r} of arr){
   const old=S.layers.ancient&&r;
   if(!old&&!S.layers.modern)continue;
   if(C.z<1.65&&count>=(C.w<600?4:9))break;
   if(!S.layers.modern&&!r[4]&&C.z<1.8)continue;
   const n=objects.length;mark('city',i,a[1],a[2],old?r[2]:a[0],old?r[4]?'cap':'ancient':'modern');
   if(n!==objects.length)count++;
  }
 }
 for(const e of list)if(!priority.includes(e.label)&&e!==selected)put(e);
 for(let [t,a,b] of [['太  平  洋',-143,-4],['大  西  洋',-23,-12],['印  度  洋',79,-23],['北 冰 洋',-2,79],['太 平 洋',155,9]]){
  let [x,y]=geo(a,b);if(!contains(coast,...project(a,b))&&free(x,y,83,24))printLabel(t,x,y,'500 '+(C.w<620?12:15)+'px '+serif,'#59818b','#e2f2f275',2)
 }
}
function pick(x,y){
 let [a,b]=world(x,y);
 const o=objects.slice().reverse().find(o=>(Math.abs(o.tx-x)<=o.w/2&&Math.abs(o.ty-y)<=10)||(o.kind!=='land'&&Math.hypot(o.x-x,o.y-y)<10));
 if(o)return o;
 if(!S.layers.states||!contains(coast,a,b))return;
 let e=frame(S.sy).top.find(e=>contains(e.path,a,b));if(e)return {kind:'land',id:e.id,text:e.label};
}
const pointers=new Map();
let drag,pinch,lastTap,tapTimer;
const pos=e=>{const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
function gesture(){
 const [[x,y],[a,b]]=[...pointers.values()];return [(x+a)/2,(y+b)/2,Math.hypot(x-a,y-b)]
}
canvas.onpointerdown=e=>{
 if(e.button!==0)return;cancelAnimationFrame(ani);$('tip').hidden=true;hot=null;canvas.setPointerCapture(e.pointerId);
 const [x,y]=pos(e);pointers.set(e.pointerId,[x,y]);
 if(pointers.size===1)drag={x,y,a:C.x,b:C.y,moved:false};
 else {drag.moved=true;pinch=gesture();clearTimeout(tapTimer);lastTap=null}
};
canvas.onpointermove=e=>{
 let [x,y]=pos(e);
 if(!pointers.has(e.pointerId)){
  if(e.pointerType!=='mouse')return;
  let o=pick(x,y),tip=$('tip');tip.hidden=!o;
  if(o){tip.textContent=o.text||({route:trails,site:sites,event:events})[o.kind]?.[o.id]?.name||'';tip.style.left=clamp(x+14,8,C.w-tip.offsetWidth-9)+'px';tip.style.top=(y>52?y-48:y+16)+'px'}
  canvas.style.cursor=o?'pointer':'grab';const next=o?.kind==='land'?o.id:null;if(hot!==next){hot=next;drawSoon()}return;
 }
 pointers.set(e.pointerId,[x,y]);if(pointers.size>1){
  let [i,j,k]=gesture(),[u,v,d]=pinch;let [a,b]=world(u,v);C.z*=k/Math.max(1,d);limit();let [l,m]=world(i,j);C.x+=a-l;C.y+=b-m;pinch=[i,j,k];
 }else{
  if(Math.hypot(x-drag.x,y-drag.y)>5)drag.moved=true;if(!drag.moved)return;
  C.x=drag.a-(x-drag.x)/C.scale;C.y=drag.b-(y-drag.y)/C.scale;
 }
 limit();drawSoon()
};
canvas.onpointerleave=()=>{$('tip').hidden=true;hot=null;drawSoon()};
canvas.onpointercancel=canvas.onpointerup=e=>{
 if(!pointers.has(e.pointerId))return;pointers.delete(e.pointerId);
 if(pointers.size===1){let [[x,y]]=pointers.values();drag={x,y,a:C.x,b:C.y,moved:true};return}
 if(pointers.size)return;
 save();if(e.type==='pointercancel'||drag.moved)return;
 const [x,y]=pos(e),time=performance.now();
 if(lastTap&&time-lastTap.time<290&&Math.hypot(x-lastTap.x,y-lastTap.y)<29){
  clearTimeout(tapTimer);lastTap=null;zoomAt(x,y,2);return
 }
 lastTap={x,y,time};const obj=pick(x,y);
 clearTimeout(tapTimer);tapTimer=setTimeout(()=>{lastTap=null;if(obj)show(obj.kind,obj.id,false);else if(S.open){S.open=false;panel()}else if(S.detail||S.pair)clearDetail()},291)
};
canvas.addEventListener('wheel',e=>{e.preventDefault();$('tip').hidden=true;zoomAt(...pos(e),Math.exp(-clamp(e.deltaY,-180,180)*.0027))},{passive:false});
canvas.onkeydown=e=>{
 if(e.key==='+'||e.key==='=')zoomAt(C.w/2,C.h/2,1.5);
 else if(e.key==='-')zoomAt(C.w/2,C.h/2,1/1.5);
 else if(e.key==='Home')region(0);
 else if(/^Arrow/.test(e.key)){
  let [x,y]=({ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]})[e.key];
  C.x+=60*x/C.scale;C.y+=60*y/C.scale;limit();drawSoon();save()
 }else return;e.preventDefault();e.stopPropagation()
};
