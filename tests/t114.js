/* t114 — 🧯 연말 안전판 (v5.32 · 2027 기획 id 114 · 0판)
   🔒 A 예산을 바꾸면 2026-09~지난달만 옛 값으로 굳는다(2020·2026-08 은 안 굳는다 · 이번 달도)
      B 상환 스케줄을 고쳐 저장해도 schedule.bank 가 남는다 · C 월 고르기 첫 해 = 올해
      D 건강 메모의 글자 \\n 은 줄바꿈으로 그린다(저장값 그대로) · E 이름 바뀐 방을 옛 이름으로 불러도 센다
      G 지난해 목표에 묶인 루틴·보상을 열어 저장해도 소속·코드 그대로(1/1 부터 조용히 풀리던 것)
      F 주간 예측 칸 — 그 달에 걸친 주 · 마지막 버전만 · 초안 제외 · Z 에러 0
   🔒 시계는 2027-01-05 로 고정 · 값은 지어낸 것이다 */
const {chromium}=require('playwright');const path=require('path');
const file=process.argv[2]||path.join(__dirname,'..','index.html');
let pass=0,fail=0;const bad=[];
const ok=(n,c,x)=>{if(c)pass++;else{fail++;bad.push(n+(x!==undefined?'  → '+x:''));}};
const FAKE=()=>{
  const S={kv:{},saves:0,keys:[]}; window.__S=S; const at=new Date().toISOString();
  const words=[{id:'v1',kana:'ためす',kanji:'試す',ko:'시험하다',pos:'verb'},{id:'v2',kana:'かえる',kanji:'帰る',ko:'돌아가다',pos:'verb'}];
  const t=new Date(); const ym=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
  const prev=new Date(t.getFullYear(),t.getMonth()-1,15), cur=ym(t), pv=ym(prev);
  const rest={v:1,retro:{title:'가짜 시험 결산',status:'가짜 상태 줄',setAt:'2026-12-07',
    period:{start:pv+'-01',exam:cur+'-05',days:40,note:'가짜 메모'},
    numbers:[{k:'가짜 시간',v:'10시간',detail:'가짜 세부'},{k:'가짜 드릴',v:'3세션'}],
    measures:[{k:'가짜 진단',v:'5/10 (50%)',detail:'가짜'},{k:'가짜 소감',v:'평이'}],
    worked:['가짜 잘됨 하나','가짜 잘됨 둘'],didnt:['가짜 안됨'],forNext:['가짜 다음 하나','가짜 다음 둘','가짜 다음 셋']}};
  /* 타임로그 — 지난달 1칸(10분) · 이번달 1일 6칸 */
  const tl={}; tl[pv+'-10']=[{s:60,e:60,tag:'study',u:10}]; tl[cur+'-01']=[{s:60,e:65,tag:'study',u:10}];
  const seed={transactions:[],budgets:{},goals:[],routines:[],checks:{},timelog:tl,meals:{},accounts:[],cards:[],schemaVersion:9,actTzFixed:1};
  Object.keys(seed).forEach(k=>S.kv[k]={data:seed[k],rev:1,at});
  S.kv['study/words']={data:words,rev:1,at}; S.kv['study/drills']={data:[],rev:1,at}; S.kv['study/rest']={data:rest,rev:1,at}; S.kv.pref={data:{},rev:1,at};
    S.kv.debts={data:[{id:'d1',name:'가짜 정책대출',principal0:1000000,balance:1000000,rate:3.5,schedule:{grace:'',start:'2026-09',method:'equalPrincipal',monthly:1000,remain:24,bank:{basis:365,payDay:21,firstYM:'2026-09',prevDate:'2026-08-19',principal:40000}}}],rev:1,at};
  S.kv.budgets={data:{'식비':100},rev:1,at};
  S.kv.transactions={data:[['a','2020-05-01'],['b','2026-08-03'],['c','2026-10-03'],['d','2026-12-03']].map(([id,date])=>({id,date,type:'expense',amt:10,cat:'식비',method:'가짜'})),rev:1,at};
  S.kv['health/rest']={data:{events:[{id:'e1',date:'2026-12-01',name:'가짜 진료',status:'진행중',memo:'첫 줄\\n둘째 줄'}]},rev:1,at};
  function q(name){const st={inKeys:null};const o={select(){return o},eq(){return o},order(){return o},limit(){return o},is(){return o},lte(){return o},gte(){return o},
    in(c,ks){st.inKeys=ks;return o},gt(){return o},update(){return o},upsert(){return Promise.resolve({})},insert(){return Promise.resolve({data:[],error:null})},delete(){return o},
    maybeSingle(){return Promise.resolve({data:null,error:null})},
    then(a,b){let data=[];if(name==='app_kv'){let ks=Object.keys(S.kv);if(st.inKeys)ks=ks.filter(k=>st.inKeys.includes(k));
      data=ks.map(k=>({key:k,data:JSON.parse(JSON.stringify(S.kv[k].data)),rev:S.kv[k].rev,updated_at:S.kv[k].at}));}
      return Promise.resolve({data,error:null}).then(a,b);}};return o;}
  function rpc(fn,args){
    if(fn!=='kv_save')return Promise.resolve({data:{ok:true,diff:[]},error:null});
    S.saves++; const revs={},ats={};
    args.p_changes.forEach(c=>{S.keys.push(c.key);const cur=S.kv[c.key];S.kv[c.key]={data:c.data,rev:cur?cur.rev+1:1,at:new Date().toISOString()};revs[c.key]=S.kv[c.key].rev;ats[c.key]=S.kv[c.key].at;});
    return Promise.resolve({data:{ok:true,revs,ats},error:null});}
  const ch={on(){return ch;},subscribe(){return ch;}};
  window.supabase={createClient:()=>({from:q,rpc,channel:()=>ch,functions:{invoke:()=>Promise.resolve({})},
    auth:{getSession:()=>Promise.resolve({data:{session:{user:{id:'u1'}}}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}})};
};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||(require('fs').existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined)});
 try{
  const ctx=await b.newContext({viewport:{width:390,height:844}});
  await ctx.clock.setFixedTime(new Date('2027-01-05T10:00:00+09:00'));
  await ctx.addInitScript(FAKE);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await p.route('**/*supabase*',r=>r.abort());
  await p.goto('file://'+file);await p.waitForTimeout(2500);
  const A=await p.evaluate(()=>{DB.ui.month='2027-01';budgetChange('식비','200');return {k:Object.keys(DB.budgetsM||{}).sort().join(),v:(DB.budgetsM['2026-12']||{})['식비'],now:DB.budgets['식비']};});
  ok('A 2026-09 이후 지난달만 옛 값으로',A.k==='2026-10,2026-12'&&A.v===100&&A.now===200,JSON.stringify(A));
  const B=await p.evaluate(()=>{const m=document.createElement('div');m.innerHTML='<input id="s_method" value="equalPrincipal"><input id="s_rate" value="3.9"><input id="s_remain" value="24"><input id="s_grace" value=""><input id="s_start" value="2026-09">';document.body.appendChild(m);
    saveSched('d1');const d=DB.debts[0];m.remove();return {rate:d.rate,bank:!!(d.schedule.bank&&d.schedule.bank.payDay===21),rows:!!bankSchedule(d)};});
  ok('B 금리만 고쳐도 은행 상환표가 남는다',B.rate===3.9&&B.bank&&B.rows,JSON.stringify(B));
  ok('C 월 고르기 첫 해 = 올해',(await p.evaluate(()=>pickerYear))===2027);
  const D=await p.evaluate(()=>{const h=emrTimelineHtml('me');return {raw:/\\n/.test(h),t:/첫 줄/.test(h)&&/둘째 줄/.test(h),kept:DB.health.events[0].memo.indexOf('\\n')>0};});
  ok('D 글자 줄바꿈을 줄로 그린다 · 저장값 그대로',!D.raw&&D.t&&D.kept,JSON.stringify(D));
  const E=await p.evaluate(()=>{AG.mem=[{slug:'cardio',name:'내과',title:'내과부장'},{slug:'rehab',name:'외과',title:'외과부장'}];
    return [agXTargets({member:'x',others:'순환기께 — 가짜'}).length,agXTargets({member:'x',others:'외과부장께 — 가짜'}).length,agXTargets({member:'x',others:'아무도'}).length].join();});
  ok('E 옛 이름·새 이름 둘 다 센다',E==='1,1,0',E);
  const F=await p.evaluate(()=>{const f=(o)=>Object.assign({id:Math.random()+'',author:'claude',period_type:'week',status:'locked',timing:'prior',timing_trust:'server',version:1,content:'가짜 주간'},o);
    SJ.unit='month';sjBoxSel=function(){return '2027-01';};
    SJ.fc=[f({target_start:'2027-01-04',target_end:'2027-01-10'}),f({target_start:'2027-01-04',target_end:'2027-01-10',version:2}),f({target_start:'2026-12-28',target_end:'2027-01-03'}),
      f({target_start:'2027-02-01',target_end:'2027-02-07'}),f({target_start:'2027-01-11',target_end:'2027-01-17',status:'draft'})];
    const d=document.createElement('div');d.innerHTML=sjWeekBox();return [...d.querySelectorAll('summary')].map(x=>x.textContent).join('|');});
  ok('F 걸친 주 둘 · 마지막 버전 · 초안 제외',/^12-28 ~ 01-03.*\|01-04 ~ 01-10.*v2.*사전/.test(F)&&F.split('|').length===2,F);
  const G=await p.evaluate(()=>{DB.goals=[{id:'gA',code:'A',kind:'year',parentId:null,period:'2026',title:'가짜 목표',due:'2026-12-31',metric:{type:'binary'},status:'active'},
      {id:'gA8',code:'A.12',kind:'milestone',parentId:'gA',period:'2026-12',title:'가짜 눈금',due:'2026-12-31',metric:{type:'binary'},status:'active'}];
    DB.routines=[{id:'r1',code:'A1',goalId:'gA',title:'가짜 루틴',freq:'daily',days:[],start:'2026-08-01',end:'',status:'active',order:1},{id:'r2',code:'A.12a',goalId:'gA8',title:'가짜 둘째',freq:'daily',days:[],start:'2026-08-01',end:'',status:'active',order:2}];
    const o=['r1','r2'].map(id=>{routineModal(id);saveRoutine(id);const r=DB.routines.find(x=>x.id===id);return r.goalId+':'+r.code;});
    DB.rewards=[{id:'w1',tier:'goal',kind:'act',budget:'',timing:'any',title:'가짜 보상',goalId:'gA',active:true}];rewardModal('w1');const rw=[...modal.querySelectorAll('select')].some(s=>s.value==='gA');closeModal();return o.join()+','+rw;});
  ok('G 지난해 목표에 묶인 루틴·보상이 풀리지 않는다',G==='gA:A1,gA8:A.12a,true',G);
  ok('Z 에러 없음',errs.length===0,errs.join(' | '));
  await ctx.close();
 }catch(e){fail++;bad.push('예외 '+e.message);}finally{await b.close();}
 console.log('t114 '+pass+'/'+(pass+fail)+(bad.length?'\n  ✗ '+bad.join('\n  ✗ '):''));process.exit(fail?1:0);
})();
