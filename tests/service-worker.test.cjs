const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {createHash,webcrypto} = require('node:crypto');
const {runInNewContext} = require('node:vm');

const worker = readFileSync(join(__dirname,'../sw.js'),'utf8');
const scope = 'https://example.org/shanhai-chronicle/';
const asset = source => 'map-tools.js?v='+createHash('sha256').update(source).digest('hex').slice(0,16);
const indexAsset = source => asset(source).replace('map-tools.js','chronicles.js');
const html = source => '<html>atlas-first-map atlas-timeline-ready atlas-events-ready "' + asset(source) + '"</html>';
const indexed = (tools,index) => html(tools).replace('</html>',"<script>const storyIndexURL = '"+indexAsset(index)+"';</script></html>");
const file = (text,type='text/html',status=200) => new Response(text,{headers:{'content-type':type}, status});

function browser() {
  const events = {}, files = new Map(), requests = [], timers = new Map();
  const cache = {
    async match(url){return files.get(url)?.clone();},
    async put(url,response){files.set(url,response);},
  };
  const state = {
    script:'v1',files,requests,timers,
    async expire() {
      await new Promise(setImmediate);
      assert.deepEqual([...timers.values()],[1200]);
      for (const fire of timers.keys()) fire();
    },
    page(){return file(html(this.script));},
    toolsFile(){return file(this.script,'text/javascript');},
    indexFile(){return file(this.index,'application/javascript');},
    visit(path='',opts={}) {
      const request = {url:new URL(path,scope).href,method:'GET',mode:'navigate',headers:new Headers(),...opts};
      const result = {};
      events.fetch({request,respondWith(value){result.response=value;},waitUntil(value){result.saved=value;}});
      return result;
    },
    tools(source) {
      return this.visit('china/'+asset(source),{destination:'script',mode:'no-cors'});
    },
    stories(source) {
      return this.visit('china/'+indexAsset(source),{destination:'script',mode:'no-cors'});
    },
    warm(path=''){
      let saved;
      events.message({data:'warm',source:{type:'window',url:new URL(path,scope).href},waitUntil(value){saved=value;}});
      return saved;
    },
  };
  runInNewContext(worker,{
    self:{registration:{scope},addEventListener(type,fn){events[type]=fn;}},
    Response,
    setTimeout(fn,ms){timers.set(fn,ms);return fn;},
    clearTimeout(fn){timers.delete(fn);},
    crypto:webcrypto,caches:{open:async()=>cache},
    async fetch(input,init){
      const url = input.url || input;
      requests.push([url,init.cache]);
      if (state.offline) throw Error('offline');
      if (url.includes('map-tools.js')) return state.toolsFile();
      if (url.includes('chronicles.js')) return state.indexFile();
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
    'china/chronicles.js','china/chronicles.js?v=abc','china/'+indexAsset('v1')+'&x=1',
    'china/chronicles.js?v=0123456789ABCDEF','china/chronicle.js?v=0123456789abcdef',
    indexAsset('v1'),'../china/'+indexAsset('v1'),'https://elsewhere.example/shanhai-chronicle/china/'+indexAsset('v1'),
    'https://elsewhere.example/shanhai-chronicle/china/'+asset('v1'),'../china/'+asset('v1'),'china/heritage.js']) {
    assert.deepEqual(b.visit(path,{mode:'no-cors',destination:'script'}),{});
  }
  assert.deepEqual(b.visit('china/'+indexAsset('v1')),{});
});

test('the two script downloads start together, share requests and both finish before the page is cached',async()=>{
  const b=browser();
  const page=indexed('v1','events1');
  b.page=()=>file(page);
  let finishTools,finishIndex;
  b.toolsFile=()=>new Promise(resolve=>{finishTools=resolve;});
  b.indexFile=()=>new Promise(resolve=>{finishIndex=resolve;});
  const warm=b.warm('china/');
  await new Promise(setImmediate);
  assert.deepEqual(b.requests,[
    [scope+'china/','force-cache'],
    [scope+'china/'+asset('v1'),'force-cache'],
    [scope+'china/'+indexAsset('events1'),'force-cache'],
  ]);
  const tools=b.tools('v1'), index=b.stories('events1');
  finishTools(file('v1','text/javascript'));
  await tools.saved;
  assert.equal(await (await tools.response).text(),'v1');
  assert.ok(!b.files.has(scope+'china/'));
  finishIndex(file('events1','application/javascript'));
  await warm;
  assert.equal(await (await index.response).text(),'events1');
  assert.equal(b.requests.length,3);
  assert.equal(await b.files.get(scope+'china/').clone().text(),page);
  b.offline=true;
  const again=b.visit('china/');
  assert.equal(await (await again.response).text(),page);
  assert.equal(await (await b.stories('events1').response).text(),'events1');
  assert.equal(await (await b.tools('v1').response).text(),'v1');
  await again.saved;
});

test('a previously warmed inline shell stays cached when an external index is missing or mismatched',async()=>{
  const b=browser();
  await b.warm();
  b.page=()=>file(indexed('v1','events1'));
  for (const bad of [
    file('events1','text/javascript',503),file('events1','text/html'),
    Object.defineProperty(file('events1','text/javascript'), 'redirected',{value:true}),
    file('wrong index','text/javascript'),
  ]) {
    b.indexFile=()=>bad;
    await b.visit().saved;
    assert.equal(await b.files.get(scope).clone().text(),html('v1'));
    assert.ok(!b.files.has(scope+'china/'+indexAsset('events1')));
  }
  b.indexFile=()=>file('events1','application/javascript');
  await b.visit().saved;
  assert.equal(await b.files.get(scope).clone().text(),indexed('v1','events1'));
});

test('invalid story index declarations cannot enter the cache as legacy inline pages',async()=>{
  const b=browser();
  await b.warm();
  for(const path of ['chronicles.js?v=abcd','../'+indexAsset('v1'),indexAsset('v1')+'&x=1',
    'https://elsewhere.example/'+indexAsset('v1'),asset('v1')]) {
    b.page=()=>file(indexed('v1','v1').replace(indexAsset('v1'),path));
    await b.visit().saved;
    assert.equal(await b.files.get(scope).clone().text(),html('v1'));
  }
  assert.ok(b.requests.slice(2).every(([url])=>url===scope));
});

test('warm repairs an external-index page cached by the older worker without reloading the page',async()=>{
  const b=browser();
  const old=file(indexed('v1','events1'));
  old.headers.set('X-Shanhai-Inline-Events','1');
  b.files.set(scope,old);
  b.files.set(scope+'china/'+asset('v1'),file('v1','text/javascript'));
  b.index='events1';
  await b.warm();
  await b.warm();
  assert.deepEqual(b.requests,[[scope+'china/'+indexAsset('events1'),'force-cache']]);
  b.offline=true;
  assert.equal(await (await b.stories('events1').response).text(),'events1');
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
  assert.equal(b.timers.size,0);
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
    assert.equal(b.timers.size,0);
    await visit.saved;
  }
  b.offline=true;
  const visit=b.visit('',{cache:'reload'});
  assert.equal(await (await visit.response).text(),html('no-cache'));
  await visit.saved;
});

test('slow reloads fall back to a verified page while the update finishes in the background',async()=>{
  for (const cache of ['reload','no-cache']) {
    const b=browser();
    await b.warm('china/');
    let finish;
    b.script='v2';
    b.page=()=>new Promise(resolve=>{finish=resolve;});
    const visit=b.visit('china/',{cache});
    await b.expire();
    assert.equal(await (await visit.response).text(),html('v1'));
    assert.equal(b.timers.size,0);
    finish(file(html('v2')));
    await visit.saved;
    b.offline=true;
    const again=b.visit('china/');
    assert.equal(await (await again.response).text(),html('v2'));
    await again.saved;
  }
});

test('the deadline covers a stalled HTML body, even if its headers already arrived',async()=>{
  const b=browser();
  await b.warm();
  let body;
  b.page=()=>file(new ReadableStream({start(controller){body=controller;}}));
  b.script='v2';
  const visit=b.visit('',{cache:'reload'});
  await b.expire();
  assert.equal(await (await visit.response).text(),html('v1'));
  body.enqueue(new TextEncoder().encode(html('v2')));
  body.close();
  await visit.saved;
  assert.equal(await b.files.get(scope).clone().text(),html('v2'));
});

test('both earlier map shells prefer an immediate upgrade and remain usable on a slow connection',async()=>{
  for (const events of ['', '<script src="chronicle.js?v=1234"></script>']) {
    const legacy=html('v1').replace('atlas-events-ready',events);
    const b=browser();
    b.files.set(scope,file(legacy));
    let finish;
    b.page=()=>new Promise(resolve=>{finish=resolve;});
    const slow=b.visit();
    await b.expire();
    assert.equal(await (await slow.response).text(),legacy);
    finish(file(legacy));
    await slow.saved;
    b.script='v2';
    b.page=()=>file(html('v2'));
    const upgrade=b.visit();
    assert.equal(await (await upgrade.response).text(),html('v2'));
    assert.equal(b.timers.size,0);
    await upgrade.saved;
    b.page=()=>file(legacy);
    b.script='v1';
    const stale=b.visit('',{cache:'reload'});
    assert.equal(await (await stale.response).text(),html('v2'));
    await stale.saved;
    assert.equal(await b.files.get(scope).clone().text(),html('v2'));
  }
});

test('a cold navigation streams immediately and does not create a fallback timer',async()=>{
  const b=browser();
  let body;
  b.page=()=>file(new ReadableStream({start(controller){body=controller;}}));
  const visit=b.visit('china/',{cache:'reload'});
  const response=await visit.response;
  assert.equal(b.timers.size,0);
  body.enqueue(new TextEncoder().encode(html('v1')));
  body.close();
  assert.equal(await response.text(),html('v1'));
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
