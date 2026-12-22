const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),site='https://valerianllll.github.io/nederlandse-les/';
const words=require('node:vm').runInNewContext(fs.readFileSync(path.join(root,'translations.js'),'utf8')+';WORDS');
const languages=['nl','ru','uk','en'];
const route=(l,a)=>(l==='ru'?'':l+'/')+(a?'about/':'');
for(const l of ['ru','nl','uk','en']){
  const img=path.join(root,'assets','share-v2-'+l+'.jpg');assert(fs.statSync(img).size>1000);
  for(const a of [false,true]){
    const html=fs.readFileSync(path.join(root,route(l,a),'index.html'),'utf8');
    assert(html.includes('<html lang="'+l+'">'));
    assert(html.includes('rel="canonical" href="'+site+route(l,a)+'"'));
    assert(html.includes('property="og:image" content="'+site+'assets/share-v2-'+l+'.jpg"'));
    assert(html.includes('property="og:image:secure_url" content="'+site+'assets/share-v2-'+l+'.jpg"'));
    assert(html.includes('property="og:image:type" content="image/jpeg"'));
    assert(html.includes('property="og:image:width" content="1200"'));
    assert(html.includes('property="og:image:height" content="630"'));
    assert(html.includes('name="twitter:image" content="'+site+'assets/share-v2-'+l+'.jpg"'));
    assert(html.includes('rel="image_src" href="'+site+'assets/share-v2-'+l+'.jpg"'));
    assert(html.includes('name="twitter:card" content="summary_large_image"'));
    for(const k of ['ru','nl','uk','en'])assert(html.includes('hreflang="'+k+'" href="'+site+route(k,a)+'"'));
    assert(html.includes('styles.css?v=22'));
    const ix=languages.indexOf(l);
    assert(html.includes(words.audienceTitle[ix]), 'missing localized audience '+l);
    for(const item of words.audience[ix])assert(html.includes(item), 'missing audience item '+l);
    if(a){assert(html.includes('240'));}else{
      assert(html.includes(words.title[ix]));assert(html.includes(words.ctaHint[ix]));
    }
    assert(html.includes('<h1>'));assert(html.includes('Nederlandse Les'));assert(!html.includes('@gmail.com'));
    const base=html.match(/<base id="site-base" href="([^"]+)"/)[1];
    assert.equal(path.resolve(root,route(l,a),base),root);
    if(a){assert(!html.replace(/<script defer src="(?:analytics-config\.js\?v=5|traffic\.js\?v=1)"><\/script>/g,'').includes('<script'));assert(html.includes('demo=1'));}else{assert(html.includes('study-cards.js?v=2'));assert(html.includes('study.js?v=12'));assert(html.includes('study-links.css?v=5'));assert(!html.includes('study-lexicon.js?v=1'));assert(!html.includes('vocabulary-a1-b1-001.js?v=1'));assert(!html.includes('vocabulary-a1-b1-002.js?v=1'));assert(!html.includes('vocabulary-a1-b1-003.js?v=1'));assert(!html.includes('vocabulary-a1-b1-004.js?v=1'));assert(!html.includes('vocabulary-a1-b1-005.js?v=1'));assert(!html.includes('vocabulary-a1-b1-006.js?v=1'));assert(!html.includes('vocabulary-a1-b1-007.js?v=1'));assert(html.includes('choice-glossary.js?v=1'));assert(html.includes('demo.js?v=6'));assert(html.includes('app.js?v=29'));assert(html.includes('winter.css?v=1'));assert(html.includes('video-lessons.css?v=3'));assert(!/video-lessons-data\.js\?v=\d+/.test(html));assert(/video-lessons\.js\?v=\d+/.test(html));assert(html.includes('translations.js?v=14'));assert(html.includes('id="desktop-languages"'));for(const code of ['nl','ru','uk','en'])assert(html.includes('data-lang="'+code+'"'));assert(html.includes('id="lang"'));}
    for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){
      const raw=m[1];if(raw.startsWith('http')||raw===base)continue;
      const clean=raw.split('?')[0];if(clean)assert(fs.existsSync(path.resolve(root,clean)),raw);
    }
  }
}
assert(fs.statSync(path.join(root,'assets','favicon-32.png')).size>100);
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8'),expected=[];
for(const l of languages){
 const prefix=l==='ru'?'':l+'/';
 for(const kind of ['', 'about/', 'dictionary/', 'practice/']){
   const loc=site+prefix+kind;expected.push(loc);
   const html=fs.readFileSync(path.join(root,prefix,kind,'index.html'),'utf8');
   assert(html.includes('href="'+prefix+'dictionary/"'));
   assert(html.includes('href="'+prefix+'practice/"'));
   assert(html.includes('rel="canonical" href="'+loc+'"'));
   assert(!html.includes('noindex'));
   const base=html.match(/<base id="site-base" href="([^"]+)"/)[1];
   assert.equal(path.resolve(root,prefix,kind,base),root);
   if(kind==='dictionary/'||kind==='practice/'){
     assert(html.includes('<html lang="'+l+'">'));
     assert(!html.replace(/<script defer src="(?:analytics-config\.js\?v=5|traffic\.js\?v=1)"><\/script>/g,'').includes('<script'));
     assert(html.includes('property="og:image" content="'+site+'assets/share-study.jpg"'));
     assert(html.includes('name="description" content="'));
     assert(html.includes('name="twitter:image" content="'+site+'assets/share-study.jpg"'));
     for(const k of languages)assert(html.includes('hreflang="'+k+'" href="'+site+(k==='ru'?'':k+'/')+kind+'"'));
     const appRoute=(prefix||'./')+'?'+kind.slice(0,-1)+'=1'+(l==='ru'?'&amp;lang=ru':'');
     // HTML parser accepts literal ampersands here, but the generator may escape.
     assert(html.includes('href="'+appRoute+'"')||html.includes('href="'+appRoute.replace('&amp;','&')+'"'));
     assert(html.includes('<h1>')&&html.includes('<h2>')&&html.includes('lang="nl"'));
     for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){
       const raw=m[1];if(raw.startsWith('http')||raw===base)continue;
       const clean=raw.split('?')[0];if(clean)assert(fs.existsSync(path.resolve(root,clean)),raw);
     }
   }
 }
}
const videoData=require('node:vm').runInNewContext(fs.readFileSync(path.join(root,'video-lessons-data.js'),'utf8')+';VIDEO_LESSONS').filter(x=>x.published);
const extra=['test/a1/','test/a2/','test/b1/','test/b2/','videos/',...videoData.map(x=>'videos/'+x.id+'/'),'grammar/',...['de-het','perfectum','onregelmatige-werkwoorden','scheidbare-werkwoorden','woordvolgorde','al-nog-net-pas'].map(x=>'grammar/'+x+'/'),'woorden/a1/','woorden/a2/'];
for(const l of languages)for(const kind of extra){
 const prefix=l==='ru'?'':l+'/', loc=site+prefix+kind; expected.push(loc);
 const html=fs.readFileSync(path.join(root,prefix,kind,'index.html'),'utf8');
 assert(html.includes('rel="canonical" href="'+loc+'"'),loc);
 assert(html.includes('<html lang="'+l+'">')&&!html.includes('noindex'),loc);
 assert(/<h1(?: [^>]*)?>/.test(html),loc);
 assert(html.includes('name="description" content="'),loc);
 const base=html.match(/<base id="site-base" href="([^"]+)"/)[1];
 assert.equal(path.resolve(root,prefix,kind,base),root);
 for(const k of languages)assert(html.includes('hreflang="'+k+'" href="'+site+(k==='ru'?'':k+'/')+kind+'"'),loc);
 for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){const raw=m[1];if(raw.startsWith('http')||raw===base)continue;const clean=raw.split('?')[0];if(clean)assert(fs.existsSync(path.resolve(root,clean)),raw);}
 if(kind.startsWith('test/'))assert(html.includes('data-route-level="'+kind.split('/')[1].toUpperCase()+'"'));
 if(kind.startsWith('grammar/')&&kind!=='grammar/')assert(html.includes('<details>'));
}
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]).sort(),expected.sort());
assert(fs.statSync(path.join(root,'assets','share-study.jpg')).size>1000);
console.log('PASS: '+expected.length+' localized indexable pages, unique canonical routes, reciprocal language links, sitemap coverage, public dictionary/practice links and static content.');

