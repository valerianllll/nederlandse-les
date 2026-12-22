'use strict';
// Collect only per-test, anonymous marks. Never transmit names, user IDs,
// free text, machine identifiers, or the selected incorrect answer.
const NLAnalytics = (() => {
  const available=()=>NL_ANALYTICS_CONFIG.url.startsWith('https://')&&NL_ANALYTICS_CONFIG.key.startsWith('sb_publishable_');
  function newRun(consent){
    if(!available()||typeof crypto==='undefined'||typeof crypto.randomUUID!=='function')return null;
    return {id:crypto.randomUUID(),consent:consent===true,flowConsent:consent===true,sent:false};
  }
  function payload(state) {
    if(!state?.analytics?.id||!state.history.length||!['finished','stopped','time'].includes(state.reason))return null;
    const attempts=state.history.map(h=>({
      level:h.level,variant:h.variant,attempt:h.attempt,complete:h.complete,
      marks:bank(h.level,h.variant).map((q,j)=>h.answers[j]===null?null:h.answers[j]===q.k?1:h.answers[j]===4?2:0)
    }));
    return {run_id:state.analytics.id,elapsed_seconds:Math.max(0,Math.min(3600,Math.round((3600000-state.remaining)/1000))),end_reason:state.reason,attempts};
  }
  async function submitTo(table,data,keepalive=true) {
    if(!available()||!data)throw Error('Analytics unavailable');
    const r=await fetch(NL_ANALYTICS_CONFIG.url+'/rest/v1/'+table,{method:'POST',
      headers:{apikey:NL_ANALYTICS_CONFIG.key,'Content-Type':'application/json',Prefer:'return=minimal'},
      body:JSON.stringify(data),keepalive,referrerPolicy:'no-referrer'});
    if(r.ok)return;
    const body=await r.json().catch(()=>({}));
    if(r.status===409&&body.code==='23505')return; // exact run already recorded
    throw Error('Analytics submission failed ('+r.status+')');
  }
  function flowPayload(state,mode,stage,seq){
    const h=state.history.at(-1),final=['finished','stopped','time'].includes(stage);
    const marks=mode!==null&&final?bank(state.level,state.variant).map((q,j)=>{
      const a=(h?.level===state.level&&h.variant===state.variant?h.answers:state.answers)[j];
      return a===null?null:a===q.k?1:a===4?2:0;
    }):null;
    return {run_id:state.analytics.id,seq,mode:mode??-1,stage,level:state.level,variant:state.variant,question:state.pos+1,answered:state.answers.filter(a=>a!==null).length,marks};
  }
  const submitFlow=data=>submitTo('nl_test_flow',data);
  const submit=data=>submitTo('nl_test_results',data);
  const submitFeedback=data=>submitTo('nl_question_feedback',data);
  const submitVideo=data=>submitTo('nl_video_submissions',data,false);
  return {available,newRun,payload,submit,submitFlow,flowPayload,submitFeedback,submitVideo};
})();

