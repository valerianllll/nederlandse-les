const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
const storage=new Map();
function makeContext(initial=storage){
 const elements={};const el=id=>elements[id]??={id,innerHTML:'',textContent:'',hidden:false,value:'',dataset:{},classList:{toggle(){}},addEventListener(){},setAttribute(){},focus(){}};
 const doc={hidden:false,getElementById:el,documentElement:{},querySelector(){return null},querySelectorAll(){return[]},addEventListener(){}};
 const window={scrollTo(){},addEventListener(){},print(){}};
 const localStorage={getItem:k=>initial.get(k)??null,setItem:(k,v)=>initial.set(k,v),removeItem:k=>initial.delete(k)};
 const ctx=vm.createContext({document:doc,window,localStorage,console,Date,confirm:()=>true,prompt(){},navigator:{},setInterval(){},setTimeout(){},clearTimeout(){},location:{reload(){}}});
 for(const f of ['data.js','translations.js','explanations.js','app.js'])vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'..',f),'utf8'),ctx,{filename:f});
 return {ctx,el,run:s=>vm.runInContext(s,ctx)};
}
let {run,el}=makeContext();
assert(el('app').innerHTML.includes('Узнайте свой уровень'));
assert.equal(run('EXPLANATIONS.length'),80);
assert(run('EXPLANATIONS.every(x=>x.length===4&&x.every(Boolean))'));
assert(run('Object.values(WORDS).every(a=>a.length===4)'));
assert.equal(run('Q.flat().length'),80);
assert.equal(run('AUDIO.length'),8);
for(const [n,a,l,expect] of [[0,1,0,'result'],[9,1,0,'result'],[10,1,0,'retry'],[14,1,0,'retry'],[15,1,0,'advance'],[20,1,0,'advance'],[14,2,0,'result'],[15,2,0,'advance'],[15,1,3,'result']])assert.equal(run('decision('+[n,a,l].join(',')+')'),expect);
run('start();choose(0,1);next()');assert.equal(run('state.pos'),1);
let reloaded=makeContext();run=reloaded.run;el=reloaded.el;assert.equal(run('view'),'home');run('resume()');assert.equal(run('state.pos'),1);assert.equal(run('state.answers[0]'),1);
const level=n=>run('state.answers=Q[state.level].map((q,i)=>i<'+n+'?q.k:4);submitLevel()');
level(15);assert.equal(run('state.level'),1);
level(10);assert.equal(run('view'),'retry');assert(!el('app').innerHTML.includes('Правильный ответ'));run('retry()');assert(run('state.answers.every(x=>x===null)'));level(15);assert.equal(run('state.level'),2);level(14);run('retry()');level(14);assert.equal(run('view'),'result');assert.equal(run('resultData().label'),'A2');
assert.equal(run('state.history.length'),5);
for(const l of ['ru','uk','nl','en']){run('setLanguage("'+l+'")');assert(el('app').innerHTML.includes('class="error-body"'));assert(el('app').innerHTML.includes(run('tr("recommendations")')));assert(el('app').innerHTML.includes(run('EXPLANATIONS[15][LANGS.indexOf(lang)]')))}
assert(run('shareText().includes("A2")'));
run('start()');level(9);assert.equal(run('resultData().best'),-1);assert(run('resultData().assessed'));
run('start()');for(let i=0;i<4;i++)level(20);assert.equal(run('resultData().label'),'B2');
run('start();choose(0,1);finishTest("stopped")');assert.equal(run('state.history[0].complete'),false);assert.equal(run('resultData().sums[0].total'),1);assert(!run('resultData().assessed'));
run('start();state.remaining=50;tickAt=Date.now()-100;tick()');assert.equal(run('state.reason'),'time');
run('start();goto(16)');assert(el('app').innerHTML.includes('preload="none"'));assert(el('app').innerHTML.includes('audio/a1-1.mp3'));run('goto(12)');assert(!el('app').innerHTML.includes('<audio'));
run('start();goto(18);choose(18,4);choose(19,4);next()');assert.equal(run('state.pos'),0);
let corrupt=makeContext(new Map([['nederlandse-les-v3','{bad']]));assert(corrupt.run('restoreFailed'));assert.equal(corrupt.run('state'),null);
console.log('PASS: all threshold branches, retry, B2, storage/reload, incomplete and expired results, unanswered validation, localized explanations, result and sharing, audio markup, corrupt state recovery.');
