'use strict';
// Local-only vocabulary and practice. Storage is independent of test state and analytics.
// A storage adapter can later be replaced without changing the report or practice UI.
Object.assign(WORDS,{
 studyDictionary:['Mijn woordenlijst','Мой словарь','Мій словник','My vocabulary'],
 studyPractice:['Woorden oefenen','Тренировать слова','Тренувати слова','Practise vocabulary'],
 studyAdd:['Toevoegen aan woordenlijst','Добавить в словарь','Додати до словника','Add to vocabulary'],
 studyAdded:['Toegevoegd aan woordenlijst','Добавлено в словарь','Додано до словника','Added to vocabulary'],
 studyRelated:['Onthoud deze uitdrukking','Запомните эту конструкцию','Запам’ятайте цей вираз','Remember this expression'],
 studyLocal:['Je woordenlijst blijft in deze browser, ook als je de test opnieuw maakt.','Словарь сохраняется в этом браузере, даже если вы начнёте новый тест.','Словник зберігається в цьому браузері, навіть якщо почнете новий тест.','Your vocabulary stays in this browser, even when you start a new test.'],
 studyStorageWarning:['Opslaan lukt niet. Wijzigingen blijven alleen in dit geopende tabblad.','Не удалось сохранить словарь. Изменения останутся только в этой открытой вкладке.','Не вдалося зберегти словник. Зміни залишаться лише в цій відкритій вкладці.','Could not save your vocabulary. Changes remain only in this open tab.'],
 studyCorrupt:['Een deel van de opgeslagen woordenlijst kon niet worden gelezen.','Часть сохранённого словаря не удалось восстановить.','Частину збереженого словника не вдалося відновити.','Part of your saved vocabulary could not be restored.'],
 studyManual:['Zelf een woord toevoegen','Добавить слово вручную','Додати слово вручну','Add a word manually'],
 studyEmptyTitle:['Je woordenlijst is nog leeg','Ваш словарь пока пуст','Ваш словник поки порожній','Your vocabulary is empty'],
 studyEmpty:['Bewaar een uitdrukking uit een fout in je rapport of voeg zelf een Nederlands woord toe.','Сохраните выражение из разбора ошибок или добавьте нидерландское слово самостоятельно.','Збережіть вираз із розбору помилок або додайте нідерландське слово самостійно.','Save an expression from your error review or add a Dutch word yourself.'],
 studyOne:['Je kunt al met één woord oefenen. Voeg meer woorden toe voor een afwisselende oefening.','Можно тренироваться уже с одним словом. Добавьте ещё слова, чтобы тренировка была разнообразнее.','Можна тренуватися вже з одним словом. Додайте ще слова для різноманітнішої практики.','You can practise with one word already. Add more words for a varied session.'],
 studyTerm:['Woord of uitdrukking (Nederlands)','Слово или выражение (нидерландский)','Слово або вираз (нідерландська)','Word or expression (Dutch)'],
 studyMeaning:['Vertaling / betekenis','Перевод / значение','Переклад / значення','Translation / meaning'],
 studyMeaningLang:['Taal van de betekenis','Язык перевода','Мова перекладу','Meaning language'],
 studyExample:['Voorbeeldzin (optioneel)','Пример (необязательно)','Приклад (необов’язково)','Example sentence (optional)'],
 studyTopic:['Onderwerp (optioneel)','Тема (необязательно)','Тема (необов’язково)','Topic (optional)'],
 studySourceManual:['Zelf toegevoegd','Добавлено вручную','Додано вручну','Added manually'],
 studySourceTest:['Uit je foutenanalyse','Из разбора ошибки','Із розбору помилки','From your error review'],
 studySourceDemo:['Uit het voorbeeldrapport','Из примера отчёта','Із прикладу звіту','From the sample report'],
 studyEdit:['Bewerken','Редактировать','Редагувати','Edit'],
 studyDelete:['Verwijderen','Удалить','Видалити','Delete'],
 studyDeleteConfirm:['Dit woord uit je woordenlijst verwijderen?','Удалить эту запись из словаря?','Видалити цей запис зі словника?','Remove this entry from your vocabulary?'],
 studySave:['Opslaan','Сохранить','Зберегти','Save'],
 studyCancel:['Annuleren','Отмена','Скасувати','Cancel'],
 studySaved:['Opgeslagen','Сохранено','Збережено','Saved'],
 studyRequired:['Vul een Nederlands woord en de betekenis in.','Введите нидерландское слово и его значение.','Введіть нідерландське слово та його значення.','Enter a Dutch word and its meaning.'],
 studyDuplicate:['Deze combinatie staat al in je woordenlijst.','Такое слово с этим значением уже есть в словаре.','Таке слово з цим значенням уже є у словнику.','This word and meaning are already in your vocabulary.'],
 studyRemoved:['Verwijderd','Удалено','Видалено','Removed'],
 studyBackHome:['Naar de startpagina','На главную','На головну','Back to home'],
 studyBackReport:['Terug naar het rapport','Вернуться к отчёту','Повернутися до звіту','Back to report'],
 studyBackDictionary:['Terug naar woordenlijst','Вернуться к словарю','Повернутися до словника','Back to vocabulary'],
 studyEntries:['Opgeslagen woorden en uitdrukkingen','Сохранённые слова и выражения','Збережені слова й вирази','Saved words and expressions'],
 studySearch:['Zoeken in je woordenlijst','Поиск по словарю','Пошук у словнику','Search your vocabulary'],
 studyNoMatches:['Geen woorden gevonden.','Ничего не найдено.','Нічого не знайдено.','No matching words.'],
 studyDirections:['Kies de oefenrichting','Выберите направление тренировки','Оберіть напрям тренування','Choose a practice direction'],
 studyNlMeaning:['Nederlands → betekenis','Нидерландский → перевод','Нідерландська → переклад','Dutch → meaning'],
 studyMeaningNl:['Betekenis → Nederlands','Перевод → нидерландский','Переклад → нідерландська','Meaning → Dutch'],
 studyRecallMeaning:['Wat betekent dit?','Как переводится это слово или выражение?','Як перекладається це слово чи вираз?','What does this mean?'],
 studyRecallNL:['Hoe zeg je dit in het Nederlands?','Как это сказать по-нидерландски?','Як це сказати нідерландською?','How do you say this in Dutch?'],
 studyAnswer:['Jouw antwoord','Ваш ответ','Ваша відповідь','Your answer'],
 studyCheck:['Bekijk het antwoord','Проверить ответ','Перевірити відповідь','Check answer'],
 studyReveal:['Ik weet het niet','Не знаю','Не знаю','I don’t know'],
 studyModel:['Voorbeeldantwoord','Возможный ответ','Можлива відповідь','Model answer'],
 studySelfCheck:['Vergelijk zelf: ook andere correcte formuleringen zijn mogelijk.','Сравните сами: другие правильные формулировки тоже возможны.','Порівняйте самі: інші правильні формулювання також можливі.','Compare your answer yourself: other correct phrasings are possible.'],
 studyCard:['Kaart','Карточка','Картка','Card'],
 studyFinish:['Oefening afronden','Завершить тренировку','Завершити тренування','Finish practice'],
 studyDone:['Oefening afgerond','Тренировка завершена','Тренування завершено','Practice complete'],
 studyAgain:['Nog een ronde oefenen','Потренироваться ещё раз','Потренуватися ще раз','Practise another round'],
 studyReviewed:['Kaarten bekeken','Карточек просмотрено','Карток переглянуто','Cards reviewed'],
 studySummary:['Je resultaat in het kort','Ваш результат простыми словами','Ваш результат простими словами','Your result at a glance'],
 studyStrength:['Wat al goed gaat','Что уже получается','Що вже виходить','What is going well'],
 studyWeakness:['Wat extra aandacht verdient','Что стоит подтянуть','Що варто підтягнути','What needs more attention'],
 studyNoStrong:['Er is nog geen onderdeel met voldoende antwoorden en minstens 75% goed.','Пока нет компетенции с достаточным числом ответов и результатом от 75%.','Поки немає компетенції з достатньою кількістю відповідей і результатом від 75%.','No area with enough answers has reached 75% yet.'],
 studyLimited:['Er zijn nog te weinig antwoorden voor een stevige conclusie.','Пока недостаточно ответов для уверенного вывода.','Поки недостатньо відповідей для впевненого висновку.','There are too few answers for a strong conclusion.'],
 studyNoWeak:['In de beantwoorde vragen zien we geen fouten. Blijf oefenen op je huidige niveau.','В отвеченных заданиях ошибок нет. Продолжайте практиковаться на своём уровне.','У завданнях, на які ви відповіли, помилок немає. Продовжуйте практикуватися на своєму рівні.','No errors were observed in the answered questions. Keep practising at your current level.'],
 studyBased:['Gebaseerd op de laatste poging per niveau. Een vaardigheid met minder dan vier antwoorden is voorlopig niet gerangschikt.','По последней попытке каждого уровня. Компетенции с менее чем четырьмя ответами пока не сравниваются.','За останньою спробою кожного рівня. Компетенції, у яких менше чотирьох відповідей, поки не порівнюються.','Based on the latest attempt per level. Areas with fewer than four answers are not ranked.'],
 studyNext:['Wat nu?','Что делать дальше','Що робити далі','What to do next'],
 studyPlanLink:['Bekijk je oefenplan','Посмотреть план занятий','Переглянути план занять','View your study plan'],
 studyStartWith:['Begin met','Начните с темы','Почніть із теми','Start with'],
 studyPlanTitle:['Oefenplan voor 7–14 dagen','План занятий на 7–14 дней','План занять на 7–14 днів','7–14 day study plan'],
 studyDays1:['Dag 1–3','Дни 1–3','Дні 1–3','Days 1–3'],
 studyDays2:['Dag 4–7','Дни 4–7','Дні 4–7','Days 4–7'],
 studyDays3:['Dag 8–14 (optioneel)','Дни 8–14 (по желанию)','Дні 8–14 (за бажанням)','Days 8–14 (optional)'],
 studyPlan1:['Lees de uitleg bij je belangrijkste fouten. Schrijf drie eigen voorbeelden en bewaar bruikbare uitdrukkingen. Oefen 10–15 minuten per dag.','Прочитайте объяснения основных ошибок. Составьте три своих примера и сохраните полезные выражения. Занимайтесь по 10–15 минут в день.','Прочитайте пояснення головних помилок. Складіть три власні приклади та збережіть корисні вирази. Займайтеся по 10–15 хвилин на день.','Read the explanations for your main errors. Write three examples of your own and save useful expressions. Practise for 10–15 minutes a day.'],
 studyPlan2:['Oefen de overige aandachtspunten en herhaal je woordenlijst in beide richtingen. Gebruik de woorden in eigen zinnen.','Отработайте остальные приоритетные темы и повторите слова в обе стороны. Используйте выражения в своих предложениях.','Опрацюйте інші пріоритетні теми й повторіть слова в обох напрямках. Уживайте вирази у власних реченнях.','Practise the other priority topics and review your vocabulary in both directions. Use the expressions in your own sentences.'],
 studyPlan3:['Herhaal lastige kaarten zonder naar de antwoorden te kijken. Oefen met nieuwe korte teksten of audio en kijk opnieuw naar je foutenanalyse.','Повторите сложные карточки без подсказок. Поработайте с новыми короткими текстами или аудио и снова посмотрите разбор ошибок.','Повторіть складні картки без підказок. Попрацюйте з новими короткими текстами чи аудіо та знову перегляньте розбір помилок.','Review difficult cards without looking at the answers. Practise with new short texts or audio and revisit your error analysis.'],
 studyPlanGood2:['Oefen nieuwe uitdrukkingen in beide richtingen en maak eigen zinnen.','Тренируйте новые выражения в обе стороны и составляйте свои примеры.','Тренуйте нові вирази в обох напрямках і складайте власні приклади.','Practise new expressions in both directions and make your own example sentences.'],
 studyPlanGood3:['Lees of beluister nieuw materiaal op je niveau en controleer wat je zonder hulp begrijpt.','Читайте или слушайте новый материал своего уровня и проверяйте, что понятно без подсказок.','Читайте або слухайте новий матеріал свого рівня й перевіряйте, що зрозуміло без підказок.','Read or listen to new material at your level and check what you understand without help.'],
 studyPlanNoErrors:['Kies nieuwe teksten, audio of onderwerpen op je huidige niveau en bewaar nieuwe uitdrukkingen. Maak de test later opnieuw.','Подбирайте новые тексты, аудио или темы своего уровня и сохраняйте новые выражения. Позже пройдите тест снова.','Обирайте нові тексти, аудіо чи теми свого рівня та зберігайте нові вирази. Пізніше пройдіть тест знову.','Choose new texts, audio or topics at your current level and save new expressions. Retake the test later.'],
 studyPlanIncomplete:['Beantwoord meer vragen voor een persoonlijker oefenplan.','Ответьте на большее число заданий, чтобы получить более точный план.','Дайте відповіді на більше завдань, щоб отримати точніший план.','Answer more questions for a more personalised plan.'],
 studyRetake:['Maak de test over ongeveer 30 dagen opnieuw om te zien wat er veranderd is.','Пройдите тест снова примерно через 30 дней, чтобы увидеть изменения.','Пройдіть тест знову приблизно через 30 днів, щоб побачити зміни.','Retake the test in about 30 days to see what has changed.'],
 studyRetakeNote:['De volgende poging gebruikt een andere variant. Je woordenlijst blijft behouden.','Следующая попытка использует другой вариант. Ваш словарь сохранится.','Наступна спроба використовує інший варіант. Ваш словник збережеться.','The next attempt uses a different version. Your vocabulary is kept.'],
 studyCardLabel:['Leeruitdrukking','Выражение для изучения','Вираз для вивчення','Learning expression']
});
const StudyLanguages={nl:'Nederlands',ru:'Русский',uk:'Українська',en:'English'};
const STUDY_KEY='nederlandse-les-vocabulary-v1';
const studyNormalize=s=>String(s??'').normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('nl');
function studyMeaning(entry,preferred){
 const language=entry.meanings[preferred]?preferred:Object.keys(StudyLanguages).find(l=>entry.meanings[l]);
 return {language,text:entry.meanings[language]??''};
}
function studyValidEntry(x){
 return x&&typeof x.id==='string'&&typeof x.term==='string'&&x.term.trim()&&x.meanings&&Object.keys(StudyLanguages).some(l=>typeof x.meanings[l]==='string'&&x.meanings[l].trim())&&typeof x.example==='string'&&typeof x.topic==='string'&&x.source&&['manual','test','demo'].includes(x.source.kind);
}
function studyCleanEntry(x){
 if(!studyValidEntry(x))return null;
 const meanings={};for(const l of Object.keys(StudyLanguages))if(typeof x.meanings[l]==='string'&&x.meanings[l].trim())meanings[l]=x.meanings[l].trim();
 const source=x.source.kind==='test'&&Number.isInteger(x.source.level)&&x.source.level>=0&&x.source.level<4&&[0,1,2].includes(x.source.variant)&&Number.isInteger(x.source.item)&&x.source.item>=0&&x.source.item<20?{kind:'test',level:x.source.level,variant:x.source.variant,item:x.source.item,attempt:[1,2].includes(x.source.attempt)?x.source.attempt:1}:x.source.kind==='demo'?{kind:'demo',index:Number(x.source.index)||0}:{kind:'manual'};
 return {id:x.id,term:x.term.trim(),meanings,example:x.example,topic:x.topic,family:Object.prototype.hasOwnProperty.call(TOPIC_FAMILIES,x.family)?x.family:null,source};
}
function studySame(a,b){
 return studyNormalize(a.term)===studyNormalize(b.term)&&Object.keys(StudyLanguages).some(l=>a.meanings[l]&&b.meanings[l]&&studyNormalize(a.meanings[l])===studyNormalize(b.meanings[l]));
}
class LocalVocabulary{
 constructor(storage){this.storage=storage;this.entries=[];this.status='ok';this.corruptRaw=null}
 load(){
  try{
   const raw=this.storage.getItem(STUDY_KEY);if(!raw)return;
   const obj=JSON.parse(raw);
   if(obj?.version!==1||!Array.isArray(obj.entries)){this.status='corrupt';this.corruptRaw=raw;return}
   const ids=new Set();
   this.entries=obj.entries.map(studyCleanEntry).filter(x=>{if(!x||ids.has(x.id))return false;ids.add(x.id);return true});
   if(this.entries.length!==obj.entries.length){this.status='corrupt';this.corruptRaw=raw}
  }catch(e){this.status=e instanceof SyntaxError?'corrupt':'unavailable';if(e instanceof SyntaxError){try{this.corruptRaw=this.storage.getItem(STUDY_KEY)}catch{}}}
 }
 persist(){
  try{
   if(this.corruptRaw){this.storage.setItem(STUDY_KEY+'-recovery',this.corruptRaw);this.corruptRaw=null}
   this.storage.setItem(STUDY_KEY,JSON.stringify({version:1,entries:this.entries}));this.status='ok';return true
  }catch{this.status='unavailable';return false}
 }
 match(card,excluding=null){return this.entries.find(e=>e.id!==excluding&&studySame(e,card))}
 add(card){
  const found=this.match(card);if(found)return {duplicate:true,entry:found};
  const entry=studyCleanEntry({...card,id:crypto.randomUUID()});
  if(!entry)throw Error('Invalid vocabulary entry');
  this.entries.unshift(entry);return {entry,saved:this.persist()}
 }
 update(id,card){
  const i=this.entries.findIndex(e=>e.id===id);if(i<0)return null;
  const entry=studyCleanEntry({...card,id});if(!entry)return null;
  const found=this.match(entry,id);if(found)return {duplicate:true,entry:found};
  this.entries[i]=entry;return {entry,saved:this.persist()}
 }
 remove(id){const i=this.entries.findIndex(e=>e.id===id);if(i<0)return null;this.entries.splice(i,1);return {saved:this.persist()}}
}
let vocabulary=null,studyReturn='home',studyDraft=null,studyQuery='',studyRound=null;
function setupVocabulary(){
 try{vocabulary=new LocalVocabulary(localStorage);vocabulary.load()}
 catch{vocabulary=new LocalVocabulary({getItem(){throw Error()},setItem(){throw Error()}});vocabulary.status='unavailable'}
}
const DEMO_STUDY_CARDS=[
 {...STUDY_CARDS[0][1],family:learningFor(0,1).family},
 {term:'wachten op',meanings:{nl:'blijven totdat iemand of iets komt',ru:'ждать кого-либо или чего-либо',uk:'чекати на когось або щось',en:'to wait for'},example:'We wachten op de trein.',family:learningFor(1,10).family},
 {...STUDY_CARDS[0][7],family:learningFor(0,7).family},
 {term:'half negen',meanings:{nl:'08.30 uur of 20.30 uur',ru:'половина девятого (8:30 или 20:30)',uk:'пів на дев’яту (8:30 або 20:30)',en:'half past eight (8:30 or 20:30)'},example:'De afspraak begint om half negen.',family:learningFor(0,17).family}
];
function studyFromTest(h,j){
 const c=STUDY_CARDS[h.level]?.[j];if(!c)return null;
 return {...c,topic:'',family:learningFor(h.level,j).family,source:{kind:'test',level:h.level,variant:h.variant,item:j,attempt:h.attempt}};
}
function studyFromDemo(i){
 const c=DEMO_STUDY_CARDS[i];return c?{...c,topic:'',source:{kind:'demo',index:i}}:null;
}
function studyTopicName(e){return e.topic||(e.family&&TOPIC_FAMILIES[e.family]?familyName(e.family):'')}
function studySourceName(e){
 if(e.source.kind==='manual')return tr('studySourceManual');
 if(e.source.kind==='demo')return tr('studySourceDemo');
 const s=e.source;return tr('studySourceTest')+' · '+L[s.level]+' · '+tr('formLabel')+' '+(s.variant+1)+' · '+tr('questionPosition').replace(/\s+$/,'')+' '+(s.item+1)+'/20';
}
function studyStorageNote(){
 if(vocabulary.status==='ok')return '';
 return '<p class="notice warn" role="status">'+esc(tr(vocabulary.status==='corrupt'?'studyCorrupt':'studyStorageWarning'))+'</p>';
}
function studyMeaningMarkup(entry){
 const m=studyMeaning(entry,lang);
 return '<span lang="'+esc(m.language)+'">'+esc(m.text)+'</span>'+(m.language!==lang?' <small class="tag">'+esc(StudyLanguages[m.language])+'</small>':'');
}
function studySuggestion(card,key){
 if(!card||!vocabulary)return '';
 const saved=!!vocabulary.match(card);
 return '<div class="study-suggestion no-print"><div><small>'+esc(tr('studyRelated'))+'</small><b lang="nl">'+esc(card.term)+'</b><p>'+studyMeaningMarkup(card)+'</p></div><button type="button" class="study-add" data-study-card="'+esc(key)+'" '+(saved?'disabled':'')+'>'+esc(tr(saved?'studyAdded':'studyAdd'))+'</button></div>';
}
function studyCardForKey(key){
 if(/^demo-[0-3]$/.test(key)&&view==='demo')return studyFromDemo(Number(key.slice(-1)));
 if(view!=='result'||!/^([0-3])-([0-2])-([0-9]|1[0-9])-([12])$/.test(key))return null;
 const [level,variant,j,attempt]=key.split('-').map(Number);
 const h=state?.history?.find(x=>x.level===level&&x.variant===variant&&x.attempt===attempt);
 if(!h||h.answers[j]===null||h.answers[j]===bank(level,variant)[j].k)return null;
 return studyFromTest(h,j);
}
function saveStudyCard(key){
 const card=studyCardForKey(key);if(!card)return;
 const r=vocabulary.add(card);
 document.querySelectorAll('[data-study-card]').forEach(b=>{const c=studyCardForKey(b.dataset.studyCard);if(c&&vocabulary.match(c)){b.disabled=true;b.textContent=tr('studyAdded')}});
 notify(tr(r.duplicate||r.saved?'studyAdded':'studyStorageWarning'));
}
function showDictionary(){
 if(!['dictionary','practice'].includes(view)){studyReturn=['result','demo'].includes(view)?view:'home';studyDraft=null;studyQuery='';}
 accountTime();changeView('dictionary');syncLocaleUrl();
}
function leaveDictionary(){
 studyDraft=null;studyRound=null;
 const target=studyReturn==='result'&&state?.screen==='result'?'result':studyReturn==='demo'?'demo':'home';
 changeView(target);syncLocaleUrl();
}
function showStudyPractice(){studyRound=null;studyDraft=null;changeView('practice');syncLocaleUrl()}
function backFromPractice(){studyRound=null;changeView('dictionary');syncLocaleUrl()}
function beginStudyEdit(id=null){
 const entry=vocabulary.entries.find(e=>e.id===id),m=entry?studyMeaning(entry,lang):{language:lang,text:''};
 studyDraft={id:entry?.id??null,term:entry?.term??'',meaning:m.text,meaningLang:m.language,example:entry?.example??'',topic:entry?studyTopicName(entry):'',initialTopic:entry?studyTopicName(entry):'',meaningDrafts:{...(entry?.meanings??{})}};
 render(false);document.getElementById('study-term')?.focus();document.getElementById('study-form')?.scrollIntoView?.({block:'nearest'});
}
function readStudyDraft(form){
 if(!studyDraft||!form?.elements)return;
 const get=name=>form.elements.namedItem(name)?.value??'';
 Object.assign(studyDraft,{term:get('term'),meaning:get('meaning'),meaningLang:get('meaningLang'),example:get('example'),topic:get('topic')});
 studyDraft.meaningDrafts[studyDraft.meaningLang]=studyDraft.meaning;
}
function changeStudyMeaningLanguage(select){
 if(!studyDraft||!StudyLanguages[select.value])return;
 const field=select.form.elements.namedItem('meaning');
 studyDraft.meaningDrafts[studyDraft.meaningLang]=field.value;
 studyDraft.meaningLang=select.value;
 field.value=studyDraft.meaningDrafts[select.value]??'';
 readStudyDraft(select.form);
}
function submitStudyDraft(){
 if(!studyDraft)return;
 const d=studyDraft,term=d.term.trim(),meaning=d.meaning.trim(),ml=d.meaningLang;
 if(!term||!meaning||!StudyLanguages[ml]){notify(tr('studyRequired'));return}
 const original=vocabulary.entries.find(e=>e.id===d.id);
 const sameTerm=!original||studyNormalize(original.term)===studyNormalize(term);
 const meanings=sameTerm?Object.fromEntries(Object.entries(d.meaningDrafts).filter(([l,t])=>StudyLanguages[l]&&t.trim())):{};
 meanings[ml]=meaning;
 const preserveFamily=!!original?.family&&d.topic===d.initialTopic&&!original.topic;
 const card={term,meanings,example:d.example.trim(),topic:preserveFamily?'':d.topic.trim(),family:preserveFamily?original.family:null,source:original?.source??{kind:'manual'}};
 const r=original?vocabulary.update(original.id,card):vocabulary.add(card);
 if(!r)return;
 if(r.duplicate){notify(tr('studyDuplicate'));return}
 studyDraft=null;studyQuery='';render(false);notify(tr(r.saved?'studySaved':'studyStorageWarning'));
}
function removeStudyEntry(id){
 if(!vocabulary.entries.some(e=>e.id===id)||!confirm(tr('studyDeleteConfirm')))return;
 const r=vocabulary.remove(id);if(studyDraft?.id===id)studyDraft=null;render(false);notify(tr(r?.saved?'studyRemoved':'studyStorageWarning'));
}
function studyEntryMarkup(e){
 const topic=studyTopicName(e);
 return '<article class="vocab-entry"><div class="vocab-entry-main"><h3 lang="nl">'+esc(e.term)+'</h3><p class="vocab-meaning">'+studyMeaningMarkup(e)+'</p>'+(e.example?'<p class="vocab-example" lang="nl">'+esc(e.example)+'</p>':'')+'<div class="vocab-meta">'+(topic?'<span class="tag">'+esc(topic)+'</span>':'')+'<small>'+esc(studySourceName(e))+'</small></div></div><div class="vocab-entry-actions"><button type="button" data-study-edit="'+esc(e.id)+'" class="ghost">'+esc(tr('studyEdit'))+'</button><button type="button" data-study-delete="'+esc(e.id)+'" class="ghost vocab-delete">'+esc(tr('studyDelete'))+'</button></div></article>';
}
function studyEntriesMarkup(){
 const q=studyNormalize(studyQuery),entries=vocabulary.entries.filter(e=>!q||[e.term,...Object.values(e.meanings),e.example,studyTopicName(e)].some(t=>studyNormalize(t).includes(q)));
 return entries.length?entries.map(studyEntryMarkup).join(''):'<p class="hint">'+esc(tr('studyNoMatches'))+'</p>';
}
function studyFormMarkup(){
 if(!studyDraft)return '';
 const d=studyDraft;
 const field=(k,label,attrs='')=>'<label class="vocab-field">'+esc(tr(label))+'<input '+attrs+' name="'+k+'" value="'+esc(d[k])+'"></label>';
 return '<form id="study-form" class="vocab-form stack"><h2>'+esc(tr(d.id?'studyEdit':'studyManual'))+'</h2>'+field('term','studyTerm','id="study-term" lang="nl" required')+'<div id="smart-results" class="actions" aria-live="polite"></div><div class="vocab-form-grid"><label class="vocab-field">'+esc(tr('studyMeaningLang'))+'<select name="meaningLang">'+Object.entries(StudyLanguages).map(([l,name])=>'<option value="'+l+'" '+(d.meaningLang===l?'selected':'')+'>'+esc(name)+'</option>').join('')+'</select></label>'+field('meaning','studyMeaning','required')+'</div>'+field('example','studyExample','lang="nl"')+field('topic','studyTopic')+'<div class="actions"><button type="submit" class="primary">'+esc(tr('studySave'))+'</button>'+button(tr('studyCancel'),'studyCancel','ghost')+'</div></form>';
}
function dictionaryPage(){
 const n=vocabulary.entries.length;
 return '<div class="stack study-shell"><nav class="study-top-actions">'+button('← '+tr(studyReturn==='home'?'studyBackHome':'studyBackReport'),'studyBack','ghost')+'</nav><section class="panel stack study-dictionary-head"><h1>'+esc(tr('studyDictionary'))+'</h1><p class="hint">'+esc(tr('studyLocal'))+'</p>'+studyStorageNote()+'<div class="actions"><button type="button" class="primary" data-action="studyPractice">'+esc(tr('studyPractice'))+'</button>'+button(tr('studyManual'),'studyManual')+'</div></section>'+ (studyDraft?'<section class="panel">'+studyFormMarkup()+'</section>':'')+(n?'<section class="panel stack"><div class="section-head"><h2>'+esc(tr('studyEntries'))+' · '+n+'</h2></div><label class="vocab-field">'+esc(tr('studySearch'))+'<input type="search" id="study-search" value="'+esc(studyQuery)+'"></label><div class="vocab-list" id="study-entries">'+studyEntriesMarkup()+'</div></section>':'<section class="panel stack study-empty"><h2>'+esc(tr('studyEmptyTitle'))+'</h2><p>'+esc(tr('studyEmpty'))+'</p>'+(state?.screen==='result'?button(tr('studyBackReport'),'studyOpenResult'):button(tr('studyBackHome'),'studyBack'))+'</section>')+'</div>';
}
function beginStudyRound(direction){
 if(!['nl-meaning','meaning-nl'].includes(direction)||!vocabulary.entries.length)return;
 const ids=vocabulary.entries.map(e=>e.id);for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 studyRound={direction,ids,index:0,revealed:false,typed:''};render(true);document.getElementById('study-answer')?.focus();
}
function revealStudyAnswer(typed=''){
 if(!studyRound||studyRound.revealed||studyRound.index>=studyRound.ids.length)return;
 studyRound.typed=typed;studyRound.revealed=true;render(false);document.getElementById('study-model')?.focus();
}
function nextStudyCard(){
 if(!studyRound||!studyRound.revealed)return;
 studyRound.index++;studyRound.revealed=false;studyRound.typed='';render(true);document.getElementById('study-answer')?.focus();
}
function studyPracticePage(){
 const back='<nav class="study-top-actions">'+button('← '+tr('studyBackDictionary'),'studyBackDictionary','ghost')+'</nav>';
 let body='<section class="panel stack"><h1>'+esc(tr('studyPractice'))+'</h1>';
 const n=vocabulary.entries.length;
 if(!n)return '<div class="stack study-shell">'+back+body+'<h2>'+esc(tr('studyEmptyTitle'))+'</h2><p>'+esc(tr('studyEmpty'))+'</p>'+button(tr('studyBackDictionary'),'studyBackDictionary','primary')+'</section></div>';
 if(!studyRound)return '<div class="stack study-shell">'+back+body+'<p>'+esc(tr('studyDirections'))+'</p>'+(n===1?'<p class="hint">'+esc(tr('studyOne'))+'</p>':'')+'<div class="practice-directions"><button class="primary" type="button" data-study-direction="nl-meaning">'+esc(tr('studyNlMeaning'))+'</button><button type="button" data-study-direction="meaning-nl">'+esc(tr('studyMeaningNl'))+'</button></div></section></div>';
 const r=studyRound;
 if(r.index>=r.ids.length)return '<div class="stack study-shell">'+back+body+'<h2>'+esc(tr('studyDone'))+'</h2><p>'+esc(tr('studyReviewed'))+': <b>'+r.ids.length+'</b></p><div class="actions">'+button(tr('studyAgain'),'studyPractice','primary')+button(tr('studyBackDictionary'),'studyBackDictionary')+'</div></section></div>';
 const entry=vocabulary.entries.find(e=>e.id===r.ids[r.index]);if(!entry){studyRound=null;return studyPracticePage()}
 const m=studyMeaning(entry,lang),forward=r.direction==='nl-meaning',question=forward?entry.term:m.text,qLang=forward?'nl':m.language,answer=forward?m.text:entry.term,aLang=forward?m.language:'nl';
 body+='<div class="practice-progress"><span>'+esc(tr('studyCard'))+' '+(r.index+1)+'/'+r.ids.length+'</span>'+bar(r.index+1,r.ids.length,tr('studyPractice'))+'</div><p class="hint">'+esc(tr(forward?'studyRecallMeaning':'studyRecallNL'))+'</p><div class="practice-prompt" lang="'+esc(qLang)+'">'+esc(question)+'</div>';
 if(m.language!==lang)body+='<span class="tag">'+esc(StudyLanguages[m.language])+'</span>';
 if(!r.revealed){
  body+='<form id="study-answer-form" class="stack"><label class="vocab-field">'+esc(tr('studyAnswer'))+'<input id="study-answer" name="answer" lang="'+esc(aLang)+'" autocomplete="off" value="'+esc(r.typed)+'"></label><div class="actions"><button type="submit" class="primary">'+esc(tr('studyCheck'))+'</button>'+button(tr('studyReveal'),'studyReveal')+'</div></form>';
 }else{
  body+='<div class="practice-reveal" id="study-model" tabindex="-1">'+(r.typed?'<small>'+esc(tr('studyAnswer'))+'</small><p>'+esc(r.typed)+'</p>':'')+'<small>'+esc(tr('studyModel'))+'</small><h2 lang="'+esc(aLang)+'">'+esc(answer)+'</h2>'+(aLang!==lang&&forward?'<span class="tag">'+esc(StudyLanguages[aLang])+'</span>':'')+(entry.example?'<small>'+esc(tr('exampleLabel'))+'</small><p class="vocab-example" lang="nl">'+esc(entry.example)+'</p>':'')+'<p class="hint">'+esc(tr('studySelfCheck'))+'</p></div>'+button(tr(r.index+1===r.ids.length?'studyFinish':'next'),'studyNext','primary');
 }
 return '<div class="stack study-shell">'+back+body+'</section></div>';
}
function studySummary(sums){
 const ranked=sums.map((s,i)=>({...s,i})).filter(s=>s.total>=4).sort((a,b)=>b.correct/b.total-a.correct/a.total);
 const strong=ranked.filter(s=>s.correct/s.total>=.75).slice(0,2);
 const weak=[...ranked].reverse().filter(s=>s.correct<s.total).slice(0,1);
 const stat=s=>esc(tr('skills')[s.i])+' · '+s.correct+'/'+s.total+' ('+pct(s.correct,s.total)+'%)';
 const noWeak=sums.some(s=>s.total)&&sums.every(s=>s.correct===s.total);
 return '<section class="panel stack study-summary"><h2>'+esc(tr('studySummary'))+'</h2><div class="study-summary-grid"><div><h3>'+esc(tr('studyStrength'))+'</h3>'+(strong.length?strong.map(s=>'<p>'+stat(s)+'</p>').join(''):'<p>'+esc(tr(ranked.length?'studyNoStrong':'studyLimited'))+'</p>')+'</div><div><h3>'+esc(tr('studyWeakness'))+'</h3>'+(weak.length?'<p>'+stat(weak[0])+'</p><p class="hint">'+esc(tr('recommendSkills')[weak[0].i])+'</p>':'<p>'+esc(tr(noWeak?'studyNoWeak':'studyLimited'))+'</p>')+'</div></div><p class="hint">'+esc(tr('studyBased'))+'</p><div class="actions no-print">'+button(tr('studyPlanLink'),'studyPlanJump','primary')+button(tr('studyDictionary'),'studyDictionary')+'</div></section>';
}
function studyPlan(names,hasAnswers,assessed){
 const first=names[0],others=names.slice(1).join(' · ');
 return '<section class="panel stack study-plan" id="study-plan"><h2>'+esc(tr('studyNext'))+'</h2>'+(first?'<p><b>'+esc(tr('studyStartWith'))+':</b> '+esc(first)+'</p>':'')+'<h3>'+esc(tr('studyPlanTitle'))+'</h3>'+(!hasAnswers?'<p class="notice">'+esc(tr('studyPlanIncomplete'))+'</p>':!names.length?'<div class="study-plan-grid">'+[[tr('studyDays1'),'',tr('studyPlanNoErrors')],[tr('studyDays2'),'',tr('studyPlanGood2')],[tr('studyDays3'),'',tr('studyPlanGood3')]].map(([days,topic,desc])=>'<article><b>'+esc(days)+'</b><p>'+esc(desc)+'</p></article>').join('')+'</div>':'<div class="study-plan-grid">'+[[tr('studyDays1'),first,tr('studyPlan1')],[tr('studyDays2'),others||first,tr('studyPlan2')],[tr('studyDays3'),'',tr('studyPlan3')]].map(([days,topic,desc])=>'<article><b>'+esc(days)+'</b>'+(topic?'<span>'+esc(topic)+'</span>':'')+'<p>'+esc(desc)+'</p></article>').join('')+'</div>')+(!assessed&&hasAnswers?'<p class="hint">'+esc(tr('studyPlanIncomplete'))+'</p>':'')+(assessed?'<div class="notice"><b>'+esc(tr('studyRetake'))+'</b><p class="hint">'+esc(tr('studyRetakeNote'))+'</p></div>':'')+'<div class="actions no-print">'+button(tr('reviewAll'),'reviewAll','ghost')+button(tr('studyDictionary'),'studyDictionary','primary')+'</div></section>';
}

const SMART_ROWS=[
'afspraak|appointment|встреча, запись|зустріч, запис|Ik heb morgen een afspraak.|We maken een afspraak voor vrijdag.|Ik wil mijn afspraak verplaatsen.',
'aandacht|attention|внимание|увага|Ik heb aandacht voor details.|De docent vraagt om aandacht.|Dit probleem verdient aandacht.',
'aanbieden|to offer|предлагать|пропонувати|Wij bieden hulp aan.|Mag ik je iets aanbieden?|De winkel biedt korting aan.',
'aanvragen|to apply for|запрашивать, подавать заявку|подавати заявку|Ik wil een paspoort aanvragen.|Je kunt online subsidie aanvragen.|Zij vraagt een vergunning aan.',
'vermijden|to avoid|избегать|уникати|Ik probeer onnodige kosten te vermijden.|We vermijden drukke wegen.|Je kunt fouten vermijden door goed te lezen.',
'begrijpen|to understand|понимать|розуміти|Ik begrijp de vraag.|Begrijp je wat ik bedoel?|Zij probeert de tekst te begrijpen.',
'beslissen|to decide|решать|вирішувати|We moeten vandaag beslissen.|Ik beslis morgen.|Zij heeft zelf beslist.',
'vergelijken|to compare|сравнивать|порівнювати|Ik wil de prijzen vergelijken.|We vergelijken twee producten.|Vergelijk je antwoord met het voorbeeld.',
'veranderen|to change|менять|змінювати|Ik wil mijn planning veranderen.|Het weer kan snel veranderen.|Er is veel veranderd.',
'vergeten|to forget|забывать|забувати|Ik vergeet soms mijn sleutels.|Vergeet je afspraak niet.|Ik ben zijn naam vergeten.'
].map(row=>{const [term,en,ru,uk,...examples]=row.split('|');return {term,meanings:{en,ru,uk,nl:({afspraak:'afgesproken ontmoeting',aandacht:'gerichte belangstelling',aanbieden:'iets beschikbaar stellen',aanvragen:'een officieel verzoek doen',vermijden:'uit de weg gaan',begrijpen:'de betekenis vatten',beslissen:'een keuze maken',vergelijken:'overeenkomsten en verschillen bekijken',veranderen:'anders maken of worden',vergeten:'niet meer weten'})[term]},examples}});
const smartWords=[...SMART_ROWS,...[{"term":"de afspraak","meanings":{"en":"appointment","ru":"встреча, договорённость","uk":"зустріч, домовленість","nl":"een afgesproken ontmoeting"},"examples":["Ik heb een afspraak bij de huisarts.","We maken een afspraak."]},{"term":"de aanvraag","meanings":{"en":"application","ru":"заявление, запрос","uk":"заява, запит","nl":"een officieel verzoek"},"examples":["Mijn aanvraag is goedgekeurd.","Ik dien een aanvraag in."]},{"term":"de aandacht","meanings":{"en":"attention","ru":"внимание","uk":"увага","nl":"belangstelling voor iets"},"examples":["Besteed aandacht aan je uitspraak.","Mag ik even je aandacht?"]},{"term":"een afspraak maken","meanings":{"en":"make an appointment","ru":"записаться на приём","uk":"записатися на прийом","nl":"een ontmoeting plannen"},"examples":["Ik wil een afspraak maken.","Kunnen we voor maandag een afspraak maken?"]},{"term":"de rekening","meanings":{"en":"bill, account","ru":"счёт","uk":"рахунок","nl":"een overzicht van te betalen kosten"},"examples":["Mag ik de rekening?","Ik betaal de rekening morgen."]},{"term":"de verzekering","meanings":{"en":"insurance","ru":"страховка","uk":"страхування","nl":"bescherming tegen financiële risico's"},"examples":["Ik heb een nieuwe verzekering afgesloten.","Wat dekt deze verzekering?"]},{"term":"de woning","meanings":{"en":"dwelling","ru":"жильё","uk":"житло","nl":"een plek om te wonen"},"examples":["We zoeken een betaalbare woning.","De woning heeft drie kamers."]},{"term":"de huur","meanings":{"en":"rent","ru":"арендная плата","uk":"орендна плата","nl":"geld voor het gebruik van iets"},"examples":["De huur is gestegen.","Ik betaal elke maand huur."]},{"term":"de sleutel","meanings":{"en":"key","ru":"ключ","uk":"ключ","nl":"voorwerp waarmee je een slot opent"},"examples":["Waar ligt mijn sleutel?","Ik ben mijn sleutel kwijt."]},{"term":"de buurt","meanings":{"en":"neighborhood","ru":"район, окрестности","uk":"район, околиці","nl":"de omgeving van een plek"},"examples":["Er is een supermarkt in de buurt.","Ik woon in een rustige buurt."]},{"term":"de gemeente","meanings":{"en":"municipality","ru":"муниципалитет","uk":"муніципалітет","nl":"plaatselijk bestuur"},"examples":["Ik maak een afspraak bij de gemeente.","De gemeente organiseert een bijeenkomst."]},{"term":"het formulier","meanings":{"en":"form","ru":"бланк, форма","uk":"бланк, форма","nl":"document om gegevens in te vullen"},"examples":["Vul dit formulier in.","Ik heb het formulier verstuurd."]},{"term":"het bewijs","meanings":{"en":"proof, evidence","ru":"доказательство, подтверждение","uk":"доказ, підтвердження","nl":"iets dat aantoont dat iets waar is"},"examples":["Heb je een bewijs van betaling?","Er is geen bewijs voor die bewering."]},{"term":"het inkomen","meanings":{"en":"income","ru":"доход","uk":"дохід","nl":"geld dat iemand ontvangt"},"examples":["Mijn inkomen is veranderd.","Het inkomen is niet voldoende."]},{"term":"het salaris","meanings":{"en":"salary","ru":"зарплата","uk":"зарплата","nl":"geld dat je voor je werk ontvangt"},"examples":["Wanneer krijg ik mijn salaris?","Het salaris staat op mijn rekening."]},{"term":"de werkgever","meanings":{"en":"employer","ru":"работодатель","uk":"роботодавець","nl":"persoon of organisatie die personeel in dienst heeft"},"examples":["Mijn werkgever biedt een opleiding aan.","Ik bespreek het met mijn werkgever."]},{"term":"de werknemer","meanings":{"en":"employee","ru":"работник","uk":"працівник","nl":"iemand die in loondienst werkt"},"examples":["Elke werknemer krijgt een contract.","De werknemer heeft recht op vakantie."]},{"term":"de vacature","meanings":{"en":"job vacancy","ru":"вакансия","uk":"вакансія","nl":"een beschikbare baan"},"examples":["Ik reageer op een vacature.","Deze vacature lijkt me interessant."]},{"term":"de ervaring","meanings":{"en":"experience","ru":"опыт","uk":"досвід","nl":"kennis door iets mee te maken"},"examples":["Ik heb ervaring in de zorg.","Het was een bijzondere ervaring."]},{"term":"de opleiding","meanings":{"en":"education, training","ru":"образование, обучение","uk":"освіта, навчання","nl":"een traject om kennis en vaardigheden te leren"},"examples":["Ik volg een opleiding.","Hoe lang duurt deze opleiding?"]},{"term":"het diploma","meanings":{"en":"diploma","ru":"диплом","uk":"диплом","nl":"document dat een afgeronde opleiding bevestigt"},"examples":["Ik heb mijn diploma gehaald.","Voor deze baan heb je een diploma nodig."]},{"term":"het gesprek","meanings":{"en":"conversation","ru":"разговор, беседа","uk":"розмова, бесіда","nl":"uitwisseling van woorden"},"examples":["We hebben een goed gesprek gehad.","Morgen heb ik een gesprek met mijn leidinggevende."]},{"term":"de oplossing","meanings":{"en":"solution","ru":"решение","uk":"розв'язання, рішення","nl":"manier om een probleem op te lossen"},"examples":["We zoeken samen een oplossing.","Dit is een praktische oplossing."]},{"term":"de oorzaak","meanings":{"en":"cause","ru":"причина","uk":"причина","nl":"iets waardoor iets gebeurt"},"examples":["Wat is de oorzaak van het probleem?","De oorzaak is nog onbekend."]},{"term":"het gevolg","meanings":{"en":"consequence","ru":"последствие","uk":"наслідок","nl":"resultaat van een gebeurtenis"},"examples":["Wat zijn de gevolgen van deze beslissing?","Dat is een gevolg van de verandering."]},{"term":"het verschil","meanings":{"en":"difference","ru":"разница","uk":"різниця","nl":"dat waarin dingen niet gelijk zijn"},"examples":["Ik zie geen verschil.","Wat is het verschil tussen deze woorden?"]},{"term":"de keuze","meanings":{"en":"choice","ru":"выбор","uk":"вибір","nl":"beslissing tussen mogelijkheden"},"examples":["Dat is jouw keuze.","Ik moet een moeilijke keuze maken."]},{"term":"de mogelijkheid","meanings":{"en":"possibility","ru":"возможность","uk":"можливість","nl":"iets wat kan gebeuren of gedaan kan worden"},"examples":["Er zijn verschillende mogelijkheden.","Is er een mogelijkheid om thuis te werken?"]},{"term":"de verantwoordelijkheid","meanings":{"en":"responsibility","ru":"ответственность","uk":"відповідальність","nl":"plicht om ergens voor te zorgen"},"examples":["Ik neem verantwoordelijkheid voor mijn fouten.","Dat valt onder jouw verantwoordelijkheid."]},{"term":"de behoefte","meanings":{"en":"need","ru":"потребность","uk":"потреба","nl":"iets wat iemand nodig heeft"},"examples":["Ik heb behoefte aan rust.","De behoeften van klanten veranderen."]},{"term":"het gedrag","meanings":{"en":"behavior","ru":"поведение","uk":"поведінка","nl":"de manier waarop iemand zich gedraagt"},"examples":["Zijn gedrag is veranderd.","We bespreken het gedrag van het kind."]},{"term":"de gewoonte","meanings":{"en":"habit","ru":"привычка","uk":"звичка","nl":"iets wat iemand regelmatig doet"},"examples":["Ik wil een slechte gewoonte afleren.","Wandelen is een goede gewoonte."]},{"term":"de omgeving","meanings":{"en":"surroundings, environment","ru":"окружение, среда","uk":"оточення, середовище","nl":"alles rondom iemand of iets"},"examples":["Ik woon in een groene omgeving.","Een rustige omgeving helpt mij."]},{"term":"de ontwikkeling","meanings":{"en":"development","ru":"развитие","uk":"розвиток","nl":"proces van groei of verandering"},"examples":["De ontwikkeling van het kind verloopt goed.","We volgen de ontwikkelingen."]},{"term":"de verbetering","meanings":{"en":"improvement","ru":"улучшение","uk":"покращення","nl":"een verandering waardoor iets beter wordt"},"examples":["Ik merk een duidelijke verbetering.","Er is ruimte voor verbetering."]},{"term":"het onderzoek","meanings":{"en":"research, examination","ru":"исследование, обследование","uk":"дослідження, обстеження","nl":"systematisch zoeken naar kennis"},"examples":["De arts doet onderzoek.","Het onderzoek duurt twee maanden."]},{"term":"het resultaat","meanings":{"en":"result","ru":"результат","uk":"результат","nl":"uitkomst van een activiteit"},"examples":["Ik ben tevreden met het resultaat.","Wanneer krijgen we de resultaten?"]},{"term":"de voorwaarde","meanings":{"en":"condition","ru":"условие","uk":"умова","nl":"eis waaraan voldaan moet worden"},"examples":["Lees de voorwaarden goed.","Dat is een belangrijke voorwaarde."]},{"term":"de toestemming","meanings":{"en":"permission","ru":"разрешение","uk":"дозвіл","nl":"goedkeuring om iets te doen"},"examples":["Je hebt toestemming nodig.","Ik geef geen toestemming."]},{"term":"de uitzondering","meanings":{"en":"exception","ru":"исключение","uk":"виняток","nl":"iets dat afwijkt van een regel"},"examples":["Er is één uitzondering.","Dat is een uitzondering op de regel."]},{"term":"de invloed","meanings":{"en":"influence","ru":"влияние","uk":"вплив","nl":"werking die iets of iemand verandert"},"examples":["Slaap heeft invloed op je gezondheid.","Hij heeft veel invloed op het team."]},{"term":"de mening","meanings":{"en":"opinion","ru":"мнение","uk":"думка","nl":"wat iemand ergens van vindt"},"examples":["Wat is jouw mening?","Ik respecteer je mening."]},{"term":"het voordeel","meanings":{"en":"advantage","ru":"преимущество","uk":"перевага","nl":"een gunstige eigenschap"},"examples":["Wat is het voordeel hiervan?","Thuiswerken heeft voordelen."]},{"term":"het nadeel","meanings":{"en":"disadvantage","ru":"недостаток","uk":"недолік","nl":"een ongunstige eigenschap"},"examples":["Dat is een groot nadeel.","We bespreken de voor- en nadelen."]},{"term":"de uitdaging","meanings":{"en":"challenge","ru":"вызов, сложная задача","uk":"виклик, складне завдання","nl":"een moeilijke maar interessante taak"},"examples":["Dit is een nieuwe uitdaging.","Ik ga de uitdaging aan."]}],...[{"term":"aankomen","meanings":{"en":"arrive","ru":"прибывать","uk":"прибувати","nl":"op de bestemming komen"},"examples":["De trein komt om acht uur aan.","Wanneer kom je aan?"]},{"term":"aantrekken","meanings":{"en":"put on","ru":"надевать","uk":"одягати","nl":"kleding aandoen"},"examples":["Ik trek mijn jas aan.","Trek warme schoenen aan."]},{"term":"afmaken","meanings":{"en":"finish","ru":"заканчивать","uk":"закінчувати","nl":"iets voltooien"},"examples":["Ik wil mijn huiswerk afmaken.","Maak eerst je werk af."]},{"term":"afspreken","meanings":{"en":"arrange to meet","ru":"договариваться о встрече","uk":"домовлятися про зустріч","nl":"een ontmoeting plannen"},"examples":["We spreken morgen af.","Waar zullen we afspreken?"]},{"term":"antwoorden","meanings":{"en":"answer","ru":"отвечать","uk":"відповідати","nl":"een antwoord geven"},"examples":["Kun je mijn vraag beantwoorden? ","Hij antwoordt meteen."]},{"term":"beginnen","meanings":{"en":"begin","ru":"начинать","uk":"починати","nl":"van start gaan"},"examples":["De les begint om negen uur.","Wanneer beginnen we?"]},{"term":"betalen","meanings":{"en":"pay","ru":"платить","uk":"платити","nl":"geld geven voor iets"},"examples":["Ik betaal met mijn pinpas.","Kunnen we hier betalen?"]},{"term":"bezoeken","meanings":{"en":"visit","ru":"посещать","uk":"відвідувати","nl":"ergens of bij iemand op bezoek gaan"},"examples":["We bezoeken een museum.","Ik bezoek mijn oma."]},{"term":"blijven","meanings":{"en":"stay","ru":"оставаться","uk":"залишатися","nl":"niet weggaan"},"examples":["Ik blijf vandaag thuis.","Blijf je hier slapen?"]},{"term":"brengen","meanings":{"en":"bring","ru":"приносить, отвозить","uk":"приносити, відвозити","nl":"iets of iemand ergens heen vervoeren"},"examples":["Ik breng de kinderen naar school.","Kun je dit naar kantoor brengen?"]},{"term":"denken","meanings":{"en":"think","ru":"думать","uk":"думати","nl":"gedachten hebben"},"examples":["Ik denk aan mijn familie.","Wat denk jij daarvan?"]},{"term":"drinken","meanings":{"en":"drink","ru":"пить","uk":"пити","nl":"vloeistof innemen"},"examples":["Ik drink graag thee.","Wil je iets drinken?"]},{"term":"eten","meanings":{"en":"eat","ru":"есть","uk":"їсти","nl":"voedsel nuttigen"},"examples":["We eten om zes uur.","Wat wil je eten?"]},{"term":"geven","meanings":{"en":"give","ru":"давать","uk":"давати","nl":"iets aan iemand overhandigen"},"examples":["Ik geef haar een cadeau.","Kun je mij advies geven?"]},{"term":"halen","meanings":{"en":"fetch","ru":"забирать, доставать","uk":"забирати, діставати","nl":"iets of iemand ophalen"},"examples":["Ik haal brood bij de bakker.","Kun je me van school halen?"]},{"term":"helpen","meanings":{"en":"help","ru":"помогать","uk":"допомагати","nl":"ondersteuning bieden"},"examples":["Ik help mijn buurvrouw.","Kun je me helpen?"]},{"term":"kiezen","meanings":{"en":"choose","ru":"выбирать","uk":"обирати","nl":"een keuze maken"},"examples":["Je mag zelf kiezen.","Ik kies voor de blauwe jas."]},{"term":"kopen","meanings":{"en":"buy","ru":"покупать","uk":"купувати","nl":"iets tegen betaling verkrijgen"},"examples":["Ik koop een nieuwe fiets.","Waar kan ik brood kopen?"]},{"term":"krijgen","meanings":{"en":"get, receive","ru":"получать","uk":"отримувати","nl":"iets ontvangen"},"examples":["Ik krijg morgen bezoek.","Heb je mijn bericht gekregen?"]},{"term":"leren","meanings":{"en":"learn","ru":"учиться, изучать","uk":"вчитися, вивчати","nl":"kennis of vaardigheden opdoen"},"examples":["Ik leer Nederlands.","We leren elke dag nieuwe woorden."]},{"term":"lezen","meanings":{"en":"read","ru":"читать","uk":"читати","nl":"geschreven tekst begrijpen"},"examples":["Ik lees een boek.","Lees de brief goed."]},{"term":"luisteren","meanings":{"en":"listen","ru":"слушать","uk":"слухати","nl":"aandachtig horen"},"examples":["Ik luister naar muziek.","Luister goed naar de uitleg."]},{"term":"maken","meanings":{"en":"make","ru":"делать, создавать","uk":"робити, створювати","nl":"iets vervaardigen of uitvoeren"},"examples":["Ik maak het ontbijt.","We maken een plan."]},{"term":"nemen","meanings":{"en":"take","ru":"брать","uk":"брати","nl":"iets pakken of kiezen"},"examples":["Ik neem de bus.","Neem je een kopje koffie?"]},{"term":"openen","meanings":{"en":"open","ru":"открывать","uk":"відкривати","nl":"open maken"},"examples":["Kun je het raam openen?","De winkel opent om tien uur."]},{"term":"praten","meanings":{"en":"talk","ru":"разговаривать","uk":"розмовляти","nl":"met woorden communiceren"},"examples":["We praten over het werk.","Ik praat met mijn docent."]},{"term":"schrijven","meanings":{"en":"write","ru":"писать","uk":"писати","nl":"tekst maken"},"examples":["Ik schrijf een e-mail.","Schrijf je naam op."]},{"term":"sluiten","meanings":{"en":"close","ru":"закрывать","uk":"закривати","nl":"dichtmaken"},"examples":["Sluit de deur, alsjeblieft.","De winkel sluit om zes uur."]},{"term":"vinden","meanings":{"en":"find, think","ru":"находить, считать","uk":"знаходити, вважати","nl":"iets aantreffen of een mening hebben"},"examples":["Ik kan mijn sleutel niet vinden.","Ik vind dit boek interessant."]},{"term":"vragen","meanings":{"en":"ask","ru":"спрашивать, просить","uk":"запитувати, просити","nl":"om informatie of iets anders verzoeken"},"examples":["Ik vraag de weg.","Mag ik iets vragen?"]},{"term":"wachten","meanings":{"en":"wait","ru":"ждать","uk":"чекати","nl":"blijven tot iets gebeurt"},"examples":["Ik wacht op de bus.","Kun je even wachten?"]},{"term":"werken","meanings":{"en":"work","ru":"работать","uk":"працювати","nl":"arbeid verrichten"},"examples":["Ik werk in een winkel.","Waar werk jij?"]},{"term":"zoeken","meanings":{"en":"search","ru":"искать","uk":"шукати","nl":"proberen iets te vinden"},"examples":["Ik zoek mijn telefoon.","Zij zoekt een baan."]},{"term":"begrip","meanings":{"en":"understanding","ru":"понимание","uk":"розуміння","nl":"inzicht of begrip voor iemand"},"examples":["Bedankt voor je begrip.","Ik heb begrip voor je situatie."]},{"term":"bereiken","meanings":{"en":"reach","ru":"достигать","uk":"досягати","nl":"bij een doel komen"},"examples":["We willen ons doel bereiken.","Je kunt mij telefonisch bereiken."]},{"term":"bespreken","meanings":{"en":"discuss","ru":"обсуждать","uk":"обговорювати","nl":"samen over iets praten"},"examples":["We bespreken het probleem.","Ik wil dit met je bespreken."]},{"term":"betekenen","meanings":{"en":"mean","ru":"означать","uk":"означати","nl":"een betekenis hebben"},"examples":["Wat betekent dit woord?","Dat betekent veel voor mij."]},{"term":"ervaren","meanings":{"en":"experience","ru":"испытывать","uk":"відчувати, зазнавати","nl":"iets meemaken"},"examples":["Ik ervaar veel stress.","Hoe ervaar jij de lessen?"]},{"term":"ontwikkelen","meanings":{"en":"develop","ru":"развивать","uk":"розвивати","nl":"laten groeien of verbeteren"},"examples":["Ik wil mijn vaardigheden ontwikkelen.","Het bedrijf ontwikkelt een nieuw product."]},{"term":"verbeteren","meanings":{"en":"improve","ru":"улучшать","uk":"покращувати","nl":"beter maken"},"examples":["Ik wil mijn uitspraak verbeteren.","We verbeteren de kwaliteit."]},{"term":"vertrouwen","meanings":{"en":"trust","ru":"доверять","uk":"довіряти","nl":"geloven dat iemand betrouwbaar is"},"examples":["Ik vertrouw op mijn collega.","Je kunt mij vertrouwen."]},{"term":"voorstellen","meanings":{"en":"suggest, introduce","ru":"предлагать, представлять","uk":"пропонувати, представляти","nl":"een idee geven of iemand introduceren"},"examples":["Ik stel een andere oplossing voor.","Mag ik mezelf voorstellen?"]},{"term":"waarschuwen","meanings":{"en":"warn","ru":"предупреждать","uk":"попереджати","nl":"op een gevaar wijzen"},"examples":["Ik waarschuw je voor de gladheid.","De politie waarschuwt de bewoners."]},{"term":"zich aanpassen","meanings":{"en":"adapt","ru":"приспосабливаться","uk":"пристосовуватися","nl":"zich naar omstandigheden voegen"},"examples":["Ik moet me aanpassen aan de situatie.","Kinderen passen zich vaak snel aan."]}],...STUDY_CARDS.flat().map(c=>({...c,examples:[c.example]}))];
function smartLookup(form){
 const input=form.elements.namedItem('term'), q=input.value.trim().toLowerCase(), box=form.querySelector('#smart-results');
 if(!box)return;box.replaceChildren();if(!q)return;
 const matches=smartWords.filter(c=>c.term.toLowerCase().replace(/^(de|het|een) /,'').startsWith(q)||c.term.toLowerCase().startsWith(q)).slice(0,12);
 const exact=matches.find(c=>c.term.toLowerCase()===q||c.term.toLowerCase().replace(/^(de|het|een) /,'')===q);
 function choose(c){input.value=c.term;const ml=form.elements.namedItem('meaningLang').value;form.elements.namedItem('meaning').value=c.meanings[ml]||'';studyDraft.meaningDrafts={...c.meanings};readStudyDraft(form);box.replaceChildren();for(const example of c.examples){const b=document.createElement('button');b.type='button';b.textContent=example;b.onclick=()=>{form.elements.namedItem('example').value=example;readStudyDraft(form);};box.append(b);}}
 if(exact){choose(exact);return;}
 for(const c of matches){const b=document.createElement('button');b.type='button';b.textContent=c.term+' — '+(c.meanings[form.elements.namedItem('meaningLang').value]||'');b.onclick=()=>choose(c);box.append(b);}
}
document.addEventListener('input',e=>{if(e.target.id==='study-term'&&studyDraft&&!studyDraft.id)smartLookup(e.target.form);});
