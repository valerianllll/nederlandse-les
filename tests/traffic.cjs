'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync('traffic.js','utf8');
function run({url='https://valerianllll.github.io/nederlandse-les/',ref='',nav='navigate',gpc=false,dnt='0',hidden=false}={}){
 const u=new URL(url),calls=[],ev={};
 const document={referrer:ref,visibilityState:hidden?'hidden':'visible',querySelector:()=>({href:u.origin+u.pathname}),addEventListener:(k,fn)=>ev[k]=fn};
 const ctx={NL_ANALYTICS_CONFIG:{url:'https://example.supabase.co',key:'public'},navigator:{globalPrivacyControl:gpc,doNotTrack:dnt},window:{},location:u,document,URL,URLSearchParams,performance:{getEntriesByType:()=>[{type:nav}]},fetch:(url,opts)=>{calls.push(JSON.parse(opts.body));return Promise.resolve({ok:true})}};
 vm.runInNewContext(script,ctx);
 if(hidden){assert.equal(calls.length,0);document.visibilityState='visible';ev.visibilitychange();}
 ev.visibilitychange?.();
 return calls;
}
assert.deepEqual(run({url:'https://valerianllll.github.io/nederlandse-les/?utm_source=telegram'}),[{page:'home',source:'telegram'}]);
assert.deepEqual(run({url:'https://valerianllll.github.io/nederlandse-les/uk/test/a2/',ref:'https://t.me/nederlandseles'}),[{page:'uk/test/a2',source:'telegram'}]);
assert.deepEqual(run({ref:'https://valerianllll.github.io/nederlandse-les/nl/'}),[{page:'home',source:'internal'}]);
assert.deepEqual(run({nav:'reload'}),[{page:'home',source:'repeat'}]);
assert.deepEqual(run({gpc:true}),[]);assert.deepEqual(run({dnt:'1'}),[]);
assert.deepEqual(run({hidden:true}),[{page:'home',source:'direct'}]);
const sitemap=fs.readFileSync('sitemap.xml','utf8');
for(const [_,url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)){
 const route=new URL(url).pathname.replace('/nederlandse-les/','');
 const html=fs.readFileSync(route+'index.html','utf8');
 assert.equal((html.match(/src="traffic\.js\?v=1"/g)||[]).length,1,route);
 assert.equal((html.match(/src="analytics-config\.js\?v=5"/g)||[]).length,1,route);
}
assert(!fs.readFileSync('admin.html','utf8').includes('src="traffic.js'));
console.log('PASS traffic attribution, opt-outs, repeat/same-site exclusions, visibility, all 116 public routes, no admin tracking');
