// Optional browser smoke test: node tests/ui-responsive.cjs, with Playwright and Chromium installed.
// Serve this directory on http://127.0.0.1:8787 first.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const URL=process.env.TEST_SITE_URL||'http://127.0.0.1:8787/';
const screenshots=process.env.TEST_SCREENSHOTS;
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true});
 try{
 for(const width of [320,375,390,540,768,1024,1440]){
   const mobile=width<=850;
   const page=await browser.newPage({viewport:{width,height:width<=540?667:900},deviceScaleFactor:1});
   await page.route('**/*',route=>route.request().url().startsWith(URL)?route.continue():route.abort());
   const errors=[];page.on('pageerror',err=>errors.push(err.message));
   await page.goto(URL);await page.locator('.hero-cta [data-action=start]').waitFor();
   const noOverflow=async phase=>{const dims=await page.evaluate(()=>({w:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));assert(dims.scroll<=dims.w+1,width+' '+phase+' overflows: '+JSON.stringify(dims))};
   await noOverflow('home');
   assert.equal(await page.locator('.language-segments').isVisible(),!mobile);
   assert.equal(await page.locator('#lang').isVisible(),mobile);
   assert((await page.locator('.hero-micro').innerText()).includes('Без регистрации'));
   if(screenshots&&[390,1440].includes(width))await page.screenshot({path:screenshots+'/home-'+width+'.png',fullPage:true});
   const switchLang=async l=>mobile?page.locator('#lang').selectOption(l):page.locator('button[data-lang="'+l+'"]').click();
   await switchLang('en');assert.equal(await page.locator('html').getAttribute('lang'),'en');
   if(!mobile)assert.equal(await page.locator('button[data-lang=en]').getAttribute('aria-pressed'),'true');
   await switchLang('ru');
   await page.locator('.hero-cta [data-action=start]').click();
   await page.locator('fieldset.qblock').waitFor();
   await noOverflow('test');
   assert.equal(await page.locator('#question-map-panel').getAttribute('open'),mobile?null:'');
   if(mobile){
     const chips=await page.locator('.level-row').all();const rects=await Promise.all(chips.map(c=>c.boundingBox()));
     assert(rects.every(r=>Math.abs(r.y-rects[0].y)<2),'levels not horizontal');
     assert((await page.locator('.sidebar').boundingBox()).y<(await page.locator('.question-panel').boundingBox()).y,'sidebar below question');
   }
   const assertBottomNav=async()=>{const rect=await page.locator('.question-nav').boundingBox(),viewport=page.viewportSize(),next=await page.locator('#next-btn').boundingBox(),prev=await page.locator('[data-action=previous]').boundingBox();assert(Math.abs(rect.y+rect.height-viewport.height)<=2,'navigation not fixed at bottom');assert(next.width>prev.width*1.7&&next.height>=54,'next target too small')};
   const pauseTest=async()=>{if(mobile){await page.locator('#test-menu summary').click();await page.locator('#test-menu .mobile-pause-btn').click()}else await page.locator('.pause-btn').click()};
   if(mobile){
     assert(await page.locator('#test-menu summary').isVisible());assert(!(await page.locator('.level-actions').isVisible()));
     assert((await page.locator('.sidebar').boundingBox()).height<=120,'top block too tall');
     await assertBottomNav();
     await page.locator('#test-menu summary').click();
     assert(await page.locator('.mobile-end-btn').isVisible());
     await page.locator('#test-menu summary').press('Escape');assert.equal(await page.locator('#test-menu').getAttribute('open'),null);
     await page.locator('#test-menu summary').click();await page.locator('.level-row.current').click();
     assert.equal(await page.locator('#test-menu').getAttribute('open'),null);
   }else{assert(!(await page.locator('#test-menu').isVisible()));assert(await page.locator('.level-actions').isVisible());}
   assert(await page.locator('#answer-tip').isVisible());assert(await page.locator('#next-btn').isDisabled());
   await page.locator('label.unknown').click();assert(!(await page.locator('#next-btn').isDisabled()));
   assert.equal(await page.locator('#progress-bar .bar').getAttribute('aria-valuenow'),'1');
   assert(!(await page.locator('#answer-tip').isVisible()));
   if(screenshots&&[390,1440].includes(width))await page.screenshot({path:screenshots+'/test-'+width+'.png',fullPage:true});
   if(mobile)await page.locator('#question-map-panel summary').click();
   await page.locator('button[data-goto="1"]').click();
   assert.equal(await page.locator('fieldset .qnumber').innerText(),'2.');
   if(mobile)assert.equal(await page.locator('#question-map-panel').getAttribute('open'),null);
   await page.locator('[data-action=previous]').click();assert(await page.locator('label.unknown input').isChecked());
   await switchLang('uk');assert(await page.locator('label.unknown input').isChecked());
   await switchLang('ru');
   if(mobile){
     await page.locator('#question-map-panel summary').click();await page.locator('button[data-goto="12"]').click();
     assert.equal(await page.locator('fieldset.qblock').count(),2);await assertBottomNav();await noOverflow('reading');await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));await assertBottomNav();
     await page.locator('label.unknown').first().click();assert(await page.locator('#next-btn').isDisabled());
     await page.locator('label.unknown').last().click();assert(!(await page.locator('#next-btn').isDisabled()));await assertBottomNav();
     await page.locator('#question-map-panel summary').click();await page.locator('button[data-goto="16"]').click();
     assert(await page.locator('#play-audio').isVisible());assert((await page.locator('#play-audio').boundingBox()).height>=48);
     assert.equal(await page.locator('audio').getAttribute('preload'),'none');await noOverflow('audio');await assertBottomNav();
     if(screenshots&&width===390)await page.screenshot({path:screenshots+'/audio-390.png',fullPage:true});
   }
   await pauseTest();assert(await page.locator('.hero-cta.two').isVisible());
   await noOverflow('resume home');
   // Use only the isolated local browser's test state to exercise the urgent timer and real report.
   await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('nederlandse-les-v3'));s.remaining=9*60000;localStorage.setItem('nederlandse-les-v3',JSON.stringify(s))});
   await page.reload();await page.locator('.hero-cta [data-action=resume]').click();
   assert(await page.locator('#clock.clock-urgent').isVisible());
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
   assert.equal(errors.length,0,errors.join(';'));
   console.log('PASS '+width+'px: switcher, no overflow, question map, unknown answer, progress, pause/resume, timer, report toggle and filter.');
   await page.close();
 }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
