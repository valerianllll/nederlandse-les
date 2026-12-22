const {chromium}=require('playwright'),assert=require('node:assert/strict');
const URL=process.env.TEST_SITE_URL||'http://127.0.0.1:8787/';
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
 const ctx=await browser.newContext({viewport:{width:375,height:667},isMobile:true,hasTouch:true});
 const page=await ctx.newPage();const errors=[];const requests=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
 await page.route('**/*',r=>r.request().url().startsWith(URL)?r.continue():r.abort());
 async function wait(){await page.locator('.hero-cta [data-action=start]').waitFor()}
 async function checkOverflow(){assert(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1))}
 await page.goto(URL);await wait();
 assert.equal(await page.locator('.level-choice-card').count(),4);await checkOverflow();
 assert(!requests.some(x=>x.includes('video-lessons-data.js')||x.includes('vocabulary-a1-b1-')));
 await page.locator('.hero-cta [data-action=start]').click();
 await page.evaluate(()=>choose(0,0));const original=await page.evaluate(()=>JSON.parse(localStorage.getItem('nederlandse-les-v3')));
 assert.equal(original.level,0);
 for(const [i,l] of ['A1','A2','B1','B2'].entries()){
   await page.goto(URL+'test/'+l.toLowerCase()+'/');await wait();await checkOverflow();
   assert.equal(await page.evaluate(()=>singleLevel),i);
   await page.locator('.hero-cta [data-action=start]').click();
   assert.equal(await page.evaluate(()=>state.level),i);await checkOverflow();
   await page.evaluate(()=>{state.answers=bank(state.level,state.variant).map(q=>q.k);submitLevel()});
   await page.locator('.result-hero').waitFor();
   assert.equal(await page.evaluate(()=>state.screen),'result');
   assert.equal(await page.evaluate(()=>state.history.length),1);
   assert.equal(await page.evaluate(()=>state.level),i);
   assert(!((await page.locator('.result-hero').innerText()).includes('<A1')));
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('nederlandse-les-v3')).answers[0]),original.answers[0]);
   await page.reload();await wait();assert.equal(await page.evaluate(()=>state.level),i);
 }
 await page.goto(URL+'uk/test/a2/');await wait();assert.equal(await page.evaluate(()=>lang),'uk');
 await page.goto(URL+'en/test/b1/');await wait();assert.equal(await page.evaluate(()=>lang),'en');
 await page.goto(URL+'nl/test/b2/');await wait();assert.equal(await page.evaluate(()=>lang),'nl');
 await page.goto(URL);await wait();
 assert.equal(await page.evaluate(()=>state.level),0);
 assert.equal(await page.evaluate(()=>state.answers[0]),original.answers[0]);
 await page.locator('[data-action=studyDictionary]').first().click();await page.locator('.study-dictionary-head').waitFor();
 assert(await page.evaluate(()=>smartWords.length>=1227));
 await page.goto(URL+'videos/');await page.locator('.video-grid').waitFor();
 assert.equal(await page.locator('.video-card').count(),11);
 await page.goto(URL+'uk/videos/de-gemeente-leiden/');await page.locator('#video-player-main').waitFor();
 assert.equal(await page.evaluate(()=>videoActive),'de-gemeente-leiden');
 await page.goto(URL+'grammar/de-het/');assert.equal(await page.locator('details').count(),6);
 await page.locator('details summary').first().click();assert.equal(await page.locator('details[open]').count(),1);
 assert.deepEqual(errors,[]);
 console.log('PASS: independent level tests A1–B2, localized URLs, saved full test, lazy vocabulary and video data, 11 video lessons, grammar exercises, mobile width and no JS errors');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
