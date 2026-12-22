const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
const storage=new Map();
const vocabularyPacks=fs.readdirSync(require('node:path').join(__dirname,'..')).filter(p=>/^vocabulary-a1-b1-\d+\.js$/.test(p)).sort();
function makeContext(initial=storage,fetchFn=async()=>{throw Error('Unexpected request')},analytics=false,route={}){
 const elements={};const el=id=>elements[id]??={id,innerHTML:'',textContent:'',hidden:false,value:'',dataset:{},classes:new Set(),classList:{toggle(name,on){const x=elements[id].classes;if(on)x.add(name);else x.delete(name)}},addEventListener(){},setAttribute(){},focus(){}};
 const doc={body:{dataset:route},hidden:false,getElementById:el,documentElement:{dataset:{}},querySelector(){return null},querySelectorAll(){return[]},addEventListener(){}};
 const window={scrollTo(){},addEventListener(){},print(){}};
 const localStorage={getItem:k=>initial.get(k)??null,setItem:(k,v)=>initial.set(k,v),removeItem:k=>initial.delete(k)};
 const ctx=vm.createContext({document:doc,window,localStorage,console,Date,URLSearchParams,confirm:()=>true,prompt(){},navigator:{},crypto:require('node:crypto').webcrypto,fetch:fetchFn,setInterval(){},setTimeout(){},clearTimeout(){},location:{reload(){}}});
 for(const f of ['data.js','translations.js','explanations.js','variants.js','learning.js','choice-glossary.js','analytics-config.js','analytics-client.js','analytics-model.js','study-cards.js','study.js','study-lexicon.js',...vocabularyPacks,'demo.js','video-lessons-data.js','video-lessons.js','app.js'])vm.runInContext(f==='analytics-config.js'&&analytics?"const NL_ANALYTICS_CONFIG={url:'https://example.supabase.co',key:'sb_publishable_test'}":fs.readFileSync(require('node:path').join(__dirname,'..',f),'utf8'),ctx,{filename:f});
 return {ctx,el,run:s=>vm.runInContext(s,ctx)};
}
let {run,el}=makeContext();
assert(el('app').innerHTML.includes('Узнайте свой уровень'));
assert.equal(run('EXPLANATIONS.length'),80);
assert(el('app').innerHTML.includes('Посмотреть пример отчёта'));
assert(el('app').innerHTML.includes('До 60 минут · Бесплатно · Без регистрации'));
assert.equal((el('app').innerHTML.match(/class="skill-icon"/g)||[]).length,4);
for(const l of ['ru','uk','nl','en']){
  run('setLanguage('+JSON.stringify(l)+')');
  assert(el('app').innerHTML.includes(run('tr("title")')));
  assert(el('app').innerHTML.includes(run('tr("ctaHint")')));
  assert(el('app').innerHTML.includes(run('tr("audienceTitle")')));
  for(const item of run('tr("audience")'))assert(el('app').innerHTML.includes(item));
}
run('setLanguage("ru")');

for(const [n,d,tone] of [[15,20,'high'],[14,20,'mid'],[10,20,'mid'],[9,20,'low'],[0,0,'empty']])assert.equal(run('scoreTone('+n+','+d+')'),tone);
assert(run('bar(5,20,"test")').includes('class="bar"'));
assert(run('scoreBar(10,20,"test").includes("report-bar score-mid")'));
// Visual animation attaches only to intersecting report bars; scores are unchanged.
let motion=makeContext(new Map());
motion.run(`let animated=false,unobserved=false,disconnected=false,shouldReduce=false,observerCreated=0;
 const item={classList:{add(x){animated=x==='bar-arrived'}}};
 window.matchMedia=()=>({matches:shouldReduce});
 const oldQuery=document.querySelectorAll;
 document.querySelectorAll=()=>[item];
 window.IntersectionObserver=class{constructor(cb){this.cb=cb;observerCreated++}
  observe(t){this.cb([{isIntersecting:true,target:t}],this)}unobserve(){unobserved=true}disconnect(){disconnected=true}};
 bindReportMotion();shouldReduce=true;bindReportMotion();document.querySelectorAll=oldQuery;`);
assert(motion.run('animated&&unobserved&&disconnected&&observerCreated===1'));

// Every lexical item on all levels/forms gets its original four options and localized meanings.
for(const code of ['nl','ru','uk','en']){
  run('setLanguage('+JSON.stringify(code)+')');
  assert(!el('app').innerHTML.includes('choice-glossary'));
  for(let l=0;l<4;l++)for(let v=0;v<3;v++)for(let j=6;j<12;j++){
    const expr='bank('+l+','+v+')['+j+']';
    const html=run('choiceReview('+expr+')');
    assert.equal((html.match(/<li>/g)||[]).length,4);
    assert.equal((html.match(/✓ /g)||[]).length,1);
    assert(html.includes(run('esc(CHOICE_GLOSSARY_TITLE[langIndex()])')));
    assert(run(expr+'.o.every(o=>choiceMeaning(o,langIndex()).length>0)'));
    for(let k=0;k<4;k++)assert(html.includes(run('esc(choiceMeaning('+expr+'.o['+k+'],langIndex()))')));
    // Exercise the real report path, including an explicit "I don't know" answer.
    const realReport=run('errorReview([{level:'+l+',variant:'+v+',attempt:1,answers:Array.from({length:20},(_,i)=>i==='+j+'?4:null)}])');
    assert(realReport.includes(html));
  }
}
run('setLanguage("ru")');
const originalDemoState=run('JSON.stringify(state)');run('showDemo()');assert.equal(run('view'),'demo');assert.equal(run('JSON.stringify(state)'),originalDemoState);assert(el('app').innerHTML.includes('вымышленные результаты'));assert(el('app').innerHTML.includes('id="expand-errors"'));assert(!el('app').innerHTML.includes('data-feedback='));assert(el('app').innerHTML.includes('report-bar score-low'));assert(el('app').innerHTML.includes('report-bar score-mid'));assert(el('app').innerHTML.includes('report-bar score-high'));assert.equal((el('app').innerHTML.match(/class="chart-label"/g)||[]).length,4);
for(const l of ['ru','uk','nl','en']){run('setLanguage("'+l+'")');assert(el('app').innerHTML.includes(run('tr("demoNotice")')));assert(el('app').innerHTML.includes('data-error-skill="3"'));assert(el('app').innerHTML.includes('id="expand-errors"'));assert.equal(run('JSON.stringify(state)'),originalDemoState)}
run('setLanguage("ru");pause()');assert.equal(run('view'),'home');
assert(run('L.every((_,l)=>bank(l,0).every((q,j)=>{const x=learningFor(l,j);return x.rule.length===4&&x.rule.every(Boolean)&&x.examples.length&&x.examples.every(Boolean)&&TOPIC_FAMILIES[x.family]?.length===4}))'));
assert(run('L.every((_,l)=>learningFor(l,0).examples.length>0&&LEARNING_RULES[l].length===12&&SOURCE_LEARNING[l].length===8)'));
assert(el('app').innerHTML.includes('Так выглядит ваш разбор'));
assert(run('EXPLANATIONS.every(x=>x.length===4&&x.every(Boolean))'));
assert(run('Object.values(WORDS).every(a=>a.length===4)'));
assert.equal(run('Q.flat().length'),80);
assert.equal(run('VARIANT_BANKS.flat(2).length'),160);
assert(run('[0,1,2].every(v=>L.every((_,i)=>bank(i,v).length===20&&bank(i,v).every((q,j)=>q.o.length===4&&q.k>=0&&q.k<4&&q.t===Q[i][j].t&&explanationFor(i,j,v).length===4)))'));
assert(run('[1,2].every(v=>L.every((_,i)=>bank(i,v).every((q,j)=>JSON.stringify(q)!==JSON.stringify(Q[i][j]))))'));
assert(run('L.every((_,i)=>bank(i,1).every((q,j)=>JSON.stringify(q)!==JSON.stringify(bank(i,2)[j])))'));
for(let v=0;v<3;v++)for(let i=0;i<4;i++)assert.equal(run('stats('+i+',bank('+i+','+v+').map(q=>q.k),true,'+v+').correct'),20);
assert.equal(run('explanationFor(0,12,1)[1]'),'В субботу магазин открыт с 09:00 до 18:00, то есть закрывается в шесть вечера.');
assert.equal(run('AUDIO.length'),8);
for(const [n,a,l,expect] of [[0,1,0,'result'],[9,1,0,'result'],[10,1,0,'retry'],[14,1,0,'retry'],[15,1,0,'advance'],[20,1,0,'advance'],[14,2,0,'result'],[15,2,0,'advance'],[15,1,3,'result']])assert.equal(run('decision('+[n,a,l].join(',')+')'),expect);
run('start()');assert(el('app').innerHTML.includes('id="question-map-panel"'));assert(el('app').innerHTML.includes('class="option unknown"'));assert(el('app').innerHTML.includes('id="answer-tip"'));assert(el('app').innerHTML.includes('pause-btn'));
assert(el('app').innerHTML.includes('id="test-menu"'));
assert(el('app').innerHTML.includes('mobile-pause-btn'));
assert(el('app').innerHTML.includes('mobile-end-btn'));
assert(el('app').innerHTML.includes('class="nav question-nav"'));
assert(el('app').innerHTML.includes('id="mobile-question-position"'));
assert(el('app').innerHTML.includes('Задание 1/20'));
assert(el('app').innerHTML.includes('0/20 отвечено'));
assert(el('app').innerHTML.includes('id="mobile-progress-bar"'));

assert.equal(run('document.documentElement.dataset.view'),'test');

run('state.remaining=9*60000;updateClock()');assert(el('clock').classes.has('clock-urgent'));
run('state.remaining=MAX_TIME;updateClock()');assert(!el('clock').classes.has('clock-urgent'));
run('choose(0,1)');assert.equal(el('mobile-answer-count').textContent,'1/20 отвечено');
run('next()');assert.equal(run('state.pos'),1);assert(el('app').innerHTML.includes('Задание 2/20'));assert(el('app').innerHTML.includes('1/20 отвечено'));

let mobile=makeContext(new Map());mobile.run("window.matchMedia=()=>({matches:true});start()");assert(mobile.el('app').innerHTML.includes('id="question-map-panel" class="panel map-panel" >'));mobile.run('mapOpen=true;render(false)');assert(mobile.el('app').innerHTML.includes('id="question-map-panel" class="panel map-panel" open>'));
let reloaded=makeContext();run=reloaded.run;el=reloaded.el;assert.equal(run('view'),'home');run('resume()');assert.equal(run('state.pos'),1);assert.equal(run('state.answers[0]'),1);
const level=n=>run('state.answers=bank(state.level,state.variant).map((q,i)=>i<'+n+'?q.k:4);submitLevel()');
level(15);assert.equal(run('state.level'),1);
level(10);assert.equal(run('view'),'retry');assert(!el('app').innerHTML.includes('Правильный ответ'));const firstVariant=run('state.variant');run('retry()');assert.notEqual(run('state.variant'),firstVariant);assert(run('state.answers.every(x=>x===null)'));level(15);assert.equal(run('state.level'),2);level(14);run('retry()');level(14);assert.equal(run('view'),'result');assert.equal(run('resultData().label'),'A2');
assert.equal(run('state.history.length'),5);
const beforeDemo=run('JSON.stringify(state)');run('showDemo()');assert.equal(run('JSON.stringify(state)'),beforeDemo);run('pause();resume()');assert.equal(run('view'),'result');assert.equal(run('JSON.stringify(state)'),beforeDemo);
for(const l of ['ru','uk','nl','en']){run('setLanguage("'+l+'")');assert(el('app').innerHTML.includes('class="error-body"'));assert(el('app').innerHTML.includes(run('tr("recommendations")')));assert(el('app').innerHTML.includes(run('EXPLANATIONS[15][LANGS.indexOf(lang)]')))}
assert(run('shareText().includes("A2")'));
assert(el('app').innerHTML.includes('data-error-skill="3"'));
assert(el('app').innerHTML.includes('error-item-meta'));
assert(el('app').innerHTML.includes('practice-example'));
assert(el('app').innerHTML.includes('priority-list'));
assert(run('topicBreakdown(resultData().latest).every(x=>x.errors<=x.total&&x.total>0)'));
run('start()');level(9);assert.equal(run('resultData().best'),-1);assert(run('resultData().assessed'));
run('start()');for(let i=0;i<4;i++)level(20);assert.equal(run('resultData().label'),'B2');
run('start();choose(0,1);finishTest("stopped")');assert.equal(run('state.history[0].complete'),false);assert.equal(run('resultData().sums[0].total'),1);assert(!run('resultData().assessed'));
run('start();state.remaining=50;tickAt=Date.now()-100;tick()');assert.equal(run('state.reason'),'time');
run('start();goto(16)');assert(el('app').innerHTML.includes('preload="none"'));assert(el('app').innerHTML.includes('audio/a1-1.mp3'));assert(el('app').innerHTML.includes('href="audio/a1-1.mp3" target="_blank" rel="noopener noreferrer"'));run('goto(18)');assert(el('app').innerHTML.includes('href="audio/a1-2.mp3" target="_blank"'));run('goto(12)');assert(!el('app').innerHTML.includes('<audio'));
let compact=makeContext(new Map());let cr=compact.run;
cr('start();goto(12);choose(12,4)');assert(!cr('pageAnswered()'));assert(compact.el('app').innerHTML.includes('Задания 13–14/20'));assert.equal(compact.el('mobile-answer-count').textContent,'1/20 отвечено');
cr('choose(13,4)');assert(cr('pageAnswered()'));cr('next()');assert.equal(cr('state.pos'),14);
cr('goto(16)');assert(compact.el('app').innerHTML.includes('data-action="toggleAudio"'));
for(const l of ['ru','uk','nl','en']){cr('setLanguage("'+l+'")');assert(compact.el('app').innerHTML.includes(cr('tr("testMenu")')));assert(compact.el('app').innerHTML.includes(cr('tr("audioPlay")')));assert(compact.el('app').innerHTML.includes(cr('tr("audioSeparate")')));}
cr(`let playCount=0,pauseCount=0;const media={paused:true,play(){playCount++;this.paused=false;return Promise.resolve()},pause(){pauseCount++;this.paused=true}};
  const originalQuery=document.querySelector;document.querySelector=s=>s==='audio'?media:originalQuery(s);
  toggleAudio();syncAudioControl(media);`);
assert(cr('!media.paused&&playCount===1'));assert(compact.el('play-audio').textContent.includes(cr('tr("audioPause")')));
cr('toggleAudio();document.querySelector=originalQuery');assert(cr('media.paused&&pauseCount===1'));assert(compact.el('play-audio').textContent.includes(cr('tr("audioPlay")')));
cr('pause()');assert.equal(cr('document.documentElement.dataset.view'),'home');assert.equal(cr('state.pos'),16);cr('resume()');assert.equal(cr('state.pos'),16);

run('start();goto(18);choose(18,4);choose(19,4);next()');assert.equal(run('state.pos'),0);
let corrupt=makeContext(new Map([['nederlandse-les-v3','{bad']]));assert(corrupt.run('restoreFailed'));assert.equal(corrupt.run('state'),null);
// Three forms rotate even when a test is restarted between attempts.
let forms=makeContext(new Map());let r=forms.run;
r('start()');assert.equal(r('state.variant'),0);let q0=r('bank(0,state.variant)[0].q');
r('start()');assert.equal(r('state.variant'),1);assert.notEqual(r('bank(0,state.variant)[0].q'),q0);
r('choose(0,bank(0,state.variant)[0].k);next()');
const variantStore=new Map([['nederlandse-les-v3',JSON.stringify(r('state'))],['nederlandse-les-forms',JSON.stringify(r('rotation'))]]);
forms=makeContext(variantStore);r=forms.run;r('resume()');assert.equal(r('state.variant'),1);assert.equal(r('state.pos'),1);assert.equal(r('state.answers[0]'),r('bank(0,1)[0].k'));
r('start()');assert.equal(r('state.variant'),2);r('start()');assert.equal(r('state.variant'),0);
let original={version:3,level:0,pos:1,attempt:1,answers:[1,...Array(19).fill(null)],history:[],remaining:3000000,screen:'test',reason:null};
let legacy=makeContext(new Map([['nederlandse-les-v3',JSON.stringify(original)]]));assert.equal(legacy.run('state.version'),4);assert.equal(legacy.run('state.variant'),0);assert.equal(legacy.run('state.pos'),1);legacy.run('resume()');assert.equal(legacy.run('state.answers[0]'),1);legacy.run('start()');assert.equal(legacy.run('state.variant'),1);
console.log('PASS: 240 questions, variant keys/explanations, rotation, v3 migration,  all threshold branches, retry, B2, storage/reload, incomplete and expired results, unanswered validation, localized explanations, result and sharing, audio markup, corrupt state recovery.');

async function checkAnalytics(){
 const requests=[],flow=[];const a=makeContext(new Map(),async(url,options)=>{(url.endsWith('/nl_test_flow')?flow:requests).push({url,options});return {ok:true}},true);
 const r=a.run;
 assert(a.el('app').innerHTML.includes('data-analytics-consent'));
 r('start();state.answers=bank(0,state.variant).map((q,i)=>i<9?q.k:i===9?4:(q.k+1)%4);submitLevel()');
 assert.equal(requests.length,0);assert.equal(flow.length,0);
 assert.equal(r('state.analytics.consent'),false);
 const p=JSON.parse(JSON.stringify(r('NLAnalytics.payload(state)')));
 assert.deepEqual(Object.keys(p).sort(),['attempts','elapsed_seconds','end_reason','run_id']);
 assert.deepEqual(p.attempts[0].marks,[...Array(9).fill(1),2,...Array(10).fill(0)]);
 assert.equal(p.attempts[0].variant,0);
 await r('sendAnalytics(true)');
 assert.equal(requests.length,1);assert.equal(flow.length,1);assert.equal(JSON.parse(flow[0].options.body).stage,'finished');assert(r('state.analytics.sent'));
 assert.equal(JSON.parse(requests[0].options.body).run_id,p.run_id);
 await r('sendAnalytics(true)');assert.equal(requests.length,1);
 r('start();choose(0,4);finishTest("stopped")');assert.equal(requests.length,1);
 r('analyticsPreference=true;start();state.answers=bank(0,state.variant).map((q,i)=>i<15?q.k:4);submitLevel();state.answers=bank(1,state.variant).map((q,i)=>i<9?q.k:4);submitLevel()');
 await new Promise(resolve=>setImmediate(resolve));assert.equal(requests.length,2);assert(r('state.analytics.sent'));assert.deepEqual(flow.slice(1).map(x=>JSON.parse(x.options.body).stage),['start','progress','finished']);
 const p2=JSON.parse(requests[1].options.body);
 const rows=[p,p2];const m=JSON.parse(JSON.stringify(r('NLAnalyticsModel.aggregate('+JSON.stringify(rows)+')')));
 assert.equal(m.counts.runs,2);assert.equal(m.counts.assessed,2);
 assert.deepEqual(m.distribution,[1,1,0,0,0,0]);assert.equal(m.average,0.5);
 assert.equal(m.total,60);assert.equal(m.correct,33);assert.equal(m.items.length,240);
 assert.equal(m.variants.reduce((x,v)=>x+v.attempts,0),3);
 const partial={...p,attempts:[{...p.attempts[0],complete:false,marks:[1,2,...Array(18).fill(null)]}],end_reason:'stopped'};
 const mm=JSON.parse(JSON.stringify(r('NLAnalyticsModel.aggregate('+JSON.stringify([partial])+')')));
 assert.equal(mm.total,2);assert.equal(mm.correct,1);assert.equal(mm.distribution[5],1);assert.equal(mm.average,null);
 const issue={report_id:'11111111-2222-4333-8444-555555555555',level:2,variant:1,question_index:4,reason:1,language:'ru'};
 await r('NLAnalytics.submitFeedback('+JSON.stringify(issue)+')');
 assert.equal(requests.length,3);assert(requests[2].url.endsWith('/rest/v1/nl_question_feedback'));
 assert.deepEqual(JSON.parse(requests[2].options.body),issue);
 const solitary=[];const t=makeContext(new Map(),async(url,opt)=>{solitary.push({url,body:JSON.parse(opt.body)});return {ok:true}},true,{routeLevel:'A2'});
 assert(t.el('app').innerHTML.includes('data-analytics-consent'));
 t.run('analyticsPreference=true;start();goto(16);pause();resume();state.answers=bank(state.level,state.variant).map(q=>q.k);submitLevel()');
 await new Promise(resolve=>setImmediate(resolve));
 assert.deepEqual(solitary.map(x=>x.body.stage),['start','progress','pause','progress','finished']);
 assert(solitary.every(x=>x.url.endsWith('/nl_test_flow')&&x.body.mode===1));
 assert.equal(solitary[1].body.question,17);
 assert.equal(solitary.at(-1).body.marks.filter(x=>x===1).length,20);assert(t.run('state.analytics.sent'));
 const noOpt=[];const n=makeContext(new Map(),async(url,opt)=>{noOpt.push(JSON.parse(opt.body));return {ok:true}},true,{routeLevel:'B1'});
 n.run('start();goto(16);state.answers=bank(state.level,state.variant).map(q=>q.k);submitLevel()');
 assert.equal(noOpt.length,0);await n.run('sendAnalytics(true)');assert.equal(noOpt.length,1);assert.equal(noOpt[0].stage,'finished');
 console.log('PASS: opt-in, voluntary manual submission, retry/reload ID semantics, no direct learner identifiers, correctness marks, duplicate prevention, aggregation, partial results, and anonymous feedback endpoint.');
}
checkAnalytics().catch(e=>{console.error(e);process.exitCode=1});

// Free learning loop: curated cards, report links, independent storage, practice and escaping.
const studyStorage=new Map();
let learner=makeContext(studyStorage),lr=learner.run;
assert(lr('STUDY_CARDS.length===4&&STUDY_CARDS.every(rows=>rows.length===20&&rows.every(c=>c.term&&c.example&&LANGS.every(l=>c.meanings[l])))'));
assert(lr('L.every((_,level)=>[0,1,2].every(variant=>bank(level,variant).every((q,j)=>studyFromTest({level,variant,attempt:1},j).source.item===j)))'));
lr('showDictionary()');assert(learner.el('app').innerHTML.includes('Ваш словарь пока пуст'));
lr('showStudyPractice()');assert(learner.el('app').innerHTML.includes('Ваш словарь пока пуст'));
lr('backFromPractice();beginStudyEdit()');
lr('Object.assign(studyDraft,{term:"wachten op",meaning:"ждать",example:"Ik wacht op de bus.",topic:"Vaste voorzetsels"});submitStudyDraft()');
assert.equal(lr('vocabulary.entries.length'),1);
assert(learner.el('app').innerHTML.includes('wachten op'));
assert(studyStorage.has('nederlandse-les-vocabulary-v1'));
lr('beginStudyEdit(vocabulary.entries[0].id);studyDraft.meaning="ждать кого-либо";submitStudyDraft()');
assert.equal(lr('vocabulary.entries[0].meanings.ru'),'ждать кого-либо');
lr('showStudyPractice();beginStudyRound("nl-meaning",studyPracticeTopic,"typing");revealStudyAnswer("ждать");nextStudyCard("confident")');
assert(learner.el('app').innerHTML.includes('Тренировка завершена'));
assert.equal(lr('studyRound.outcomes.join()'),'confident');
assert(learner.el('app').innerHTML.includes('Карточек всего'));
assert(learner.el('app').innerHTML.includes('Ещё учу / ошибки'));
lr('repeatStudyRound()');assert.equal(lr('studyRound.index'),0);assert.equal(lr('studyRound.outcomes.length'),0);
lr('revealStudyAnswer("",true)');assert(learner.el('app').innerHTML.includes('Ik wacht op de bus.'));
lr('nextStudyCard("confident")');assert.equal(lr('studyRound.outcomes.join()'),'difficult');
lr('showStudyPractice();beginStudyRound("meaning-nl",studyPracticeTopic,"typing");revealStudyAnswer("<script>bad</script>")');
assert(learner.el('app').innerHTML.includes('&lt;script&gt;bad&lt;/script&gt;'));
assert(!learner.el('app').innerHTML.includes('<script>bad</script>'));
lr('backFromPractice();leaveDictionary();start();choose(6,4);finishTest("stopped")');
assert(learner.el('app').innerHTML.includes('Ваш результат простыми словами'));
assert(learner.el('app').innerHTML.includes('Что делать дальше'));
assert(learner.el('app').innerHTML.includes('Пока недостаточно ответов'));
assert(learner.el('app').innerHTML.includes('data-study-card="0-0-6-1"'));
const testStateBeforeCard=lr('JSON.stringify(state)');
lr('saveStudyCard("0-0-6-1")');
assert(learner.el('toast').innerHTML.includes('Сохранено'));assert(learner.el('toast').innerHTML.includes('К словарю'));
lr('saveStudyCard("0-0-6-1")');assert(learner.el('toast').innerHTML.includes('Уже в словаре'));
assert.equal(lr('vocabulary.entries.length'),2);
assert.equal(lr('vocabulary.entries[0].term'),'de huisarts');
assert.equal(lr('vocabulary.entries[0].source.kind'),'test');
assert.equal(lr('vocabulary.entries[0].source.item'),6);
assert.equal(lr('JSON.stringify(state)'),testStateBeforeCard);
lr('showDictionary();setLanguage("en")');assert(learner.el('app').innerHTML.includes('the GP / family doctor'));
assert(learner.el('app').innerHTML.includes('ждать кого-либо'));
for(const l of ['ru','uk','nl','en']){lr('setLanguage('+JSON.stringify(l)+')');assert(learner.el('app').innerHTML.includes(lr('tr("studyDictionary")')))}
lr('leaveDictionary();start()');assert.equal(lr('vocabulary.entries.length'),2);
learner=makeContext(studyStorage);lr=learner.run;
assert.equal(lr('vocabulary.entries.length'),2);
lr('showDictionary();removeStudyEntry(vocabulary.entries[0].id)');
assert.equal(lr('vocabulary.entries.length'),1);
lr('showDemo();saveStudyCard("demo-1")');
assert.equal(lr('vocabulary.entries.length'),1);assert(learner.el('toast').innerHTML.includes(lr('tr("studyAlreadySaved")')));
lr('saveStudyCard("demo-0")');assert.equal(lr('vocabulary.entries.length'),2);
assert.equal(lr('vocabulary.entries[0].source.kind'),'demo');
lr('let denied=new LocalVocabulary({getItem(){throw Error("denied")},setItem(){throw Error("denied")}});denied.load();let unsaved=denied.add({...STUDY_CARDS[0][0],topic:"",source:{kind:"manual"}})');
assert.equal(lr('denied.status'),'unavailable');assert.equal(lr('unsaved.saved'),false);
const corruptedWords=makeContext(new Map([['nederlandse-les-vocabulary-v1','{broken']]));
assert.equal(corruptedWords.run('vocabulary.status'),'corrupt');assert.equal(corruptedWords.run('vocabulary.entries.length'),0);
console.log('PASS: 80 four-language cards mapped to 240 items, manual add/edit/delete, duplicate protection, local persistence across retest/reload, two practice directions, partial results and safe rendering.');

// Preserve all earlier cards and validate each new pack against them.
assert(lr('smartWords.length')>=1227);
const pack4=vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'..','vocabulary-a1-b1-004.js'),'utf8')+';smartWords',{smartWords:[]});
assert.equal(pack4.length,100);
const normTerm=s=>s.normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ').replace(/^(de|het|een) /,'');
const priorKeys=new Set(JSON.parse(lr('JSON.stringify(smartWords.slice(0,777).map(w=>w.term))')).map(normTerm));
for(const w of pack4){assert(!priorKeys.has(normTerm(w.term)),w.term);priorKeys.add(normTerm(w.term));assert(['nl','ru','uk','en'].every(l=>typeof w.meanings[l]==='string'&&w.meanings[l].trim()));assert(w.examples.length===2&&w.examples.every(Boolean));}
const pack5=vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'..','vocabulary-a1-b1-005.js'),'utf8')+';smartWords',{smartWords:[]});
assert.equal(pack5.length,100);
for(const w of pack5){assert(!priorKeys.has(normTerm(w.term)),w.term);priorKeys.add(normTerm(w.term));assert(['nl','ru','uk','en'].every(l=>typeof w.meanings[l]==='string'&&w.meanings[l].trim()));assert(w.examples.length===2&&w.examples.every(Boolean));}
const pack6=vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'..','vocabulary-a1-b1-006.js'),'utf8')+';smartWords',{smartWords:[]});
assert.equal(pack6.length,100);
for(const w of pack6){assert(!priorKeys.has(normTerm(w.term)),w.term);priorKeys.add(normTerm(w.term));assert(['nl','ru','uk','en'].every(l=>typeof w.meanings[l]==='string'&&w.meanings[l].trim()));assert(w.examples.length===2&&w.examples.every(Boolean));}
const pack7=vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'..','vocabulary-a1-b1-007.js'),'utf8')+';smartWords',{smartWords:[]});
assert.equal(pack7.length,150);
for(const w of pack7){assert(!priorKeys.has(normTerm(w.term)),w.term);priorKeys.add(normTerm(w.term));assert(['nl','ru','uk','en'].every(l=>typeof w.meanings[l]==='string'&&w.meanings[l].trim()));assert(w.examples.length===2&&w.examples.every(Boolean));}
const practiceDetails=makeContext(new Map());let pr=practiceDetails.run;
pr('vocabulary.add({term:"de deur",meanings:{ru:"дверь"},example:"",topic:"",source:{kind:"manual"}});showStudyPractice();beginStudyRound("meaning-nl",studyPracticeTopic,"typing");revealStudyAnswer("de deur")');
assert(pr('studyPracticePage().includes("de deur")'));assert(!pr('studyPracticePage().includes("vocab-example")'));
pr('nextStudyCard("difficult")');assert.equal(pr('studyRound.outcomes.join()'),'difficult');
pr('vocabulary.add({term:"huisarts",meanings:{ru:"доктор"},example:"",topic:"",source:{kind:"manual"}})');
assert(pr('studyReportSaved(studyFromTest({level:0,variant:0,attempt:1},6))'));
for(const lang of ['nl','ru','uk','en']){pr('setLanguage('+JSON.stringify(lang)+')');assert(pr('studyPracticePage().includes(esc(tr("studyRoundKnown")))'))}
console.log('PASS: report duplicate by term, actionable toast, confident/difficult outcomes, no-example answer, replay, and at least 1227 lookup cards.');

const oldEntry={id:'legacy',term:'de sleutel',meanings:{ru:'ключ',en:'key',uk:'ключ',nl:'voorwerp om een slot te openen'},example:'Ik zoek mijn sleutel.',topic:'Wonen',family:null,source:{kind:'manual'}};
const legacyStore=new Map([['nederlandse-les-vocabulary-v1',JSON.stringify({version:1,entries:[oldEntry]})]]);
let progressLearner=makeContext(legacyStore),pl=progressLearner.run;
assert.equal(pl('vocabulary.status'),'ok');assert.equal(pl('vocabulary.entries[0].progress.status'),'new');
assert.equal(pl('vocabulary.entries[0].term'),'de sleutel');
pl('showDictionary()');assert(progressLearner.el('app').innerHTML.includes('vocab-stat-new'));assert(progressLearner.el('app').innerHTML.includes('status-new'));
pl('vocabulary.record("legacy","confident")');assert.equal(pl('vocabulary.entries[0].progress.status'),'learning');
pl('vocabulary.record("legacy","confident");vocabulary.record("legacy","confident")');assert.equal(pl('vocabulary.entries[0].progress.status'),'known');
progressLearner=makeContext(legacyStore);pl=progressLearner.run;
assert.equal(pl('vocabulary.entries[0].progress.status'),'known');assert.equal(pl('vocabulary.entries[0].progress.streak'),3);
pl('showStudyPractice("custom:wonen");beginStudyRound("meaning-nl",studyPracticeTopic,"typing");revealStudyAnswer("",true)');
assert.equal(pl('vocabulary.entries[0].progress.status'),'learning');assert.equal(pl('vocabulary.entries[0].progress.streak'),0);
pl('nextStudyCard("confident")');assert.equal(pl('studyRound.outcomes.join()'),'difficult');assert.equal(pl('studyRound.ids.length'),1);
pl('repeatStudyRound()');assert.equal(pl('studyRound.topic'),'custom:wonen');assert.equal(pl('studyRound.ids[0]'),'legacy');
assert.equal(pl('studyRound.index'),0);
pl('backFromPractice();beginStudyEdit("legacy");studyDraft.example="Een nieuwe voorbeeldzin.";submitStudyDraft()');
assert.equal(pl('vocabulary.entries[0].progress.status'),'learning');
pl('beginStudyEdit("legacy");studyDraft.term="de deur";studyDraft.meaning="дверь";submitStudyDraft()');
assert.equal(pl('vocabulary.entries[0].progress.status'),'new');
assert.equal(pl('studyCounts().new'),1);
const smartLearner=makeContext(new Map()), sl=smartLearner.run;
sl(`for(let i=0;i<8;i++){const out=vocabulary.add({term:"woord "+i,meanings:{ru:"значение "+i},topic:i===7?"B":"A",example:"",source:{kind:"manual"}});
  if(i>=2&&i<4)vocabulary.record(out.entry.id,"difficult");
  if(i>=4)for(let j=0;j<3;j++)vocabulary.record(out.entry.id,"confident")
 }
`);
assert.equal(sl('studyCounts().total'),8);assert.equal(sl('studyCounts().new'),2);assert.equal(sl('studyCounts().learning'),2);assert.equal(sl('studyCounts().known'),4);
assert.equal(sl('studyTopicGroups().length'),2);
assert.equal(sl('studyRoundIds(vocabulary.entries).map(id=>vocabulary.entries.find(e=>e.id===id).progress.status).join()'),'new,new,learning,learning,known');
assert.equal(sl('studyRoundIds(vocabulary.entries.filter(e=>e.progress.status==="known")).length'),4);
sl('showStudyPractice("custom:a");beginStudyRound("nl-meaning",studyPracticeTopic,"typing");let difficultId=studyRound.ids[0];revealStudyAnswer("",true);nextStudyCard("difficult")');
assert.equal(sl('studyRound.ids.length'),6);assert.equal(sl('studyRound.ids.filter(id=>id===difficultId).length'),2);
assert(sl('studyRound.ids.every(id=>studyTopicKey(vocabulary.entries.find(e=>e.id===id))==="custom:a")'));
sl('while(studyRound.index<studyRound.ids.length){revealStudyAnswer("x");nextStudyCard(studyRound.ids[studyRound.index]===difficultId?"difficult":"confident")}');
assert.equal(sl('studyRound.ids.filter(id=>id===difficultId).length'),2);
assert.equal(sl('studyRound.outcomes.length'),6);
assert.equal(sl('studyRound.outcomes.filter(x=>x==="difficult").length'),2);
sl('repeatStudyRound()');assert.equal(sl('studyRound.topic'),'custom:a');
sl('vocabulary.add({term:"=2+2",meanings:{ru:"да, нет",en:"yes, no"},example:"Een \\"voorbeeld\\".",topic:"",source:{kind:"manual"}})');
assert.equal(sl('studyTopicGroups().some(g=>g.key==="none")'),true);
const csv=sl('studyCSV()');assert.equal(csv.charCodeAt(0),0xFEFF);assert(csv.includes('"\'=2+2"'));assert(csv.includes('"да, нет"'));assert(csv.includes('""voorbeeld""'));assert(csv.includes('(RU)'));assert(csv.includes('Без темы'));
console.log('PASS: legacy vocabulary migration, status persistence, three confident answers, difficult reset, topic scope, smart priority, one spaced retry, CSV escaping and multilingual fields.');


// Three modes, shared progress, exact-language choices, and stable choices on locale changes.
const modes=makeContext(new Map()),mr=modes.run;
mr('vocabulary.add({term:"de sleutel",meanings:{ru:"ключ",en:"key"},example:"Ik zoek mijn sleutel.",topic:"Wonen",source:{kind:"manual"}});showStudyPractice()');
assert.equal(mr('studyPracticeMode'),'flashcards');
assert(mr('studyPracticePage().indexOf("data-study-mode="+String.fromCharCode(34)+"flashcards")<studyPracticePage().indexOf("data-study-mode="+String.fromCharCode(34)+"choices")'));
assert(mr('studyPracticePage().indexOf("data-study-mode="+String.fromCharCode(34)+"choices")<studyPracticePage().indexOf("data-study-mode="+String.fromCharCode(34)+"typing")'));
for(const direction of ['nl-meaning','meaning-nl']){
 mr('showStudyPractice();beginStudyRound('+JSON.stringify(direction)+')');
 assert(!mr('studyPracticePage().includes("id="+String.fromCharCode(34)+"study-answer"+String.fromCharCode(34))'));
 assert(mr('studyPracticePage().includes("Показать ответ")'));
 mr('revealFlashcard()');assert(mr('studyPracticePage().includes("Ik zoek mijn sleutel.")'));assert(mr('studyPracticePage().includes("Wonen")'));
 assert(mr('studyPracticePage().includes("Ещё учу")'));mr('nextStudyCard("confident")');
 assert.equal(mr('studyRound.outcomes.join()'),'confident');
}
assert.equal(mr('vocabulary.entries[0].progress.streak'),2);
for(const direction of ['nl-meaning','meaning-nl']){
 mr('showStudyPractice();changeStudyMode("choices");beginStudyRound('+JSON.stringify(direction)+')');
 assert.equal(mr('studyRound.card.options.length'),4);
 assert.equal(mr('new Set(studyRound.card.options.map(o=>studyNormalize(o.text))).size'),4);
 assert.equal(mr('studyRound.card.options.filter(o=>o.correct).length'),1);
 const choices=mr('JSON.stringify(studyRound.card.options)');
 mr('setLanguage("en")');assert.equal(mr('JSON.stringify(studyRound.card.options)'),choices);
 mr('setLanguage("ru");selectStudyChoice(studyRound.card.options.findIndex(o=>o.correct))');
 assert(mr('studyPracticePage().includes("Правильно!")'));assert(mr('studyPracticePage().includes("Ik zoek mijn sleutel.")'));
 mr('selectStudyChoice(studyRound.card.options.findIndex(o=>!o.correct));nextStudyCard("difficult")');
 assert.equal(mr('studyRound.outcomes.join()'),'confident');assert.equal(mr('vocabulary.entries[0].progress.status'),direction==='nl-meaning'?'known':'learning');
 mr('repeatStudyRound()');assert.equal(mr('studyRound.mode'),'choices');
 mr('selectStudyChoice(studyRound.card.options.findIndex(o=>!o.correct))');
 assert(mr('studyPracticePage().includes("Неправильно")'));assert.equal(mr('vocabulary.entries[0].progress.status'),'learning');
 mr('nextStudyCard("confident")');assert.equal(mr('studyRound.outcomes.join()'),'difficult');
}
mr('repeatStudyRound();revealStudyAnswer("",true);nextStudyCard("confident")');assert.equal(mr('studyRound.outcomes.join()'),'difficult');
mr('let target={term:"de sleutel",meanings:{ru:"ключ"}}, pool=[{term:"sleutel",meanings:{ru:"ключик"}},{term:"de deur",meanings:{ru:"дверь"}},{term:"de pen",meanings:{ru:"ручка"}},{term:"het slot",meanings:{ru:"замок"}},{term:"de code",meanings:{ru:"ключ, код"}},{term:"the dog",meanings:{en:"dog"}}];let choices=studyChoiceOptions(target,"meaning-nl","ru",pool,[])');
assert.equal(mr('choices.length'),4);assert(mr('choices.every(o=>!["sleutel","de code","the dog"].includes(o.text))'));
assert.equal(mr('studyChoiceOptions(target,"nl-meaning","ru",[],[]).length'),1);
mr('showStudyPractice();changeStudyMode("typing");beginStudyRound("nl-meaning");revealStudyAnswer("ключ")');assert(mr('studyPracticePage().includes("Ik zoek mijn sleutel.")'));mr('nextStudyCard("confident")');
assert.equal(mr('studyRound.outcomes.join()'),'confident');
console.log('PASS: default flashcards, two directions across three modes, four unique choices with one saved word, duplicate/sense and language exclusions, automatic grading, stable locale changes, no-answer and replay, progress persistence.');

// Report batch saving is explicit, deduplicated and scoped to the selected cards.
const linkedStorage=new Map(),linked=makeContext(linkedStorage),li=linked.run;
li('setLanguage("ru");start();choose(0,4);choose(1,4);choose(6,4)');
assert(!linked.el('app').innerHTML.includes('study-batch'));
assert.equal(li('vocabulary.entries.length'),0);
li('finishTest("stopped")');
assert.equal(li('studyReportCandidates().length'),3);
assert.equal(li('vocabulary.entries.length'),0);
assert(linked.el('app').innerHTML.includes('Слова и выражения для практики'));
assert(!linked.el('app').innerHTML.includes('data-study-batch-key="0-0-2-1"'));
for(const l of ['ru','uk','nl','en']){
 li('setLanguage('+JSON.stringify(l)+')');
 assert(linked.el('app').innerHTML.includes(li('esc(tr("studyBatchTitle"))')));
 assert(linked.el('app').innerHTML.includes(li('esc(tr("studyBatchAddPractice"))')));
}
li('setLanguage("ru");changeStudyBatchSelection("0-0-0-1",true);changeStudyBatchSelection("0-0-2-1",true)');
assert.equal(li('studyBatchSelected.size'),1);
assert.equal(li('vocabulary.entries.length'),0);
li('saveStudyBatch("selected")');
assert.equal(li('vocabulary.entries.length'),1);
assert.equal(li('vocabulary.entries[0].term'),'wonen in');
assert.equal(li('vocabulary.entries[0].source.kind'),'test');
assert.equal(li('Object.keys(vocabulary.entries[0].meanings).length'),4);
assert(li('vocabulary.entries[0].example.length>0&&studyTopicName(vocabulary.entries[0]).length>0'));
assert(linked.el('toast').innerHTML.includes('data-toast-study="practice"'));
assert(linked.el('toast').innerHTML.includes('data-toast-study="dictionary"'));
li('openStudySelection(studyToastIds)');
assert.equal(li('view'),'practice');assert.equal(li('studyRound.ids.length'),1);
assert.equal(li('studyCurrentCard(studyRound).entry.term'),'wonen in');
li('revealFlashcard();nextStudyCard("confident");backFromPractice();leaveDictionary()');
assert.equal(li('view'),'result');assert.equal(li('vocabulary.entries[0].progress.streak'),1);
li('changeStudyBatchSelection("0-0-1-1",true);saveStudyBatch("practice")');
assert.equal(li('view'),'practice');assert.equal(li('studyRound.ids.length'),1);
assert.equal(li('studyCurrentCard(studyRound).entry.term'),'morgen ga ik naar mijn werk');
li('backFromPractice();leaveDictionary();saveStudyBatch("all")');
assert.equal(li('vocabulary.entries.length'),3);
assert(li('studyReportCandidates().every(r=>studyReportSaved(r.card))'));
assert.equal(li('studyBatchSelected.size'),0);
assert.equal(li('vocabulary.entries.find(e=>e.term==="wonen in").progress.streak'),1);
li('saveStudyBatch("all")');assert.equal(li('vocabulary.entries.length'),3);
li('saveStudyBatch("practice")');assert.equal(li('studyRound.ids.length'),3);
li('backFromPractice();studySourceFilter="test"');assert.equal((li('studyEntriesMarkup()').match(/class="vocab-entry"/g)||[]).length,3);
li('studySourceFilter="manual"');assert(li('studyEntriesMarkup().includes(esc(tr("studyNoMatches")))'));
li('studySourceFilter="all";leaveDictionary();start()');assert.equal(li('vocabulary.entries.length'),3);
assert(!linked.el('app').innerHTML.includes('study-batch'));
li('finishTest("stopped")');assert(li('studyBatchInner().includes(esc(tr("studyBatchEmpty")))'));
assert.equal(makeContext(linkedStorage).run('vocabulary.entries.length'),3);
// Dedupe across retests, including a manual noun without its article, leaving its data intact.
const dedupe=makeContext(new Map()),di=dedupe.run;
di('vocabulary.add({term:"huisarts",meanings:{ru:"мой перевод"},example:"",topic:"",source:{kind:"manual"}});start();choose(6,4);finishTest("stopped");saveStudyBatch("all")');
assert.equal(di('vocabulary.entries.length'),1);
assert.equal(di('vocabulary.entries[0].source.kind'),'manual');
assert.equal(di('vocabulary.entries[0].meanings.ru'),'мой перевод');
assert.equal(di('studyReportCandidates([...state.history,{...state.history[0],variant:1,attempt:2}]).length'),1);
di('vocabulary.storage.setItem=()=>{throw Error("denied")};start();choose(0,4);finishTest("stopped");saveStudyBatch("all")');
assert.equal(di('vocabulary.status'),'unavailable');
assert(!di('studyReportSaved(studyReportCandidates()[0].card)'));
assert(dedupe.el('toast').textContent.includes(di('tr("studyStorageWarning")')));
console.log('PASS: selective/bulk report saves, four languages, no automatic or mid-test saving, scoped practice, source filters, preserved progress, deduplication and storage failure.');

// Early call to action, explicit new-card count, no duplicate aliases or altered old progress.
const nextStep=makeContext(new Map()),ns=nextStep.run;
ns('setLanguage("ru");start();choose(0,4);choose(1,4);choose(2,4);finishTest("stopped")');
assert(nextStep.el('app').innerHTML.indexOf('id="study-next-step"')<nextStep.el('app').innerHTML.indexOf('id="error-review"'));
assert(ns('studyNextStepInner().includes(esc(tr("studyNextStepAdd")+" (3)"))'));
assert.equal(ns('vocabulary.entries.length'),0);
for(const l of ['ru','uk','nl','en']){
 ns('setLanguage('+JSON.stringify(l)+')');
 assert(ns('studyNextStepInner().includes(esc(tr("studyNextStepPrompt")))'));
 assert(ns('studyNextStepInner().includes(esc(tr("studyDictionary")))'));
}
ns('setLanguage("ru");saveStudyCard("0-0-0-1")');
assert(nextStep.el('toast').innerHTML.includes('Сохранено'));
assert(!nextStep.el('toast').innerHTML.includes('Сохранено:'));
assert(ns('studyNextStepInner().includes(esc(tr("studyNextStepAdd")+" (2)"))'));
ns('saveStudyBatch("all")');
assert(nextStep.el('toast').innerHTML.includes('Сохранено: 2'));
assert.equal(ns('studyToastIds.length'),3);
assert.equal(ns('vocabulary.entries.length'),3);
assert(ns('studyNextStepInner().includes("practice-all")'));
assert(ns('studyNextStepInner().includes(esc(tr("studyBatchReady")))'));
assert(ns('studyBatchInner().includes(esc(tr("studyAlreadySaved")))'));
ns('saveStudyBatch("practice-all")');
assert.equal(ns('view'),'practice');assert.equal(ns('studyRound.ids.length'),3);
ns('backFromPractice();leaveDictionary();start()');
assert(!nextStep.el('app').innerHTML.includes('id="study-next-step"'));
ns('finishTest("stopped")');assert(!ns('studyNextStep()'));
const olderCard=makeContext(new Map()),oc=olderCard.run;
oc('vocabulary.add({term:"morgen ga ik",meanings:{ru:"мой перевод"},example:"",topic:"",source:{kind:"manual"}});vocabulary.record(vocabulary.entries[0].id,"confident");start();choose(1,4);finishTest("stopped")');
assert(oc('studyReportSaved(studyReportCandidates()[0].card)'));
oc('saveStudyBatch("all")');assert.equal(oc('vocabulary.entries.length'),1);
assert.equal(oc('vocabulary.entries[0].meanings.ru'),'мой перевод');
assert.equal(oc('vocabulary.entries[0].progress.streak'),1);
assert.equal(oc('STUDY_CARDS[2][2].term'),'ik heb er twee');
assert.equal(oc('STUDY_CARDS[3][4].term'),'volgens de planning zou de trein vertrekken');
assert(oc('Object.entries(STUDY_CARD_TERM_ALIASES).every(([old,current])=>studyReportSameTerm(old,current))'));
console.log('PASS: early report save/practice, precise newly saved count, localized labels, complete constructs and legacy alias dedupe.');

// Interval review: dates use local calendar days, with an independent stage and
// no interval inflation for extra same-day practice.
const srsStore=new Map(),srs=makeContext(srsStore),sr=srs.run;
sr('let t=new Date(2026,11,18,14,30).getTime(),p=studyDefaultProgress()');
assert.equal(sr('p.dueAt'),0);
sr('p=studyReviewProgress(p,"confident",t)');
assert.equal(sr('p.reviewStage'),1);
assert.equal(sr('p.dueAt'),sr('studyReviewDay(t,1)'));
sr('let firstDue=p.dueAt;p=studyReviewProgress(p,"confident",t+15000);p=studyReviewProgress(p,"confident",t+30000)');
assert.equal(sr('p.status'),'known');assert.equal(sr('p.reviewStage'),1);assert.equal(sr('p.dueAt'),sr('firstDue'));
for(const [stage,days] of [[2,3],[3,7],[4,14],[5,30],[5,30]]){
 sr('t=p.dueAt+3600000;p=studyReviewProgress(p,"confident",t)');
 assert.equal(sr('p.reviewStage'),stage);assert.equal(sr('p.dueAt'),sr('studyReviewDay(t,'+days+')'));
}
sr('p=studyReviewProgress(p,"difficult",t+60000)');
assert.equal(sr('p.status'),'learning');assert.equal(sr('p.reviewStage'),0);assert.equal(sr('p.dueAt'),sr('studyReviewDay(t,1)'));
sr('p=studyReviewProgress(p,"confident",t+120000)');assert.equal(sr('p.reviewStage'),0);assert.equal(sr('p.dueAt'),sr('studyReviewDay(t,1)'));
sr('t=p.dueAt+3600000;p=studyReviewProgress(p,"confident",t)');
assert.equal(sr('p.reviewStage'),1);assert.equal(sr('p.dueAt'),sr('studyReviewDay(t,1)'));
// Old entries retain their status and prior last-practised time while obtaining a schedule.
sr('let legacyDate=Date.now()-20*86400000,legacy=studyCleanProgress({status:"known",streak:3,lastPractised:legacyDate})');
assert.equal(sr('legacy.status'),'known');assert.equal(sr('legacy.streak'),3);
assert.equal(sr('legacy.lastPractised'),sr('legacyDate'));assert.equal(sr('legacy.dueAt'),sr('studyReviewDay(legacyDate,7)'));
assert(sr('studyCleanProgress({status:"learning",streak:1,lastPractised:legacyDate,reviewStage:900,dueAt:-5}).dueAt===studyReviewDay(legacyDate,1)'));
sr(`let cards=[["nieuw",studyDefaultProgress()],["oud",legacy],["later",studyReviewProgress(studyDefaultProgress(),"confident",Date.now())],
 ["bekend",{...legacy,dueAt:studyReviewDay(Date.now(),-1)}]];
 for (const [term,progress] of cards) {
  const x=vocabulary.add({term,meanings:{ru:"значение "+term},example:"",topic:"",source:{kind:"manual"}});
  x.entry.progress=progress;
 }
 vocabulary.persist();showDictionary();`);
assert.equal(sr('studyDueEntries().length'),3);
assert.equal(sr('studyScopeEntries("due").map(e=>e.term).sort().join()'),'bekend,nieuw,oud');
assert(srs.el('app').innerHTML.includes('id="study-due-count">3'));
for(const l of ['ru','uk','nl','en']){
 sr('setLanguage('+JSON.stringify(l)+')');
 assert(srs.el('app').innerHTML.includes(sr('esc(tr("studyDueTitle"))')));
 assert(srs.el('app').innerHTML.includes(sr('esc(tr("studyNextReview"))')));
}
sr('setLanguage("ru");showStudyPractice("due");beginStudyRound("nl-meaning","due","flashcards")');
assert.equal(sr('studyRound.ids.length'),3); // includes every due known card
assert(sr('studyRound.ids.every(id=>vocabulary.entries.find(e=>e.id===id).term!=="later")'));
sr('let failed=studyRound.ids[0];revealFlashcard();nextStudyCard("difficult")');
assert.equal(sr('studyRound.ids.filter(id=>id===failed).length'),2);
sr('while(studyRound.index<studyRound.ids.length){revealFlashcard();nextStudyCard("confident")}');
assert.equal(sr('studyDueEntries().length'),0);
assert(srs.el('app').innerHTML.includes('На сегодня всё повторено.'));
assert(!srs.el('app').innerHTML.includes('data-action="studyRepeat"'));
sr('backFromPractice()');assert(srs.el('app').innerHTML.includes('id="study-due-count">0'));
assert(srs.el('app').innerHTML.includes('Следующее повторение'));
sr('showStudyPractice("due")');assert(sr('studyPracticePage().includes(esc(tr("studyDueEmpty")))'));
assert(!sr('studyPracticePage().includes("data-study-direction=")'));
sr('showStudyPractice("all");beginStudyRound("nl-meaning","all","flashcards")');assert(sr('studyRound.ids.length>0'));
const restoredSrs=makeContext(srsStore);
assert.equal(restoredSrs.run('studyDueEntries().length'),0);assert(restoredSrs.run('vocabulary.entries.every(e=>e.progress.dueAt>Date.now())'));
assert.equal(restoredSrs.run('vocabulary.entries.find(e=>e.term==="later").progress.reviewStage'),1);
console.log('PASS: calendar review intervals 1/3/7/14/30, missed-card reset, same-day stability, legacy migration, due-only rounds including known cards, empty queue, translations and reload.');

// Daily UI changes do not mutate saved review timestamps or affect the scheduler.
const dailyUI=makeContext(new Map()),du=dailyUI.run;
du('showDictionary()');
assert(!du('dictionaryPage().includes("id=\\"study-due-count\\"")'));
assert(du('dictionaryPage().includes(\'class="primary" data-action="studyManual"\')'));
du(`let now=Date.now(),tomorrow=studyReviewDay(now,1),later=studyReviewDay(now,7);
 const freshEntry=vocabulary.add({term:"nieuw woord",meanings:{ru:"новое слово"},topic:"",example:"",source:{kind:"manual"}}).entry;
 const matureEntry=vocabulary.add({term:"bekend woord",meanings:{ru:"знакомое слово"},topic:"",example:"",source:{kind:"manual"}}).entry;
 matureEntry.progress={status:"known",streak:3,lastPractised:now,reviewStage:3,dueAt:studyReviewDay(now,-1)};
 vocabulary.persist();render(false)`);
assert(du('dictionaryPage().indexOf("study-due-panel")<dictionaryPage().indexOf("vocab-stats")'));
assert(du('dictionaryPage().includes(\'class="primary" data-action="studyDuePractice"\')'));
assert(du('dictionaryPage().includes(\'class="secondary" data-action="studyPractice"\')'));
assert.equal(du('studyDueEntries().length'),2);
for(const l of ['ru','uk','nl','en']){
 du('setLanguage('+JSON.stringify(l)+')');
 assert.equal(du('studyRelativeReviewDate(now-86400000,now)'),du('tr("studyReviewToday")'));
 assert.equal(du('studyRelativeReviewDate(tomorrow,now)'),du('tr("studyReviewTomorrow")'));
 assert.equal(du('studyRelativeReviewDate(later,now)'),du('studyFormattedDate(later)'));
 assert(du('studyDueCardMarkup(freshEntry,now).includes(esc(tr("studyNewAvailable")))'));
 assert(du('studyDueCardMarkup(matureEntry,now).includes(esc(tr("studyNewAvailable")))'));
}
du('setLanguage("ru");const futureEntry=vocabulary.add({term:"later woord",meanings:{ru:"слово на потом"},topic:"",example:"",source:{kind:"manual"}}).entry;futureEntry.progress={...matureEntry.progress,dueAt:later};vocabulary.persist();let beforeStart=JSON.stringify(vocabulary.entries);actions.studyDuePractice()');
assert.equal(du('view'),'practice');
assert.equal(du('studyRound.topic'),'due');
assert.equal(du('studyRound.mode'),'flashcards');
assert.equal(du('studyRound.direction'),'nl-meaning');
assert.equal(du('studyRound.ids.length'),2);
assert(!du('studyRound.ids.includes(futureEntry.id)'));
assert(!du('studyPracticePage().includes("study-practice-topic")'));
assert.equal(du('JSON.stringify(vocabulary.entries)'),du('beforeStart'));
du('backFromPractice();freshEntry.progress={...studyReviewProgress(freshEntry.progress,"confident",now)};matureEntry.progress={...matureEntry.progress,dueAt:later};let beforeUI=JSON.stringify(vocabulary.entries);render(false)');
assert.equal(du('studyDueEntries().length'),0);
assert(du('dictionaryPage().includes(\'class="secondary" data-action="studyPractice"\')'));
assert(!du('dictionaryPage().includes(\'data-action="studyDuePractice"\')'));
assert(du('dictionaryPage().includes("Следующее повторение: завтра")'));
assert(du('studyDueCardMarkup(matureEntry,now).includes("known-review")'));
du('actions.studyDuePractice()');
assert.equal(du('view'),'dictionary');
assert.equal(du('JSON.stringify(vocabulary.entries)'),du('beforeUI'));
du('actions.studyPractice()');
assert.equal(du('studyPracticeTopic'),'all');
assert.equal(du('studyRound'),null);
console.log('PASS: daily CTA priority, localized relative dates, new/overdue/complete/empty UI and unchanged schedules.');

// No unapproved public lessons. Exercise the full renderer with an isolated synthetic fixture.
const videoTestStorage=new Map(), videoTest=makeContext(videoTestStorage),vr=videoTest.run;
assert(vr('videoCatalog().some(x=>x.id==="studie-of-stage-in-het-buitenland")'));
assert(vr('videoCatalog().every(x=>videoExerciseLists(x).flat().every(q=>q.explanation&&LANGS.every(l=>q.explanation[l])&&(q.type==="model"||q.type==="input"?q.answers.length>0:q.correct.length>0&&q.correct.every(i=>i>=0&&i<q.options.length))))'));
assert.equal(vr('videoCatalog()[0].level'),'A2');
assert.equal(vr('videoClipDuration(videoCatalog()[0])'),74);
vr('showVideoLesson("studie-of-stage-in-het-buitenland")');
assert.equal((videoTest.el('app').innerHTML.match(/id="video-section-\d+"/g)||[]).length,10);
assert(vr('videoLesson().vocabulary.length===16&&videoLesson().questions.length===7&&videoLesson().repeat.every(c=>!!videoEmbedURL(videoLesson(),c))'));
assert(vr('videoLesson().transcriptAllowed&&videoLesson().transcript.length>400'));assert(vr('videoTranscriptMarkup(videoLesson()).includes("Wil je in het buitenland")'));assert(!vr('videoTranscriptMarkup(videoLesson()).includes("<details")'));
assert(videoTest.el('app').innerHTML.includes('Rijksoverheid'));
assert(videoTest.el('app').innerHTML.includes('без субтитров'));
assert(vr('videoExerciseLists(videoLesson()).flat().every(q=>q.explanation&&LANGS.every(l=>q.explanation[l])&&(q.type==="model"||q.type==="input"?q.answers.length>0:q.correct.length>0&&q.correct.every(i=>i>=0&&i<q.options.length)))'));
vr('VIDEO_LESSONS.length=0;showVideoLibrary()');
vr('start();choose(0,0);pause();let beforeVideo=JSON.stringify(state);showVideoLibrary()');
assert.equal(vr('view'),'videos');assert.equal(vr('JSON.stringify(state)'),vr('beforeVideo'));
assert(videoTest.el('app').innerHTML.includes('Первые видеоуроки готовятся'));
assert.equal((videoTest.el('app').innerHTML.match(/data-video-filter=/g)||[]).length,4);
for(const l of ['ru','uk','nl','en']){
 vr('setLanguage('+JSON.stringify(l)+');showVideoLesson("preview")');
 assert.equal((videoTest.el('app').innerHTML.match(/id="video-section-\d+"/g)||[]).length,10);
 assert(videoTest.el('app').innerHTML.includes(vr('esc(tr("videoPreviewNote"))')));
 assert(!videoTest.el('app').innerHTML.includes('<iframe'));
 for(const title of JSON.parse(vr('JSON.stringify(VIDEO_VISIBLE_SECTIONS.map(i=>esc(tr(VIDEO_SECTIONS[i][0]))))')))assert(videoTest.el('app').innerHTML.includes(title));
}
vr(`setLanguage("ru");
 const sampleLesson={id:"test-fixture",published:true,level:"A2",topic:"work",grammar:["past"],minutes:25,start:135,end:330,youtube:"AAAAAAAAAAA",title:"Testfixture",description:{ru:"Тестовый макет"},background:"Testcontext.",warmup:["Wat doe je?"],vocabulary:[{term:"de werkplek",meanings:{nl:"plaats waar je werkt",ru:"рабочее место",uk:"робоче місце",en:"workplace"},example:"Dit is mijn werkplek."}],questions:[{type:"multi",prompt:"Kies twee.",options:["A","B","C"],correct:[0,2],explanation:{ru:"Пояснение"}}],review:[{type:"choice",prompt:"Kies.",options:["A","B"],correct:[1]}],grammarExercises:[{type:"input",prompt:"Vul in.",answers:["gewerkt"]}],sentences:[{type:"model",prompt:"ik / thuis / werk",answers:["Ik werk thuis."]}],repeat:[{start:146,end:148,text:"Dag."}],discussion:["Waar werk je?"],transcriptAllowed:false,transcript:"GEHEIME TEKST"};
 VIDEO_LESSONS.push(sampleLesson,{...sampleLesson,id:"not-published",published:false},{...sampleLesson,id:"bad-url",youtube:"\\\"bad"});
 showVideoLibrary();`);
assert.equal(vr('videoCatalog().length'),1);assert.equal(vr('videoFilterList().length'),1);
assert.equal(vr('videoClipDuration(sampleLesson)'),195);
assert(vr('videoClipLabel(sampleLesson).endsWith("3:15")'));
assert(vr('videoEmbedURL(sampleLesson).includes("start=135&end=330")'));
assert(vr('videoEmbedURL(sampleLesson,sampleLesson.repeat[0]).includes("start=146&end=148")'));
assert.equal(vr('videoEmbedURL(sampleLesson,{start:0,end:3})'),'');
vr('videoFilters.duration="short"');assert.equal(vr('videoFilterList().length'),0);
vr('videoFilters.duration="long"');assert.equal(vr('videoFilterList().length'),0);
vr('videoFilters.duration="all"');
vr('videoFilters.level="B2"');assert.equal(vr('videoFilterList().length'),0);
vr('videoFilters={...VIDEO_FILTERS,topic:"work",grammar:"past",duration:"medium"}');assert.equal(vr('videoFilterList().length'),1);
vr('showVideoLesson("not-published")');assert.equal(vr('videoActive'),'');
vr('showVideoLesson("test-fixture")');assert.equal((videoTest.el('app').innerHTML.match(/id="video-section-\d+"/g)||[]).length,10);
assert(!videoTest.el('app').innerHTML.includes('GEHEIME TEKST'));assert(videoTest.el('app').innerHTML.includes('<iframe'));assert(!videoTest.el('app').innerHTML.includes('id="video-section-7"'));
assert(vr('videoGrade(sampleLesson.questions[0],[2,0])'));assert(!vr('videoGrade(sampleLesson.questions[0],[0])'));
assert(vr('videoGrade(sampleLesson.grammarExercises[0]," GEWERKT. ")'));assert(!vr('videoGrade(sampleLesson.grammarExercises[0],"werken")'));
vr('videoItemState("0-0").answer=[0,2];videoCheckQuestion("0-0","check");videoItemState("2-0").answer="gewerkt";videoCheckQuestion("2-0","check")');
assert(vr('videoProgressText(sampleLesson).endsWith("2 / 4")'));assert(vr('videoLessonPage(sampleLesson).includes("Верно!")'));
vr('videoCheckQuestion("2-0","retry");videoCheckQuestion("3-0","reveal")');assert(vr('videoProgressText(sampleLesson).endsWith("2 / 4")'));
vr('videoLoad()');assert(vr('videoItemState("0-0").checked'));assert(vr('videoItemState("3-0").revealed'));
vr('videoSaveWord(0);videoSaveWord(0)');assert.equal(vr('vocabulary.entries.length'),1);assert.equal(vr('vocabulary.entries[0].source.kind'),'video');
vr('setupVocabulary();showDictionary()');assert.equal(vr('vocabulary.entries[0].source.kind'),'video');assert(videoTest.el('app').innerHTML.includes('Из видеоурока'));
vr('leaveDictionary()');assert.equal(vr('view'),'videos');assert.equal(vr('videoActive'),'test-fixture');assert.equal(vr('JSON.stringify(state)'),vr('beforeVideo'));
vr('sampleLesson.transcriptSummary="Zelfstandige samenvatting."');assert(vr('videoTranscriptMarkup(sampleLesson).includes("Zelfstandige samenvatting.")'));assert(!vr('videoTranscriptMarkup(sampleLesson).includes("GEHEIME TEKST")'));vr('sampleLesson.transcriptAllowed=true');assert(vr('videoLessonPage(sampleLesson).includes("GEHEIME TEKST")'));
vr('videoItemState("warm-0").answer="Mijn antwoord";videoItemState("discussion-0").answer="Ik werk thuis.";videoItemState("3-0").answer="Ik werk thuis.";videoProgress[videoActive]._learnerName="Testalias"');
const videoPayload=JSON.parse(vr('JSON.stringify(videoSubmissionDraft(sampleLesson))'));
assert.equal(videoPayload.learner_name,'Testalias');assert.equal(videoPayload.answers.length,4);assert(videoPayload.answers.some(a=>a.key==='warm-0'&&a.auto_correct===null));assert(videoPayload.answers.some(a=>a.key==='0-0'&&a.auto_correct===true));assert(videoPayload.answers.some(a=>a.key==='3-0'&&a.kind==='model'));
assert(vr('videoEmbedURL(sampleLesson).includes("autoplay=0")'));
console.log('PASS: collapsible video library, sticky single player, grading, teacher submission snapshot, transcript permission and preserved test.');

// Independent single-level tests share the original bank but never overwrite adaptive progress.
const independentStorage=new Map();
const adaptive=makeContext(independentStorage);
adaptive.run('start();choose(0,0)');
const fullSnapshot=independentStorage.get('nederlandse-les-v3');
for(const [i,level] of ['A1','A2','B1','B2'].entries()){
 const fixed=makeContext(independentStorage,undefined,false,{routeLang:'ru',routeLevel:level});
 assert.equal(fixed.run('singleLevel'),i);
 fixed.run('start()');
 assert.equal(fixed.run('state.level'),i);
 fixed.run('state.answers=bank(state.level,state.variant).map(q=>q.k);submitLevel()');
 assert.equal(fixed.run('state.screen'),'result');
 assert.equal(fixed.run('state.history.length'),1);
 assert.equal(fixed.run('state.level'),i);
 assert.equal(fixed.run('resultData().best'),i);
 assert.equal(independentStorage.get('nederlandse-les-v3'),fullSnapshot);
 const restored=makeContext(independentStorage,undefined,false,{routeLang:'uk',routeLevel:level});
 assert.equal(restored.run('state.level'),i);
 assert.equal(restored.run('lang'),'uk');
 restored.run('start();state.answers=bank(state.level,state.variant).map(q=>(q.k+1)%4);submitLevel()');
 assert.equal(restored.run('state.screen'),'result');
 assert.equal(restored.run('resultData().best'),-1);
 assert(!restored.el('app').innerHTML.includes('&lt;A1'));
 assert.equal(independentStorage.get('nederlandse-les-v3'),fullSnapshot);
}
console.log('PASS: independent level tests, pass/fail, variant rotation, localized reports, saved full test and separate storage.');
