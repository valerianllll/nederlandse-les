'use strict';
const KEY='nederlandse-les-v3', LANG_KEY='nederlandse-les-language', FORM_KEY='nederlandse-les-forms', MAX_TIME=60*60*1000;
const LIMITS=[6,6,4,4], PAGES=[0,1,2,3,4,5,6,7,8,9,10,11,12,14,16,18];
const app=document.getElementById('app'), clock=document.getElementById('clock'), langEl=document.getElementById('lang');
const newAnswers=()=>Array(20).fill(null);
const requestedLevel=(typeof location.search==='string'?new URLSearchParams(location.search).get('level'):null)||document.body?.dataset.routeLevel||null;
const singleLevel=['A1','A2','B1','B2'].includes(requestedLevel)?['A1','A2','B1','B2'].indexOf(requestedLevel):null;
const runKey=singleLevel===null?KEY:KEY+'-single-'+['A1','A2','B1','B2'][singleLevel];
const rotationKey=singleLevel===null?FORM_KEY:FORM_KEY+'-single-'+singleLevel;
let lang='ru', storageOK=true, restoreFailed=false, state=null, rotation=[-1,-1,-1,-1], view='home', tickAt=null, toastTimer;
let analyticsPreference=false, mapOpen=null;
const flowFinalBusy=new Set(),analyticsBusy=new Set(),analyticsErrors=new Set(),feedbackBusy=new Set();
const tr=(key)=>WORDS[key]?.[LANGS.indexOf(lang)]??key;
const esc=(x)=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const count=(a)=>a.filter(x=>x!==null).length;
const group=(j)=>j<6?0:j<12?1:j<16?2:3;
const pageFor=(j)=>j<12?j:12+Math.floor((j-12)/2)*2;
const timeString=(ms)=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const pct=(n,d)=>d?Math.round(n/d*100):0;
function stats(level,answers,complete=true,variant=0){
  const sections=LIMITS.map(()=>({correct:0,total:0}));
  bank(level,variant).forEach((q,j)=>{const a=answers[j],s=sections[group(j)];if(complete||a!==null)s.total++;if(a===q.k)s.correct++});
  return {sections,total:sections.reduce((s,x)=>s+x.total,0),correct:sections.reduce((s,x)=>s+x.correct,0)};
}
function decision(correct,attempt,level){
  if(correct>=15)return level===3?'result':'advance';
  if(correct>=10&&attempt===1)return 'retry';
  return 'result';
}
function nextVariant(level){const v=(rotation[level]+1)%3;rotation[level]=v;return v}
function fresh(){const level=singleLevel??0;return {version:4,variant:nextVariant(level),level,pos:0,attempt:1,answers:newAnswers(),history:[],remaining:MAX_TIME,screen:'test',reason:null,analytics:NLAnalytics.newRun(analyticsPreference)}}
const validVariant=v=>Number.isInteger(v)&&v>=0&&v<3;
function migrate(s){
  if(s?.version===3&&Array.isArray(s.history))return {...s,version:4,variant:0,history:s.history.map(h=>({...h,variant:0}))};
  return s;
}
function validAnswers(a){return Array.isArray(a)&&a.length===20&&a.every(k=>k===null||Number.isInteger(k)&&k>=0&&k<=4)}
function valid(s){
  if(!(s&&s.version===4&&validVariant(s.variant)&&Number.isInteger(s.level)&&s.level>=0&&s.level<4&&PAGES.includes(s.pos)&&[1,2].includes(s.attempt)&&validAnswers(s.answers)&&Number.isFinite(s.remaining)&&s.remaining>=0&&s.remaining<=MAX_TIME&&['test','retry','result'].includes(s.screen)&&[null,'finished','stopped','time'].includes(s.reason)&&Array.isArray(s.history)&&s.history.length<=8&&s.history.every(h=>h&&validVariant(h.variant)&&Number.isInteger(h.level)&&h.level>=0&&h.level<4&&[1,2].includes(h.attempt)&&validAnswers(h.answers)&&typeof h.complete==='boolean'&&(!h.complete||count(h.answers)===20))))return false;
  const seen=new Set();for(const h of s.history){let key=h.level+':'+h.attempt;if(seen.has(key)||h.level>s.level)return false;seen.add(key)}
  return true;
}
function load(){
  try{const l=localStorage.getItem(LANG_KEY);if(LANGS.includes(l))lang=l;
    const savedForms=localStorage.getItem(rotationKey);
    if(savedForms){try{const forms=JSON.parse(savedForms);if(Array.isArray(forms)&&forms.length===4&&forms.every(v=>v===-1||validVariant(v)))rotation=forms}catch{}}
    const raw=localStorage.getItem(runKey);if(raw){const parsed=migrate(JSON.parse(raw));if(valid(parsed)&&(singleLevel===null||parsed.level===singleLevel&&parsed.history.every(h=>h.level===singleLevel))){state=parsed;if(!state.analytics||!(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(state.analytics.id))||typeof state.analytics.consent!=='boolean'||typeof state.analytics.sent!=='boolean')delete state.analytics;for(const h of state.history)rotation[h.level]=h.variant;rotation[state.level]=state.variant}else restoreFailed=true}
  }catch(e){if(e instanceof SyntaxError)restoreFailed=true;else storageOK=false}
  const explicit=typeof location.search==='string'?new URLSearchParams(location.search).get('lang'):null;
  const route=explicit||document.body?.dataset.routeLang;if(LANGS.includes(route))lang=route;if(state?.screen!=='result')analyticsPreference=state?.analytics?.flowConsent===true;
}
const SEARCH_PAGES={
 nl:['Gratis niveautest Nederlands A1–B2 (NT2)','Nederlandse woordenlijst','Nederlandse woorden oefenen'],
 ru:['Бесплатный тест на уровень нидерландского языка A1–B2','Словарь нидерландского','Тренировка нидерландских слов'],
 uk:['Безкоштовний тест на рівень нідерландської мови A1–B2','Нідерландський словник','Тренування нідерландських слів'],
 en:['Free Dutch level test A1–B2 (NT2)','Dutch vocabulary dictionary','Practise Dutch words']
};
function localizedPath(l,about=false){return (l==='ru'?'':l+'/')+(about?'about/':'')||'./'}
function siteURL(l){return 'https://valerianllll.github.io/nederlandse-les/'+(l==='ru'?'':l+'/')}
function syncLocaleUrl(){
  if(location.origin!=='https://valerianllll.github.io'||typeof history==='undefined')return;
  const base=document.getElementById('site-base');if(base&&document.baseURI)base.href=document.baseURI;
  let url=siteURL(lang);const params=new URLSearchParams();if(singleLevel!==null)url+='test/'+L[singleLevel].toLowerCase()+'/';
  if(view==='demo')params.set('demo','1');else if(view==='dictionary')params.set('dictionary','1');else if(view==='practice')params.set('practice','1');else if(view==='videos'){if(singleLevel!==null||videoActive==='preview')params.set('videos',videoActive||'1');else url+='videos/'+(videoActive?videoActive+'/':'');}
  try{history.replaceState(null,'',url+(params.toString()?'?'+params.toString():''));}catch{}
}
function save(){
  try{localStorage.setItem(LANG_KEY,lang);localStorage.setItem(rotationKey,JSON.stringify(rotation));if(state)localStorage.setItem(runKey,JSON.stringify(state));else localStorage.removeItem(runKey);storageOK=true}
  catch(e){storageOK=false}
  const el=document.getElementById('save-status');if(el){el.textContent=tr(storageOK?'saved':'storageError');el.classList.toggle('warn',!storageOK)}
}
function notify(msg){const el=document.getElementById('toast');el.textContent=msg;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{el.hidden=true},3500)}
function changeView(v,track=true){dismissStudyToast();view=v;if(typeof location.search==='string')syncLocaleUrl();tickAt=null;render(true);if(v==='test'&&!document.hidden)tickAt=Date.now();save();if(v==='result')sendAnalytics(false);else if(track&&(v==='test'||v==='retry'))trackFlow('progress')}
function accountTime(){
  if(view==='test'&&state&&tickAt!==null){const now=Date.now();state.remaining=Math.max(0,state.remaining-Math.max(0,now-tickAt));tickAt=now}
}
function tick(){
  if(view!=='test'||!state||document.hidden)return;
  if(tickAt===null)tickAt=Date.now();accountTime();updateClock();
  if(state.remaining<=0){finishTest('time');return}
  save();
}
function updateClock(){clock.hidden=!(view==='test'||view==='retry');clock.textContent=state?timeString(state.remaining):'';clock.classList.toggle('clock-urgent',!clock.hidden&&!!state&&state.remaining<10*60*1000);clock.title=tr('timeLeft');clock.setAttribute('aria-label',tr('timeLeft')+' '+clock.textContent)}
function start(){if(state&&!confirm(tr('restartConfirm')))return;if(state&&state.screen!=='result'&&analyticsPreference)trackFlow('restart');state=fresh();trackFlow('start');mapOpen=null;analyticsPreference=false;restoreFailed=false;changeView('test',false)}
function resume(){if(!state)return;if(state.screen!=='result'){if(analyticsPreference&&!state.analytics)state.analytics=NLAnalytics.newRun(true);if(state.analytics){if(analyticsPreference){state.analytics.consent=true;state.analytics.flowConsent=true}else if(state.analytics.flowConsent){state.analytics.consent=false;state.analytics.flowConsent=false}save()}analyticsPreference=false}changeView(state.screen);if(state.screen==='test'&&state.remaining<=0)finishTest('time')}
function showDemo(){accountTime();changeView('demo');syncLocaleUrl()}
function pause(){accountTime();tickAt=null;save();trackFlow('pause');analyticsPreference=state?.analytics?.flowConsent===true;changeView('home')}
function setLanguage(l){
  if(!LANGS.includes(l)||lang===l)return;
  const filter=document.querySelector('#error-filter')?.value;
  const opened=[...document.querySelectorAll('details.error-item')].map(d=>d.open);
  const audio=document.querySelector('audio');const old=audio?{time:audio.currentTime,paused:audio.paused,src:audio.getAttribute('src')}:null;
  if(view==='dictionary'&&studyDraft)readStudyDraft(document.getElementById('study-form'));
  if(view==='practice'&&studyRound&&!studyRound.revealed){const input=document.getElementById('study-answer');if(input)studyRound.typed=input.value;}
  lang=l;syncLocaleUrl();save();render(false);
  if(filter!==undefined){const f=document.querySelector('#error-filter');if(f){f.value=filter;filterErrors(filter)}}
  document.querySelectorAll('details.error-item').forEach((d,i)=>{if(opened[i]!==undefined)d.open=opened[i]});updateExpandToggle();
  const a=document.querySelector('audio');
  if(old&&a&&a.getAttribute('src')===old.src&&old.time>0){const restore=()=>{try{a.currentTime=old.time;if(!old.paused)a.play().catch(()=>{})}catch{}};if(a.readyState>=1)restore();else{a.addEventListener('loadedmetadata',restore,{once:true});a.load()}}
}
function passedLevels(){return new Set((state?.history??[]).filter(h=>h.complete&&stats(h.level,h.answers,h.complete,h.variant).correct>=15).map(h=>h.level))}
function choose(j,k){
  if(view!=='test')return;state.answers[j]=k;save();updateProgress();
  const next=document.querySelector('#next-btn');if(next)next.disabled=!pageAnswered();
}
function pageAnswered(){return state.answers.slice(state.pos,state.pos+(state.pos>=12?2:1)).every(x=>x!==null)}
function goto(j){if(view!=='test')return;accountTime();state.pos=pageFor(j);save();trackFlow('progress');render(true)}
function previous(){const i=PAGES.indexOf(state.pos);if(i>0)goto(PAGES[i-1])}
function next(){
  if(!pageAnswered()){notify(tr('missing'));return}
  const i=PAGES.indexOf(state.pos);
  if(i<PAGES.length-1){goto(PAGES[i+1]);return}
  if(count(state.answers)!==20){notify(tr('completeBefore'));goto(state.answers.indexOf(null));return}
  submitLevel();
}
function submitLevel(){
  if(view!=='test'||count(state.answers)!==20)return;
  accountTime();if(state.remaining<=0){finishTest('time');return}
  const h={level:state.level,variant:state.variant,attempt:state.attempt,complete:true,answers:[...state.answers]};
  state.history.push(h);
  const d=singleLevel===null?decision(stats(h.level,h.answers,h.complete,h.variant).correct,h.attempt,h.level):'result';
  if(d==='advance'){
    state.level++;mapOpen=null;state.variant=nextVariant(state.level);state.pos=0;state.attempt=1;state.answers=newAnswers();state.screen='test';changeView('test');notify(tr('advanced'));
  }else if(d==='retry'){state.screen='retry';changeView('retry')}
  else{state.screen='result';state.reason='finished';changeView('result')}
}
function retry(){if(view!=='retry')return;mapOpen=null;state.attempt=2;state.variant=nextVariant(state.level);state.pos=0;state.answers=newAnswers();state.screen='test';changeView('test')}
function finishTest(reason){if(!state||view==='result')return;if(reason==='stopped'&&!confirm(tr('endConfirm')))return;
  accountTime();
  if(state.screen==='test'&&count(state.answers)>0&&!state.history.some(h=>h.level===state.level&&h.attempt===state.attempt))
    state.history.push({level:state.level,variant:state.variant,attempt:state.attempt,complete:false,answers:[...state.answers]});
  state.screen='result';state.reason=reason;changeView('result');
}
function button(label,action,cls='',extra=''){return '<button type="button" class="'+cls+'" data-action="'+action+'" '+extra+'>'+esc(label)+'</button>'}
function scoreTone(n,d){return !d?'empty':n/d>=.75?'high':n/d>=.5?'mid':'low'}
function bar(n,d,label,tone=''){return '<div class="bar'+(tone?' report-bar score-'+tone:'')+'" role="progressbar" aria-label="'+esc(label)+'" aria-valuemin="0" aria-valuemax="'+(d||1)+'" aria-valuenow="'+n+'"><span style="width:'+pct(n,d)+'%"></span></div>'}
function scoreBar(n,d,label){return bar(n,d,label,scoreTone(n,d))}
function skillIcon(i){
  // Four small, consistent line icons; the accompanying label stays available to assistive technology.
  const paths=[
    '<path d="M4 20 10 5l6 15M6 15h8M17 7h3m-1.5-1.5v3"/>',
    '<path d="M7 5h10a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-5l-4 3v-3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z"/><path d="M8 10h8m-8 4h5"/>',
    '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14M6 9h3m-3 4h3m6-4h3m-3 4h3"/>',
    '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 13h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 1-2Zm16 0h-2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-1-2Z"/>'
  ];
  return '<span class="skill-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false">'+paths[i]+'</svg></span>';
}
function chartLabel(i){return '<div class="chart-label">'+skillIcon(i)+'<span>'+esc(tr('skills')[i])+'</span></div>'}
function storageNotice(){return '<p id="save-status" class="notice '+(!storageOK?'warn':'')+'">'+esc(tr(storageOK?'saved':'storageError'))+'</p>'}
function demoFeedback(){
  return `<div class="hero-visual demo-report"><div class="demo-header"><span class="demo-mark" aria-hidden="true">✓</span><div><span class="demo-caption">${esc(tr('sampleLabel'))}</span><h2>${esc(tr('sampleReport'))}</h2></div></div><div class="demo-question"><span class="tag">${esc(tr('sampleTopic'))}</span><p lang="nl" class="demo-sentence">Ik wacht … de bus.</p><div class="demo-pair"><div><small>${esc(tr('your'))}</small><b class="incorrect" lang="nl">× naar</b></div><div><small>${esc(tr('correct'))}</small><b class="correct" lang="nl">✓ op</b></div></div><p class="demo-rule">${esc(tr('sampleRule'))}</p><div class="demo-example"><small>${esc(tr('sampleExample'))}</small><p lang="nl">We wachten op de trein.</p></div></div><p class="demo-footer">${esc(tr('sampleCaption'))}</p></div>`;
}

/* A home-only seasonal greeting, using the visitor's local date. */
function winterGreeting(now=new Date()){
  const m=now.getMonth(),d=now.getDate();
  if(!((m===11&&d>=15)||(m===0&&d<=10)))return '';
  const wishes={
    nl:'Veel plezier met Nederlands in het nieuwe jaar!',
    ru:'Счастливых праздников и успехов в изучении нидерландского!',
    uk:'Щасливих свят та успіхів у вивченні нідерландської!',
    en:'Happy holidays and a wonderful year of learning Dutch!'
  };
  return `<aside class="winter-greeting"><span class="winter-art" aria-hidden="true"><i class="winter-tree winter-tree-small"></i><i class="winter-tree winter-tree-main"></i><i class="winter-star">✦</i><i class="winter-flake">❄</i></span><div class="winter-wishes"><strong lang="nl">Fijne feestdagen!</strong><p>${esc(wishes[lang]||wishes.nl)}</p></div><span class="winter-sparkles" aria-hidden="true">✧&nbsp; ❄ &nbsp;✦</span></aside>`;
}
const levelUI={
 nl:{heading:'Kies je test',full:'Volledige adaptieve niveautest A1–B2',choose:'Weet je ongeveer je niveau? Test één niveau',desc:'20 vragen · grammatica, woordenschat, lezen en luisteren',select:'Test dit niveau',back:'Volledige niveautest',single:'Niveautest',note:'Je toetst alleen dit niveau. Je hoeft A1 niet eerst te maken. Dit is geen officiële ERK-beoordeling.',passed:'Doelniveau behaald in deze oefentest',failed:'Doelniveau nog niet behaald',partial:'Onvolledige oefentest',next:'Probeer het volgende niveau',lower:'Oefen een lager niveau',scope:'Resultaat voor',limit:'15 van 20 juiste antwoorden is de oefengrens. Spreken en schrijven worden niet getoetst.',grammar:'Grammatica oefenen',video:'Videolessen met oefeningen'},
 ru:{heading:'Выберите формат теста',full:'Полный адаптивный тест A1–B2',choose:'Примерно знаете свой уровень? Проверьте один уровень',desc:'20 заданий · грамматика, лексика, чтение и аудирование',select:'Проверить уровень',back:'Полный тест уровня',single:'Тест уровня',note:'Вы проверяете только выбранный уровень. Не нужно сначала проходить A1. Это не официальная оценка CEFR.',passed:'Порог выбранного уровня достигнут в учебном тесте',failed:'Порог выбранного уровня пока не достигнут',partial:'Тест не завершён',next:'Попробовать следующий уровень',lower:'Проверить предыдущий уровень',scope:'Результат уровня',limit:'Порог учебного теста — 15 из 20 верных ответов. Говорение и письмо не оцениваются.',grammar:'Упражнения по грамматике',video:'Видеоуроки с заданиями'},
 uk:{heading:'Оберіть формат тесту',full:'Повний адаптивний тест A1–B2',choose:'Приблизно знаєте свій рівень? Перевірте один рівень',desc:'20 завдань · граматика, лексика, читання й аудіювання',select:'Перевірити рівень',back:'Повний тест рівня',single:'Тест рівня',note:'Ви перевіряєте лише обраний рівень. Не потрібно спочатку проходити A1. Це не офіційна оцінка CEFR.',passed:'Поріг обраного рівня досягнуто в навчальному тесті',failed:'Поріг обраного рівня ще не досягнуто',partial:'Тест не завершено',next:'Спробувати наступний рівень',lower:'Перевірити попередній рівень',scope:'Результат рівня',limit:'Поріг навчального тесту — 15 із 20 правильних відповідей. Говоріння й письмо не оцінюються.',grammar:'Граматичні вправи',video:'Відеоуроки із завданнями'},
 en:{heading:'Choose your test',full:'Full adaptive A1–B2 placement test',choose:'Already know your approximate level? Test one level',desc:'20 questions · grammar, vocabulary, reading and listening',select:'Test this level',back:'Full placement test',single:'Level test',note:'This tests only your selected level. You do not need to start at A1. It is not an official CEFR assessment.',passed:'Target threshold reached in this practice test',failed:'Target threshold not reached yet',partial:'Incomplete practice test',next:'Try the next level',lower:'Try the previous level',scope:'Result for',limit:'15 of 20 correct is the practice threshold. Speaking and writing are not assessed.',grammar:'Grammar exercises',video:'Video lessons with exercises'}
};
const ui=()=>levelUI[lang];
const levelDetails={
 ru:['Повседневные фразы, простые вопросы, базовые глаголы и короткие сообщения.','Бытовые ситуации, прошедшее время, повседневная лексика и короткие тексты.','Связная речь, грамматические конструкции, тексты и разговоры на знакомые темы.','Более сложные конструкции, нюансы словоупотребления и понимание развёрнутых текстов.'],
 uk:['Повсякденні фрази, прості запитання, базові дієслова й короткі повідомлення.','Побутові ситуації, минулий час, повсякденна лексика та короткі тексти.','Зв’язне мовлення, граматичні конструкції, тексти й розмови на знайомі теми.','Складніші конструкції, нюанси слововживання та розуміння розгорнутих текстів.'],
 nl:['Dagelijkse frases, eenvoudige vragen, basiswerkwoorden en korte berichten.','Dagelijkse situaties, verleden tijd, woordenschat en korte teksten.','Samenhangende taal, grammaticale constructies, teksten en gesprekken over bekende onderwerpen.','Complexere constructies, nuances in woordgebruik en langere teksten.'],
 en:['Everyday phrases, simple questions, basic verbs and short messages.','Everyday situations, past tenses, vocabulary and short texts.','Connected language, grammar, texts and conversations about familiar subjects.','More complex structures, nuances of vocabulary and longer texts.']
};
const singlePath=i=>localizedPath(lang)+'test/'+L[i].toLowerCase()+'/';
const mainPath=()=>localizedPath(lang)+(lang==='ru'?'?lang=ru':'');
function levelLinks(){return '<section class="panel stack level-choice"><h2>'+esc(ui().choose)+'</h2><p>'+esc(ui().desc)+'</p><div class="level-choice-grid">'+L.map((l,i)=>'<a class="level-choice-card" href="'+singlePath(i)+'"><strong>'+l+'</strong><span>'+esc(ui().select)+'</span></a>').join('')+'</div></section>'}
function learningLinks(){return '<nav class="actions learning-links"><a class="link-button" href="'+localizedPath(lang)+'grammar/">'+esc(ui().grammar)+'</a><a class="link-button" href="'+localizedPath(lang)+'videos/">'+esc(ui().video)+'</a></nav>'}
function consentMarkup(){return NLAnalytics.available()?'<label class="analytics-consent"><input type="checkbox" data-analytics-consent '+(analyticsPreference?'checked':'')+'><span>'+esc(tr('analyticsConsent'))+'<small>'+esc(tr('analyticsPrivacy'))+'</small></span></label>':'';}
function singleHome(){
 const l=L[singleLevel],resumeLabel=state?.screen==='result'?'view':'resume';
 return '<div class="stack"><nav><a href="'+mainPath()+'">← '+esc(ui().back)+'</a></nav><section class="hero"><div><p class="eyebrow">NT2 · '+l+'</p><h1>'+esc(ui().single)+' '+l+'</h1><p>'+esc(ui().desc)+'</p><p>'+esc(levelDetails[lang][singleLevel])+'</p><p>'+esc(ui().note)+'</p><p>'+esc(ui().limit)+'</p>'+consentMarkup()+'<div class="hero-cta">'+(state?button(tr(resumeLabel),'resume','primary')+button(tr('restart'),'start','secondary'):button(tr('start'),'start','primary'))+'</div><p class="hero-micro">'+esc(tr('disclaimer'))+'</p></div>'+demoFeedback()+'</section>'+levelLinks()+learningLinks()+'</div>';
}
function home(){
  if(singleLevel!==null)return singleHome();
  const resumeLabel=state?.screen==='result'?'view':'resume';
  return `<div class="stack">
  ${restoreFailed?'<p role="alert" class="notice warn">'+esc(tr('restoreError'))+'</p>':''}
  ${winterGreeting()}
  <section class="hero"><div><p class="eyebrow">NT2 Niveautest · A1–B2</p><h1>${esc(tr('title'))}</h1><p>${esc(tr('subtitle'))}</p>
  <p class="hint"><strong>${esc(ui().full)}</strong></p><ul class="hero-facts"><li>${esc(tr('fourSkills'))}</li><li>${esc(tr('personalReview'))}</li></ul>${consentMarkup()}<div class="hero-cta ${state?'two':''}">${state?button(tr(resumeLabel),'resume','primary')+button(tr('restart'),'start','secondary'):button(tr('start'),'start','primary')}</div><p class="hero-micro">${esc(tr('ctaHint'))}</p><div class="hero-links">${button(tr('demoOpen'),'demo','hero-demo') }${button(tr('studyDictionary'),'studyDictionary','hero-demo')}${button(tr('videoLibrary'),'videoLibrary','hero-demo')}<a href="${localizedPath(lang,true)}">${esc(tr('aboutNav'))} →</a></div>
  ${state&&state.screen!=='result'?'<p class="hint" style="margin-top:12px">'+esc(tr('savedAttempt'))+' · '+L[state.level]+' · '+timeString(state.remaining)+'</p>':''}</div>
  ${demoFeedback()}</section>
  ${levelLinks()}${learningLinks()}
  <div class="meta-grid"><div class="metric"><strong>240</strong><small>${esc(tr('questions'))}</small></div><div class="metric"><strong>60</strong><small>${esc(tr('minutes'))}</small></div><div class="metric"><strong>4</strong><small>${esc(tr('levels'))}</small></div></div>
  <section class="panel stack"><h2>${esc(tr('competencies'))}</h2><div class="skills-grid">${tr('skills').map((s,i)=>'<article class="skill-card">'+skillIcon(i)+'<b>'+esc(s)+'</b><small>'+esc(tr('skillDesc')[i])+'</small></article>').join('')}</div></section>
  <section class="panel stack audience"><h2>${esc(tr('audienceTitle'))}</h2><ul class="rules">${tr('audience').map(s=>'<li>'+esc(s)+'</li>').join('')}</ul></section>
  <section class="panel stack"><h2>${esc(tr('rulesTitle'))}</h2><ol class="rules">${tr('rules').map(s=>'<li>'+esc(s)+'</li>').join('')}</ol>
  <div class="thresholds"><div class="threshold"><b>≥ 75%</b><span>${esc(tr('passRule'))}</span></div><div class="threshold mid"><b>50–74%</b><span>${esc(tr('retryRule'))}</span></div><div class="threshold low"><b>&lt; 50%</b><span>${esc(tr('failRule'))}</span></div></div>
  <p class="notice">${esc(tr('disclaimer'))}</p><div class="actions">${button(tr(state?resumeLabel:'start'),state?'resume':'start','primary')}</div></section></div>`;
}
function updateProgress(){
  const n=count(state.answers),label=document.getElementById('progress-label');if(label)label.textContent=n+'/20 · '+pct(n,20)+'%';const mapCount=document.getElementById('map-count');if(mapCount){mapCount.textContent=n+'/20';mapCount.setAttribute('aria-label',n+'/20 '+tr('answeredCount'))}
  const mobileCount=document.getElementById('mobile-answer-count');if(mobileCount)mobileCount.textContent=n+'/20 '+tr('answeredCount');
  for(const id of ['progress-bar','mobile-progress-bar']){
    const progress=document.querySelector('#'+id+' .bar');
    if(progress){progress.setAttribute('aria-valuenow',String(n));progress.firstElementChild.style.width=pct(n,20)+'%'}
    else{const p=document.getElementById(id);if(p)p.innerHTML=bar(n,20,tr('progressLevel'))}
  }
  const tip=document.getElementById('answer-tip');if(tip)tip.hidden=n>0;
  document.querySelectorAll('[data-goto]').forEach(b=>b.classList.toggle('answered',state.answers[+b.dataset.goto]!==null));
}
function audioFallback(src){return '<a class="link-button audio-fallback" href="'+esc(src)+'" target="_blank" rel="noopener noreferrer">'+esc(tr('audioSeparate'))+' ↗</a>';}
function test(){
  const {level,pos,attempt,answers,variant}=state, g=group(pos),end=pos+(pos>=12?2:1),passed=passedLevels(),n=count(answers);
  const mapExpanded=mapOpen??!(window.matchMedia?.('(max-width: 850px)').matches);
  let source='';
  if(g===2)source='<div class="source"><p class="hint">'+esc(tr('read'))+'</p><div class="passage" lang="nl">'+esc(TEXT[level][(pos-12)/2])+'</div></div>';
  if(g===3){const i=level*2+(pos-16)/2;source=`<div class="source"><p class="hint">${esc(tr('listen'))}</p><div class="passage"><strong>${esc(tr('situation'))}</strong><p lang="nl">${esc(INTRO[i])}</p></div><div class="audio-box"><strong>${esc(tr('audio'))} ${i%2+1}/2</strong><audio aria-label="${esc(tr('audio'))}" controls preload="none" src="${AUDIO[i]}"></audio><div class="audio-actions">${button('▶ '+tr('audioPlay'),'toggleAudio','primary audio-play','id="play-audio"')}${button('↺ '+tr('replay'),'replay','audio-replay')}</div>${audioFallback(AUDIO[i])}<div id="audio-error" role="alert" class="notice warn" hidden>${esc(tr('audioError'))} ${button(tr('reloadAudio'),'reloadAudio')}</div></div></div>`}
  let questions='';
  for(let j=pos;j<end;j++){
    const q=bank(level,variant)[j];
    questions+='<fieldset class="qblock" lang="nl"><legend><span class="qnumber">'+(j+1)+'.</span> '+esc(q.q)+'</legend>'+[...q.o,'Ik weet het niet'].map((o,k)=>'<label class="option '+(k===4?'unknown':'')+'"><input type="radio" name="q'+j+'" value="'+k+'" data-question="'+j+'" '+(answers[j]===k?'checked':'')+'><span>'+esc(o)+'</span></label>').join('')+'</fieldset>';
  }
  return `<div class="test-layout"><aside class="sidebar stack"><section class="panel stack level-panel"><div class="section-head level-heading"><h3>${esc(tr('current'))}</h3><span class="tag">${L[level]}</span></div>
  <div class="level-list" aria-label="${esc(tr('levels'))}">${L.map((l,i)=>singleLevel!==null&&i!==singleLevel?'':'<div class="level-row '+(i===level?'current':passed.has(i)?'complete':'')+'"'+(i===level?' aria-current="step"':'')+'><b>'+l+'</b><span aria-hidden="true">'+esc(i===level?'●':passed.has(i)?'✓':'—')+'</span><span class="sr-only">'+esc(tr(i===level?'current':passed.has(i)?'completed':'pending'))+'</span></div>').join('')}</div><div class="level-actions"><small>${esc(tr('attempt'))} ${attempt}/${singleLevel===null?2:1}</small><div class="test-actions">${button('Ⅱ '+tr('pause'),'pause','pause-btn')}${button(tr('end'),'end','ghost')}</div></div><details class="test-menu" id="test-menu"><summary aria-label="${esc(tr('testMenu'))}" title="${esc(tr('testMenu'))}"><span aria-hidden="true">⋯</span></summary><div class="test-menu-popover"><small>${esc(tr('attempt'))} ${attempt}/${singleLevel===null?2:1}</small>${button('Ⅱ '+tr('pause'),'pause','mobile-pause-btn')}${button(tr('end'),'end','mobile-end-btn')}</div></details></section>
  <details id="question-map-panel" class="panel map-panel" ${mapExpanded?'open':''}><summary><h3>${esc(tr('map'))}</h3><span class="mobile-map-skill" aria-hidden="true">${esc(tr('skills')[g])}</span><span class="map-count" id="map-count" aria-label="${n}/20 ${esc(tr('answeredCount'))}">${n}/20</span></summary><div class="map-content"><div class="question-map">${bank(level,variant).map((_,j)=>'<button type="button" aria-label="'+(j+1)+'" '+(j>=pos&&j<end?'aria-current="step"':'')+' class="'+(answers[j]!==null?'answered ':'')+(j>=pos&&j<end?'active':'')+'" data-goto="'+j+'">'+(j+1)+'</button>').join('')}</div><p class="map-legend">${esc(tr('mapHint'))}</p></div></details></aside>
  <div class="stack question-column"><section class="panel question-panel"><div class="test-top"><div class="section-head test-heading"><div class="test-heading-title"><h2>${esc(tr('skills')[g])}</h2><span class="tag">${L[level]}</span></div><small>${pos+1}${end>pos+1?'–'+end:''}/20</small></div>
  <div class="bar-header"><span>${esc(tr('progressLevel'))}</span><span id="progress-label">${n}/20 · ${pct(n,20)}%</span></div><div id="progress-bar">${bar(n,20,tr('progressLevel'))}</div><p id="answer-tip" class="hint answer-tip" ${n?'hidden':''}>${esc(tr('answerTip'))}</p></div>
  ${source}${questions}<nav class="nav question-nav" aria-label="${esc(tr('testNavigation'))}"><div class="mobile-nav-status"><div class="mobile-nav-status-line"><span id="mobile-question-position"><b>${L[level]}</b> · ${esc(tr(end>pos+1?'questionsPosition':'questionPosition'))} ${pos+1}${end>pos+1?'–'+end:''}/20</span><span id="mobile-answer-count">${n}/20 ${esc(tr('answeredCount'))}</span></div><div id="mobile-progress-bar">${bar(n,20,tr('progressLevel'))}</div></div>${button(tr('previous'),'previous','',pos===0?'disabled':'')}${button(tr(pos===18?'finish':'next'),'next','primary','id="next-btn" '+(!pageAnswered()?'disabled':''))}</nav></section>${storageNotice()}</div></div>`;
}
function retryPage(){const h=state.history.at(-1),s=stats(h.level,h.answers,h.complete,h.variant);return `<section class="panel stack"><span class="tag" style="justify-self:start">${L[state.level]} · ${esc(tr('attempt'))} 1/2</span><h2>${esc(tr('retryTitle'))}</h2><h1>${s.correct}/20 · ${pct(s.correct,20)}%</h1>${scoreBar(s.correct,20,L[state.level])}<p>${esc(tr('retryText'))}</p><div class="actions">${button(tr('retry'),'retry','primary')}${button(tr('end'),'end')}${button(tr('pause'),'pause','ghost')}</div>${storageNotice()}</section>`}
function resultData(){
  const hist=state.history,latest=new Map();hist.forEach(h=>latest.set(h.level,h));
  const passed=[...passedLevels()],best=passed.length?Math.max(...passed):-1,assessed=hist.some(h=>h.complete);
  const label=singleLevel!==null?(assessed?(best>=0?ui().passed:ui().failed):ui().partial):best>=0?L[best]:assessed?tr('below'):tr('undetermined');
  const sums=LIMITS.map(()=>({correct:0,total:0}));latest.forEach(h=>stats(h.level,h.answers,h.complete,h.variant).sections.forEach((s,i)=>{sums[i].correct+=s.correct;sums[i].total+=s.total}));
  return {hist,latest,best,assessed,label,sums};
}
function analyticsResult(){
  const a=state?.analytics;if(!NLAnalytics.available()||!state?.history.length)return '';
  if(a?.sent)return '<p role="status" class="notice">'+esc(tr('analyticsSent'))+'</p>';
  if(a&&analyticsBusy.has(a.id))return '<p role="status" class="notice">'+esc(tr('analyticsSending'))+'</p>';
  const err=a&&analyticsErrors.has(a.id);
  return '<p class="hint">'+esc(tr(err?'analyticsError':'analyticsPrivacy'))+'</p>'+button(tr('analyticsSend'),'sendAnalytics');
}
function updateAnalyticsResult(){if(view!=='result')return;const el=document.getElementById('analytics-result');if(el)el.innerHTML=analyticsResult()}
function trackFlow(stage,allowFinal=false){
  const current=state,a=current?.analytics;
  if(!a?.consent||(a.flowConsent!==true&&!allowFinal)||!NLAnalytics.available())return Promise.resolve(false);
  const final=['finished','stopped','time','restart'].includes(stage);
  if(final&&(a.flowDone||flowFinalBusy.has(a.id)))return Promise.resolve(!!a.flowDone);
  a.flowSeq=(Number.isInteger(a.flowSeq)&&a.flowSeq>=0?a.flowSeq:0)+1;
  if(a.flowSeq>100000)return Promise.resolve(false);
  const body=NLAnalytics.flowPayload(current,singleLevel,stage,a.flowSeq);
  if(final)flowFinalBusy.add(a.id);save();
  return NLAnalytics.submitFlow(body).then(()=>{if(final){a.flowDone=true;if(state===current)save()}return true}).catch(()=>false).finally(()=>{if(final)flowFinalBusy.delete(a.id)});
}
async function sendAnalytics(manual=true){
  if(!state||!NLAnalytics.available()||!['finished','stopped','time'].includes(state.reason))return;
  if(manual&&state.history.length&&!state.analytics)state.analytics=NLAnalytics.newRun(false);
  const a=state.analytics;if(!a||analyticsBusy.has(a.id)||(!manual&&!a.consent))return;
  if(manual&&!state.history.length)return;
  if(manual){a.consent=true;save()}
  if(singleLevel===null&&a.sent){await trackFlow(state.reason,manual);return}
  if(singleLevel!==null&&a.sent)return;
  const data=singleLevel===null?NLAnalytics.payload(state):null;
  analyticsBusy.add(a.id);analyticsErrors.delete(a.id);updateAnalyticsResult();
  try{
    const flow=trackFlow(state.reason,manual);
    if(singleLevel!==null){if(!await flow)throw Error('Flow submission failed')}
    else if(data){await NLAnalytics.submit(data);await flow}
    else {await flow;return}
    if(state?.analytics?.id===a.id){a.sent=true;save()}
  }catch{analyticsErrors.add(a.id)}
  finally{analyticsBusy.delete(a.id);if(state?.analytics?.id===a.id)updateAnalyticsResult()}
}
const langIndex=()=>LANGS.indexOf(lang);
const familyName=key=>TOPIC_FAMILIES[key][langIndex()];
function topicBreakdown(latest){
  const groups=new Map();
  for(const [level,h] of latest)bank(level,h.variant).forEach((q,j)=>{
    const a=h.answers[j];if(a===null)return;
    const skill=group(j),family=learningFor(level,j).family,key=skill+':'+family;
    if(!groups.has(key))groups.set(key,{skill,family,total:0,errors:0,unknown:0});
    const t=groups.get(key);t.total++;if(a!==q.k)t.errors++;if(a===4)t.unknown++;
  });
  return [...groups.values()].filter(t=>t.errors).sort((a,b)=>(b.total>=2)-(a.total>=2)||b.errors/b.total-a.errors/a.total||b.errors-a.errors);
}
function priorityTopics(latest){
  const rows=topicBreakdown(latest);
  if(!rows.length)return '';
  return '<section class="panel stack priority-panel"><div class="section-head"><h2>'+esc(tr('nextSteps'))+'</h2>'+button(tr('reviewAll')+' ↓','reviewAll','ghost')+'</div><p class="hint">'+esc(tr('weakHint'))+'</p><div class="priority-list">'+rows.slice(0,3).map(t=>'<article class="priority-item"><div><span class="hint">'+esc(tr('skills')[t.skill])+'</span><h3>'+esc(familyName(t.family))+'</h3></div><div class="priority-score"><b>'+esc(errorCounter(t.errors,t.total))+'</b>'+(t.total<2?'<small>'+esc(tr('smallSample'))+'</small>':bar(t.errors,t.total,familyName(t.family)))+'</div></article>').join('')+'</div></section>';
}
const reportKey=(level,variant,j)=>level+'-'+variant+'-'+j;
function feedbackMarkup(h,j){
  if(!NLAnalytics.available())return '';
  const key=reportKey(h.level,h.variant,j),record=state?.feedback?.[key],unique='feedback-'+key+'-'+h.attempt;
  if(record?.sent)return '<p class="feedback-done no-print">'+esc(tr('reportSent'))+'</p>';
  return '<details class="feedback-box no-print" id="'+unique+'"><summary>'+esc(tr('reportIssue'))+'</summary><div class="feedback-fields"><label>'+esc(tr('reportChoose'))+'<select data-feedback-choice><option value="" selected disabled>—</option>'+tr('reportOptions').map((x,i)=>'<option value="'+i+'">'+esc(x)+'</option>').join('')+'</select></label><p class="hint">'+esc(tr('reportPrivate'))+'</p><button type="button" class="ghost" data-feedback="'+key+'" data-feedback-attempt="'+h.attempt+'">'+esc(tr('reportSend'))+'</button><p class="feedback-status" role="status" hidden></p></div></details>';
}
async function sendFeedback(b){
  if(view!=='result'||!NLAnalytics.available())return;
  const key=b.dataset.feedback,parts=key?.split('-').map(Number);
  if(!parts||parts.length!==3)return;
  const [level,variant,j]=parts;
  const h=state.history.find(x=>x.level===level&&x.variant===variant&&x.attempt===Number(b.dataset.feedbackAttempt));
  if(!h||!Number.isInteger(j)||j<0||j>=20||h.answers[j]===null||h.answers[j]===bank(level,variant)[j].k)return;
  const wrap=b.closest('.feedback-box'),choice=wrap.querySelector('[data-feedback-choice]'),status=wrap.querySelector('.feedback-status');
  const val=choice.value;if(val===''||!Number.isInteger(Number(val))||Number(val)<0||Number(val)>6){status.hidden=false;status.textContent=tr('reportChoose');choice.focus();return;}
  if(!state.feedback||typeof state.feedback!=='object'||Array.isArray(state.feedback))state.feedback={};
  if(state.feedback[key]?.sent||feedbackBusy.has(key))return;
  const runState=state,old=state.feedback[key];
  const id=old?.id??crypto.randomUUID();state.feedback[key]={id,sent:false};save();
  feedbackBusy.add(key);b.disabled=true;choice.disabled=true;status.hidden=false;status.textContent=tr('reportSending');
  try{await NLAnalytics.submitFeedback({report_id:id,level,variant,question_index:j,reason:Number(val),language:lang});if(state===runState){state.feedback[key].sent=true;save();}status.textContent=tr('reportSent');}
  catch{status.textContent=tr('reportError');b.disabled=false;choice.disabled=false;}
  finally{feedbackBusy.delete(key);}
}
function errorReviewControls(){return '<div class="review-controls no-print"><label class="review-filter">'+esc(tr('filterErrors'))+' <select id="error-filter"><option value="all">'+esc(tr('allSkills'))+'</option>'+tr('skills').map((x,i)=>'<option value="'+i+'">'+esc(x)+'</option>').join('')+'</select></label>'+button(tr('expandAll'),'toggleErrors','expand-errors','id="expand-errors" aria-pressed="false"')+'</div>'}
function filterErrors(value){document.querySelectorAll('[data-error-skill]').forEach(x=>x.hidden=value!=='all'&&x.dataset.errorSkill!==value)}
function updateExpandToggle(){const items=[...document.querySelectorAll('details.error-item')],b=document.querySelector('#expand-errors');if(!b||!items.length)return;const all=items.every(d=>d.open);b.textContent=tr(all?'collapseAll':'expandAll');b.setAttribute('aria-pressed',String(all))}
function toggleErrors(){const items=[...document.querySelectorAll('details.error-item')];const open=items.some(d=>!d.open);items.forEach(d=>d.open=open);updateExpandToggle()}
// Only render this glossary in post-test feedback (and the demo), never during the test.
function choiceReview(q){
  const i=langIndex();
  return '<div class="explain choice-glossary"><b>'+esc(CHOICE_GLOSSARY_TITLE[i])+'</b><ul class="rules">'+q.o.map((option,k)=>'<li><b lang="nl"'+(k===q.k?' class="correct"':'')+'>'+esc(option)+'</b>'+(k===q.k?' <small class="correct">✓ '+esc(CHOICE_CORRECT_LABEL[i])+'</small>':'')+'<p>'+esc(choiceMeaning(option,i))+'</p></li>').join('')+'</ul></div>';
}
function errorReview(hist){
  const grouped=tr('skills').map(()=>new Map());let n=0;
  for(const h of hist)bank(h.level,h.variant).forEach((q,j)=>{
    const a=h.answers[j];if(a===null||a===q.k)return;n++;
    const skill=group(j),info=learningFor(h.level,j),key=info.family;
    if(!grouped[skill].has(key))grouped[skill].set(key,[]);
    grouped[skill].get(key).push({h,q,j,a,info});
  });
  let out='<section class="panel stack error-review" id="error-review"><div class="section-head"><h2>'+esc(tr('analysis'))+' · '+n+'</h2>'+(n?errorReviewControls():'')+'</div>';
  if(!n)return out+'<p>'+esc(hist.length?tr('noErrors'):tr('noData'))+'</p></section>';
  grouped.forEach((familyMap,skill)=>{
    if(!familyMap.size)return;
    const count=[...familyMap.values()].reduce((s,x)=>s+x.length,0);
    out+='<section class="error-skill stack" data-error-skill="'+skill+'"><h3 class="error-skill-title">'+esc(tr('skills')[skill])+' <span>'+count+'</span></h3>';
    for(const [family,items] of [...familyMap].sort((a,b)=>b[1].length-a[1].length)){
      out+='<div class="error-topic"><div class="error-topic-heading"><h4>'+esc(familyName(family))+'</h4><span class="tag">'+items.length+'</span></div><div class="error-list">';
      for(const {h,q,j,a,info} of items){
        const reason=explanationFor(h.level,j,h.variant)[langIndex()];
        let extraSource='';
        if(j>=12&&j<16)extraSource='<details class="source-review no-print"><summary>'+esc(tr('sourceText'))+'</summary><div class="passage" lang="nl">'+esc(TEXT[h.level][Math.floor((j-12)/2)])+'</div></details>';
        if(j>=16)extraSource='<details class="source-review no-print"><summary>'+esc(tr('sourceAudio'))+'</summary><audio controls preload="none" src="'+esc(AUDIO[h.level*2+Math.floor((j-16)/2)])+'"></audio>'+audioFallback(AUDIO[h.level*2+Math.floor((j-16)/2)])+'</details>';
        out+='<details class="error-item"><summary><span class="error-item-meta">'+L[h.level]+' · '+esc(tr('formLabel'))+' '+(h.variant+1)+' · '+esc(tr('attempt'))+' '+h.attempt+' · '+(j+1)+'/20</span><span lang="nl">'+esc(q.t)+'</span></summary><div class="error-body"><p class="error-question" lang="nl">'+esc(q.q)+'</p><div class="answer-comparison"><div class="answer-wrong"><small>'+esc(tr('your'))+'</small><b class="incorrect" lang="nl">× '+esc(q.o[a]??'Ik weet het niet')+'</b></div><div class="answer-right"><small>'+esc(tr('correct'))+'</small><b class="correct" lang="nl">✓ '+esc(q.o[q.k])+'</b></div></div><div class="explain"><b>'+esc(tr('explanation'))+'</b><p>'+esc(reason)+'</p><b>'+esc(tr('ruleLabel'))+'</b><p>'+esc(info.rule[langIndex()])+'</p><b>'+esc(tr('exampleLabel'))+'</b>'+info.examples.map(x=>'<p class="practice-example" lang="nl">'+esc(x)+'</p>').join('')+'</div>'+(skill===1?choiceReview(q):'')+extraSource+studySuggestion(studyFromTest(h,j),reportKey(h.level,h.variant,j)+'-'+h.attempt)+feedbackMarkup(h,j)+'</div></details>';
      }
      out+='</div></div>';
    }out+='</section>';
  });
  return out+'</section>';
}
function resultPage(){
  const {hist,latest,best,assessed,label,sums}=resultData();
  const retryUsed=hist.some(h=>h.attempt===2);
  const resultHero=singleLevel===null?`<section class="result-hero"><div class="result-badge ${best>=0?'badge-assessed':'badge-neutral'}">${best>=0?label:assessed?'&lt;A1':'—'}</div><div><p class="eyebrow">${esc(tr('estimated'))}</p><h2>${esc(label)}</h2><p>${esc(assessed?tr('levelDetails')[best+1]:tr('incomplete'))}</p></div></section>`:`<section class="result-hero"><div class="result-badge ${best>=0?'badge-assessed':'badge-neutral'}">${L[singleLevel]}</div><div><p class="eyebrow">${esc(ui().scope)} ${L[singleLevel]}</p><h2>${esc(label)}</h2><p>${esc(ui().limit)}</p><div class="actions no-print">${assessed&&best>=0&&singleLevel<3?'<a class="link-button primary" href="'+singlePath(singleLevel+1)+'">'+esc(ui().next)+'</a>':assessed&&best<0&&singleLevel>0?'<a class="link-button" href="'+singlePath(singleLevel-1)+'">'+esc(ui().lower)+'</a>':''}<a class="link-button" href="${mainPath()}">${esc(ui().back)}</a></div></div></section>`;
  let out=`<div class="stack">${printHeading()}${resultHero}
  ${state.reason==='time'?'<p class="notice warn">'+esc(tr('timeUp'))+'</p>':''}<p class="notice">${esc(tr('disclaimer'))}${retryUsed?' '+esc(tr('attemptFull')):''}</p>
  <div class="analytics-result no-print" id="analytics-result">${analyticsResult()}</div>${studySummary(sums)}${studyNextStep(hist)}${priorityTopics(latest)}<section class="panel stack"><h2>${esc(tr('summary'))}</h2>`;
  for(let i=0;i<4;i++){if(singleLevel!==null&&i!==singleLevel)continue;const rows=hist.filter(h=>h.level===i);out+='<div class="level-report"><div class="section-head"><h3>'+L[i]+'</h3><span class="tag">'+esc(rows.length?(passedLevels().has(i)?tr('completed'):rows.at(-1).complete?tr('failed'):tr('partial')):tr('pending'))+'</span></div>';
    for(const h of rows){const s=stats(i,h.answers,h.complete,h.variant);out+='<div class="bar-header"><span>'+esc(tr('attempt'))+' '+h.attempt+(h.complete?'':' · '+esc(tr('partial')))+'</span><b>'+s.correct+'/'+s.total+' · '+pct(s.correct,s.total)+'%</b></div>'+scoreBar(s.correct,s.total,L[i]+' '+tr('attempt')+' '+h.attempt)}
    out+='</div>';
  }
  out+=`</section><section class="panel stack"><h2>${esc(tr('competencies'))}</h2><p class="hint">${esc(tr('chartNote'))}</p><div class="chart-grid">${sums.map((s,i)=>'<article class="chart-card score-'+scoreTone(s.correct,s.total)+'">'+chartLabel(i)+'<strong>'+(s.total?pct(s.correct,s.total)+'%':'—')+'</strong>'+scoreBar(s.correct,s.total,tr('skills')[i])+'<small>'+ (s.total?s.correct+'/'+s.total+' '+esc(tr('trueScore')):esc(tr('noData')))+'</small></article>').join('')}</div>`;
  // Show each assessed level's four competency scores with fixed denominators for complete attempts.
  for(const [i,h] of latest){let z=stats(i,h.answers,h.complete,h.variant);out+='<div class="level-report"><h3>'+L[i]+'</h3>'+z.sections.map((s,j)=>'<div class="score-line"><span>'+esc(tr('skills')[j])+'</span>'+scoreBar(s.correct,s.total,tr('skills')[j])+'<span>'+(s.total?s.correct+'/'+s.total:'—')+'</span></div>').join('')+'</div>'}
  out+='</section>'+errorReview(hist)+'<section class="panel stack"><h2>'+esc(tr('recommendations'))+'</h2><p>'+esc(tr('practiceLevel'))+': <b>'+L[singleLevel===null?Math.min(best+1,3):Math.min(singleLevel+(best>=0?1:0),3)]+'</b></p><div class="recommend">';
  const weak=sums.map((s,i)=>({...s,i})).filter(s=>s.total&&s.correct<s.total).sort((a,b)=>a.correct/a.total-b.correct/b.total);
  if(weak.length){weak.forEach((s,k)=>{const topics=new Set();latest.forEach(h=>bank(h.level,h.variant).forEach((q,j)=>{if(group(j)===s.i&&h.answers[j]!==null&&h.answers[j]!==q.k)topics.add(q.t)}));out+='<div class="notice"><b>'+esc(tr('skills')[s.i])+(k===0?' · '+esc(tr('focus')):'')+'</b><p>'+esc(tr('recommendSkills')[s.i])+'</p><small lang="nl">'+esc([...topics].join(' · '))+'</small></div>'})}
  else if(hist.length)out+='<p>'+esc(tr('strong'))+'</p>';
  out+='<p>'+esc(tr('practiceUnassessed'))+'</p></div></section>'+studyPlan(topicBreakdown(latest).slice(0,3).map(t=>familyName(t.family)),sums.some(s=>s.total),assessed)+studyBatchSection(hist)+'<section class="panel stack no-print"><div class="result-tools">'+button(tr('pdf'),'pdf','primary')+button(tr('share'),'share')+button(tr('copyResult'),'copyResult')+button(tr('restart'),'start')+'</div><p class="hint">'+esc(tr('pdfHint'))+'</p><a href="https://t.me/nederlandseles">Nederlandse Les — Telegram</a></section></div>';
  return out;
}
function shareText(){
  const {label,sums}=resultData();
  return tr('reportTitle')+'\n'+(singleLevel===null?tr('estimated'):ui().scope+' '+L[singleLevel])+': '+label+'\n'+sums.filter(s=>s.total).map(s=>{const i=sums.indexOf(s);return tr('skills')[i]+': '+pct(s.correct,s.total)+'% ('+s.correct+'/'+s.total+')'}).join('\n')+'\n'+tr('disclaimer')+'\n'+siteURL(lang);
}
async function share(){
  const text=shareText();
  try{if(navigator.share){await navigator.share({title:tr('reportTitle'),text});return}}catch(e){if(e.name==='AbortError')return}
  await copyResult();
}
async function copyResult(){
  const text=shareText();
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);notify(tr('copied'));return}}catch{}
  prompt(tr('shareFallback'),text);
}
let printedDetails=[];
function openPrint(){printedDetails=[...document.querySelectorAll('details.error-item:not([open])')];printedDetails.forEach(d=>d.open=true)}
function closePrint(){printedDetails.forEach(d=>d.open=false);printedDetails=[]}
function pdf(){openPrint();window.print()}
function syncAudioControl(a){
  const b=document.getElementById('play-audio');if(!b||!a||a!==document.querySelector('audio'))return;
  b.textContent=(a.paused?'▶ ':'Ⅱ ')+tr(a.paused?'audioPlay':'audioPause');
}
function toggleAudio(){
  const a=document.querySelector('audio');if(!a)return;
  if(!a.paused){a.pause();syncAudioControl(a);return}
  try{a.play().catch(()=>{if(a!==document.querySelector('audio'))return;const e=document.getElementById('audio-error');if(e)e.hidden=false;syncAudioControl(a)})}
  catch{const e=document.getElementById('audio-error');if(e)e.hidden=false;syncAudioControl(a)}
}
function bindAudio(){
  if(view!=='test')return;
  const a=document.querySelector('audio');if(!a)return;
  a.addEventListener('error',()=>{if(a===document.querySelector('audio'))document.getElementById('audio-error').hidden=false});
  a.addEventListener('canplay',()=>{if(a===document.querySelector('audio'))document.getElementById('audio-error').hidden=true});
  for(const event of ['play','pause','ended','error'])a.addEventListener(event,()=>syncAudioControl(a));
  syncAudioControl(a);
}
let reportMotionObserver;
function bindReportMotion(){
  reportMotionObserver?.disconnect();
  reportMotionObserver=null;
  if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
  const bars=document.querySelectorAll('.report-bar:not(.score-empty),.priority-score .bar');
  if(!bars.length)return;
  if(typeof window.IntersectionObserver!=='function')return;
  reportMotionObserver=new window.IntersectionObserver((entries,observer)=>{
    for(const entry of entries)if(entry.isIntersecting){
      entry.target.classList.add('bar-arrived');
      observer.unobserve(entry.target);
    }
  },{threshold:.15});
  bars.forEach(b=>reportMotionObserver.observe(b));
}
let navSizeObserver;
function bindQuestionNav(){
  navSizeObserver?.disconnect();navSizeObserver=null;
  const root=document.documentElement;
  root.style?.removeProperty('--question-nav-height');
  if(view!=='test')return;
  const nav=document.querySelector('.question-nav');if(!nav||!root.style)return;
  const update=()=>{
    if(!nav.isConnected)return;
    const h=Math.ceil(nav.getBoundingClientRect().height);
    if(h>0&&root.style.getPropertyValue('--question-nav-height')!==h+'px')root.style.setProperty('--question-nav-height',h+'px');
  };
  update();
  if(typeof window.ResizeObserver==='function'){navSizeObserver=new window.ResizeObserver(update);navSizeObserver.observe(nav)}
}
function render(scroll){
  document.documentElement.lang=lang;if(document.documentElement.dataset)document.documentElement.dataset.view=view;const label=document.getElementById('lang-label');if(label)label.textContent=tr('language');document.title=(view==='dictionary'?tr('studyDictionary'):view==='practice'?tr('studyPractice'):view==='videos'?(videoLesson()?.title||tr('videoLibrary')):singleLevel!==null?ui().single+' '+L[singleLevel]:SEARCH_PAGES[lang][0])+' | Nederlandse Les';langEl.value=lang;langEl.setAttribute('aria-label',tr('language'));
  const languageGroup=document.getElementById('desktop-languages');if(languageGroup)languageGroup.setAttribute('aria-label',tr('language'));
  document.querySelectorAll('button[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
  const about=document.getElementById('about-link'), footerAbout=document.getElementById('footer-about');
  for(const a of [about,footerAbout]){if(a){a.textContent=tr('aboutNav');a.setAttribute('href',localizedPath(lang,true))}}
  if(about)about.hidden=view==='test'||view==='retry';
  if(footerAbout)footerAbout.hidden=view==='test'||view==='retry';
  for(const [id,kind,index] of [['footer-dictionary','dictionary',1],['footer-practice','practice',2]]){
    const a=document.getElementById(id);if(a){a.href=localizedPath(lang)+kind+'/';a.textContent=SEARCH_PAGES[lang][index];a.hidden=view==='test'||view==='retry'}
  }
  const videoFooter=document.getElementById('footer-videos');if(videoFooter){videoFooter.href=localizedPath(lang)+'videos/';videoFooter.textContent=tr('videoLibrary');videoFooter.hidden=view==='test'||view==='retry'}
  try{app.innerHTML=view==='home'?home():view==='test'?test():view==='retry'?retryPage():view==='demo'?demoPage():view==='dictionary'?dictionaryPage():view==='practice'?studyPracticePage():view==='videos'?videoPage():resultPage();bindAudio();updateClock();updateExpandToggle();bindReportMotion();bindQuestionNav();if(typeof NLStudyAnalytics!=='undefined'){NLStudyAnalytics.consentUI();NLStudyAnalytics.view(view,view==='videos'?videoActive:'')}
    if(scroll){window.scrollTo(0,0);app.focus({preventScroll:true})}
  }catch(e){console.error(e);app.innerHTML='<section class="panel stack" role="alert"><p>'+esc(tr('technical'))+'</p><button data-action="refresh">↻</button></section>'}
}
const actions={videoLibrary:showVideoLibrary,videoPreview:()=>showVideoLesson('preview'),videoResetFilters:()=>{videoFilters={...VIDEO_FILTERS};render(false)},studyDictionary:showDictionary,studyManual:()=>beginStudyEdit(),studyCancel:()=>{studyDraft=null;render(false)},studyBack:leaveDictionary,studyOpenResult:()=>{studyDraft=null;studyReturn='result';if(state?.screen==='result'){changeView('result');syncLocaleUrl()}},studyPractice:showStudyPractice,studyDuePractice:startStudyDuePractice,studyExport:downloadStudyCSV,studyBackDictionary:backFromPractice,studyShowAnswer:revealFlashcard,studyReveal:()=>revealStudyAnswer(document.getElementById('study-answer')?.value??'',true),studyNext:()=>nextStudyCard('difficult'),studyConfident:()=>nextStudyCard('confident'),studyDifficult:()=>nextStudyCard('difficult'),studyRepeat:repeatStudyRound,studyPlanJump:()=>document.getElementById('study-plan')?.scrollIntoView(),toggleAudio,toggleErrors,demo:showDemo,reviewAll:()=>document.getElementById("error-review")?.scrollIntoView(),copyResult,sendAnalytics,start,resume,pause,previous,next,retry,end:()=>finishTest('stopped'),pdf,share,refresh:()=>location.reload(),
  replay:()=>{const a=document.querySelector('audio');if(a){try{a.currentTime=0;a.play().catch(()=>{document.getElementById('audio-error').hidden=false})}catch{document.getElementById('audio-error').hidden=false}}},
  reloadAudio:()=>{const a=document.querySelector('audio');if(a){document.getElementById('audio-error').hidden=true;a.load();a.play().catch(()=>{document.getElementById('audio-error').hidden=false})}}
};
document.getElementById('toast')?.addEventListener('click',e=>{const b=e.target.closest('button[data-toast-study]');if(!b)return;clearTimeout(toastTimer);document.getElementById('toast').hidden=true;if(b.dataset.toastStudy==='practice')openStudySelection(studyToastIds);else showDictionary()});
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(videoEventClick(b))return;if(b.dataset.studyCard!==undefined)saveStudyCard(b.dataset.studyCard);else if(b.dataset.studyBatchAction!==undefined)saveStudyBatch(b.dataset.studyBatchAction);else if(b.dataset.studyEdit!==undefined&&view==='dictionary')beginStudyEdit(b.dataset.studyEdit);else if(b.dataset.studyDelete!==undefined&&view==='dictionary')removeStudyEntry(b.dataset.studyDelete);else if(b.dataset.studyTopic!==undefined&&view==='dictionary')showStudyPractice(b.dataset.studyTopic);else if(b.dataset.studyMode!==undefined&&view==='practice')changeStudyMode(b.dataset.studyMode);else if(b.dataset.studyChoice!==undefined&&view==='practice')selectStudyChoice(Number(b.dataset.studyChoice));else if(b.dataset.studyDirection!==undefined&&view==='practice')beginStudyRound(b.dataset.studyDirection);else if(b.dataset.feedback!==undefined)sendFeedback(b);else if(b.dataset.goto!==undefined){if(window.matchMedia?.('(max-width: 850px)').matches)mapOpen=false;goto(+b.dataset.goto)}else if(actions[b.dataset.action])actions[b.dataset.action]()});
// Native disclosure keeps keyboard controls and focus; dismiss it without disturbing answers.
document.addEventListener('click',e=>{const menu=document.querySelector('#test-menu[open]');if(menu&&!menu.contains(e.target))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const menu=document.querySelector('#test-menu[open]');if(menu){menu.open=false;menu.querySelector('summary')?.focus();e.preventDefault()}}});
app.addEventListener('submit',e=>{
  if(e.target.id==='study-form'&&view==='dictionary'){e.preventDefault();readStudyDraft(e.target);submitStudyDraft()}
  else if(e.target.id==='study-answer-form'&&view==='practice'){e.preventDefault();revealStudyAnswer(e.target.elements.namedItem('answer')?.value??'')}
});
app.addEventListener('input',e=>{
  if(view==='videos'&&e.target.matches('textarea,input[data-video-name]')&&videoEventInput(e.target))return;
  if(view==='dictionary'&&e.target.id==='study-search'){studyQuery=e.target.value;const list=document.getElementById('study-entries');if(list)list.innerHTML=studyEntriesMarkup()}
  else if(view==='dictionary'&&studyDraft&&e.target.form?.id==='study-form'&&e.target.name!=='meaningLang')readStudyDraft(e.target.form);
  else if(view==='practice'&&studyRound&&e.target.id==='study-answer')studyRound.typed=e.target.value;
});
app.addEventListener('change',e=>{const a=e.target;if(view==='videos'&&a.dataset.videoFilter!==undefined){videoFilterChanged(a);return}if(view==='videos'&&a.matches('input')&&videoEventInput(a))return;if(view==='result'&&a.dataset.studyBatchKey!==undefined){changeStudyBatchSelection(a.dataset.studyBatchKey,a.checked);return}if(view==='dictionary'&&a.id==='study-source-filter'){if(!['all','test','manual','demo','video'].includes(a.value))return;studySourceFilter=a.value;const list=document.getElementById('study-entries');if(list)list.innerHTML=studyEntriesMarkup();return}if(view==='practice'&&a.id==='study-practice-topic'&&!studyRound){changeStudyPracticeTopic(a.value);return}if(view==='dictionary'&&studyDraft&&a.form?.id==='study-form'){if(a.name==='meaningLang')changeStudyMeaningLanguage(a);else readStudyDraft(a.form)}if(a.id==='error-filter'){filterErrors(a.value)}else if(a.matches('input[data-analytics-consent]'))analyticsPreference=a.checked;else if(a.matches('input[data-question]'))choose(+a.dataset.question,+a.value)});
langEl.addEventListener('change',()=>setLanguage(langEl.value));
document.querySelectorAll('button[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
app.addEventListener('toggle',e=>{const target=e.target;if(target.id==='question-map-panel'&&target.isConnected)mapOpen=target.open;else if(target.classList?.contains('error-item'))updateExpandToggle()},true);
const compactLayout=window.matchMedia?.('(max-width: 850px)');
compactLayout?.addEventListener?.('change',e=>{
  if(view!=='test')return;
  const map=document.getElementById('question-map-panel');if(map){map.open=!e.matches;mapOpen=map.open}
  const menu=document.getElementById('test-menu');if(menu)menu.open=false;
});
document.getElementById('home-link').addEventListener('click',e=>{e.preventDefault();pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){accountTime();tickAt=null;save()}else if(view==='test'){tickAt=Date.now()}else studyRefreshDay()});
window.addEventListener('pagehide',()=>{accountTime();tickAt=null;save()});
window.addEventListener('pageshow',()=>{if(view==='test'&&!document.hidden)tickAt=Date.now()});
window.addEventListener('beforeprint',()=>{if(!printedDetails.length)openPrint()});
window.addEventListener('afterprint',closePrint);
window.addEventListener('error',e=>{if(e.error){console.error(e.error);notify(tr('technical'));save()}});
const lazyLoaded=new Set(),lazyJobs=new Map();
function lazyScript(src){
 if(lazyLoaded.has(src))return Promise.resolve();
 if(lazyJobs.has(src))return lazyJobs.get(src);
 const job=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=src;script.async=false;script.onload=()=>{lazyLoaded.add(src);resolve()};script.onerror=()=>{script.remove();reject(new Error(src))};document.head.append(script)});
 lazyJobs.set(src,job);job.catch(()=>lazyJobs.delete(src));return job;
}
let vocabJob=null,videoJob=null;
function vocabularyReady(){return typeof smartWords!=='undefined'&&(typeof document.createElement!=='function'||lazyLoaded.has('vocabulary-a1-b1-007.js?v=1'))}
function loadVocabulary(){if(vocabularyReady())return Promise.resolve();if(vocabJob)return vocabJob;vocabJob=(async()=>{if(typeof smartWords==='undefined')await lazyScript('study-lexicon.js?v=1');for(let i=1;i<=7;i++)await lazyScript('vocabulary-a1-b1-'+String(i).padStart(3,'0')+'.js?v=1')})();vocabJob.catch(()=>{vocabJob=null});return vocabJob}
function videoReady(){return typeof VIDEO_LESSONS!=='undefined'}
function loadVideos(){if(videoReady())return Promise.resolve();if(videoJob)return videoJob;videoJob=lazyScript('video-lessons-data.js?v=15').then(()=>videoLoad());videoJob.catch(()=>{videoJob=null});return videoJob}
function loadTool(promise,callback){promise.then(callback).catch(()=>notify(tr('technical')))}
load();setupVocabulary();if(videoReady())videoLoad();
const initialRoute=new URLSearchParams(typeof location.search==='string'?location.search:'');if(document.body?.dataset.routeVideo&&!initialRoute.has('videos'))initialRoute.set('videos',document.body.dataset.routeVideo);
function boot(){
 if(initialRoute?.has('videos')){view='videos';const id=initialRoute.get('videos');videoActive=id==='preview'||videoCatalog().some(x=>x.id===id)?id:''}
 else if(initialRoute?.get('demo')==='1')view='demo';
 else if(initialRoute?.get('dictionary')==='1'){view='dictionary';studyReturn=state?.screen==='result'?'result':'home'}
 else if(initialRoute?.get('practice')==='1'){view='practice';studyReturn=state?.screen==='result'?'result':'home'}
 render(false);
}
if(initialRoute?.has('videos')&&!videoReady())loadVideos().then(boot).catch(()=>{render(false);notify(tr('technical'))});
else if((initialRoute?.get('dictionary')==='1'||initialRoute?.get('practice')==='1')&&!vocabularyReady())loadVocabulary().then(boot).catch(()=>{render(false);notify(tr('technical'))});
else boot();
setInterval(tick,1000);setInterval(studyRefreshDay,60000);
