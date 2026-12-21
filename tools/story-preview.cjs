'use strict';
// Produce a double-clickable copy for local review. The photo archive stays in
// the adjacent china/ directory. The entire map and all stories are embedded.
const fs=require('node:fs'), path=require('node:path');
const dir=path.resolve(__dirname,'../china');
const read=name=>fs.readFileSync(path.join(dir,name),'utf8');
const dataURL=(name,type)=>'data:'+type+';base64,'+fs.readFileSync(path.join(dir,name)).toString('base64');
const wrap=js=>'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>';
const packs={};
for(const folder of ['atlas-data','heritage-packs','story-data']) {
  for(const name of fs.readdirSync(path.join(dir,folder)).sort()) {
    const file=folder+'/'+name;
    if(name.endsWith('.json')) packs[file]=JSON.parse(read(file));
  }
}
let page=read('index.html');
const embedded=`const previewData=${JSON.stringify(packs).replaceAll('<','\\u003c')};
  function previewJSON(url) {
    const name=url.split('?')[0];
    if(!Object.hasOwn(previewData,name)) return Promise.reject(new Error('Missing '+name));
    return Promise.resolve({ok:true,json:async()=>previewData[name]});
  }`;
const style=read('chronicle.css').replaceAll('chronicle-art.svg',dataURL('chronicle-art.svg','image/svg+xml'));
const tools=read('map-tools.js').replace('fetch(heritagePacks','previewJSON(heritagePacks');
const boundary=page.match(/id="boundary-data" data-src="([^"]+)"/)[1];
const panel='data:text/javascript;base64,'+Buffer.from(read('heritage.js')
  .replaceAll("'heritage-photos/","'china/heritage-photos/")).toString('base64');
page=page.replace('<title>山河纪 · 中国历史地图</title>','<title>山河纪 · 政权更替</title>')
  .replace('href="../" aria-label="山河纪首页"','href="./山河纪-政权更替.html" aria-label="回到专题开头"')
  .replace('data-src="'+boundary+'"','data-src="'+dataURL(boundary,'text/javascript')+'"')
  .replace(/data-src="heritage\.js[^"]*"/, 'data-src="'+panel+'"')
  // A link to a non-opening period needs its map before the tools script runs.
  .replace('function loadAtlasJSON(',()=>embedded+'\nfunction loadAtlasJSON(')
  .replace('fetch(url, {cache,signal})','previewJSON(url)')
  .replace(/const toolsURL = [\s\S]*?document\.head\.append\(hint\);/,'')
  .replace(/<script>\s*function loadMapTools\(\) \{[\s\S]*?<\/script>/,()=>wrap(tools))
  .replace('<link rel="stylesheet" href="chronicle.css">',()=>'<style>'+style+'#share-map{display:none}</style>')
  .replace(/<script src="(chronicles?\.js)(?:\?v=[a-f0-9]+)?"><\/script>/g,(_,name)=>wrap(read(name)));
if(page.includes('src="chronicle') || page.includes('fetch(url,') || page.includes('document.head.append(hint)')) throw Error('Unresolved dependencies');
if(!page.includes(embedded) || page.indexOf(embedded)>page.indexOf('const linkedYear =')) {
  throw Error('Embedded data must be available before opening a linked year');
}
for(const m of page.matchAll(/<script>([\s\S]*?)<\/script>/g)) new (require('node:vm').Script)(m[1]);
const target=path.join(dir,'..','山河纪-政权更替.html');
if(process.argv.includes('--check')) {
  if(!fs.existsSync(target) || fs.readFileSync(target,'utf8')!==page) {
    throw Error('Rebuild the local preview with node tools/story-preview.cjs');
  }
} else fs.writeFileSync(target,page);
console.log('Local demo:',Buffer.byteLength(page),'bytes');
