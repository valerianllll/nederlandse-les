'use strict';
(()=>{
const cfg=NL_ANALYTICS_CONFIG,by=id=>document.getElementById(id);
const loginPanel=by('login-panel'),dashboard=by('dashboard'),loginStatus=by('login-status'),dataStatus=by('data-status');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='nl-admin-session-v1';
let session=null,rows=[],feedbackRows=[],videoRows=[],loaded=false,requestSeq=0,currentRange='all',dateFrom='',dateTo='',loading=false,search='',order='errors';
const fmt=n=>n===null||n===undefined||!Number.isFinite(n)?'—':new Intl.NumberFormat('ru-RU',{maximumFractionDigits:1}).format(n);
const fmtPct=n=>n===null||n===undefined?'—':fmt(n)+'%';
const fmtTime=n=>n===null?'—':Math.floor(n/60)+' мин '+Math.round(n%60)+' с';
const num=n=>Number.isFinite(n)?Math.max(0,Math.min(100,n)):0;
function status(el,msg,warn=false){el.hidden=!msg;el.textContent=msg;el.classList.toggle('warn',warn);}
function storeSession(s){session=s;try{if(s)sessionStorage.setItem(KEY,JSON.stringify(s));else sessionStorage.removeItem(KEY)}catch{}}
function readSession(){try{const s=JSON.parse(sessionStorage.getItem(KEY)||'null');if(s&&typeof s.access_token==='string'&&typeof s.refresh_token==='string')session=s}catch{}}
function normalizeAuth(r){return {access_token:r.access_token,refresh_token:r.refresh_token,expires_at:r.expires_at||Math.floor(Date.now()/1000)+(r.expires_in||3600)}}
function configured(){return cfg.url.startsWith('https://')&&cfg.key.startsWith('sb_publishable_')}
async function api(path,{method='GET',body,token}={}){
  const headers={apikey:cfg.key,'Content-Type':'application/json'};if(token)headers.Authorization='Bearer '+token;
  const r=await fetch(cfg.url+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',referrerPolicy:'no-referrer'});
  let v;try{v=await r.json()}catch{v=null}
  if(!r.ok){const e=Error(v?.msg||v?.message||v?.error_description||('HTTP '+r.status));e.status=r.status;throw e}
  return v;
}
async function ensureToken(){if(!session)throw Error('Необходимо войти');
  if(session.expires_at<Date.now()/1000+45){const r=await api('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:session.refresh_token}});storeSession(normalizeAuth(r));}
  return session.access_token;
}
async function access(){const token=await ensureToken();return await api('/rest/v1/rpc/nl_analytics_access',{method:'POST',token,body:{}})===true}
function showLogin(msg=''){activityRows=[];activityOK=false;trafficPages=new Map();trafficOK=false;for(const id of studyPanels)by(id).innerHTML='';selectTab('overview');requestSeq++;loading=false;loaded=false;rows=[];feedbackRows=[];videoRows=[];by('video-review-data').innerHTML='';by('video-review-count').textContent='0';by('feedback-data').innerHTML='';by('feedback-count').textContent='0';by('traffic-data').innerHTML='';by('flow-data').innerHTML='';dashboard.hidden=true;by('overview').innerHTML='';by('details-data').innerHTML='';by('logout').hidden=true;loginPanel.hidden=false;status(loginStatus,msg,!!msg)}
function showDashboard(){loginPanel.hidden=true;dashboard.hidden=false;by('logout').hidden=false;by('login-password').value='';status(loginStatus,'')}
async function openDashboard(){if(await access()){showDashboard();await load()}else{storeSession(null);showLogin('У этого аккаунта нет доступа к аналитике. Войди с разрешённым email.');}}
async function signIn(e){e?.preventDefault();if(!configured()){status(loginStatus,'База данных ещё не подключена.',true);return}
  const email=by('login-email').value.trim(),password=by('login-password').value;
  if(!email||!password){status(loginStatus,'Укажи email и пароль.',true);return}
  by('login-submit').disabled=true;by('signup').disabled=true;status(loginStatus,'Проверяем доступ…');
  try{const r=await api('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});storeSession(normalizeAuth(r));await openDashboard()}
  catch(e){storeSession(null);showLogin(e.status===400||e.status===401?'Не удалось войти. Проверь email, пароль и подтверждение почты.':'Вход временно недоступен. Попробуй позже.')}
  finally{by('login-submit').disabled=false;by('signup').disabled=false;}
}
async function signUp(){
  if(!configured())return status(loginStatus,'База данных ещё не подключена.',true);
  const email=by('login-email').value.trim(),password=by('login-password').value;
  if(!by('login-form').reportValidity()||password.length<10)return status(loginStatus,'Укажи email и пароль не короче 10 символов.',true);
  if(!confirm('Создать учётную запись администратора с указанным email? Пароль сохранится только в службе входа.'))return;
  by('signup').disabled=true;by('login-submit').disabled=true;status(loginStatus,'Создаём учётную запись…');
  try{
    const r=await api('/auth/v1/signup',{method:'POST',body:{email,password}});
    if(r?.access_token){storeSession(normalizeAuth(r));await openDashboard()}
    else {by('login-password').value='';status(loginStatus,'Проверь письмо от Supabase и подтверди email. Затем вернись сюда и войди с созданным паролем.')}
  }catch(e){status(loginStatus,'Не удалось создать аккаунт. Проверь почту или войди, если аккаунт уже создан. Если письмо не приходит, потребуется добавить пользователя в Supabase.',true)}
  finally{by('signup').disabled=false;by('login-submit').disabled=false}
}
async function logout(){const s=session;try{if(s?.access_token)await api('/auth/v1/logout',{method:'POST',token:s.access_token})}catch{}finally{storeSession(null);showLogin('');}}
function filters(){return {level:by('filter-level').value,variant:by('filter-variant').value,attempt:by('filter-attempt').value}}
function metric(label,value,detail=''){return '<article class="stat-card"><span class="label">'+esc(label)+'</span><strong class="value">'+esc(value)+'</strong>'+(detail?'<small>'+esc(detail)+'</small>':'')+'</article>'}
function bar(label,v,display,error=false){return '<div class="chart-row"><span>'+esc(label)+'</span><div class="chart-track" role="img" aria-label="'+esc(label+': '+display)+'"><i '+(error?'class="err"':'')+' style="width:'+num(v)+'%"></i></div><span class="chart-value">'+esc(display)+'</span></div>'}
function empty(text){return '<div class="analytics-empty">'+esc(text)+'</div>'}
function allModel(){return NLAnalyticsModel.aggregate(rows)}
function renderOverview(){
  const m=allModel(),n=m.counts.runs;
  let html='<div class="metrics-grid">'+metric('Получено результатов',fmt(n),'Прохождения, не уникальные люди')+metric('Средний уровень',m.averageLevel||'—',m.average===null?'Пока нет завершённых уровней':'Шкала 0–4: '+fmt(m.average))+metric('Самый частый уровень',m.modes.join(' / ')||'—',m.median?'Медианный уровень: '+m.median:'')+metric('Среднее время',fmtTime(m.averageSeconds),'Активное время теста')+'</div>';
  if(!n) html+=empty('Пока нет присланных результатов. Они появятся после прохождения теста учащимися, которые разрешили отправить статистику.');
  else{
    html+='<div class="analytics-grid"><section class="panel stack"><h2>Распределение уровней</h2><p class="hint">Уровни определяются по завершённым успешным попыткам.</p><div class="charts">'+m.distribution.map((v,i)=>bar(NLAnalyticsModel.levels[i],100*v/n,v+' · '+fmtPct(100*v/n))).join('')+'</div></section><section class="panel stack"><h2>Компетенции</h2><p class="hint">Доля верных среди всех отвеченных заданий.</p><div class="charts">'+m.competencies.map(s=>bar(s.label,s.accuracy,fmtPct(s.accuracy))).join('')+'</div><div class="analytics-note">Верных ответов: '+fmt(m.correct)+' / '+fmt(m.total)+' ('+fmtPct(m.overallAccuracy)+'). Пройдено до решения системы: '+fmt(m.counts.finished)+'. Выход вручную: '+fmt(m.reasons.stopped)+'. Истекло время: '+fmt(m.reasons.time)+'. Повторных попыток: '+fmt(m.counts.retries)+' прохождений.</div></section></div>';
  }
  by('overview').innerHTML=html;
}
function sortErrors(a,b){return order==='rate'?(b.errorRate??-1)-(a.errorRate??-1)||b.total-a.total:b.errors-a.errors||b.total-a.total;}
function questionRows(m){return m.items.filter(x=>!search||[x.question,x.topic,L[x.level],String(x.variant+1),String(x.index+1)].some(v=>String(v).toLowerCase().includes(search.toLowerCase()))).sort(sortErrors)}
function renderDetails(){
  const old=by('question-search');if(old)search=old.value;
  const m=NLAnalyticsModel.aggregate(rows,filters());
  const topicRows=m.topics.filter(x=>x.errors>0).sort(sortErrors);
  const variantRows=m.variants.filter(v=>filters().variant==='all'||v.variant===Number(filters().variant));
  const top=m.topics.filter(x=>x.errors>0).sort(sortErrors).slice(0,5);
  let html='<div class="analytics-grid"><section class="stack"><h3>Темы с наибольшим числом ошибок</h3>'+(top.length?'<div class="charts">'+top.map(t=>bar(L[t.level]+' · '+t.label,t.errorRate,fmtPct(t.errorRate),true)).join('')+'</div>':empty('Недостаточно данных об ошибках.'))+'</section><section class="stack"><h3>Точность по вариантам</h3>'+variantRows.map(v=>bar('Вариант '+(v.variant+1),v.accuracy,fmtPct(v.accuracy))).join('')+'<p class="hint">Сравнение ориентировочное: учитывай объём выборки и уровни.</p></section></div>';
  html+='<h3>Сравнение вариантов</h3><div class="table-wrap"><table class="analytics-table"><thead><tr><th>Вариант</th><th class="num">Попыток</th><th class="num">Ответов</th><th class="num">Верно</th><th class="num">Успешные уровни</th></tr></thead><tbody>'+variantRows.map(v=>'<tr><td>Вариант '+(v.variant+1)+'</td><td class="num">'+v.attempts+'</td><td class="num">'+v.total+'</td><td class="num">'+fmtPct(v.accuracy)+'</td><td class="num">'+fmtPct(v.passRate)+' <span class="small-detail">('+v.passed+'/'+v.completed+')</span></td></tr>').join('')+'</tbody></table></div>';
  html+='<h3>Темы</h3>'+(topicRows.length?'<div class="table-wrap question-table"><table class="analytics-table"><thead><tr><th>Тема</th><th class="num">Ответов</th><th class="num">Ошибок</th><th class="num">% ошибок</th></tr></thead><tbody>'+topicRows.map(t=>'<tr><td><strong>'+esc(t.label)+'</strong><div class="small-detail">'+L[t.level]+' · '+esc(NLAnalyticsModel.skills[t.skill])+'</div></td><td class="num">'+t.total+'</td><td class="num">'+t.errors+'</td><td class="num strong-error">'+fmtPct(t.errorRate)+'</td></tr>').join('')+'</tbody></table></div>':empty('Ошибки пока не зарегистрированы.'));
  html+='<div class="analytics-subtitle"><div><h3>Банк заданий</h3><p class="hint">Поиск по тексту, теме, уровню или номеру задания.</p></div><input id="question-search" aria-label="Поиск заданий" placeholder="Найти задание" value="'+esc(search)+'"><select id="sort-errors" aria-label="Сортировка"><option value="errors" '+(order==='errors'?'selected':'')+'>По числу ошибок</option><option value="rate" '+(order==='rate'?'selected':'')+'>По доле ошибок</option></select></div><div id="question-data"></div>';
  by('details-data').innerHTML=html;
  by('question-search').addEventListener('input',e=>{search=e.target.value;renderQuestions()});
  by('sort-errors').addEventListener('change',e=>{order=e.target.value;renderQuestions()});renderQuestions();
}
function renderQuestions(){const m=NLAnalyticsModel.aggregate(rows,filters()),items=questionRows(m);
  by('question-data').innerHTML='<p class="hint">'+items.length+' заданий · «не знаю» считается ошибкой, пропуски не учитываются</p><div class="table-wrap question-table"><table class="analytics-table"><thead><tr><th>Вопрос</th><th class="num">Ответов</th><th class="num">Верно</th><th class="num">Ошибок</th><th class="num">% ошибок</th></tr></thead><tbody>'+items.map(x=>'<tr><td><strong>'+esc(x.question)+'</strong><div class="small-detail">'+L[x.level]+' · Вариант '+(x.variant+1)+' · №'+(x.index+1)+' · '+esc(x.topic)+'</div></td><td class="num">'+x.total+'</td><td class="num">'+x.correct+'</td><td class="num">'+x.errors+'</td><td class="num '+(!x.total?'muted':x.errors?'strong-error':'')+'">'+fmtPct(x.errorRate)+'</td></tr>').join('')+'</tbody></table></div>';
}
const feedbackReasons=['Непонятная формулировка','Несколько возможных правильных ответов','Сомнение в правильном ответе','Непонятное объяснение','Ошибка перевода','Проблема с текстом или аудио','Другое'];
const languageNames={nl:'NL',ru:'RU',uk:'UA',en:'EN'};
function renderFeedback(){
  by('feedback-count').textContent=String(feedbackRows.length);
  if(!feedbackRows.length){by('feedback-data').innerHTML=empty('Пока нет сообщений о заданиях за выбранный период.');return;}
  const grouped=new Map();
  for(const r of feedbackRows){
    const key=r.level+':'+r.variant+':'+r.question_index;
    if(!grouped.has(key)){grouped.set(key,{level:r.level,variant:r.variant,j:r.question_index,rows:[]})}
    grouped.get(key).rows.push(r);
  }
  by('feedback-data').innerHTML='<div class="feedback-admin-list">'+[...grouped.values()].sort((a,b)=>b.rows.length-a.rows.length||String(b.rows[0].submitted_at).localeCompare(String(a.rows[0].submitted_at))).map(g=>{
    const q=bank(g.level,g.variant)[g.j],reasons=new Map();
    for(const r of g.rows){const key=r.reason+':'+r.language;reasons.set(key,(reasons.get(key)||0)+1)}
    return '<details class="feedback-admin-item"><summary><div><small>'+L[g.level]+' · Вариант '+(g.variant+1)+' · № '+(g.j+1)+' · '+esc(q.t)+'</small><b lang="nl">'+esc(q.q)+'</b></div><span class="tag">'+g.rows.length+'</span></summary><div class="feedback-admin-body"><p><b>Ключ:</b> <span lang="nl">'+esc(q.o[q.k])+'</span></p><p><b>Объяснение:</b> '+esc(explanationFor(g.level,g.j,g.variant)[1])+'</p><p><b>Правило или стратегия:</b> '+esc(learningFor(g.level,g.j).rule[1])+'</p><div class="report-reasons">'+[...reasons].sort((a,b)=>b[1]-a[1]).map(([key,n])=>{const [r,lang]=key.split(':');return '<div><span>'+esc(feedbackReasons[Number(r)])+' · '+esc(languageNames[lang]??lang)+'</span><b>'+n+'</b></div>'}).join('')+'</div><small>Последнее сообщение: '+esc(new Date(g.rows[0].submitted_at).toLocaleString('ru-RU'))+'</small></div></details>';
  }).join('')+'</div>';
}
async function loadFeedback(token,lo,hi,seq){
  status(by('feedback-status'),'Загружаем сообщения…');let collected=[],offset=0;
  try{
    const params=new URLSearchParams({select:'submitted_at,level,variant,question_index,reason,language',order:'submitted_at.desc,report_id.desc',limit:'500'});
    if(lo)params.append('submitted_at','gte.'+lo);params.append('submitted_at','lt.'+hi);
    for(;;){params.set('offset',String(offset));const page=await api('/rest/v1/nl_question_feedback?'+params.toString(),{token});if(seq!==requestSeq)return;if(!Array.isArray(page))throw Error('Invalid response');collected.push(...page);if(page.length<500)break;offset+=page.length;}
    if(seq!==requestSeq)return;feedbackRows=collected;renderFeedback();status(by('feedback-status'),'');
  }catch(e){if(seq!==requestSeq)return;status(by('feedback-status'),'Не удалось загрузить сообщения. Нажми «Обновить», чтобы повторить.',true)}
}
const videoSectionNames={background:'Контекст',listening:'Аудирование',vocabulary:'Лексика',grammar:'Грамматика',sentences:'Составление предложений',discussion:'Обсуждение'};
function renderVideoReviews(){
 const filter=by('video-review-filter').value,list=videoRows.filter(r=>filter==='all'||(filter==='reviewed'?!!r.reviewed_at:!r.reviewed_at));
 by('video-review-count').textContent=String(videoRows.length);const target=by('video-review-data');
 if(!list.length){target.innerHTML=empty('Пока нет работ по выбранному фильтру.');return}
 target.innerHTML='<div class="feedback-admin-list">'+list.map(r=>{
 const answers=Array.isArray(r.answers)?r.answers.filter(a=>a&&typeof a==='object'):[],written=answers.filter(a=>['open','model','input'].includes(a.kind));
 return '<details class="feedback-admin-item"><summary><div><small>'+esc(new Date(r.submitted_at).toLocaleString('ru-RU'))+' · '+esc(r.lesson_title)+'</small><b>'+esc(r.learner_name)+'</b><small>'+answers.length+' ответов · '+written.length+' письменных</small></div><span class="tag">'+(r.reviewed_at?'Проверено':'К проверке')+'</span></summary><div class="feedback-admin-body">'+answers.map(a=>'<article style="border-bottom:1px solid var(--line);padding:10px 0;overflow-wrap:anywhere"><small>'+esc(videoSectionNames[a.section]||a.section)+(a.auto_correct===true?' · Автопроверка: верно':a.auto_correct===false?' · Автопроверка: не совпало':' · Ручная проверка')+'</small><p lang="nl"><b>'+esc(a.prompt)+'</b></p><p style="white-space:pre-wrap" lang="nl">'+esc(a.answer)+'</p></article>').join('')+'<button type="button" class="secondary" data-video-reviewed="'+esc(r.submission_id)+'">'+(r.reviewed_at?'Вернуть к проверке':'Отметить проверенным')+'</button></div></details>';
 }).join('')+'</div>';
}
async function loadVideoReviews(token,lo,hi,seq){
 status(by('video-review-status'),'Загружаем работы…');let collected=[],offset=0;
 try{const params=new URLSearchParams({select:'submission_id,submitted_at,lesson_title,learner_name,language,answers,reviewed_at',order:'submitted_at.desc,submission_id.desc',limit:'100'});if(lo)params.append('submitted_at','gte.'+lo);params.append('submitted_at','lt.'+hi);
 for(;;){params.set('offset',String(offset));const page=await api('/rest/v1/nl_video_submissions?'+params,{token});if(seq!==requestSeq)return;if(!Array.isArray(page))throw Error('Invalid response');collected.push(...page);if(page.length<100)break;offset+=page.length}
 if(seq!==requestSeq)return;videoRows=collected;renderVideoReviews();status(by('video-review-status'),'');
 }catch{if(seq===requestSeq)status(by('video-review-status'),'Не удалось загрузить работы. Нажми «Обновить».',true)}
}
async function markVideoReviewed(id,btn){
 const r=videoRows.find(x=>x.submission_id===id);if(!r)return;btn.disabled=true;const reviewed=r.reviewed_at?null:new Date().toISOString(),seq=requestSeq;
 try{const token=await ensureToken();await api('/rest/v1/nl_video_submissions?submission_id=eq.'+encodeURIComponent(id),{method:'PATCH',token,body:{reviewed_at:reviewed}});if(seq===requestSeq){r.reviewed_at=reviewed;renderVideoReviews()}}
 catch{if(seq===requestSeq)status(by('video-review-status'),'Статус не сохранён. Попробуй ещё раз.',true);btn.disabled=false}
}
async function loadTraffic(token,seq){
  trafficOK=false;trafficPages=new Map();
  const el=by('traffic-status');status(el,'Загрузка посещаемости…');
  try{
    const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Amsterdam',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));const today=parts.year+'-'+parts.month+'-'+parts.day;
    const p=new URLSearchParams({select:'id,day,page,source',order:'id.asc',limit:'500'});
    if(currentRange==='custom'){
      if(dateFrom)p.append('day','gte.'+dateFrom);
      if(dateTo)p.append('day','lte.'+dateTo);
    }else if(currentRange!=='all'){
      const d=new Date(today+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-Number(currentRange)+1);
      p.append('day','gte.'+d.toISOString().slice(0,10));
    }
    const pages=new Map(),sources=new Map(),days=new Map();let total=0,entries=0,last=null;
    for(;;){
      if(last!==null)p.set('id','gt.'+last);
      const data=await api('/rest/v1/nl_page_views?'+p.toString(),{token});
      if(seq!==requestSeq)return;
      if(!Array.isArray(data))throw Error('Invalid traffic response');
      for(const row of data){
        total++;pages.set(row.page,(pages.get(row.page)||0)+1);days.set(row.day,(days.get(row.day)||0)+1);
        if(!['internal','repeat'].includes(row.source)){entries++;sources.set(row.source,(sources.get(row.source)||0)+1);}
      }
      if(data.length<500)break;
      last=data[data.length-1].id;
    }
    trafficPages=pages;trafficOK=true;
    const names={direct:'Прямой / неизвестно',telegram:'Telegram',instagram:'Instagram',facebook:'Facebook',tiktok:'TikTok',search:'Поиск',other:'Другие сайты'};
    const listing=(m,max,limit,label)=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,limit).map(([k,n])=>bar(label(k),max?100*n/max:0,fmt(n))).join('');
    const recent=[...days].sort((a,b)=>b[0].localeCompare(a[0])).slice(0,14).reverse();
    by('traffic-data').innerHTML='<div class="metrics-grid">'+metric('Просмотры страниц',fmt(total),'Включая повторные загрузки')+metric('Приблизительные входы',fmt(entries),'Не уникальные люди')+metric('Переходы из Telegram',fmt(sources.get('telegram')||0),'Только определяемые переходы')+metric('Просмотры сегодня',fmt(days.get(today)||0),'В пределах выбранного периода')+'</div>'+
      (total?'<div class="analytics-grid"><section class="stack"><h3>Популярные страницы</h3>'+listing(pages,total,12,k=>k==='home'?'Главная':k)+'</section><section class="stack"><h3>Источники входов</h3>'+(entries?listing(sources,entries,9,k=>names[k]||k):empty('Нет определённых входов'))+'</section></div><section class="stack"><h3>Просмотры по дням</h3>'+recent.map(([k,n])=>bar(k,100*n/Math.max(...recent.map(x=>x[1])),fmt(n))).join('')+'</section>':empty('Пока нет зарегистрированных просмотров за этот период.'));
    status(el,'Часть переходов скрывает источник; просмотры без JavaScript или с DNT/GPC не учитываются. Данные не защищены от искусственных запросов.');
  }catch(e){if(seq===requestSeq){by('traffic-data').innerHTML='';status(el,'Не удалось загрузить посещаемость. Остальная аналитика работает отдельно.',true);}}
}
async function loadFlow(token,lo,hi,seq){
  const el=by('flow-status');status(el,'Загрузка прохождений…');
  try{
    const p=new URLSearchParams({select:'run_id,seq,mode,stage,level,variant,question,answered,marks,submitted_at',order:'run_id.asc,seq.asc',limit:'500'});
    let events=[],offset=0;
    for(;;){p.set('offset',String(offset));const page=await api('/rest/v1/nl_test_flow?'+p,{token});if(seq!==requestSeq)return;if(!Array.isArray(page))throw Error('Invalid flow response');events.push(...page);if(page.length<500)break;offset+=page.length;}
    const m=NLFlowModel.aggregate(events,lo,hi),sum=k=>m.reduce((n,x)=>n+x[k],0);
    const top=(map)=>[...map].sort((a,b)=>b[1]-a[1]).slice(0,4).map(([k,n])=>esc(k)+' ('+fmt(n)+')').join(' · ')||'—';
    const rows=m.map(x=>'<tr><th scope="row">'+esc(x.name)+'</th><td>'+fmt(x.started)+'</td><td>'+fmt(x.finished)+'</td><td>'+fmt(x.stopped)+'</td><td>'+fmt(x.active+x.paused)+'</td><td>'+fmt(x.inactive)+'</td><td>'+ (x.mode<0?'см. общий отчёт':x.scored?fmt(x.scoreSum/x.scored)+'/20':'—')+'</td><td>'+(x.mode<0?'—':x.scored?fmt(x.passed)+'/'+fmt(x.scored):'—')+'</td></tr>').join('');
    by('flow-data').innerHTML='<div class="metrics-grid">'+metric('Начали тест',fmt(sum('started')),'Зафиксирован старт')+metric('Завершили',fmt(sum('finished')),'Получено завершение')+metric('Остановили',fmt(sum('stopped')),'Выход, тайм-аут, новый тест')+metric('Не завершили',fmt(sum('active')+sum('paused')+sum('inactive')),'Могут вернуться')+'</div>'+
      '<div class="table-wrap" style="overflow-x:auto"><table class="analytics-table"><thead><tr><th>Тест</th><th>Начали</th><th>Завершили</th><th>Остановили</th><th>Недавние / пауза</th><th>Нет активности ≥24 ч</th><th>Средний балл</th><th>Прошли ≥15</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
      '<p class="hint">Завершения без зафиксированного старта: '+fmt(sum('sharedOnly'))+'. Средний балл отдельных тестов — только за полностью завершённые попытки, общий адаптивный отчёт ниже не смешивается с ними.</p>'+
      '<h3>Последний вопрос незавершённых тестов</h3><div class="stack">'+m.map(x=>'<p><b>'+esc(x.name)+'</b>: '+top(x.last)+'</p>').join('')+'</div><p class="hint">Последняя зарегистрированная страница, не доказательство ошибки. Учтены остановленные и неактивные ≥24 ч.</p>'+
      '<h3>Частые ошибки в отдельных тестах</h3><div class="stack">'+m.slice(1).map(x=>'<p><b>'+esc(x.name)+'</b>: '+top(x.errors)+'</p>').join('')+'</div>';
    status(el,sum('total')?'':'Пока нет новых добровольно отправленных данных.');
  }catch(e){if(seq===requestSeq){by('flow-data').innerHTML='';status(el,'Не удалось загрузить прохождения. Остальная аналитика работает отдельно.',true)}}
}
let activityRows=[],activityOK=false,trafficPages=new Map(),trafficOK=false,activeTab='overview';
const studyPanels=['study-overview','study-dictionary','study-grammar','study-videos'];
function selectTab(name){if(!['overview','tests','dictionary','grammar','videos'].includes(name))return;activeTab=name;document.querySelectorAll('[data-admin-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.adminTab===name)));document.querySelectorAll('[data-admin-panel]').forEach(p=>p.hidden=p.dataset.adminPanel!==name);by('export').hidden=name!=='tests';}
document.querySelectorAll('[data-admin-tab]').forEach(b=>b.addEventListener('click',()=>selectTab(b.dataset.adminTab)));selectTab('overview');
function activityCount(events,items=activityRows){return items.filter(r=>events.includes(r.event)).length}
function activityTabs(events,items=activityRows){return new Set(items.filter(r=>events.includes(r.event)).map(r=>r.tab_id)).size}
function pageCount(prefix){let n=0;for(const [raw,count] of trafficPages){const path=raw.replace(/^(nl|en|uk)\//,'');if(path===prefix||path.startsWith(prefix+'/'))n+=count}return trafficOK?fmt(n):'—'}
function renderActivity(){
 const d=activityRows.filter(r=>r.event.startsWith('word_')||r.event.startsWith('practice_')||r.event==='dictionary_open'),g=activityRows.filter(r=>r.event.startsWith('grammar_')),v=activityRows.filter(r=>r.event.startsWith('video_'));
 const active=items=>new Set(items.filter(r=>!['_open'].some(s=>r.event.endsWith(s))).map(r=>r.tab_id)).size;
 const saves=d.filter(r=>r.event.startsWith('word_')),count=(e,items)=>activityCount([e],items),m=(label,n,detail)=>metric(label,activityOK?fmt(n):'—',detail);
 const warning=activityOK?'':'<p class="notice warn">Новая статистика пока недоступна. Просмотры страниц считаются отдельно.</p>';
 const hint='<p class="hint">Только с согласия. Активная вкладка — хотя бы одно действие; это не уникальный человек. Исторические учебные действия не восстанавливаются.</p>';
 by('study-overview').innerHTML=warning+'<div class="metrics-grid">'+m('Активные вкладки',active(activityRows),'Все учебные разделы')+m('Словарь: сохранения',saves.length)+m('Грамматика: ответы открыты',count('grammar_reveal',g))+m('Видео: задания проверены',activityCount(['video_correct','video_incorrect','video_reveal'],v))+'</div>'+hint;
 const words=new Map();for(const r of saves)if(r.item)words.set(r.item,(words.get(r.item)||0)+1);
 const difficult=new Map();for(const r of d)if(r.event==='practice_difficult'&&r.item)difficult.set(r.item,(difficult.get(r.item)||0)+1);
 const top=(map,none)=>map.size?'<div class="charts">'+[...map].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,30).map(([k,n])=>bar(k,100*n/Math.max(...map.values()),fmt(n))).join('')+'</div>':empty(none);
 by('study-dictionary').innerHTML=warning+'<div class="metrics-grid">'+metric('Просмотры страниц словаря',pageCount('dictionary'),'Включая прошлые просмотры')+m('Активные вкладки',active(d))+m('Сохранено слов',saves.length)+m('Тренировок начато',count('practice_start',d))+m('Тренировок завершено',count('practice_complete',d))+m('Уверенные ответы',count('practice_confident',d))+m('Сложные ответы',count('practice_difficult',d))+'</div>'+hint+'<h3>Откуда сохраняют слова</h3><div class="metrics-grid">'+m('Из словаря / вручную',count('word_manual',d))+m('Из ошибок теста',count('word_test',d))+m('Из видеоуроков',count('word_video',d))+m('Слова вне открытой базы',saves.filter(r=>!r.item).length,'Без текста')+'</div><h3>Популярные слова из базы</h3>'+top(words,'Пока нет сохранённых слов из открытой базы.')+'<h3>Сложные слова при тренировке</h3>'+top(difficult,'Пока нет отметок сложности слов из открытой базы.');
 function lessonTable(items,type){
  const prefix=type==='grammar'?'grammar':'videos',keys=new Set([...items.map(r=>r.item),...[...trafficPages.keys()].map(k=>k.replace(/^(nl|uk|en)\//,'')).filter(k=>k.startsWith(prefix+'/')).map(k=>k.slice(prefix.length+1))]);
  const all=type==='grammar'?['de-het','perfectum','onregelmatige-werkwoorden','scheidbare-werkwoorden','woordvolgorde','al-nog-net-pas']:['studie-of-stage-in-het-buitenland','buren-en-kennismaken','bol-of-bbl','drukke-werkdag-juf','goedkoop-boodschappen-doen','tweedehands-kleding','dag-op-het-kinderdagverblijf','de-gemeente-leiden','plasticsoep-problemen-in-de-wereld','slaap-en-biologische-klok','solliciteren-goede-indruk'];all.forEach(k=>keys.add(k));
  return '<div class="table-wrap"><table class="analytics-table"><thead><tr><th>Тема</th><th>Просмотры страницы</th><th>Открытия с согласием</th><th>Активные вкладки</th><th>'+ (type==='grammar'?'Открыто ответов':'Верно / неверно / подсказки')+'</th><th>Все задания просмотрены</th></tr></thead><tbody>'+[...keys].map(k=>{const rr=items.filter(r=>r.item===k),val=e=>activityOK?fmt(count(e,rr)):'—';return '<tr><td>'+esc(k.replace(/-/g,' '))+'</td><td>'+pageCount(prefix+'/'+k)+'</td><td>'+val(type+'_open')+'</td><td>'+(activityOK?fmt(active(rr)):'—')+'</td><td>'+(type==='grammar'?val('grammar_reveal'):[val('video_correct'),val('video_incorrect'),val('video_reveal')].join(' / '))+'</td><td>'+val(type+'_complete')+'</td></tr>'}).join('')+'</tbody></table></div>'
 }
 by('study-grammar').innerHTML=warning+'<div class="metrics-grid">'+metric('Просмотры страниц',pageCount('grammar'))+m('Активные вкладки',active(g))+m('Ответы открыты',count('grammar_reveal',g))+m('Просмотрены все ответы',count('grammar_complete',g))+'</div>'+hint+'<p class="hint">В грамматике сейчас самопроверка: открытие ответа не доказывает правильность.</p>'+lessonTable(g,'grammar');
 by('study-videos').innerHTML=warning+'<div class="metrics-grid">'+metric('Просмотры страниц',pageCount('videos'))+m('Активные вкладки',active(v))+m('Проверено / открыто заданий',activityCount(['video_correct','video_incorrect','video_reveal'],v))+m('Все задания просмотрены',count('video_complete',v))+'</div>'+hint+'<p class="hint">Не измеряем просмотр YouTube. Завершение означает, что все проверяемые задания проверены или открыты, не отправку работы преподавателю.</p>'+lessonTable(v,'video');
}
async function loadActivity(token,seq){
 activityOK=false;activityRows=[];for(const id of studyPanels)by(id).textContent='Загрузка…';
 try{
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Amsterdam',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));const today=parts.year+'-'+parts.month+'-'+parts.day;
  const p=new URLSearchParams({select:'id,day,tab_id,event,item,language',order:'id.asc',limit:'500'});
  if(currentRange==='custom'){if(dateFrom)p.append('day','gte.'+dateFrom);if(dateTo)p.append('day','lte.'+dateTo)}else if(currentRange!=='all'){const d=new Date(today+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-Number(currentRange)+1);p.append('day','gte.'+d.toISOString().slice(0,10))}
  const collected=[];for(;;){const data=await api('/rest/v1/nl_study_activity?'+p,{token});if(seq!==requestSeq)return;if(!Array.isArray(data))throw Error('Invalid activity data');collected.push(...data);if(data.length<500)break;p.set('id','gt.'+data.at(-1).id)}
  activityRows=collected;activityOK=true;
 }catch(e){if(seq!==requestSeq)return;activityRows=[];activityOK=false;}
}

async function load(){
  const seq=++requestSeq;loading=true;by('refresh').disabled=true;by('export').disabled=true;status(dataStatus,'Загружаем результаты…');
  try{
    const token=await ensureToken(),now=new Date(),params=new URLSearchParams({select:'submitted_at,elapsed_seconds,end_reason,attempts',order:'submitted_at.desc,run_id.desc',limit:'500'});
    let lo=null,hi=now.toISOString();
    if(currentRange==='custom'){
      if(dateFrom)lo=new Date(dateFrom+'T00:00:00').toISOString();
      if(dateTo){const d=new Date(dateTo+'T00:00:00');d.setDate(d.getDate()+1);hi=d.toISOString();}
    }else if(currentRange!=='all'){const d=new Date(now);d.setDate(d.getDate()-Number(currentRange));lo=d.toISOString()}
    if(lo)params.append('submitted_at','gte.'+lo);
    params.append('submitted_at','lt.'+hi);
    let collected=[],offset=0;
    for(;;){params.set('offset',String(offset));const page=await api('/rest/v1/nl_test_results?'+params.toString(),{token});if(seq!==requestSeq)return;if(!Array.isArray(page))throw Error('Invalid response');collected.push(...page);if(page.length<500)break;offset+=page.length;}
    if(seq!==requestSeq)return;
    rows=collected;loaded=true;await Promise.all([loadFeedback(token,lo,hi,seq),loadVideoReviews(token,lo,hi,seq),loadTraffic(token,seq),loadFlow(token,lo,hi,seq),loadActivity(token,seq)]);if(seq!==requestSeq)return;by('updated-at').textContent='Обновлено: '+new Date().toLocaleString('ru-RU');status(dataStatus,'');renderOverview();renderDetails();renderActivity();by('export').disabled=!rows.length;
  }catch(e){if(seq!==requestSeq)return;
    if(e.status===401||e.status===403){storeSession(null);showLogin('Сессия истекла или доступ ограничен. Войди снова.')}
    else {status(dataStatus,'Не удалось загрузить данные. Попробуй обновить страницу.',true);if(!loaded){rows=[];renderOverview();renderDetails()}}
  }finally{if(seq===requestSeq){loading=false;by('refresh').disabled=false;}}
}
function csvCell(value){let v=String(value??'');if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';}
function exportCSV(){if(!loaded||!rows.length)return;const m=NLAnalyticsModel.aggregate(rows,filters());const data=[['Уровень','Вариант','№','Тема','Задание','Ответов','Верно','Ошибок','Не знаю','% ошибок'],...questionRows(m).map(x=>[L[x.level],x.variant+1,x.index+1,x.topic,x.question,x.total,x.correct,x.errors,x.unknown,NLAnalyticsModel.round(x.errorRate)])];const text='\ufeff'+data.map(r=>r.map(csvCell).join(';')).join('\r\n'),url=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='Nederlandse_Les_analytics_'+new Date().toISOString().slice(0,10)+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
by('login-form').addEventListener('submit',signIn);by('signup').addEventListener('click',signUp);by('logout').addEventListener('click',logout);
by('video-review-filter').addEventListener('change',renderVideoReviews);by('video-review-data').addEventListener('click',e=>{const b=e.target.closest('button[data-video-reviewed]');if(b&&!b.disabled)markVideoReviewed(b.dataset.videoReviewed,b)});
by('refresh').addEventListener('click',load);by('export').addEventListener('click',exportCSV);
by('range').addEventListener('change',e=>{currentRange=e.target.value;by('date-from').value='';by('date-to').value='';load()});
by('apply-dates').addEventListener('click',()=>{dateFrom=by('date-from').value;dateTo=by('date-to').value;if(dateFrom&&dateTo&&dateFrom>dateTo){status(dataStatus,'Начальная дата должна быть не позже конечной.',true);return}currentRange='custom';by('range').value='custom';load()});
for(const id of ['filter-level','filter-variant','filter-attempt'])by(id).addEventListener('change',()=>{if(loaded)renderDetails()});
if(!configured()){showLogin('Сервис аналитики ещё не подключён.');by('login-submit').disabled=true;by('signup').disabled=true;return}
readSession();if(session){openDashboard().catch(()=>{storeSession(null);showLogin('Войди снова, чтобы открыть статистику.')})}
})();
