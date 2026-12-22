'use strict';
// Aggregate only consented test runs. A last-seen question is not proof of abandonment.
const NLFlowModel=(()=>{
  const finished=['finished','stopped','time','restart'];
  const names=['Общий A1–B2','A1','A2','B1','B2'];
  function aggregate(events,lo=null,hi=null,now=Date.now()){
    const runs=new Map();
    for(const e of events){
      if(!Number.isInteger(e.mode)||e.mode < -1||e.mode>3||!Number.isInteger(e.seq))continue;
      let r=runs.get(e.run_id);if(!r){r={latest:e,started:false};runs.set(e.run_id,r)}
      if(e.stage==='start')r.started=true;
      if(e.seq>r.latest.seq)r.latest=e;
    }
    const items=names.map((name,i)=>({name,mode:i-1,total:0,started:0,finished:0,stopped:0,active:0,inactive:0,paused:0,sharedOnly:0,scoreSum:0,scored:0,passed:0,errors:new Map(),last:new Map()}));
    for(const r of runs.values()){
      const e=r.latest,ts=Date.parse(e.submitted_at);
      if(!Number.isFinite(ts)||(lo&&ts<Date.parse(lo))||(hi&&ts>=Date.parse(hi)))continue;
      const m=items[e.mode+1];m.total++;if(r.started)m.started++;
      if(e.stage==='finished')m.finished++;
      else if(['stopped','time','restart'].includes(e.stage))m.stopped++;
      else if(now-ts>=86400000)m.inactive++;
      else if(e.stage==='pause')m.paused++;
      else m.active++;
      if(!r.started&&finished.includes(e.stage))m.sharedOnly++;
      if(e.stage!=='finished'&&(e.stage==='stopped'||e.stage==='time'||e.stage==='restart'||(!finished.includes(e.stage)&&now-ts>=86400000))){
        const q=e.question>=13?e.question+'–'+Math.min(20,e.question+1):String(e.question);
        const key=L[e.level]+' · '+q;m.last.set(key,(m.last.get(key)||0)+1);
      }
      if(e.mode>=0&&e.stage==='finished'&&Array.isArray(e.marks)&&e.marks.length===20&&e.marks.every(x=>[0,1,2].includes(x))){
        const score=e.marks.filter(x=>x===1).length;m.scored++;m.scoreSum+=score;if(score>=15)m.passed++;
        e.marks.forEach((v,j)=>{if(v===1)return;const q=bank(e.mode,e.variant)[j];const key=q.t;m.errors.set(key,(m.errors.get(key)||0)+1)});
      }
    }
    return items;
  }
  return {aggregate};
})();
