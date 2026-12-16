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
     return {w,scroll,offenders:scroll>w+1?[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.right>w+1}).slice(0,12).map(e=>({tag:e.tagName,class:String(e.className),right:Math.round(e.getBoundingClientRect().right)})):[]};
   });assert(dims.scroll<=dims.w+1,width+' '+phase+' overflows: '+JSON.stringify(dims))};
   await noOverflow('home');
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
   await page.locator('.hero-demo').click();await page.locator('#expand-errors').waitFor();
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
   if([320,390,1440].includes(width)){
     for(const l of ['ru','nl','uk','en']){
       await page.goto(URL+(l==='ru'?'':l+'/')+'about/');
       assert.equal(await page.locator('html').getAttribute('lang'),l);
       assert((await page.locator('.method-grid').innerText()).includes('240'));
       await noOverflow('methodology '+l);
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
