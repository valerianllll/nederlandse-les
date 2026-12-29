'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const ctx=vm.createContext({});const r=(s)=>vm.runInContext(s,ctx);
for(const f of ['data.js','explanations.js','variants.js','translations.js'])r(src(f));
const before=JSON.parse(r('JSON.stringify(L.flatMap((_,l)=>[0,1,2].flatMap(v=>bank(l,v).map(q=>({k:q.k,t:q.t})))) )'));
r(src('learning.js'));
const after=JSON.parse(r('JSON.stringify(L.flatMap((_,l)=>[0,1,2].flatMap(v=>bank(l,v).map(q=>({k:q.k,t:q.t})))) )'));
assert.deepEqual(before,after,'Stable answer keys and topic IDs across review');
assert.equal(after.length,240);
assert(r('L.every((_,l)=>[0,1,2].every(v=>bank(l,v).every((q,j)=>q.o.length===4&&new Set(q.o).size===4&&explanationFor(l,j,v).length===4&&explanationFor(l,j,v).every(Boolean)&&learningFor(l,j).rule.length===4&&learningFor(l,j).rule.every(Boolean)&&learningFor(l,j).examples.every(Boolean))))'));
assert(r('WORDS.reportOptions.length===4&&WORDS.reportOptions.every(a=>a.length===7)'));
console.log('PASS: all 240 reviewed items retain original keys/tags; all 240 have four-language rationale and teaching notes, Dutch examples, and unique answer choices.');
r(src('choice-glossary.js'));
assert(r('L.every((_,l)=>[0,1,2].every(v=>bank(l,v).slice(6,12).every(q=>q.o.every(o=>[0,1,2,3].every(i=>choiceMeaning(o,i).trim())))))'));
console.log('PASS: all 288 lexical answer options have contextual meanings in all four languages.');
// Admin dashboard rendering/permissions and feedback. Mock authenticated session, no real learner data.
(async()=>{
 const els={};const el=id=>els[id]??={id,innerHTML:'',textContent:'',hidden:false,value:'all',disabled:false,classList:{toggle(){}},addEventListener(){}};
 const doc={querySelectorAll:()=>[],getElementById:el,createElement(){return {click(){},remove(){}}}};
 const session={access_token:'test',refresh_token:'test',expires_at:Math.floor(Date.now()/1000)+3600};
 const requests=[];
 const context=vm.createContext({document:doc,console,Date,Intl,URLSearchParams,sessionStorage:{getItem:()=>JSON.stringify(session),setItem(){},removeItem(){}},
  fetch:async(url,options)=>{requests.push({url,options});const payload=url.includes('/rpc/')?true:url.includes('nl_test_flow')?[{run_id:'r1',seq:1,mode:0,stage:'start',level:0,variant:0,question:1,answered:0,marks:null,submitted_at:'2026-12-19T10:00:00Z'},{run_id:'r1',seq:2,mode:0,stage:'finished',level:0,variant:0,question:19,answered:20,marks:Array(20).fill(1),submitted_at:'2026-12-19T10:10:00Z'}]:url.includes('nl_question_feedback')?[{submitted_at:'2026-12-15T20:00:00Z',level:0,variant:1,question_index:1,reason:1,language:'ru'}]:url.includes('nl_video_submissions')?[{submission_id:'test',submitted_at:'2026-12-19T10:00:00Z',lesson_title:'Testles',learner_name:'Testalias <script>',language:'ru',answers:[{section:'discussion',prompt:'Waarom?',answer:'Mijn antwoord <img>',kind:'open',auto_correct:null}],reviewed_at:null}]:[];return {ok:true,json:async()=>payload};}});
 for(const f of ['data.js','explanations.js','variants.js','learning.js','analytics-config.js','analytics-model.js','flow-model.js','analytics-admin.js'])vm.runInContext(src(f),context);
 await new Promise(resolve=>setTimeout(resolve,30));
 assert.equal(el('login-panel').hidden,true);assert.equal(el('dashboard').hidden,false);
 assert.equal(el('feedback-count').textContent,'1');assert(el('feedback-data').innerHTML.includes('Несколько возможных правильных ответов'));
 assert(el('feedback-data').innerHTML.includes('Вариант 2'));assert(requests.some(r=>r.url.includes('/rest/v1/nl_question_feedback?')&&r.options.headers.Authorization==='Bearer test'));
 assert.equal(el('video-review-count').textContent,'1');assert(el('video-review-data').innerHTML.includes('Testalias &lt;script&gt;'));assert(el('video-review-data').innerHTML.includes('Mijn antwoord &lt;img&gt;'));assert(requests.some(r=>r.url.includes('/rest/v1/nl_video_submissions?')&&r.options.headers.Authorization==='Bearer test'));
 // Verify dashboard still shows existing analytics and a safe empty data state.
 assert(el('overview').innerHTML.length>100);assert(el('flow-data').innerHTML.includes('20/20'));assert(requests.some(r=>r.url.includes('/rest/v1/nl_test_flow?')&&r.options.headers.Authorization==='Bearer test'));
 console.log('PASS: authenticated dashboard feedback render, protected request, grouped question/reason and preserved analytics overview.');
})().catch(err=>{console.error(err);process.exitCode=1});
