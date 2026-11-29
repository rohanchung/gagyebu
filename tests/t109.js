/* t109 — 🕐 아고라 월말 차례: 말일이 월요일이면 전날(일)부터 연다 (v5.21)
   로한(11/29): 「이번 달은 말일이 월요일인 관계로 29일(일)에 아고라를 진행하고자 한다」
   🔒 A1 열리는 날 — 2026-11 → 11/29(말일 11/30 월) · 2026-12 → 12/31 · 2026-08 → 8/30 · 2027-05 → 5/30
      A2 11/29 차례 = 11월 월말 · 11월 월말은 past · A3 11/28 차례 = 11월 중간 · 11월 월말은 soon
      A4 12/1 차례 = 11월 월말(그대로) · A5 12/30 차례 = 12월 중간 · 12/31 = 12월 월말 · Z 에러 0
   🔴 같은 규칙이 DB agora_full_opens 에 있다 */
const {chromium}=require('playwright');const path=require('path');
const file=process.argv[2]||path.join(__dirname,'..','index.html');
let pass=0,fail=0;const bad=[];
const ok=(n,c,x)=>{if(c)pass++;else{fail++;bad.push(n+(x!==undefined?'  → '+x:''));}};
const FAKE=()=>{
  const S={kv:{}}; const at=new Date().toISOString();
  const seed={transactions:[],budgets:{},goals:[],routines:[],checks:{},timelog:{},meals:{},accounts:[],cards:[],schemaVersion:9,actTzFixed:1};
  Object.keys(seed).forEach(k=>S.kv[k]={data:seed[k],rev:1,at});
  S.kv.pref={data:{},rev:1,at};
  function q(name){const st={inKeys:null};const o={select(){return o},eq(){return o},order(){return o},limit(){return o},is(){return o},lte(){return o},gte(){return o},
    in(c,ks){st.inKeys=ks;return o},gt(){return o},update(){return o},upsert(){return Promise.resolve({})},insert(){return Promise.resolve({data:[],error:null})},delete(){return o},
    maybeSingle(){return Promise.resolve({data:null,error:null})},
    then(a,b){let data=[];if(name==='app_kv'){let ks=Object.keys(S.kv);if(st.inKeys)ks=ks.filter(k=>st.inKeys.includes(k));
      data=ks.map(k=>({key:k,data:JSON.parse(JSON.stringify(S.kv[k].data)),rev:S.kv[k].rev,updated_at:S.kv[k].at}));}
      if(name==='cal_sources')data=[{key:'c1',name:'가짜 캘린더',color:'#3a7',show:true,ord:1}];
      if(name==='cal_events'){const t=new Date(),d=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
        data=[{src:'c1',uid:'e1',inst:'',title:'가짜 일정',cat:null,all_day:true,d0:d,d1:d,t0:null,t1:null,loc:null,note:null}];}
      return Promise.resolve({data,error:null}).then(a,b);}};return o;}
  function rpc(fn,args){
    if(fn!=='kv_save')return Promise.resolve({data:{ok:true,diff:[]},error:null});
    const revs={},ats={};
    args.p_changes.forEach(c=>{const cur=S.kv[c.key];S.kv[c.key]={data:c.data,rev:cur?cur.rev+1:1,at:new Date().toISOString()};revs[c.key]=S.kv[c.key].rev;ats[c.key]=S.kv[c.key].at;});
    return Promise.resolve({data:{ok:true,revs,ats},error:null});}
  const ch={on(){return ch;},subscribe(){return ch;}};
  window.supabase={createClient:()=>({from:q,rpc,channel:()=>ch,functions:{invoke:()=>Promise.resolve({})},
    auth:{getSession:()=>Promise.resolve({data:{session:{user:{id:'u1'}}}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}})};
};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||(require('fs').existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined)});
 try{
  const at=async(iso,fn)=>{const ctx=await b.newContext();await ctx.addInitScript(FAKE);const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.clock.setFixedTime(new Date(iso));await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file);await p.waitForTimeout(1500);
    const r=await p.evaluate(fn);await ctx.close();return {r,errs};};
  const fmt='function(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}';
  const A1=await at('2026-11-29T10:00:00',new Function('var f='+fmt+';return [agFullOpens(2026,11),agFullOpens(2026,12),agFullOpens(2026,8),agFullOpens(2027,5),agFullOpens(2027,1)].map(f).join();'));
  ok('A1 열리는 날 — 말일, 월요일이면 전날',A1.r==='2026-11-29,2026-12-31,2026-08-30,2027-05-30,2027-01-31',A1.r);
  const T=()=>{const t=agTurn();return t.ym+' '+t.phase+' '+agWhen('2026-11','full')+' '+agWhen('2026-12','full');};
  const r29=await at('2026-11-29T10:00:00',T), r28=await at('2026-11-28T22:00:00',T), r1=await at('2026-12-01T09:00:00',T),
        r30=await at('2026-12-30T21:00:00',T), r31=await at('2026-12-31T07:00:00',T);
  ok('A2 11/29 — 차례 11월 월말 · 열렸다',r29.r==='2026-11 full past soon',r29.r);
  ok('A3 11/28 — 차례 11월 중간 · 월말은 아직',r28.r==='2026-11 mid soon soon',r28.r);
  ok('A4 12/1 — 차례 11월 월말 그대로',r1.r==='2026-11 full past soon',r1.r);
  ok('A5 12/30 중간 · 12/31 월말(말일 목요일)',r30.r==='2026-12 mid past soon'&&r31.r==='2026-12 full past past',r30.r+' | '+r31.r);
  const errs=[r29,r28,r1,r30,r31,A1].flatMap(x=>x.errs);
  ok('Z 에러 없음',errs.length===0,errs.join(' | '));
 }catch(e){fail++;bad.push('예외 '+e.message);}finally{await b.close();}
 console.log('t109 '+pass+'/'+(pass+fail)+(bad.length?'\n  ✗ '+bad.join('\n  ✗ '):''));process.exit(fail?1:0);
})();
