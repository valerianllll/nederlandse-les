const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync('traffic.js','utf8');const url=new URL('https://valerianllll.github.io/nederlandse-les/');
for(const [consent,dnt] of [['no','0'],['yes','1'],['yes','0']]){
 let rows=[],saved={};
 const c=vm.createContext({NL_ANALYTICS_CONFIG:{url:'https://example.supabase.co',key:'public'},location:url,URL,URLSearchParams,navigator:{doNotTrack:dnt},window:{},document:{documentElement:{lang:'ru'},querySelector:()=>null,addEventListener(){}},localStorage:{getItem:()=>consent},sessionStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},crypto:{randomUUID:()=> 'e8101d88-ff22-4fa7-9e83-4218176a0a11'},fetch:(u,o)=>{rows.push(JSON.parse(o.body));return Promise.resolve({ok:true})}});
 vm.runInContext(src+';NLStudyAnalytics.view("dictionary");NLStudyAnalytics.view("dictionary");NLStudyAnalytics.word({term:"de fiets",source:{kind:"manual"}});NLStudyAnalytics.word({term:"personal@example.invalid",source:{kind:"manual"}});NLStudyAnalytics.send("practice_difficult","de fiets");NLStudyAnalytics.send("grammar_reveal","perfectum");NLStudyAnalytics.send("video_correct","buren-en-kennismaken");NLStudyAnalytics.send("video_correct","arbitrary");',c);
 if(consent==='yes'&&dnt==='0'){assert.equal(rows.length,6);assert(rows.some(x=>x.event==='word_manual'&&x.item==='de fiets'));assert(rows.some(x=>x.event==='word_manual'&&x.item===''));assert(!JSON.stringify(rows).includes('personal'));assert.equal(new Set(rows.map(x=>x.tab_id)).size,1)}else assert.equal(rows.length,0);
}
console.log('PASS activity consent, DNT, fixed catalogue, private-word omission, route dedupe, lesson allowlist and separate tab identifier');
