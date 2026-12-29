const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 const ctx=await browser.newContext({viewport:{width:768,height:1024}}),p=await ctx.newPage(),sent=[],errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const base='https://valerianllll.github.io/nederlandse-les/';
 let admin=false;
 await ctx.route('**/*',async r=>{
  const u=r.request().url();
  if(u.includes('.supabase.co/')){
   if(r.request().method()==='POST'&&u.includes('nl_study_activity')){sent.push(r.request().postDataJSON());return r.fulfill({status:201,body:''})}
   if(admin){const data=u.includes('/rpc/')?true:u.includes('nl_study_activity')?sent.map((x,i)=>({...x,id:i+1,day:'2026-12-29'})):[];return r.fulfill({json:data})}
   return r.fulfill({status:201,body:''});
  }
  if(!u.startsWith(base))return r.abort();
  let f=new URL(u).pathname.slice('/nederlandse-les/'.length);if(!f||f.endsWith('/'))f+='index.html';
  const file=path.resolve(f);if(!fs.existsSync(file))return r.fulfill({status:404,body:''});
  return r.fulfill({path:file});
 });
 await p.goto(base+'?dictionary=1');await p.locator('[data-action=studyManual]').waitFor();
 assert.equal(sent.length,0);await p.locator('#study-analytics-opt-in').check();
 await p.evaluate(()=>{vocabulary.add({term:'de fiets',meanings:{ru:'велосипед'},example:'',topic:'',source:{kind:'manual'}});vocabulary.add({term:'private-name@example.invalid',meanings:{ru:'personal'},example:'private',topic:'private',source:{kind:'manual'}});beginStudyRound('nl-meaning');recordStudyOutcome(studyRound,'difficult')});
 await p.waitForTimeout(300);assert(sent.some(x=>x.event==='word_manual'&&x.item==='de fiets'));assert(sent.some(x=>x.event==='word_manual'&&x.item===''));assert(!JSON.stringify(sent).includes('private'));
 assert(sent.some(x=>x.event==='practice_start'));assert(sent.some(x=>x.event==='practice_difficult'));
 await p.goto(base+'grammar/perfectum/');await p.locator('.seo-exercise details summary').first().click();await p.waitForTimeout(200);assert(sent.some(x=>x.event==='grammar_open'&&x.item==='perfectum'));assert(sent.some(x=>x.event==='grammar_reveal'));
 await p.goto(base+'videos/buren-en-kennismaken/');await p.locator('#video-progress').waitFor();await p.evaluate(()=>{const q=videoExerciseLists(videoLesson())[0][0];const s=videoItemState('0-0');s.answer=q.type==='choice'||q.type==='multi'?q.correct:q.answers?.[0]||'x';videoCheckQuestion('0-0','check')});await p.waitForTimeout(200);assert(sent.some(x=>x.event==='video_open'));assert(sent.some(x=>x.event==='video_correct'));
 await p.locator('#study-analytics-opt-in').uncheck();let n=sent.length;await p.evaluate(()=>NLStudyAnalytics.send('video_correct','buren-en-kennismaken'));await p.waitForTimeout(100);assert.equal(sent.length,n);
 admin=true;await p.evaluate(()=>sessionStorage.setItem('nl-admin-session-v1',JSON.stringify({access_token:'test',refresh_token:'test',expires_at:Math.floor(Date.now()/1000)+3600})));await p.goto(base+'admin.html');await p.locator('#dashboard').waitFor();await p.locator('#study-overview .stat-card').first().waitFor();
 for(const k of ['tests','dictionary','grammar','videos','overview']){await p.locator('[data-admin-tab='+k+']').click();assert.equal(await p.locator('[data-admin-panel]:visible').count(),1);assert(await p.locator('[data-admin-panel='+k+']').isVisible());}
 await p.locator('[data-admin-tab=dictionary]').click();assert((await p.locator('#study-dictionary').innerText()).includes('de fiets'));assert(!errors.length,errors.join(';'));
 await browser.close();console.log('PASS study consent, safe words, practice, grammar, video, opt-out and five admin panels');
})().catch(e=>{console.error(e);process.exit(1)});
