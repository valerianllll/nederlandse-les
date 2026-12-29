'use strict';
// Video lessons are independent of the placement test and keep their own local progress.
Object.assign(WORDS,{
 videoSendTitle:['Stuur je antwoorden naar je docent','Отправить ответы преподавателю','Надіслати відповіді викладачу','Send answers to your teacher'],
 videoLearnerName:['Naam of herkenbare bijnaam','Имя или знакомый преподавателю псевдоним','Ім’я або відомий викладачу псевдонім','Name or nickname your teacher recognizes'],
 videoSendNote:['Vrijwillig: je naam of bijnaam, de les en je ingevulde antwoorden worden alleen voor de docent opgeslagen. Deel geen contactgegevens of andere persoonlijke informatie. Zonder verzenden kun je zelfstandig oefenen.','По желанию: имя или псевдоним, урок и заполненные ответы сохранятся для проверки преподавателем. Не указывайте контакты и другие личные данные. Можно заниматься самостоятельно без отправки.','За бажанням: ім’я або псевдонім, урок і заповнені відповіді зберігатимуться для перевірки викладачем. Не вказуйте контакти й інші особисті дані. Можна займатися без надсилання.','Optional: your name or nickname, lesson and completed answers are stored for your teacher to review. Do not enter contact details or other personal information. You can practise without submitting.'],
 videoSendButton:['Antwoorden versturen','Отправить ответы','Надіслати відповіді','Send answers'],
 videoSendNameNeeded:['Vul je naam of bijnaam in.','Укажите имя или псевдоним.','Вкажіть ім’я або псевдонім.','Enter your name or nickname.'],
 videoSendAnswerNeeded:['Beantwoord minstens één vraag.','Ответьте хотя бы на один вопрос.','Дайте відповідь хоча б на одне запитання.','Answer at least one question.'],
 videoSendSending:['Versturen…','Отправляем…','Надсилаємо…','Sending…'],
 videoSendSuccess:['Verstuurd naar je docent.','Ответы отправлены преподавателю.','Відповіді надіслано викладачу.','Answers sent to your teacher.'],
 videoSendError:['Versturen mislukt. Je antwoorden blijven hier bewaard; probeer opnieuw.','Не удалось отправить. Ответы остались в браузере; попробуйте ещё раз.','Не вдалося надіслати. Відповіді залишилися у браузері; спробуйте ще раз.','Sending failed. Your answers remain in this browser; try again.'],
 videoVideoNotice:['De video wordt geladen via YouTube. Je bepaalt zelf wanneer je afspeelt.','Видео загружается через YouTube. Воспроизведение запускаете вы.','Відео завантажується через YouTube. Відтворення запускаєте ви.','The video loads through YouTube. You choose when to play.'],
 videoWrittenLabel:['Schriftelijke antwoorden','Письменные ответы','Письмові відповіді','Written answers'],
 videoOpened:['Openen','Открыть','Відкрити','Open'],

 videoLibrary:['Videolessen','Видеоуроки','Відеоуроки','Video lessons'],
 videoLead:['Leer Nederlands met echte video’s, woordenschat en oefeningen.','Изучайте нидерландский с помощью видео, лексики и упражнений.','Вивчайте нідерландську за допомогою відео, лексики й вправ.','Learn Dutch with real videos, vocabulary and exercises.'],
 videoAll:['Alle','Все','Усі','All'],
 videoLevel:['Niveau','Уровень','Рівень','Level'],
 videoTopic:['Onderwerp','Тема','Тема','Topic'],
 videoGrammarFilter:['Grammatica','Грамматика','Граматика','Grammar'],
 videoDuration:['Fragmentduur','Длительность фрагмента','Тривалість фрагмента','Clip duration'],
 videoMinutes:['min','мин','хв','min'],
 videoEmpty:['De eerste videolessen worden voorbereid.','Первые видеоуроки готовятся к публикации.','Перші відеоуроки готуються до публікації.','The first video lessons are being prepared.'],
 videoNoMatch:['Geen lessen met deze filters.','Нет уроков по выбранным фильтрам.','Немає уроків за вибраними фільтрами.','No lessons match these filters.'],
 videoResetFilters:['Filters wissen','Сбросить фильтры','Скинути фільтри','Clear filters'],
 videoPreview:['Lesopbouw bekijken','Посмотреть структуру урока','Переглянути структуру уроку','Preview lesson structure'],
 videoPreviewTitle:['Zo ziet een videoles eruit','Как будет выглядеть видеоурок','Як виглядатиме відеоурок','How a video lesson works'],
 videoPreviewNote:['Dit is een sjabloon, geen gepubliceerde les. Video en opdrachten worden toegevoegd na controle.','Это шаблон, а не опубликованный урок. Видео и задания появятся после проверки.','Це шаблон, а не опублікований урок. Відео й вправи з’являться після перевірки.','This is a template, not a published lesson. Videos and exercises will be added after review.'],
 videoDirections:['Instructies','Инструкции','Інструкції','Directions'],
 videoVocab:['Woordenschat','Лексика','Лексика','Vocabulary'],
 videoBackground:['Achtergrond','Контекст','Контекст','Background'],
 videoWatch:['Video bekijken','Посмотреть видео','Переглянути відео','Watch video'],
 videoQuestions:['Luistervragen','Вопросы по видео','Запитання до відео','Listening questions'],
 videoReview:['Woordenschat oefenen','Закрепление лексики','Закріплення лексики','Vocabulary review'],
 videoGrammar:['Grammatica','Грамматика','Граматика','Grammar'],
 videoSentence:['Zinnen bouwen','Составление предложений','Побудова речень','Sentence building'],
 videoRepeat:['Luister en herhaal','Слушайте и повторяйте','Слухайте й повторюйте','Listen & repeat'],
 videoDiscussion:['Gesprek','Обсуждение','Обговорення','Discussion'],
 videoScript:['Transcript','Текст видео','Текст відео','Transcript'],
 videoNext:['Kijk verder','Следующие уроки','Наступні уроки','Watch next'],
 videoDirectionText:['Lees de woorden en de achtergrond. Kijk eerst zonder ondertiteling (zet CC uit als die al aanstaat). Beantwoord de luistervragen. Kijk opnieuw met ondertiteling indien nodig, oefen de taal en lees het transcript pas daarna.','Изучите слова и контекст. Первый раз посмотрите видео без субтитров (отключите CC, если они уже включены). Ответьте на вопросы. Затем при необходимости пересмотрите с субтитрами, выполните упражнения и откройте текст.','Вивчіть слова й контекст. Спочатку перегляньте відео без субтитрів (вимкніть CC, якщо вони вже увімкнені). Дайте відповіді. За потреби перегляньте з субтитрами, виконайте вправи й відкрийте текст.','Learn the vocabulary and background. Watch first without captions (turn CC off if already enabled). Answer the listening questions. Rewatch with captions if needed, practise, and then open the transcript.'],
 videoVocabText:['Leer de woorden in de context van de video en bewaar ze in je woordenlijst.','Слова и выражения из видео с переводом, примерами и сохранением в словарь.','Слова й вирази з відео з перекладом, прикладами та збереженням у словник.','Learn words and expressions from the video with meanings, examples and vocabulary saving.'],
 videoBackgroundText:['Lees de context en denk na over de vragen voordat je kijkt.','Познакомьтесь с контекстом и ответьте на подготовительные вопросы.','Ознайомтеся з контекстом та підготовчими запитаннями.','Read the context and consider warm-up questions before watching.'],
 videoQuestionText:['Beantwoord de vragen over wat je hebt gehoord.','Ответьте на вопросы по содержанию видео; при необходимости пересмотрите его.','Дайте відповіді на запитання до відео; за потреби перегляньте його знову.','Answer questions about what you heard; watch again if needed.'],
 videoReviewText:['Kies of schrijf het juiste woord of de juiste uitdrukking.','Выбирайте или вписывайте подходящие слова и выражения.','Обирайте або вписуйте відповідні слова й вирази.','Choose or type the right word or expression.'],
 videoGrammarText:['Oefen een grammaticaal onderwerp uit de les.','Отработайте грамматическую тему урока с пояснениями.','Відпрацюйте граматичну тему уроку з поясненнями.','Practise the lesson’s grammar topic with explanations.'],
 videoSentenceText:['Maak een zin met de gegeven woorden en vergelijk met het voorbeeld.','Составьте предложение из заданных слов и сравните с образцом.','Складіть речення із заданих слів і порівняйте зі зразком.','Build a sentence using the given words and compare with a model.'],
 videoRepeatText:['Speel korte fragmenten af en herhaal de zinnen hardop.','Прослушивайте короткие фрагменты и повторяйте фразы вслух.','Прослуховуйте короткі фрагменти й повторюйте фрази вголос.','Play short clips and repeat the phrases aloud.'],
 videoDiscussionText:['Bespreek de open vragen in het Nederlands.','Обсудите открытые вопросы по-голландски.','Обговоріть відкриті запитання нідерландською.','Discuss open-ended questions in Dutch.'],
 videoScriptText:['Lees de tekst na het luisteren en vergelijk met wat je hebt gehoord.','Прочитайте текст после прослушивания и сравните с тем, что услышали.','Прочитайте текст після прослуховування й порівняйте з тим, що почули.','Read the text after listening and compare it with what you heard.'],
 videoScriptSummary:['Samenvatting in het Nederlands (geen letterlijk transcript)','Учебный пересказ на нидерландском (не дословный текст)','Навчальний переказ нідерландською (не дослівний текст)','Dutch learning summary (not a verbatim transcript)'],
 videoScriptUnavailable:['Het volledige transcript is nog niet beschikbaar. Gebruik de optionele ondertiteling in de videospeler.','Полный текст пока недоступен. Можно включить субтитры в видеоплеере.','Повний текст поки недоступний. Можна ввімкнути субтитри у відеоплеєрі.','The full transcript is not available yet. You can enable optional captions in the video player.'],
 videoNextText:['Kies een volgende les op hetzelfde niveau of onderwerp.','Выберите следующий урок по уровню или теме.','Оберіть наступний урок за рівнем або темою.','Choose another lesson at the same level or on the same topic.'],
 videoBack:['Naar videolessen','К видеоурокам','До відеоуроків','Back to video lessons'],
 videoPlay:['Video laden','Загрузить видео','Завантажити відео','Load video'],
 videoExternal:['Open op YouTube','Открыть на YouTube','Відкрити на YouTube','Open on YouTube'],
 videoPrivacy:['Bij het laden van de video maakt je browser verbinding met YouTube.','При загрузке видео браузер подключится к YouTube.','Під час завантаження відео браузер підключиться до YouTube.','Loading the video connects your browser to YouTube.'],
 videoClip:['Fragment afspelen','Воспроизвести фрагмент','Відтворити фрагмент','Play clip'],
 videoCheck:['Controleren','Проверить','Перевірити','Check'],
 videoShow:['Toon antwoord','Показать ответ','Показати відповідь','Show answer'],
 videoMaterialSource:['Bron van de video en het transcript','Источник видео и текста','Джерело відео й тексту','Video and transcript source'],
 videoIndependent:['Onafhankelijke leeroefeningen van Nederlandse Les.','Самостоятельные учебные задания Nederlandse Les.','Самостійні навчальні вправи Nederlandse Les.','Independent learning exercises by Nederlandse Les.'],
 videoCorrectAnswer:['Juiste antwoord','Правильный ответ','Правильна відповідь','Correct answer'],
 videoModel:['Voorbeeldantwoord','Пример ответа','Приклад відповіді','Model answer'],
 videoCorrect:['Goed!','Верно!','Правильно!','Correct!'],
 videoIncorrect:['Nog niet helemaal.','Пока не совсем верно.','Поки не зовсім правильно.','Not quite.'],
 videoTry:['Probeer het opnieuw','Попробовать ещё раз','Спробувати ще раз','Try again'],
 videoSelect:['Selecteer een antwoord of voer eerst tekst in.','Выберите ответ или сначала введите текст.','Оберіть відповідь або спочатку введіть текст.','Choose an answer or enter some text first.'],
 videoOpenAnswer:['Andere formuleringen zijn mogelijk.','Возможны другие правильные формулировки.','Можливі інші правильні формулювання.','Other correct phrasings are possible.'],
 videoProgress:['Gecontroleerd','Проверено','Перевірено','Checked'],
 videoNotAvailable:['Nog geen les beschikbaar.','Урок пока недоступен.','Урок поки недоступний.','Lesson not available yet.'],
 videoSource:['Uit een videoles','Из видеоурока','З відеоуроку','From a video lesson'],
 videoStorage:['Je voortgang kon niet worden opgeslagen.','Не удалось сохранить прогресс урока.','Не вдалося зберегти прогрес уроку.','Your lesson progress could not be saved.'],
 videoShowText:['Tekst tonen','Показать текст','Показати текст','Show text'],
 videoOwnAnswer:['Je antwoord','Ваш ответ','Ваша відповідь','Your answer'],
 videoUnder2:['Tot 2 min','До 2 мин','До 2 хв','Up to 2 min'],
 video2to4:['2–4 min','2–4 мин','2–4 хв','2–4 min'],
 videoOver4:['Meer dan 4 min','Более 4 мин','Понад 4 хв','Over 4 min']
});
const VIDEO_TOPICS={daily:['Dagelijks leven','Повседневная жизнь','Повсякденне життя','Everyday life'],work:['Werk','Работа','Робота','Work'],education:['Onderwijs','Образование','Освіта','Education'],food:['Eten en drinken','Еда и напитки','Їжа й напої','Food & drink'],health:['Gezondheid','Здоровье','Здоров’я','Health'],travel:['Reizen','Путешествия','Подорожі','Travel'],society:['Samenleving','Общество','Суспільство','Society'],culture:['Cultuur','Культура','Культура','Culture']};
const VIDEO_GRAMMAR={past:['Verleden tijd','Прошедшее время','Минулий час','Past tense'],present:['Tegenwoordige tijd','Настоящее время','Теперішній час','Present tense'],order:['Woordvolgorde','Порядок слов','Порядок слів','Word order'],prepositions:['Voorzetsels','Предлоги','Прийменники','Prepositions'],articles:['Lidwoorden','Артикли','Артиклі','Articles'],separable:['Scheidbare werkwoorden','Разделяемые глаголы','Відокремлювані дієслова','Separable verbs'],other:['Overige grammatica','Другие темы','Інші теми','Other grammar']};
const VIDEO_SECTIONS=[['videoDirections','videoDirectionText'],['videoVocab','videoVocabText'],['videoBackground','videoBackgroundText'],['videoQuestions','videoQuestionText'],['videoReview','videoReviewText'],['videoGrammar','videoGrammarText'],['videoSentence','videoSentenceText'],['videoRepeat','videoRepeatText'],['videoDiscussion','videoDiscussionText'],['videoScript','videoScriptText'],['videoNext','videoNextText']];
const VIDEO_FILTERS={level:'all',topic:'all',grammar:'all',duration:'all'};
const VIDEO_PROGRESS_KEY='nederlandse-les-video-progress-v1';
let videoActive='',videoFilters={...VIDEO_FILTERS},videoProgress=Object.create(null),videoStorageOK=true;
const videoLocal=x=>typeof x==='string'?x:x?.[lang]??x?.nl??'';
const videoLabel=x=>x[LANGS.indexOf(lang)];
const videoValidId=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(x);
function videoValidRange(x){return !!x&&Number.isInteger(x.start)&&x.start>=0&&(x.end===null||(Number.isInteger(x.end)&&x.end>x.start))}
function videoClipDuration(x){return x.end===null?NaN:x.end-x.start}
function videoClipTime(seconds){return Number.isFinite(seconds)?Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):'—'}
function videoClipLabel(x){return tr('videoDuration')+': '+videoClipTime(videoClipDuration(x))}
function videoCatalog(){return (typeof VIDEO_LESSONS==='undefined'?[]:VIDEO_LESSONS).filter(x=>x?.published===true&&videoValidId(x.id)&&L.includes(x.level)&&Object.hasOwn(VIDEO_TOPICS,x.topic)&&typeof x.youtube==='string'&&/^[A-Za-z0-9_-]{11}$/.test(x.youtube)&&videoValidRange(x))}
function videoLesson(){return videoCatalog().find(x=>x.id===videoActive)}
function videoLoad(){try{const raw=JSON.parse(localStorage.getItem(VIDEO_PROGRESS_KEY)||'{}');if(raw&&typeof raw==='object'&&!Array.isArray(raw))for(const x of videoCatalog())if(raw[x.id]&&typeof raw[x.id]==='object')videoProgress[x.id]=raw[x.id];}catch{videoStorageOK=false}}
function videoSave(){try{localStorage.setItem(VIDEO_PROGRESS_KEY,JSON.stringify(videoProgress));videoStorageOK=true}catch{videoStorageOK=false;notify(tr('videoStorage'))}}
function videoItemState(key){const lesson=videoLesson();if(!lesson)return {};const p=videoProgress[lesson.id]??=(Object.create(null));return p[key]??=(Object.create(null))}
function videoFilterList(){return videoCatalog().filter(x=>(videoFilters.level==='all'||x.level===videoFilters.level)&&(videoFilters.topic==='all'||x.topic===videoFilters.topic)&&(videoFilters.grammar==='all'||x.grammar?.includes(videoFilters.grammar))&&(videoFilters.duration==='all'||(videoFilters.duration==='short'?videoClipDuration(x)<=120:videoFilters.duration==='medium'?videoClipDuration(x)>120&&videoClipDuration(x)<=240:videoClipDuration(x)>240)))}
function videoSelect(key,label,values){return '<label class="vocab-field">'+esc(tr(label))+'<select data-video-filter="'+key+'">'+[['all',tr('videoAll')],...values].map(([value,label])=>'<option value="'+esc(value)+'"'+(videoFilters[key]===value?' selected':'')+'>'+esc(label)+'</option>').join('')+'</select></label>'}
function videoCard(x){return '<article class="panel video-card stack"><div class="video-card-meta"><span class="tag">'+esc(x.level)+'</span><span>'+esc(videoLabel(VIDEO_TOPICS[x.topic]))+' · '+esc(videoClipLabel(x))+'</span></div><h2 lang="nl">'+esc(x.title)+'</h2><p>'+esc(videoLocal(x.description))+'</p><button class="secondary" type="button" data-video-open="'+esc(x.id)+'">'+esc(tr('videoWatch'))+' →</button><a href="'+localizedPath(lang)+'videos/'+esc(x.id)+'/" class="hint">'+esc(ui().video)+' →</a></article>'}
function videoLibraryPage(){const all=videoCatalog(),items=videoFilterList();return '<div class="stack video-shell"><nav>'+button('← '+tr('studyBackHome'),'pause','ghost')+'</nav><section class="video-heading"><p class="eyebrow">A1–B2</p><h1>'+esc(tr('videoLibrary'))+'</h1><p>'+esc(tr('videoLead'))+'</p></section><section class="panel stack"><div class="video-filters">'+videoSelect('level','videoLevel',L.map(l=>[l,l]))+videoSelect('topic','videoTopic',Object.entries(VIDEO_TOPICS).map(([k,v])=>[k,videoLabel(v)]))+videoSelect('grammar','videoGrammarFilter',Object.entries(VIDEO_GRAMMAR).map(([k,v])=>[k,videoLabel(v)]))+videoSelect('duration','videoDuration',[['short',tr('videoUnder2')],['medium',tr('video2to4')],['long',tr('videoOver4')]])+'</div><div class="video-toolbar"><span class="hint">'+items.length+' / '+all.length+'</span>'+button(tr('videoResetFilters'),'videoResetFilters','ghost')+'</div></section>'+(items.length?'<div class="video-grid">'+items.map(videoCard).join('')+'</div>':'<section class="panel video-empty stack"><div class="video-play-mark" aria-hidden="true">▶</div><h2>'+esc(tr(all.length?'videoNoMatch':'videoEmpty'))+'</h2>'+(!all.length?'<p>'+esc(tr('videoPreviewNote'))+'</p>'+button(tr('videoPreview'),'videoPreview','secondary'):'')+'</section>')+'</div>'}
// Keep original section indices stable for existing lesson drafts; repeat is paused until precise clips can be verified.
const VIDEO_VISIBLE_SECTIONS=[0,1,2,3,4,5,6,8,9,10];
function videoNav(){return '<nav class="video-lesson-nav" aria-label="'+esc(tr('videoDirections'))+'">'+VIDEO_VISIBLE_SECTIONS.map(i=>'<button type="button" data-video-jump="'+i+'">'+esc(tr(VIDEO_SECTIONS[i][0]))+'</button>').join('')+'</nav>'}
function videoSection(i,content){const [title,desc]=VIDEO_SECTIONS[i];return '<details class="panel video-section" id="video-section-'+i+'"'+(i===0?' open':'')+'><summary><h2>'+esc(tr(title))+'</h2><span class="video-chevron" aria-hidden="true">⌄</span></summary><div class="stack video-section-body"><p class="hint">'+esc(tr(desc))+'</p>'+content+'</div></details>'}
function videoPreviewPage(){return '<div class="stack video-shell"><nav>'+button('← '+tr('videoBack'),'videoLibrary','ghost')+'</nav><section class="video-heading"><h1>'+esc(tr('videoPreviewTitle'))+'</h1><p>'+esc(tr('videoPreviewNote'))+'</p></section>'+videoNav()+VIDEO_VISIBLE_SECTIONS.map(i=>videoSection(i,i===2?'<div class="video-placeholder"><span aria-hidden="true">▶</span>'+esc(tr('videoWatch'))+'</div>':'')).join('')+'</div>'}
function videoPlayer(x){const url=videoEmbedURL(x);return '<div class="video-player-wrap" id="video-player-main"><iframe title="'+esc(x.title)+'" src="'+esc(url)+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>'}
function videoEmbedURL(x,clip=x,autoplay=false){
 if(!videoValidRange(x)||!videoValidRange(clip)||clip.start<x.start||(x.end!==null&&(clip.end===null||clip.end>x.end))||!/^[A-Za-z0-9_-]{11}$/.test(x.youtube))return '';
 const params=new URLSearchParams({autoplay:autoplay?'1':'0',rel:'0',playsinline:'1',cc_load_policy:'0',start:String(clip.start)});
 if(clip.end!==null)params.set('end',String(clip.end));
 return 'https://www.youtube-nocookie.com/embed/'+x.youtube+'?'+params.toString()
}
function videoSidebar(x){return '<aside class="video-sticky panel stack"><div class="video-player-heading"><b>'+esc(tr('videoWatch'))+'</b><span class="tag">'+videoClipTime(videoClipDuration(x))+'</span></div>'+videoPlayer(x)+'<div class="video-player-links"><a href="https://www.youtube.com/watch?v='+x.youtube+'&amp;t='+x.start+'s" target="_blank" rel="noopener noreferrer">'+esc(tr('videoExternal'))+' ↗</a><button type="button" class="ghost" data-video-submit-jump>'+esc(tr('videoSendTitle'))+'</button></div><p class="hint video-player-note">'+esc(tr('videoVideoNotice'))+'</p></aside>'}
function videoVocabCard(x,w,i){const c={...w,topic:x.title,source:{kind:'video',lesson:x.id}};const saved=vocabulary.match(c);return '<article class="video-word"><div><h3 lang="nl">'+esc(w.term)+'</h3><p>'+studyMeaningMarkup(c)+'</p>'+(w.example?'<p class="vocab-example" lang="nl">'+esc(w.example)+'</p>':'')+'</div><button type="button" class="secondary" data-video-save="'+i+'"'+(saved?' disabled':'')+'>'+esc(tr(saved?'studyAlreadySaved':'studyAdd'))+'</button></article>'}
function videoSaveWord(i){const x=videoLesson(),w=x?.vocabulary?.[i];if(!w)return;const card={...w,topic:x.title,source:{kind:'video',lesson:x.id}};const r=vocabulary.add(card);if(r.duplicate||r.saved){const btn=document.querySelector('[data-video-save="'+i+'"]');if(btn){btn.disabled=true;btn.textContent=tr('studyAlreadySaved')}notifyStudySaved(r.duplicate?0:1,[r.entry.id])}else notify(tr('studyStorageWarning'))}
function videoExerciseLists(x){return [x.questions||[],x.review||[],x.grammarExercises||[],x.sentences||[]]}
function videoNorm(x){return String(x??'').normalize('NFKC').trim().toLocaleLowerCase('nl').replace(/\s+/g,' ').replace(/[.!?]+$/,'')}
function videoGrade(q,value){if(q.type==='model')return null;if(q.type==='choice'||q.type==='multi'){const picked=Array.isArray(value)?value:[];return picked.length===q.correct.length&&q.correct.every(i=>picked.includes(i))}return (q.answers||[]).some(a=>videoNorm(a)===videoNorm(value))}
function videoTaskTitle(key,prompt){const clean=String(videoLocal(prompt)).replace(/^\s*\d{1,2}:\d{2}(?:\s*[–—-]\s*\d{1,2}:\d{2})?\s*[·:–—-]\s*/,'');return (Number(key.split('-')[1])+1)+'. '+clean;}
function videoQuestion(key,q){const s=videoItemState(key),answer=s.answer??(q.type==='choice'||q.type==='multi'?[]:'');let fields='';
 if(q.type==='choice'||q.type==='multi')fields=(q.options||[]).map((o,i)=>'<label class="video-choice"><input type="'+(q.type==='multi'?'checkbox':'radio')+'" name="video-answer-'+key+'" data-video-answer="'+key+'" value="'+i+'"'+(Array.isArray(answer)&&answer.includes(i)?' checked':'')+'><span lang="nl">'+esc(videoLocal(o))+'</span></label>').join('');
 else fields='<label class="vocab-field">'+esc(tr('videoOwnAnswer'))+'<textarea rows="2" data-video-answer="'+key+'" maxlength="2000" lang="nl">'+esc(typeof answer==='string'?answer:'')+'</textarea></label>';
 const correct=q.type==='choice'||q.type==='multi'?(q.correct||[]).map(i=>videoLocal(q.options[i])).join(' · '):(q.answers||[]).join(' / ');
 const feedback=s.checked||s.revealed?'<div class="video-feedback'+(s.checked&&!s.revealed&&q.type!=='model'?(videoGrade(q,answer)?' good':' retry'):'')+'" role="status">'+(s.checked&&!s.revealed&&q.type!=='model'?'<strong>'+esc(tr(videoGrade(q,answer)?'videoCorrect':'videoIncorrect'))+'</strong>':'')+'<p><b>'+esc(tr(q.type==='model'?'videoModel':'videoCorrectAnswer'))+':</b> <span lang="nl">'+esc(correct)+'</span></p>'+(q.explanation?'<p>'+esc(videoLocal(q.explanation))+'</p>':'')+(q.type==='model'?'<small>'+esc(tr('videoOpenAnswer'))+'</small>':'')+'</div>':'';
 return '<article class="video-exercise stack" id="video-q-'+key+'"><h3 lang="nl">'+esc(videoTaskTitle(key,q.prompt))+'</h3>'+fields+'<div class="actions"><button type="button" class="secondary" data-video-check="'+key+'">'+esc(tr(q.type==='model'?'videoShow':'videoCheck'))+'</button>'+(q.type==='model'?'':'<button type="button" class="ghost" data-video-reveal="'+key+'">'+esc(tr('videoShow'))+'</button>')+(s.checked||s.revealed?'<button type="button" class="ghost" data-video-retry="'+key+'">'+esc(tr('videoTry'))+'</button>':'')+'</div>'+feedback+'</article>'
}
function videoQuestionByKey(key){if(!/^\d+-\d+$/.test(key))return null;const [group,i]=key.split('-').map(Number);return videoLesson()&&videoExerciseLists(videoLesson())[group]?.[i]}
function videoUpdateQuestion(key){const q=videoQuestionByKey(key),el=document.getElementById('video-q-'+key);if(q&&el)el.outerHTML=videoQuestion(key,q);const count=document.getElementById('video-progress');if(count)count.textContent=videoProgressText(videoLesson())}
function videoAnswerInput(el){const key=el.dataset.videoAnswer,q=videoQuestionByKey(key);if(!q)return;const s=videoItemState(key);if(q.type==='choice')s.answer=[Number(el.value)];else if(q.type==='multi'){const picked=Array.isArray(s.answer)?s.answer:[];s.answer=el.checked?[...new Set([...picked,Number(el.value)])]:picked.filter(i=>i!==Number(el.value))}else s.answer=el.value.slice(0,2000);if(s.checked||s.revealed){s.checked=false;s.revealed=false;document.getElementById('video-q-'+key)?.querySelector('.video-feedback')?.remove();const p=document.getElementById('video-progress');if(p)p.textContent=videoProgressText(videoLesson())}videoSave()}
function videoCheckQuestion(key,mode){const q=videoQuestionByKey(key);if(!q)return;const s=videoItemState(key),was=!!(s.checked||s.revealed);if(mode==='retry'){delete s.answer;s.checked=false;s.revealed=false}else if(mode==='reveal'||q.type==='model'){s.revealed=true}else{if(!s.answer?.length||typeof s.answer==='string'&&!s.answer.trim()){notify(tr('videoSelect'));return}s.checked=true;s.revealed=false}videoSave();videoUpdateQuestion(key);videoRefreshSubmit();if(mode!=='retry'&&!was&&typeof NLStudyAnalytics!=='undefined'){const x=videoLesson(),grade=s.checked?videoGrade(q,s.answer):null;NLStudyAnalytics.send(grade===null?'video_reveal':grade?'video_correct':'video_incorrect',x.id);const complete=videoExerciseLists(x).every((list,g)=>list.every((_,i)=>{const a=videoProgress[x.id]?.[g+'-'+i];return a?.checked||a?.revealed}));if(complete)NLStudyAnalytics.send('video_complete',x.id)}}
function videoProgressText(x){let checked=0,total=0;videoExerciseLists(x).forEach((list,g)=>list.forEach((_,i)=>{total++;const s=videoProgress[x.id]?.[g+'-'+i];if(s?.checked||s?.revealed)checked++}));return tr('videoProgress')+': '+checked+' / '+total}
function videoPrompts(key,list){return (list||[]).map((q,i)=>'<article class="video-exercise stack"><h3 lang="nl">'+esc(videoTaskTitle(key+'-'+i,q))+'</h3><label class="vocab-field">'+esc(tr('videoOwnAnswer'))+'<textarea rows="2" maxlength="2000" lang="nl" data-video-note="'+key+'-'+i+'">'+esc(videoItemState(key+'-'+i).answer||'')+'</textarea></label></article>').join('')}
function videoSourceMarkup(x){return typeof x.sourceUrl==='string'&&x.sourceUrl.startsWith('https://www.rijksoverheid.nl/')?'<p class="hint">'+esc(tr('videoMaterialSource'))+': <a href="'+esc(x.sourceUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(x.publisher||'Rijksoverheid')+'</a>. '+esc(tr('videoIndependent'))+'</p>':''}
const videoSendBusy=new Set();
function videoWrittenAnswers(x){
 const p=videoProgress[x.id]||{},items=[];
 const add=(key,section,prompt,q=null)=>{
  const raw=p[key]?.answer;
  let answer='';
  if(Array.isArray(raw)&&q?.options)answer=raw.map(i=>q.options[i]).filter(o=>o!==undefined).map(o=>typeof o==='string'?o:o.nl||'').join(' · ');
  else if(typeof raw==='string')answer=raw.trim().slice(0,2000);
  if(!answer)return;
  const text=typeof prompt==='string'?prompt:prompt?.nl||'';
  items.push({key,section,prompt:text.slice(0,500),answer,kind:q?.type||'open',auto_correct:q&&q.type!=='model'?videoGrade(q,raw):null});
 };
 (x.warmup||[]).forEach((q,i)=>add('warm-'+i,'background',q));
 videoExerciseLists(x).forEach((list,g)=>list.forEach((q,i)=>add(g+'-'+i,['listening','vocabulary','grammar','sentences'][g],q.prompt,q)));
 (x.discussion||[]).forEach((q,i)=>add('discussion-'+i,'discussion',q));
 return items;
}
function videoSubmissionDraft(x){
 const p=videoProgress[x.id]||{},name=String(p._learnerName||'').trim().slice(0,80),answers=videoWrittenAnswers(x);
 return {lesson_id:x.id,lesson_title:x.title,learner_name:name,language:lang,answers};
}
function videoSubmissionMarkup(x){
 const p=videoProgress[x.id]||{},draft=videoSubmissionDraft(x),sent=p._submission?.sent===true&&p._submission.signature===JSON.stringify(draft);
 return '<section class="panel stack video-submit" id="video-submit"><h2>'+esc(tr('videoSendTitle'))+'</h2><p class="hint">'+esc(tr('videoSendNote'))+'</p><label class="vocab-field">'+esc(tr('videoLearnerName'))+'<input id="video-learner-name" data-video-name maxlength="80" autocomplete="off" value="'+esc(p._learnerName||'')+'"></label><p class="hint" id="video-submit-status" role="status">'+(sent?esc(tr('videoSendSuccess')):'')+'</p><button class="primary" data-video-submit type="button"'+(sent||videoSendBusy.has(x.id)?' disabled':'')+'>'+esc(tr(videoSendBusy.has(x.id)?'videoSendSending':'videoSendButton'))+'</button></section>'
}
function videoRefreshSubmit(){
 const x=videoLesson(),el=document.querySelector('[data-video-submit]');if(!x||!el)return;
 const p=videoProgress[x.id],sent=p?._submission?.sent===true&&p._submission.signature===JSON.stringify(videoSubmissionDraft(x));
 el.disabled=!!sent||videoSendBusy.has(x.id);
 const status=document.getElementById('video-submit-status');if(status)status.textContent=sent?tr('videoSendSuccess'):'';
}
async function videoSendSubmission(){
 const x=videoLesson();if(!x||videoSendBusy.has(x.id))return;
 const draft=videoSubmissionDraft(x),status=document.getElementById('video-submit-status');
 if(!draft.learner_name){if(status)status.textContent=tr('videoSendNameNeeded');document.getElementById('video-learner-name')?.focus();return}
 if(!draft.answers.length){if(status)status.textContent=tr('videoSendAnswerNeeded');return}
 if(!NLAnalytics.available()||typeof crypto==='undefined'||typeof crypto.randomUUID!=='function'){if(status)status.textContent=tr('videoSendError');return}
 const p=videoProgress[x.id]??={},signature=JSON.stringify(draft);
 if(p._submission?.signature===signature&&p._submission.sent)return;
 if(p._submission?.signature!==signature)p._submission={signature,id:crypto.randomUUID(),sent:false};
 const sub=p._submission;videoSave();videoSendBusy.add(x.id);
 const btn=document.querySelector('[data-video-submit]');if(btn){btn.disabled=true;btn.textContent=tr('videoSendSending')}
 if(status)status.textContent=tr('videoSendSending');
 let ok=false;
 try{await NLAnalytics.submitVideo({submission_id:sub.id,...draft});sub.sent=true;videoSave();ok=true}
 catch{}finally{videoSendBusy.delete(x.id);if(view==='videos'&&videoActive===x.id){const b=document.querySelector('[data-video-submit]');if(b)b.textContent=tr('videoSendButton');videoRefreshSubmit();const live=document.getElementById('video-submit-status');if(live)live.textContent=tr(ok?'videoSendSuccess':'videoSendError')}}
}
// The lesson accordion is the only reveal step for the reading text.
function videoTranscriptMarkup(x){
 const exact=x.transcriptAllowed===true&&typeof x.transcript==='string'&&x.transcript.trim();
 const summary=typeof x.transcriptSummary==='string'&&x.transcriptSummary.trim();
 const text=exact||summary;
 const notices={nl:"Wil je de volledige tekst van de video lezen? Open de originele video op YouTube en kies ‘Transcript weergeven’ (als deze optie beschikbaar is). Vanwege auteursrechten kunnen we de volledige originele tekst niet op onze website publiceren. De bovenstaande tekst is aangepast voor taalleerders.",ru:"Хотите прочитать полный текст видео? Откройте оригинальное видео на YouTube и выберите «Показать текст видео» (если эта функция доступна). Из-за авторских прав мы не можем публиковать полный оригинальный текст на нашем сайте. Текст выше адаптирован для изучающих язык.",uk:"Хочете прочитати повний текст відео? Відкрийте оригінальне відео на YouTube та виберіть «Показати текст відео» (якщо ця функція доступна). Через авторські права ми не можемо публікувати повний оригінальний текст на нашому сайті. Текст вище адаптовано для вивчення мови.",en:"Want to read the full video transcript? Open the original video on YouTube and select ‘Show transcript’ (if available). Due to copyright, we cannot publish the full original transcript on our website. The text above is adapted for language learners."};
 return (text?'<article class="video-transcript" lang="nl">'+(!exact?'<p class="hint" lang="'+esc(lang)+'"><b>'+esc(tr('videoScriptSummary'))+'</b></p>':'')+String(text).split(/\n\s*\n/).filter(Boolean).map(p=>'<p>'+esc(p)+'</p>').join('')+'</article>':'<p class="hint">'+esc(tr('videoScriptUnavailable'))+'</p>')+(!exact&&summary?'<p class="hint" lang="'+esc(lang)+'">'+esc(notices[lang]||notices.en)+'</p>'+(/^[A-Za-z0-9_-]{11}$/.test(x.youtube||'')?'<p><a href="https://www.youtube.com/watch?v='+esc(x.youtube)+'" target="_blank" rel="noopener noreferrer">YouTube — '+esc(x.title)+'</a></p>':''):'')+videoSourceMarkup(x);
}
function videoLessonPage(x){if(!x)return videoLibraryPage();const lists=videoExerciseLists(x),related=videoCatalog().filter(y=>y.id!==x.id&&(y.level===x.level||y.topic===x.topic)).slice(0,3);const questions=g=>lists[g].map((q,i)=>videoQuestion(g+'-'+i,q)).join('');
 const blocks=[ '', (x.vocabulary||[]).map((w,i)=>videoVocabCard(x,w,i)).join('')+button(tr('studyDictionary'),'studyDictionary','secondary'), '<p lang="nl">'+esc(videoLocal(x.background))+'</p>'+videoPrompts('warm',x.warmup), questions(0),questions(1),questions(2),questions(3),'',videoPrompts('discussion',x.discussion),videoTranscriptMarkup(x),related.length?'<div class="video-grid">'+related.map(videoCard).join('')+'</div>':button(tr('videoBack'),'videoLibrary','secondary')];
 return '<div class="stack video-shell"><nav>'+button('← '+tr('videoBack'),'videoLibrary','ghost')+'</nav><section class="video-heading"><p class="eyebrow">'+esc(x.level)+' · '+esc(videoLabel(VIDEO_TOPICS[x.topic]))+' · '+esc(videoClipLabel(x))+'</p><h1 lang="nl">'+esc(x.title)+'</h1><p>'+esc(videoLocal(x.description))+'</p><p id="video-progress" class="hint" role="status">'+esc(videoProgressText(x))+'</p>' +(!videoStorageOK?'<p class="notice warn">'+esc(tr('videoStorage'))+'</p>':'')+'</section>'+'<div class="video-workspace">'+videoSidebar(x)+'<div class="video-task-column stack">'+VIDEO_VISIBLE_SECTIONS.map(i=>videoSection(i,blocks[i])).join('')+videoSubmissionMarkup(x)+'</div></div></div>'
}
function videoPage(){return videoActive==='preview'?videoPreviewPage():videoActive?videoLessonPage(videoLesson()):videoLibraryPage()}
function showVideoLibrary(){if(!videoReady()){loadTool(loadVideos(),showVideoLibrary);return;}accountTime();videoActive='';changeView('videos');syncLocaleUrl()}
function showVideoLesson(id){if(!videoReady()){loadTool(loadVideos(),()=>showVideoLesson(id));return;}if(id!=='preview'&&!videoCatalog().some(x=>x.id===id))return;accountTime();videoActive=id;changeView('videos');syncLocaleUrl()}
function videoFilterChanged(el){const key=el.dataset.videoFilter;if(!Object.hasOwn(VIDEO_FILTERS,key))return;videoFilters[key]=el.value;render(false);document.querySelector('[data-video-filter="'+key+'"]')?.focus()}
function videoEventClick(b){if(view!=='videos')return false;if(b.dataset.videoJump!==undefined){const section=document.getElementById('video-section-'+b.dataset.videoJump);if(section){section.open=true;section.scrollIntoView?.({block:'start'})}}else if(b.dataset.videoSubmitJump!==undefined)document.getElementById('video-submit')?.scrollIntoView?.({block:'start'});else if(b.dataset.videoSubmit!==undefined)videoSendSubmission();else if(b.dataset.videoOpen!==undefined)showVideoLesson(b.dataset.videoOpen);else if(b.dataset.videoSave!==undefined)videoSaveWord(Number(b.dataset.videoSave));else if(b.dataset.videoCheck!==undefined)videoCheckQuestion(b.dataset.videoCheck,'check');else if(b.dataset.videoReveal!==undefined)videoCheckQuestion(b.dataset.videoReveal,'reveal');else if(b.dataset.videoRetry!==undefined)videoCheckQuestion(b.dataset.videoRetry,'retry');else return false;return true}
function videoEventInput(el){if(view!=='videos')return false;if(el.dataset.videoName!==undefined){const p=videoProgress[videoActive]??={};p._learnerName=el.value.slice(0,80);videoSave();videoRefreshSubmit();return true}if(el.dataset.videoAnswer!==undefined){videoAnswerInput(el);videoRefreshSubmit();return true}if(el.dataset.videoNote!==undefined){videoItemState(el.dataset.videoNote).answer=el.value.slice(0,2000);videoSave();videoRefreshSubmit();return true}return false}
