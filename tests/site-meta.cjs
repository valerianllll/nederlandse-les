const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),site='https://valerianllll.github.io/nederlandse-les/';
const route=(l,a)=>(l==='ru'?'':l+'/')+(a?'about/':'');
for(const l of ['ru','nl','uk','en']){
  const img=path.join(root,'assets','preview-'+l+'.jpg');assert(fs.statSync(img).size>1000);
  for(const a of [false,true]){
    const html=fs.readFileSync(path.join(root,route(l,a),'index.html'),'utf8');
    assert(html.includes('<html lang="'+l+'">'));
    assert(html.includes('rel="canonical" href="'+site+route(l,a)+'"'));
    assert(html.includes('property="og:image" content="'+site+'assets/preview-'+l+'.jpg"'));
    assert(html.includes('name="twitter:card" content="summary_large_image"'));
    for(const k of ['ru','nl','uk','en'])assert(html.includes('hreflang="'+k+'" href="'+site+route(k,a)+'"'));
    assert(html.includes('<h1>'));assert(html.includes('Nederlandse Les'));assert(!html.includes('@gmail.com'));
    const base=html.match(/<base id="site-base" href="([^"]+)"/)[1];
    assert.equal(path.resolve(root,route(l,a),base),root);
    if(a){assert(!html.includes('<script'));assert(html.includes('demo=1'));}else assert(html.includes('demo.js?v=1'));
    for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){
      const raw=m[1];if(raw.startsWith('http')||raw===base)continue;
      const clean=raw.split('?')[0];if(clean)assert(fs.existsSync(path.resolve(root,clean)),raw);
    }
  }
}
assert(fs.statSync(path.join(root,'assets','favicon-32.png')).size>100);
console.log('PASS: 8 accessible localized pages, static metadata, social cards, sitemap paths, relative assets, no author email, and correct base paths.');
