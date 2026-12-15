'use strict';
// Pure calculations shared by the dashboard and automated tests.
const NLAnalyticsModel=(()=>{
  const levels=['Ниже A1','A1','A2','B1','B2','Не определён'];
  const skills=['Грамматика','Лексика','Чтение','Аудирование'];
  const category=j=>j<6?0:j<12?1:j<16?2:3;
  const itemKey=(level,variant,j)=>level+':'+variant+':'+j;
  const ratio=(n,d)=>d?100*n/d:null;
  const round=n=>n===null?null:Math.round(n*10)/10;
  const score=h=>h.marks.filter(x=>x===1).length;
  function levelOf(attempts){
    const complete=attempts.filter(h=>h.complete);
    if(!complete.length)return 5;
    return Math.max(0,...complete.filter(h=>score(h)>=15).map(h=>h.level+1));
  }
  function aggregate(rows,filter={level:'all',variant:'all',attempt:'all'}){
    const distribution=Array(6).fill(0),reasons={finished:0,stopped:0,time:0},volumes=new Map(),variants=[0,1,2].map(v=>({variant:v,attempts:0,correct:0,total:0,passed:0,completed:0})),competencies=skills.map(label=>({label,correct:0,total:0})),topics=new Map();
    const counts={runs:rows.length,assessed:0,retries:0,finished:0,elapsed:0,levelSum:0};
    for(const level of [0,1,2,3])for(const form of [0,1,2])for(let j=0;j<20;j++){
      const q=bank(level,form)[j];volumes.set(itemKey(level,form,j),{level,variant:form,index:j,topic:q.t,question:q.q,correct:0,total:0,unknown:0});
    }
    for(const row of rows){
      const hist=Array.isArray(row.attempts)?row.attempts:[],label=levelOf(hist);
      distribution[label]++;reasons[row.end_reason]=(reasons[row.end_reason]||0)+1;
      counts.elapsed+=row.elapsed_seconds;if(row.end_reason==='finished')counts.finished++;
      if(label!==5){counts.assessed++;counts.levelSum+=label;}
      if(hist.some(h=>h.attempt===2))counts.retries++;
      for(const h of hist){
        if(filter.level!=='all'&&Number(filter.level)!==h.level)continue;
        if(filter.variant!=='all'&&Number(filter.variant)!==h.variant)continue;
        if(filter.attempt!=='all'&&Number(filter.attempt)!==h.attempt)continue;
        const vs=variants[h.variant];vs.attempts++;
        if(h.complete){vs.completed++;if(score(h)>=15)vs.passed++;}
        h.marks.forEach((m,j)=>{
          if(m===null)return;
          const item=volumes.get(itemKey(h.level,h.variant,j));if(!item)return;
          const correct=+(m===1);item.total++;item.correct+=correct;item.unknown+=+(m===2);
          const skill=competencies[category(j)];skill.total++;skill.correct+=correct;
          vs.total++;vs.correct+=correct;
          const tkey=h.level+':'+item.topic;let t=topics.get(tkey);
          if(!t){t={level:h.level,label:item.topic,skill:category(j),total:0,correct:0,unknown:0};topics.set(tkey,t)}
          t.total++;t.correct+=correct;t.unknown+=+(m===2);
        });
      }
    }
    const observed=distribution.slice(0,5),max=Math.max(...observed);
    const modes=max?observed.map((n,i)=>n===max?levels[i]:null).filter(Boolean):[];
    let median=null;if(counts.assessed){let sum=0;for(let i=0;i<5;i++){sum+=observed[i];if(sum>=counts.assessed/2){median=levels[i];break}}}
    const average=counts.assessed?counts.levelSum/counts.assessed:null;
    const total=competencies.reduce((s,x)=>s+x.total,0),correct=competencies.reduce((s,x)=>s+x.correct,0);
    const withRate=x=>({...x,errors:x.total-x.correct,errorRate:ratio(x.total-x.correct,x.total),accuracy:ratio(x.correct,x.total)});
    const items=[...volumes.values()].filter(x=>(filter.level==='all'||Number(filter.level)===x.level)&&(filter.variant==='all'||Number(filter.variant)===x.variant)).map(withRate);
    return {counts,distribution,reasons,median,modes,average,averageLevel:average===null?null:levels[Math.round(average)],averageSeconds:counts.runs?counts.elapsed/counts.runs:null,overallAccuracy:ratio(correct,total),total,correct,competencies:competencies.map(withRate),variants:variants.map(v=>({...withRate(v),passRate:ratio(v.passed,v.completed)})),topics:[...topics.values()].map(withRate),items};
  }
  return {aggregate,levels,skills,levelOf,round,ratio};
})();
