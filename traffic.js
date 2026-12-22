'use strict';
// Aggregate traffic, no cookies, storage, visitor identifiers or full referrer URLs.
(()=>{
  const cfg=NL_ANALYTICS_CONFIG;
  if(navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1')return;
  const root='/nederlandse-les/';
  if(location.origin!=='https://valerianllll.github.io'||!location.pathname.startsWith(root))return;
  const path=location.pathname.slice(root.length).replace(/index\.html$/,'').replace(/\/$/,'');
  const canonical=document.querySelector('link[rel="canonical"]');
  if(!canonical||new URL(canonical.href).pathname.replace(/\/$/,'')!== (root+path).replace(/\/$/,''))return;
  const from=new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
  let source='direct';
  try{
    const ref=document.referrer?new URL(document.referrer):null;
    const host=ref?.hostname.toLowerCase()||'';
    const match=(d)=>host===d||host.endsWith('.'+d);
    if(ref?.origin===location.origin&&ref.pathname.startsWith(root)) source='internal';
    else if(from==='telegram'||match('t.me')||match('telegram.org')||match('telegram.me'))source='telegram';
    else if(from==='instagram'||match('instagram.com'))source='instagram';
    else if(from==='facebook'||match('facebook.com')||match('fb.com'))source='facebook';
    else if(from==='tiktok'||match('tiktok.com'))source='tiktok';
    else if(/(^|\.)google\.[a-z.]+$/.test(host)||match('bing.com')||match('duckduckgo.com')||match('search.yahoo.com'))source='search';
    else if(ref)source='other';
  }catch{}
  const nav=performance.getEntriesByType?.('navigation')?.[0]?.type;
  if(nav==='reload'||nav==='back_forward')source='repeat';
  let sent=false;
  const send=()=>{
    if(sent||document.visibilityState==='hidden'||document.prerendering)return;
    sent=true;
    fetch(cfg.url+'/rest/v1/nl_page_views',{method:'POST',
      headers:{apikey:cfg.key,'Content-Type':'application/json',Prefer:'return=minimal'},
      body:JSON.stringify({page:path||'home',source}),keepalive:true,referrerPolicy:'no-referrer'}).catch(()=>{});
  };
  document.addEventListener('visibilitychange',send);
  send();
})();
