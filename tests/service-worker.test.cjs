const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {createHash,webcrypto} = require('node:crypto');
const {runInNewContext} = require('node:vm');

const worker = readFileSync(join(__dirname,'../sw.js'),'utf8');
const scope = 'https://example.org/shanhai-chronicle/';
const asset = source => 'map-tools.js?v='+createHash('sha256').update(source).digest('hex').slice(0,16);
const html = source => '<html>atlas-first-map atlas-timeline-ready "' + asset(source) + '"</html>';
const file = (text,type='text/html',status=200) => new Response(text,{headers:{'content-type':type}, status});

function browser() {
  const events = {}, files = new Map(), requests = [];
  const cache = {
    async match(url){return files.get(url)?.clone();},
    async put(url,response){files.set(url,response);},
  };
  const state = {
    script:'v1',files,requests,
    page(){return file(html(this.script));},
    visit(path='',opts={}) {
      const request = {url:new URL(path,scope).href,method:'GET',mode:'navigate',headers:new Headers(),...opts};
      const result = {};
      events.fetch({request,respondWith(value){result.response=value;},waitUntil(value){result.saved=value;}});
      return result;
    },
    tools(source) {
      return this.visit('china/'+asset(source),{destination:'script',mode:'no-cors'});
    },
    warm(path=''){
      let saved;
      events.message({data:'warm',source:{type:'window',url:new URL(path,scope).href},waitUntil(value){saved=value;}});
      return saved;
    },
  };
  runInNewContext(worker,{
    self:{registration:{scope},addEventListener(type,fn){events[type]=fn;}},
    crypto:webcrypto,caches:{open:async()=>cache},
    async fetch(input,init){
      const url = input.url || input;
      requests.push([url,init.cache]);
      if (state.offline) throw Error('offline');
      if (url.includes('map-tools.js')) return file(state.script,'text/javascript');
      return state.page();
    },
  });
  return state;
}

test('only exact map entry points and versioned script URLs are eligible',async()=>{
  const b=browser();
  for (const path of ['','index.html','china/','china/index.html']) {
    const visit=b.visit(path);
    assert.equal(await (await visit.response).text(),html('v1'));
    await visit.saved;
    assert.ok(b.files.has(scope+path));
  }
  for (const path of ['?year=889','china/?track=a','world/','../','https://evil.example/shanhai-chronicle/']) {
    assert.deepEqual(b.visit(path),{});
    assert.equal(b.warm(path),undefined);
  }
  for (const opts of [{method:'POST'},{cache:'no-store'},{mode:'cors'},{headers:new Headers({Range:'bytes=0-5'})}]) {
    assert.deepEqual(b.visit('',opts),{});
  }
  for (const path of ['china/map-tools.js','china/map-tools.js?v=abc','china/'+asset('v1')+'&x=1',
    'https://elsewhere.example/shanhai-chronicle/china/'+asset('v1'),'../china/'+asset('v1'),'china/heritage.js']) {
    assert.deepEqual(b.visit(path,{mode:'no-cors',destination:'script'}),{});
  }
});

test('first install warms the shell and matching script, then updates in the background without blocking',async()=>{
  const b=browser();
  await b.warm('china/#year=889');
  assert.deepEqual(b.requests,[[scope+'china/','force-cache'],[scope+'china/'+asset('v1'),'force-cache']]);
  await b.warm('china/');
  let finish;
  b.page=()=>new Promise(resolve=>{finish=resolve;});
  b.script='v2';
  const visit=b.visit('china/');
  assert.equal(await (await visit.response).text(),html('v1'));
  assert.equal(await (await b.tools('v1').response).text(),'v1');
  assert.deepEqual(b.requests.slice(2),[[scope+'china/','no-cache']]);
  finish(file(html('v2')));
  await visit.saved;
  b.offline=true;
  const again=b.visit('china/');
  assert.equal(await (await again.response).text(),html('v2'));
  assert.equal(await (await b.tools('v2').response).text(),'v2');
  await again.saved;
});

test('reload and cache bypass prefer the network with an offline fallback',async()=>{
  const b=browser();
  await b.warm();
  for (const mode of ['reload','no-cache']) {
    b.script=mode;
    const visit=b.visit('',{cache:mode});
    assert.equal(await (await visit.response).text(),html(mode));
    await visit.saved;
  }
  b.offline=true;
  const visit=b.visit('',{cache:'reload'});
  assert.equal(await (await visit.response).text(),html('no-cache'));
  await visit.saved;
});

test('bad responses cannot replace a good page or poison the versioned tools cache',async()=>{
  const b=browser();
  await b.warm();
  b.script='v2';
  for (const bad of [
    file(html('v2'),'text/html',503),file(html('v2'),'text/plain'),
    Object.defineProperty(file(html('v2')),'redirected',{value:true}),
    file(html('v2').replace('atlas-first-map','')),file(html('v2').replace('atlas-timeline-ready','')),
    file(html('v2').replace('</html>','')),file(html('wrong-script-version')),
  ]) {
    b.page=()=>bad;
    await b.visit().saved;
    assert.equal(await b.files.get(scope).clone().text(),html('v1'));
    assert.equal(b.files.size,2);
  }
});

test('a delayed background response cannot roll back a subsequent reload',async()=>{
  const b=browser();
  await b.warm();
  let finish;
  b.page=()=>new Promise(resolve=>{finish=resolve;});
  const slow=b.visit();
  await slow.response;
  b.script='v2';
  b.page=()=>file(html('v2'));
  await b.visit('',{cache:'reload'}).saved;
  finish(file(html('v1')));
  await slow.saved;
  assert.equal(await b.files.get(scope).clone().text(),html('v2'));
});

test('cache read errors leave network navigation and script loading usable',async()=>{
  const b=browser();
  b.files.get=()=>{throw Error('storage unavailable');};
  const visit=b.visit();
  assert.equal(await (await visit.response).text(),html('v1'));
  await visit.saved;
  const script=b.tools('v1');
  assert.equal(await (await script.response).text(),'v1');
  await script.saved;
});
