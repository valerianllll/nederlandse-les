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
    assert(html.includes('styles.css?v=18'));
    const ix=languages.indexOf(l);
    assert(html.includes(words.audienceTitle[ix]), 'missing localized audience '+l);
    for(const item of words.audience[ix])assert(html.includes(item), 'missing audience item '+l);
    if(a){assert(html.includes('240'));}else{
      assert(html.includes(words.title[ix]));assert(html.includes(words.ctaHint[ix]));
    }
    assert(html.includes('<h1>'));assert(html.includes('Nederlandse Les'));assert(!html.includes('@gmail.com'));
    const base=html.match(/<base id="site-base" href="([^"]+)"/)[1];
    assert.equal(path.resolve(root,route(l,a),base),root);
    if(a){assert(!html.includes('<script'));assert(html.includes('demo=1'));}else{assert(html.includes('study-cards.js?v=1'));assert(html.includes('study.js?v=5'));assert(html.includes('study-lexicon.js?v=1'));assert(html.includes('vocabulary-a1-b1-001.js?v=1'));assert(html.includes('vocabulary-a1-b1-002.js?v=1'));assert(html.includes('vocabulary-a1-b1-003.js?v=1'));assert(html.includes('demo.js?v=5'));assert(html.includes('app.js?v=17'));assert(html.includes('translations.js?v=12'));assert(html.includes('id="desktop-languages"'));for(const code of ['nl','ru','uk','en'])assert(html.includes('data-lang="'+code+'"'));assert(html.includes('id="lang"'));}
    for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){
      const raw=m[1];if(raw.startsWith('http')||raw===base)continue;
      const clean=raw.split('?')[0];if(clean)assert(fs.existsSync(path.resolve(root,clean)),raw);
    }
  }
}
assert(fs.statSync(path.join(root,'assets','favicon-32.png')).size>100);
console.log('PASS: 8 accessible localized pages, static metadata, social cards, sitemap paths, relative assets, no author email, and correct base paths.');

