// Optional browser smoke test: node tests/ui-responsive.cjs, with Playwright and Chromium installed.
// Serve this directory on http://127.0.0.1:8787 first.
const playwright=require('playwright'),assert=require('node:assert/strict');
const engine=process.env.TEST_BROWSER||'chromium',browserType=playwright[engine];
if(!['chromium','webkit'].includes(engine))throw new Error('Unsupported test engine: '+engine);
const URL=process.env.TEST_SITE_URL||'http://127.0.0.1:8787/';
const screenshots=process.env.TEST_SCREENSHOTS;
(async()=>{
 const browser=await browserType.launch({...(engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true});
 const failures=[];
 try{
 for(const width of [320,375,390,430,540,768,1024,1440]){
   const mobile=width<=850;
   const page=await browser.newPage({viewport:{width,height:width<=540?667:900},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
   page.setDefaultTimeout(12000);
   try{
   await page.route('**/*',route=>route.request().url().startsWith(URL)?route.continue():route.abort());
   // The app saves on pagehide, so apply staged synthetic fixtures on the next document,
   // before app.js reads localStorage. Only the isolated test context uses this key.
   await page.addInitScript(()=>{const fixture=sessionStorage.getItem('nt2-ci-fixture');if(fixture){localStorage.setItem('nederlandse-les-v3',fixture);sessionStorage.removeItem('nt2-ci-fixture')}});

   const errors=[];page.on('pageerror',err=>errors.push(err.message));
   await page.goto(URL);await page.locator('.hero-cta [data-action=start]').waitFor();
   const noOverflow=async phase=>{const dims=await page.evaluate(()=>{
     const w=document.documentElement.clientWidth,scroll=document.documentElement.scrollWidth;
     const elems=[...document.querySelectorAll('body *')];
     const offenders=scroll>w+1?elems.filter(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.right>w+1}).slice(0,12).map(e=>({tag:e.tagName,class:String(e.className),right:Math.round(e.getBoundingClientRect().right)})):[];
     return {w,scroll,offenders,wide:scroll>w+1?elems.filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+3).slice(0,15).map(e=>({tag:e.tagName,class:String(e.className),client:e.clientWidth,scroll:e.scrollWidth})):[]};
   });assert(dims.scroll<=dims.w+1,width+' '+phase+' overflows: '+JSON.stringify(dims))};
   // A clipped scrollbar may not mask actual content. Verify visible text ranges,
   // controls and all report panels independently of the root scroll width.
   const reportContentFits=async phase=>{const bad=await page.evaluate(()=>{
      const w=document.documentElement.clientWidth,app=document.querySelector('#app'),out=[];
      for(const e of app.querySelectorAll('button,select,.panel,.priority-item,.study-plan-grid article,.study-suggestion,.study-next-step')){
        const r=e.getBoundingClientRect();if(r.width>1&&r.height>1&&(r.left<-1||r.right>w+1))out.push({kind:'control',tag:e.tagName,cls:String(e.className),right:r.right,left:r.left});
      }
      const walker=document.createTreeWalker(app,NodeFilter.SHOW_TEXT);let n;
      while((n=walker.nextNode())&&out.length<12){if(!n.textContent.trim()||['SCRIPT','STYLE','OPTION'].includes(n.parentElement?.tagName))continue;
        if(!n.parentElement?.getClientRects().length)continue;
        const range=document.createRange();range.selectNodeContents(n);
        for(const r of range.getClientRects())if(r.width>1&&r.height>1&&(r.left<-1||r.right>w+2)){out.push({kind:'text',sample:n.textContent.slice(0,50),right:r.right,left:r.left});break}
      }
      return out.slice(0,12)
   });assert.equal(bad.length,0,width+' '+phase+' has clipped content: '+JSON.stringify(bad))};
   await noOverflow('home');
   await page.locator('[data-action=videoLibrary]').click();
   await page.locator('.video-card').first().waitFor();
   assert(await page.locator('.video-card').first().isVisible());
   assert.equal(await page.locator('[data-video-filter]').count(),4);
   await page.locator('[data-video-filter=level]').selectOption('A2');
   await page.locator('[data-video-filter=topic]').selectOption('education');
   await page.locator('[data-action=videoResetFilters]').click();
   assert.equal(await page.locator('[data-video-filter=level]').inputValue(),'all');
   await noOverflow('video library');await reportContentFits('video library');
   await page.locator('[data-video-open=studie-of-stage-in-het-buitenland]').click();
   assert.equal(await page.locator('.video-section').count(),10);assert.equal(await page.locator('.video-section[open]').count(),1);
   assert.equal(await page.locator('.video-player-wrap iframe').count(),1);
   await page.locator('#video-section-3 > summary').click();
   await noOverflow('first video lesson');
   await page.locator('[data-video-answer="0-0"][value="1"]').check();
   await page.locator('[data-video-check="0-0"]').click();
   assert((await page.locator('#video-q-0-0 .video-feedback').innerText()).includes('Верно!'));
   await page.locator('#video-section-9 > summary').click();assert(await page.locator('.video-transcript p').first().isVisible());assert((await page.locator('.video-transcript p').first().innerText()).includes('Wil je in het buitenland'));assert.equal(await page.locator('.video-transcript summary').count(),0);
   await page.locator('#video-section-8 > summary').click();await page.locator('[data-video-note="discussion-0"]').fill('Ik wil in België studeren.');
   await page.locator('#video-learner-name').fill('Testalias');assert.equal(await page.locator('#video-learner-name').inputValue(),'Testalias');
   assert.equal(await page.locator('.video-player-wrap iframe').count(),1);
   await noOverflow('video lesson answer');
   await page.locator('[data-action=videoLibrary]').first().click();
   await page.locator('[data-action=pause]').first().click();
   await page.locator('.hero-cta [data-action=start]').waitFor();
   assert.equal(await page.locator('.language-segments').isVisible(),!mobile);
   assert.equal(await page.locator('#lang').isVisible(),mobile);
   assert((await page.locator('.hero-micro').innerText()).includes('Без регистрации'));
   if(screenshots&&[390,1440].includes(width))await page.screenshot({path:screenshots+'/home-'+width+'.png',fullPage:true});
   const switchLang=async l=>mobile?page.locator('#lang').selectOption(l):page.locator('button[data-lang="'+l+'"]').click();
   // Long localized headlines and the new audience section must fit every viewport.
   for(const l of ['en','nl','uk','ru']){
     await switchLang(l);assert.equal(await page.locator('html').getAttribute('lang'),l);
     if(!mobile)assert.equal(await page.locator('button[data-lang='+l+']').getAttribute('aria-pressed'),'true');
     assert.equal(await page.locator('.audience li').count(),4);
     await noOverflow('home '+l);
   }
   // Empty vocabulary, manual entry with editing/search, and both recall directions.
   await page.locator('.hero-links [data-action=studyDictionary]').click();await page.locator('.study-dictionary-head').waitFor();
   assert(await page.locator('.study-empty').isVisible());assert(await page.locator('[data-action=studyManual].primary').isVisible());assert.equal(await page.locator('.vocab-stat-total strong').innerText(),'0');assert(await page.locator('[data-action=studyExport]').isDisabled());await noOverflow('empty vocabulary');
   await page.locator('[data-action=studyPractice]').click();assert(await page.locator('.study-shell h2').isVisible());
   await page.locator('[data-action=studyBackDictionary]').first().click();
   await page.locator('[data-action=studyManual]').click();
   await page.locator('input[name=term]').fill('wachten op');
   await page.locator('input[name=meaning]').fill('ждать');
   await page.locator('input[name=example]').fill('Ik wacht op de bus.');
   await page.locator('input[name=topic]').fill('Vaste voorzetsels');
   await page.locator('#study-form button[type=submit]').click();
   assert.equal(await page.locator('.vocab-entry').count(),1);assert.equal(await page.locator('.vocab-stat-new strong').innerText(),'1');assert(await page.locator('.vocab-status.status-new').isVisible());assert((await page.locator('.vocab-topic-heading').innerText()).includes('Vaste voorzetsels'));await noOverflow('vocabulary add');
   assert.equal(await page.locator('#study-due-count').innerText(),'1');
   assert(await page.locator('.vocab-review-date.is-due').isVisible());
   assert((await page.locator('.vocab-review-date').innerText()).includes('Можно тренировать сейчас'));
   assert(await page.locator('.study-due-panel.has-due [data-action=studyDuePractice].primary').isVisible());
   assert(await page.locator('[data-action=studyPractice].secondary').isVisible());
   assert((await page.locator('.study-due-panel').boundingBox()).y<(await page.locator('.vocab-entry').boundingBox()).y);
   await noOverflow('daily queue active');
   await page.locator('[data-action=studyDuePractice]').click();
   assert.equal(await page.locator('#study-practice-topic').count(),0);
   assert.equal(await page.locator('.practice-prompt').innerText(),'wachten op');
   assert(await page.locator('[data-action=studyShowAnswer]').isVisible());
   await noOverflow('daily practice quick start');
   await page.locator('[data-action=studyBackDictionary]').first().click();
   const csvPromise=page.waitForEvent('download');await page.locator('[data-action=studyExport]').click();const csvDownload=await csvPromise;
   assert(csvDownload.suggestedFilename().endsWith('.csv'));const csvPath=await csvDownload.path();const csv=require('node:fs').readFileSync(csvPath,'utf8');assert(csv.includes('wachten op'));assert(csv.includes('ждать'));assert(csv.includes('Ik wacht op de bus.'));assert(csv.includes('Новое'));
   if(width<=540){
     const buttons=await page.locator('.study-dictionary-head .actions button').all();
     const rects=await Promise.all(buttons.map(b=>b.boundingBox()));
     assert(rects[1].y>=rects[0].y+rects[0].height&&rects[0].width>=width-80,'mobile vocabulary controls should be full-width stacked buttons');
   }

   await page.locator('[data-study-edit]').click();
   await page.locator('input[name=meaning]').fill('ждать кого-либо');
   await page.locator('#study-form button[type=submit]').click();
   assert((await page.locator('.vocab-meaning').innerText()).includes('ждать кого-либо'));
   await page.locator('#study-search').fill('zzzz');assert.equal(await page.locator('.vocab-entry').count(),0);
   await page.locator('#study-search').fill('');assert.equal(await page.locator('.vocab-entry').count(),1);
   await page.locator('[data-study-topic]').click();assert.equal(await page.locator('#study-practice-topic').inputValue(),'custom:vaste voorzetsels');
   assert.deepEqual(await page.locator('[data-study-mode]').evaluateAll(bs=>bs.map(b=>b.dataset.studyMode)),['flashcards','choices','typing']);
   assert.equal(await page.locator('[data-study-mode="flashcards"]').getAttribute('aria-pressed'),'true');
   // The default mode never opens a keyboard. Both directions reveal context before self-rating.
   await page.locator('[data-study-direction="nl-meaning"]').click();
   assert.equal(await page.locator('.practice-prompt').innerText(),'wachten op');
   assert.equal(await page.locator('#study-answer').count(),0);
   await page.locator('[data-action=studyShowAnswer]').click();
   assert((await page.locator('#study-model').innerText()).includes('ждать кого-либо'));
   assert((await page.locator('#study-model').innerText()).includes('Ik wacht op de bus.'));
   assert((await page.locator('#study-model').innerText()).includes('Vaste voorzetsels'));
   await noOverflow('flashcards forward');await page.locator('[data-action=studyConfident]').click();
   assert.equal(await page.locator('.stat-total strong').innerText(),'1');assert.equal(await page.locator('.stat-confident strong').innerText(),'1');assert.equal(await page.locator('.stat-difficult strong').innerText(),'0');await noOverflow('practice results');
   await page.locator('[data-action=studyRepeat]').click();assert(await page.locator('[data-action=studyShowAnswer]').isVisible());
   await page.locator('[data-action=studyBackDictionary]').first().click();assert.equal(await page.locator('.vocab-stat-learning strong').innerText(),'1');assert(await page.locator('.vocab-status.status-learning').isVisible());
   assert.equal(await page.locator('#study-due-count').innerText(),'0');
   assert.equal(await page.locator('[data-action=studyDuePractice]').count(),0);assert(await page.locator('[data-action=studyPractice].secondary').isVisible());
   assert((await page.locator('.study-due-panel').innerText()).includes('На сегодня всё повторено'));
   assert((await page.locator('.vocab-review-date').innerText()).includes('Следующее повторение: завтра'));
   await noOverflow('daily queue completed');

   await page.locator('[data-action=studyPractice]').click();assert.equal(await page.locator('#study-practice-topic').inputValue(),'all');
   await page.locator('[data-study-direction="meaning-nl"]').click();
   assert((await page.locator('.practice-prompt').innerText()).includes('ждать кого-либо'));
   await page.locator('[data-action=studyShowAnswer]').click();assert((await page.locator('#study-model').innerText()).includes('wachten op'));
   await page.locator('[data-action=studyConfident]').click();
   // Multiple choice works with one saved word and existing dictionary distractors.
   for(const direction of ['nl-meaning','meaning-nl']){
     await page.locator('[data-action=studyBackDictionary]').first().click();await page.locator('[data-action=studyPractice]').click();
     await page.locator('[data-study-mode="choices"]').click();assert.equal(await page.locator('[data-study-mode="choices"]').getAttribute('aria-pressed'),'true');
     await page.locator('[data-study-direction="'+direction+'"]').click();
     const choiceButtons=page.locator('[data-study-choice]');
     assert.equal(await choiceButtons.count(),4);
     const choices=await choiceButtons.allInnerTexts();assert.equal(new Set(choices.map(t=>t.slice(2))).size,4);
     await noOverflow('multiple choice '+direction);for(const b of await choiceButtons.all()){const rect=await b.boundingBox();assert(rect.height>=44)}
     const correct=direction==='nl-meaning'?'ждать кого-либо':'wachten op';
     const correctButton=choiceButtons.filter({hasText:correct});
     assert.equal(await correctButton.count(),1);
     if(direction==='nl-meaning'){
       await correctButton.click();assert((await page.locator('#study-model').innerText()).includes('Правильно!'));
       assert.equal(await page.locator('.study-choice.choice-correct').count(),1);
       assert.equal(await page.locator('.study-choice.choice-incorrect').count(),0);
     }else{
       await choiceButtons.filter({hasNotText:correct}).first().click();
       assert((await page.locator('#study-model').innerText()).includes('Неправильно'));
       assert.equal(await page.locator('.study-choice.choice-correct').count(),1);
       assert.equal(await page.locator('.study-choice.choice-incorrect').count(),1);
     }
     assert((await page.locator('#study-model').innerText()).includes('Ik wacht op de bus.'));
     await noOverflow('choice revealed '+direction);assert.equal(await page.locator('[data-study-choice]:disabled').count(),4);
     if(screenshots&&width===390&&direction==='meaning-nl')await page.screenshot({path:screenshots+'/practice-choice-390.png',fullPage:true});
     await page.locator('[data-action=studyNext]').click();
     assert.equal(await page.locator('.stat-confident strong').innerText(),direction==='nl-meaning'?'1':'0');
     assert.equal(await page.locator('.stat-difficult strong').innerText(),direction==='nl-meaning'?'0':'1');
   }
   await page.locator('[data-action=studyBackDictionary]').first().click();await page.locator('[data-action=studyPractice]').click();
   await page.locator('[data-study-mode="typing"]').click();await page.locator('[data-study-direction="nl-meaning"]').click();
   await page.locator('#study-answer').fill('ждать кого-либо');await page.locator('#study-answer-form button[type=submit]').click();
   assert((await page.locator('#study-model').innerText()).includes('Ik wacht op de bus.'));
   await noOverflow('typed answer');await page.locator('[data-action=studyConfident]').click();
   await page.locator('[data-action=studyBackDictionary]').first().click();await page.locator('[data-action=studyPractice]').click();
   await page.locator('[data-study-mode="typing"]').click();await page.locator('[data-study-direction="meaning-nl"]').click();
   await page.locator('[data-action=studyReveal]').click();assert((await page.locator('#study-model').innerText()).includes('wachten op'));
   await noOverflow('typed unknown');await page.locator('[data-action=studyNext]').click();assert.equal(await page.locator('.stat-confident strong').innerText(),'0');assert.equal(await page.locator('.stat-difficult strong').innerText(),'1');
   await page.locator('[data-action=studyBackDictionary]').first().click();
   await switchLang('en');await noOverflow('vocabulary english');
   await switchLang('ru');
   if(screenshots&&[320,390,1440].includes(width))await page.screenshot({path:screenshots+'/vocabulary-'+width+'.png',fullPage:true});
   await page.locator('[data-action=studyBack]').first().click();
   await page.reload();await page.locator('.hero-cta [data-action=start]').waitFor();
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('nederlandse-les-vocabulary-v1')).entries.length),1);
   await page.locator('.hero-cta [data-action=start]').click();
   await page.locator('fieldset.qblock').waitFor();
   await noOverflow('test');
   assert.equal(await page.locator('#question-map-panel').getAttribute('open'),mobile?null:'');
   if(mobile){
     const chips=await page.locator('.level-row').all();const rects=await Promise.all(chips.map(c=>c.boundingBox()));
     assert(rects.every(r=>Math.abs(r.y-rects[0].y)<2),'levels not horizontal');
     assert((await page.locator('.sidebar').boundingBox()).y<(await page.locator('.question-panel').boundingBox()).y,'sidebar below question');
   }
   const assertBottomNav=async()=>{
     const rect=await page.locator('.question-nav').boundingBox(),viewport=page.viewportSize(),next=await page.locator('#next-btn').boundingBox(),prev=await page.locator('[data-action=previous]').boundingBox();
     assert(Math.abs(rect.y+rect.height-viewport.height)<=3,'navigation not fixed at bottom: '+JSON.stringify(rect));assert(next.width>prev.width*1.7&&next.height>=54,'next target too small');
     assert(await page.locator('.mobile-nav-status').isVisible());assert(!(await page.locator('#progress-bar').isVisible()));
     await page.waitForFunction(()=>parseFloat(getComputedStyle(document.getElementById('app')).paddingBottom)>=document.querySelector('.question-nav').getBoundingClientRect().height+12);
   };
   const assertLastAnswerClear=async()=>{
     await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
     const last=await page.locator('.qblock .option').last().boundingBox(),nav=await page.locator('.question-nav').boundingBox();
     assert(last.bottom===undefined?last.y+last.height<=nav.y-2:last.bottom<=nav.y-2,'last answer obscured by nav');
     assert(last.y>=0,'last answer scrolled out of view');
   };
   const assertAnswerTargets=async()=>{
     const options=await page.locator('.qblock').first().locator('.option').all(),r=await Promise.all(options.map(o=>o.boundingBox()));
     assert(r.every(x=>x.height>=49),'answer target too small');
     assert(r.slice(1).every((x,i)=>x.y-(r[i].y+r[i].height)>=9),'answer targets too close');
   };
   const pauseTest=async()=>{if(mobile){await page.locator('#test-menu summary').click();await page.locator('#test-menu .mobile-pause-btn').click()}else await page.locator('.pause-btn').click()};
   if(mobile){
     assert(await page.locator('#test-menu summary').isVisible());assert(!(await page.locator('.level-actions').isVisible()));
     assert((await page.locator('.sidebar').boundingBox()).height<=120,'top block too tall');
     await assertBottomNav();await assertAnswerTargets();
     assert.equal((await page.locator('#mobile-question-position').innerText()).trim(),'A1 · Задание 1/20');
     assert.equal(await page.locator('#mobile-answer-count').innerText(),'0/20 отвечено');
     await page.locator('#test-menu summary').click();
     assert(await page.locator('.mobile-end-btn').isVisible());
     await page.locator('#test-menu summary').press('Escape');assert.equal(await page.locator('#test-menu').getAttribute('open'),null);
     await page.locator('#test-menu summary').click();await page.locator('.level-row.current').click();
     assert.equal(await page.locator('#test-menu').getAttribute('open'),null);
   }else{assert(!(await page.locator('#test-menu').isVisible()));assert(await page.locator('.level-actions').isVisible());}
   assert(await page.locator('#answer-tip').isVisible());assert(await page.locator('#next-btn').isDisabled());
   await page.locator('label.unknown').click();assert(!(await page.locator('#next-btn').isDisabled()));
   assert.equal(await page.locator('#progress-bar .bar').getAttribute('aria-valuenow'),'1');
   assert.equal(await page.locator('#mobile-progress-bar .bar').getAttribute('aria-valuenow'),'1');
   assert.equal(await page.locator('#mobile-answer-count').textContent(),'1/20 отвечено');
   assert(!(await page.locator('#answer-tip').isVisible()));
   if(screenshots&&[390,1440].includes(width))await page.screenshot({path:screenshots+'/test-'+width+'.png',fullPage:false,animations:'disabled'});
   if(mobile)await page.locator('#question-map-panel summary').click();
   await page.locator('button[data-goto="1"]').click();
   assert.equal(await page.locator('fieldset .qnumber').innerText(),'2.');
   if(mobile){assert.equal(await page.locator('#question-map-panel').getAttribute('open'),null);assert.equal((await page.locator('#mobile-question-position').innerText()).trim(),'A1 · Задание 2/20');assert.equal(await page.locator('#mobile-answer-count').innerText(),'1/20 отвечено');}
   await page.locator('[data-action=previous]').click();assert(await page.locator('label.unknown input').isChecked());
   await switchLang('uk');assert(await page.locator('label.unknown input').isChecked());
   await switchLang('ru');
   if(mobile){
     await page.locator('#question-map-panel summary').click();await page.locator('button[data-goto="12"]').click();
     assert.equal(await page.locator('fieldset.qblock').count(),2);await assertBottomNav();await noOverflow('reading');await assertLastAnswerClear();await assertBottomNav();
     await page.locator('label.unknown').first().click();assert(await page.locator('#next-btn').isDisabled());
     await page.locator('label.unknown').last().click();assert(!(await page.locator('#next-btn').isDisabled()));await assertBottomNav();
     await page.locator('#question-map-panel summary').click();await page.locator('button[data-goto="16"]').click();
     assert(await page.locator('#play-audio').isVisible());assert((await page.locator('#play-audio').boundingBox()).height>=48);
     assert.equal(await page.locator('audio').getAttribute('preload'),'none');await noOverflow('audio');await assertBottomNav();
     if(screenshots&&width===390)await page.screenshot({path:screenshots+'/audio-390.png'});
   }
   await pauseTest();assert(await page.locator('.hero-cta.two').isVisible());
   await noOverflow('resume home');
   // Use only the isolated local browser's test state to exercise the urgent timer and real report.
   await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('nederlandse-les-v3'));s.remaining=9*60000;sessionStorage.setItem('nt2-ci-fixture',JSON.stringify(s))});
   await page.reload();await page.locator('.hero-cta [data-action=resume]').click();
   await page.locator('#clock.clock-urgent').waitFor({state:'visible'});assert(/^9:/.test(await page.locator('#clock').innerText())||/^8:/.test(await page.locator('#clock').innerText()));
   await pauseTest();
   await page.locator('.hero-demo[data-action=demo]').click();await page.locator('#expand-errors').waitFor();
   assert(await page.locator('.study-summary').isVisible());assert(await page.locator('#study-plan').count());
   // Save from the demo without creating a test result. The sample uses a distinct card.
   const sampleCard=page.locator('details.error-item').first();
   if(await sampleCard.getAttribute('open')===null)await sampleCard.locator('summary').first().click();
   await sampleCard.locator('[data-study-card]').click();assert(await sampleCard.locator('[data-study-card]').isDisabled());assert((await sampleCard.locator('[data-study-card]').innerText()).includes('Уже в словаре'));
   assert((await page.locator('#toast').innerText()).includes('Сохранено'));await noOverflow('saved toast');
   await page.locator('[data-toast-study="dictionary"]').click();
   assert.equal(await page.locator('.vocab-entry').count(),2);await noOverflow('vocabulary from report');
   // Remove only the local synthetic sample card.
   page.once('dialog',d=>d.accept());await page.locator('.vocab-entry').first().locator('[data-study-delete]').click();
   assert.equal(await page.locator('.vocab-entry').count(),1);
   await page.locator('[data-action=studyBack]').first().click();
   await page.locator('#expand-errors').click();
   assert.equal(await page.locator('details.error-item[open]').count(),4);
   assert.equal(await page.locator('#expand-errors').getAttribute('aria-pressed'),'true');
   await page.locator('#expand-errors').click();assert.equal(await page.locator('details.error-item[open]').count(),0);
   await page.locator('#error-filter').selectOption('2');
   assert.equal(await page.locator('[data-error-skill]:not([hidden])').count(),1);
   await switchLang('en');assert.equal(await page.locator('#error-filter').inputValue(),'2');
   await noOverflow('demo');
   await page.locator('[data-action=pause]').first().click();assert(await page.locator('.hero-cta.two').isVisible());
   if(mobile){
     // Exercise B2 reading/audio and the longest final-button labels in the isolated local browser.
     await switchLang('ru');
     await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('nederlandse-les-v3'));Object.assign(s,{level:3,pos:12,variant:0,attempt:1,answers:Array(20).fill(null),history:[],screen:'test',reason:null,remaining:3600000});if(s.analytics)s.analytics.consent=false;sessionStorage.setItem('nt2-ci-fixture',JSON.stringify(s))});
     await page.reload();await page.locator('.hero-cta [data-action=resume]').click();
     assert((await page.locator('#mobile-question-position').innerText()).includes('B2 · Задания 13–14/20'));
     await noOverflow('B2 reading');await assertLastAnswerClear();await assertBottomNav();
     if(screenshots&&[320,390,768].includes(width))await page.screenshot({path:screenshots+'/b2-last-answer-'+width+'.png'});
     await page.locator('#question-map-panel summary').click();await page.locator('button[data-goto="18"]').click();
     for(const l of ['ru','uk','nl','en']){
       await switchLang(l);await noOverflow('B2 final '+l);await assertBottomNav();await assertLastAnswerClear();
       assert(await page.locator('#next-btn').isDisabled());
     }
     await pauseTest();
   }
   // A synthetic real report with an A1 mistake preserves the original vocabulary after retesting.
   await switchLang('ru');
   await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('nederlandse-les-v3'));const answers=Array(20).fill(4);
      Object.assign(s,{level:0,pos:18,variant:0,attempt:1,answers,history:[{level:0,variant:0,attempt:1,complete:true,answers}],screen:'result',reason:'finished'});if(s.analytics)s.analytics.consent=false;sessionStorage.setItem('nt2-ci-fixture',JSON.stringify(s))});
   await page.goto(URL);await page.locator('.hero-cta [data-action=resume]').click();
   await page.locator('.study-summary').waitFor();assert.equal(await page.locator('.priority-list .priority-item').count(),3);
   for(const l of ['ru','uk','nl','en']){await switchLang(l);await noOverflow('real learning report '+l);await reportContentFits('real report '+l)}
   await switchLang('ru');

   const reportCard=page.locator('[data-study-card="0-0-6-1"]');
   await reportCard.locator('xpath=ancestor::details[contains(@class,"error-item")]/summary').click();
   const feedback=reportCard.locator('xpath=ancestor::details[contains(@class,"error-item")]').locator('.feedback-box');
   if(await feedback.count()){
     await noOverflow('closed feedback');
     await feedback.locator('summary').click();await noOverflow('open feedback');await reportContentFits('open feedback');
     assert(await feedback.locator('select').isVisible());
     await feedback.locator('summary').click();await noOverflow('reclosed feedback');
   }

   await reportCard.click();assert(await reportCard.isDisabled());
   await noOverflow('real learning report');assert((await page.locator('#toast').innerText()).includes('К словарю'));
   await page.locator('[data-toast-study="dictionary"]').click();
   assert.equal(await page.locator('.vocab-entry').count(),2);
   assert((await page.locator('.vocab-entry').first().innerText()).includes('de huisarts'));
   await noOverflow('saved real error');
   await page.locator('#study-source-filter').selectOption('test');assert.equal(await page.locator('.vocab-entry').count(),1);
   await page.locator('#study-source-filter').selectOption('manual');assert.equal(await page.locator('.vocab-entry').count(),1);
   await page.locator('#study-source-filter').selectOption('all');assert.equal(await page.locator('.vocab-entry').count(),2);
   await page.locator('[data-action=studyBack]').first().click();
   assert(await page.locator('#study-batch').isVisible());
   assert(await page.locator('[data-study-batch-key="0-0-6-1"]').isDisabled());
   assert(await page.locator('[data-study-batch-action="selected"]').isDisabled());
   const selectedBatch=page.locator('[data-study-batch-key="0-0-0-1"]');
   await selectedBatch.check();assert(await page.locator('[data-study-batch-action="practice"]').isEnabled());
   await noOverflow('report batch selected');await reportContentFits('report batch selected');
   await page.locator('[data-study-batch-action="practice"]').click();
   assert.equal(await page.locator('.practice-prompt').innerText(),'wonen in');
   await page.locator('[data-action=studyShowAnswer]').click();assert((await page.locator('#study-model').innerText()).includes('Mijn ouders wonen in een dorp.'));
   await page.locator('[data-action=studyConfident]').click();assert.equal(await page.locator('.stat-total strong').innerText(),'1');
   await page.locator('[data-action=studyBackDictionary]').first().click();
   assert.equal(await page.locator('.vocab-entry').count(),3);
   await page.locator('[data-action=studyBack]').first().click();
   await page.locator('[data-study-batch-key="0-0-1-1"]').check();await page.locator('[data-study-batch-action="selected"]').click();
   assert(await page.locator('[data-study-batch-key="0-0-1-1"]').isDisabled());
   await page.locator('[data-toast-study="practice"]').click();assert.equal(await page.locator('.practice-prompt').innerText(),'morgen ga ik naar mijn werk');
   await page.locator('[data-action=studyBackDictionary]').first().click();
   await page.locator('[data-action=studyBack]').first().click();
   const countBeforeBulk=await page.locator('[data-study-batch-key]:not(:disabled)').count();
   const quickAdd=page.locator('#study-next-step [data-study-batch-action="all"]');
   assert((await quickAdd.innerText()).includes('('+countBeforeBulk+')'));
   await quickAdd.click();
   assert((await page.locator('#toast').innerText()).includes('Сохранено: '+countBeforeBulk));
   assert(await page.locator('#study-next-step [data-study-batch-action="practice-all"]').isVisible());
   assert.equal(await page.locator('[data-study-batch-key]:not(:disabled)').count(),0);
   assert.equal(await page.locator('[data-study-batch-action="selected"]').count(),0);
   const reportCount=await page.locator('[data-study-batch-key]').count();
   await page.locator('[data-toast-study="dictionary"]').click();
   assert.equal(await page.locator('.vocab-entry').count(),reportCount+1);
   await page.reload(); // On production dictionary URL is preserved; local test can navigate from home.
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('nederlandse-les-vocabulary-v1')).entries.length),reportCount+1);
   if([320,390,1440].includes(width)){
     for(const l of ['ru','nl','uk','en']){
       await page.goto(URL+(l==='ru'?'':l+'/')+'about/');
       assert.equal(await page.locator('html').getAttribute('lang'),l);
       assert((await page.locator('.method-grid').innerText()).includes('240'));
       await noOverflow('methodology '+l);
       for(const kind of ['dictionary','practice']){
         const route=(l==='ru'?'':l+'/')+kind+'/';
         await page.goto(URL+route);
         assert.equal(await page.locator('html').getAttribute('lang'),l);
         assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://valerianllll.github.io/nederlandse-les/'+route);
         assert(await page.locator('h1').isVisible());
         await noOverflow('public '+kind+' '+l);
         if(kind==='dictionary'){assert.equal(await page.locator('.seo-examples>div').count(),3)}
         else{await page.locator('.seo-example-answer summary').click();assert(await page.locator('.seo-example-answer p').first().isVisible());await noOverflow('public practice example '+l)}
         // Public pages link directly to the real app and retain local vocabulary.
         await page.locator('.method-intro a.primary').click();
         if(kind==='dictionary'){await page.locator('.vocab-entry').first().waitFor({state:'visible'});assert.equal(await page.locator('.vocab-entry').count(),reportCount+1);await noOverflow('dictionary entry '+l)}
         else{await page.locator('[data-study-mode]').first().waitFor({state:'visible'});assert.equal(await page.locator('[data-study-mode]').count(),3);await noOverflow('practice entry '+l)}
         assert.equal(await page.locator('html').getAttribute('lang'),l);
       }
     }
   }
   assert.equal(errors.length,0,errors.join(';'));
   console.log('PASS '+engine+' '+width+'px: navigation, orientation, progress, touch targets, no overlap, languages, reading/audio, pause/resume, timer, report.');
   }catch(error){if(screenshots)await page.screenshot({path:screenshots+'/failure-'+width+'.png'}).catch(()=>{});const detail=engine+' '+width+'px: '+error.message;failures.push(detail);console.error(detail)}
   finally{await page.close()}
 }
 if(failures.length)throw Error(failures.length+' failed viewport(s):\n'+failures.join('\n'));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});

