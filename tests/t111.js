/* t111 — 🃏 사주 · 타로 탭 (v5.23 · 로한 11/29 「토정비결 옆에 타로 · 수연이가 기록할 수 있게」)
   🔒 T1 탭 「🃏 타로 2」 · 최신이 위 · 맨 위 하나만 펼침 · T2 카드 칩(번호·이름·정/역 · 역은 rev) · T3 해석·흐름·종합 판단 셋·수연의 생각
      T4 사후 검증 ✎ → 결과·적중 저장 → check{result,hit,at,by:rohan} · 서버 saju/tarot 행으로 간다(saju/rest 에 안 섞인다)
      T5 머리 집계(검증·적중) · T6 기록이 없으면 빈 안내 · T7 360 옆 넘침 0 · 10.5px 미만 0 · Z 에러 0
   🔒 리딩은 지어낸 값이다(실데이터 아님) */
const {chromium}=require('playwright');const path=require('path');
const file=process.argv[2]||path.join(__dirname,'..','index.html');
let pass=0,fail=0;const bad=[];
const ok=(n,c,x)=>{if(c)pass++;else{fail++;bad.push(n+(x!==undefined?'  → '+x:''));}};
const FAKE=(withTarot)=>{
  const S={kv:{},saves:0}; window.__S=S; const at=new Date().toISOString();
  const put=(k,v)=>S.kv[k]={data:v,rev:1,at};
  const seed={transactions:[],budgets:{},goals:[],routines:[],checks:{},timelog:{},meals:{},accounts:[],cards:[],schemaVersion:9,actTzFixed:1};
  Object.keys(seed).forEach(k=>put(k,seed[k])); put('pref',{});
  put('saju/rest',{birth:{solar:'1990-01-01',lunar:'1989-12-05',gender:'M'},natal:{year:'己巳',month:'丙子',day:'丙寅',hour:'戊子'},ilgan:'丙',gongmang:['戌','亥'],gyeok:'가짜격',daeun:{startAge:5,dir:'역행',list:[[5,'乙亥'],[15,'甲戌'],[25,'癸酉'],[35,'壬申'],[45,'辛未']]}});
  put('saju/readings',{});
  if(withTarot)put('saju/tarot',[
    {id:'r1',date:'2026-11-20',q:'가짜 질문 하나',deck:'가짜 덱',cards:[{name:'가짜 카드 A',no:'1',rev:false,mean:'A 의 뜻'}],flow:'흐름 하나',judge:{good:'좋은 점'},note:'오빠 힘내'},
    {id:'r2',date:'2026-11-28',title:'가짜 제목 줄',q:'가짜 질문 둘',deck:'가짜 덱',spread:'3장',cards:[{pos:'과거',name:'가짜 카드 B',no:'2',rev:false,mean:'B 의 뜻'},{pos:'현재',name:'가짜 카드 C',no:'13',rev:true,mean:'C 의 뜻'},{pos:'미래',name:'가짜 카드 D',rev:false}],
     flow:'전체 흐름 글',judge:{good:'긍정 글',risk:'위험 글',advice:'조언 글'},note:'수연 글\n둘째 줄',check:{due:'2026-12-10'}}]);
  function q(name){const st={inKeys:null};const o={select(){return o},eq(){return o},order(){return o},limit(){return o},is(){return o},lte(){return o},gte(){return o},
    in(c,ks){st.inKeys=ks;return o},gt(){return o},update(){return o},upsert(){return Promise.resolve({})},insert(){return Promise.resolve({data:[],error:null})},delete(){return o},
    maybeSingle(){return Promise.resolve({data:null,error:null})},
    then(a,b){let data=[];if(name==='app_kv'){let ks=Object.keys(S.kv);if(st.inKeys)ks=ks.filter(k=>st.inKeys.includes(k));
      data=ks.map(k=>({key:k,data:JSON.parse(JSON.stringify(S.kv[k].data)),rev:S.kv[k].rev,updated_at:S.kv[k].at}));}
      return Promise.resolve({data,error:null}).then(a,b);}};return o;}
  function rpc(fn,args){
    if(fn!=='kv_save')return Promise.resolve({data:{ok:true,diff:[]},error:null});
    S.saves++; const revs={},ats={};
    args.p_changes.forEach(c=>{if(c.del){delete S.kv[c.key];return;}const cur=S.kv[c.key];S.kv[c.key]={data:c.data,rev:cur?cur.rev+1:1,at:new Date().toISOString()};revs[c.key]=S.kv[c.key].rev;ats[c.key]=S.kv[c.key].at;});
    return Promise.resolve({data:{ok:true,revs,ats},error:null});}
  const ch={on(){return ch;},subscribe(){return ch;}};
  window.supabase={createClient:()=>({from:q,rpc,channel:()=>ch,functions:{invoke:()=>Promise.resolve({})},
    auth:{getSession:()=>Promise.resolve({data:{session:{user:{id:'u1'}}}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}})};
};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||(require('fs').existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined)});
 try{
  const ctx=await b.newContext({viewport:{width:1280,height:900}});
  await ctx.addInitScript(FAKE,true);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await p.route('**/*supabase*',r=>r.abort());
  await p.goto('file://'+file);await p.waitForTimeout(2500);
  await p.evaluate(()=>{gotoTab('saju');});await p.waitForTimeout(300);
  const T1=await p.evaluate(()=>{const t=document.querySelector('#v-saju .tab[data-tab="tarot"]');if(t)t.click();
    const c=[...document.querySelectorAll('#v-saju .trc')];
    return {tab:t?t.textContent:'',n:c.length,ids:c.map(e=>e.dataset.id).join(),open:c.map(e=>e.open)};});
  ok('T1 탭 「🃏 타로 2」 · 최신이 위 · 맨 위만 펼침',/🃏 타로\s*2/.test(T1.tab)&&T1.ids==='r2,r1'&&T1.open[0]&&!T1.open[1],JSON.stringify(T1));
  const T2=await p.evaluate(()=>[...document.querySelectorAll('#v-saju .trc[data-id="r2"] .trk')].map(e=>(e.classList.contains('rev')?'R:':'')+e.textContent).join('|'));
  ok('T2 카드 칩 — 번호·이름·정/역 · 역은 rev',T2==='2가짜 카드 B정방향|R:13가짜 카드 C역방향|가짜 카드 D정방향',T2);
  const T3=await p.evaluate(()=>{const c=document.querySelector('#v-saju .trc[data-id="r2"]');return {m:c.querySelectorAll('.trm').length,flow:(c.querySelector('.trflow')||{}).textContent||'',
    j:[...c.querySelectorAll('.trj')].map(e=>e.textContent).join('|'),note:(c.querySelector('.trnote')||{}).innerHTML||'',ck:(c.querySelector('.trck')||{}).textContent||'',ti:(c.querySelector('.trti')||{}).textContent||''};});
  ok('T3 해석(카드 둘 · 뜻 없는 D 는 뺀다)·흐름·종합 판단 셋·수연의 생각(줄바꿈)·검증 예정일',T3.m===2&&/전체 흐름 글/.test(T3.flow)&&/긍정 글/.test(T3.j)&&/위험 글/.test(T3.j)&&/조언 글/.test(T3.j)&&/수연 글<br>둘째 줄/.test(T3.note)&&/2026-12-10/.test(T3.ck)&&T3.ti==='가짜 제목 줄',JSON.stringify(T3));
  const T4=await p.evaluate(async()=>{const c=document.querySelector('#v-saju .trc[data-id="r2"] .trck button');c.click();
    const t=document.getElementById('trres');t.value='실제로 이렇게 됐다';document.querySelector('#v-saju input[name="trhit"][value="hit"]').checked=true;
    document.querySelector('#v-saju .trck .btn').click(); await new Promise(z=>setTimeout(z,1500));
    const r=DB.saju.tarot.find(x=>x.id==='r2'); const sv=window.__S.kv['saju/tarot'], rest=window.__S.kv['saju/rest'];
    return {ck:r.check,srv:sv&&sv.data.find(x=>x.id==='r2').check,restHas:!!(rest&&rest.data.tarot),badge:(document.querySelector('#v-saju .trc[data-id="r2"] summary .trhit')||{}).textContent||'',
      head:(document.querySelector('#v-saju .trtop')||{}).textContent||'',open:document.querySelector('#v-saju .trc[data-id="r2"]').open};});
  ok('T4 사후 검증 저장 — check{result,hit,at,by} · 예정일 남김 · 서버 saju/tarot 행 · rest 에 안 섞임',T4.ck.result==='실제로 이렇게 됐다'&&T4.ck.hit==='hit'&&T4.ck.by==='rohan'&&!!T4.ck.at&&T4.ck.due==='2026-12-10'
    &&T4.srv&&T4.srv.hit==='hit'&&!T4.restHas&&T4.badge==='적중'&&T4.open,JSON.stringify(T4));
  ok('T5 머리 집계 — 검증 1 · 적중 1',/검증 1/.test(T4.head)&&/적중 1/.test(T4.head),T4.head);
  await p.setViewportSize({width:360,height:780});await p.waitForTimeout(200);
  const T7=await p.evaluate(()=>{document.querySelectorAll('#v-saju .trc').forEach(e=>e.open=true);
    const small=[...document.querySelectorAll('#v-saju .trwrap *')].filter(e=>e.offsetParent&&e.childElementCount===0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<10.5).length;
    return {over:document.documentElement.scrollWidth-window.innerWidth,small};});
  ok('T7 360 옆 넘침 0 · 10.5px 미만 0',T7.over<=0&&!T7.small,JSON.stringify(T7));
  ok('Z 에러 없음',errs.length===0,errs.join(' | '));
  await ctx.close();
  /* T6 — 기록 없음 */
  const c2=await b.newContext({viewport:{width:390,height:800}});await c2.addInitScript(FAKE,false);
  const p2=await c2.newPage();await p2.route('**/*supabase*',r=>r.abort());await p2.goto('file://'+file);await p2.waitForTimeout(2500);
  const T6=await p2.evaluate(()=>{gotoTab('saju');sjSetTab('tarot');return {t:(document.querySelector('#v-saju .trnone')||{}).textContent||'',tab:document.querySelector('#v-saju .tab[data-tab="tarot"]').textContent,srv:!!window.__S.kv['saju/tarot']};});
  ok('T6 기록이 없으면 빈 안내 · 빈 칸을 만들지 않는다',/아직 타로 기록이 없다/.test(T6.t)&&/^🃏 타로$/.test(T6.tab.trim())&&!T6.srv,JSON.stringify(T6));
  await c2.close();
 }catch(e){fail++;bad.push('예외 '+e.message);}finally{await b.close();}
 console.log('t111 '+pass+'/'+(pass+fail)+(bad.length?'\n  ✗ '+bad.join('\n  ✗ '):''));process.exit(fail?1:0);
})();
