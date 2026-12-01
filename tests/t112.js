/* t112 — 📜 아고라 옛 정리 (v5.30 · handoff id 77 · 로한 12/1 「현황판 로버트의 정리는 없애라 · 아고라로 넘기든지 하자」)
   🔒 A1 현황판에 「로버트의 정리」 칸이 없다(DB.posts 가 있어도) · A2 아고라 머리에 「📜 옛 정리 2」
      A3 목록 — 원래 작성일 최신순 · 가신 이름 · A4 누르면 원문 그대로(줄바꿈 유지) · ← 목록
      A5 옛 정리는 평가로 세지 않는다 — AG.posts 에 안 섞인다(차례·잠김·답할것 셈 그대로) · Z 에러 0
   🔒 글은 지어낸 값이다(실데이터 아님) */
const {chromium}=require('playwright');const path=require('path');
const file=process.argv[2]||path.join(__dirname,'..','index.html');
let pass=0,fail=0;const bad=[];
const ok=(n,c,x)=>{if(c)pass++;else{fail++;bad.push(n+(x!==undefined?'  → '+x:''));}};
const FAKE=()=>{
  const S={kv:{}}; const at=new Date().toISOString();
  const put=(k,v)=>S.kv[k]={data:v,rev:1,at};
  const seed={transactions:[],budgets:{},goals:[],routines:[],checks:{},timelog:{},meals:{},accounts:[],cards:[],schemaVersion:9,actTzFixed:1,
    posts:[{id:'log-x',title:'가짜 옛 글',date:'2026-08-01',body:'가짜 본문'}]};
  Object.keys(seed).forEach(k=>put(k,seed[k])); put('pref',{});
  const T={
    agora_members:[{slug:'robert-life',title:'생활사',name:'로버트(생활)',icon:'🏠',active:true,sort:10},{slug:'robert-study',title:'학습사',name:'로버트(학습)',icon:'📖',active:true,sort:20}],
    agora_posts:[
      {id:'a1',ym:'2026-08',phase:'mid',member:'robert-life',kind:'archive',status:'ok',summary:'가짜 정리 하나',content:'첫 줄\n둘째 줄',orig_date:'2026-08-13',orig_id:'log-a',submitted_at:'2026-12-01T00:00:00Z'},
      {id:'a2',ym:'2026-09',phase:'full',member:'robert-study',kind:'archive',status:'ok',summary:'가짜 정리 둘',content:'학습 글',orig_date:'2026-09-16',orig_id:'study-b',submitted_at:'2026-12-01T00:00:01Z'},
      {id:'r1',ym:'2026-09',phase:'full',member:'robert-life',kind:'review',status:'ok',summary:'가짜 평가',submitted_at:'2026-10-01T00:00:00Z',tone:'plain'}]};
  function q(name){const st={inKeys:null};const o={select(){return o},eq(){return o},order(){return o},limit(){return o},is(){return o},lte(){return o},gte(){return o},
    in(c,ks){st.inKeys=ks;return o},gt(){return o},update(){return o},upsert(){return Promise.resolve({})},insert(){return Promise.resolve({data:[],error:null})},delete(){return o},
    maybeSingle(){return Promise.resolve({data:null,error:null})},
    then(a,b){let data=[];if(name==='app_kv'){let ks=Object.keys(S.kv);if(st.inKeys)ks=ks.filter(k=>st.inKeys.includes(k));
      data=ks.map(k=>({key:k,data:JSON.parse(JSON.stringify(S.kv[k].data)),rev:S.kv[k].rev,updated_at:S.kv[k].at}));}
      else if(T[name])data=JSON.parse(JSON.stringify(T[name]));
      return Promise.resolve({data,error:null}).then(a,b);}};return o;}
  const rpc=()=>Promise.resolve({data:null,error:null});
  const ch={on(){return ch;},subscribe(){return ch;}};
  window.supabase={createClient:()=>({from:q,rpc,channel:()=>ch,functions:{invoke:()=>Promise.resolve({})},
    auth:{getSession:()=>Promise.resolve({data:{session:{user:{id:'u1'}}}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}})};
};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||(require('fs').existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined)});
 try{
  const ctx=await b.newContext({viewport:{width:1280,height:900}});
  await ctx.addInitScript(FAKE);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await p.route('**/*supabase*',r=>r.abort());
  await p.goto('file://'+file);await p.waitForTimeout(2500);
  const A1=await p.evaluate(()=>{gotoTab('dash');const t=document.getElementById('v-dash').textContent;return {has:/로버트의 정리/.test(t),posts:(DB.posts||[]).length,row:!!document.querySelector('#v-dash [data-post]')};});
  ok('A1 현황판에 「로버트의 정리」 칸이 없다',!A1.has&&!A1.row,JSON.stringify(A1));
  await p.evaluate(()=>{USER=USER||{id:'u1'};gotoTab('agora');});await p.waitForTimeout(1200);
  const A2=await p.evaluate(()=>{const b=[...document.querySelectorAll('#v-agora button')].find(e=>/옛 정리/.test(e.textContent));return {b:b?b.textContent:'',n:(AG.posts||[]).length,kinds:(AG.posts||[]).map(x=>x.kind).join()};});
  ok('A2 아고라 머리에 「📜 옛 정리 2」',/📜 옛 정리 2/.test(A2.b),JSON.stringify(A2));
  ok('A5 옛 정리는 평가 글(AG.posts)에 안 섞인다',A2.n===1&&A2.kinds==='review',JSON.stringify(A2));
  const A3=await p.evaluate(()=>{[...document.querySelectorAll('#v-agora button')].find(e=>/옛 정리/.test(e.textContent)).click();
    return [...document.querySelectorAll('.agarr')].map(e=>e.textContent).join('|');});
  ok('A3 목록 — 원래 작성일 최신순 · 가신 아이콘',A3==='📖 가짜 정리 둘2026-09-16|🏠 가짜 정리 하나2026-08-13',A3);
  const A4=await p.evaluate(()=>{document.querySelectorAll('.agarr')[1].click();const b=document.querySelector('.agarb');
    return {b:b?b.textContent:'',ws:b?getComputedStyle(b).whiteSpace:'',head:document.querySelector('.mtop h3').textContent,back:!!document.querySelector('.mtop+div a')};});
  ok('A4 원문 그대로(줄바꿈 유지) · 제목 · ← 목록',A4.b==='첫 줄\n둘째 줄'&&A4.ws==='pre-wrap'&&A4.head==='가짜 정리 하나'&&A4.back,JSON.stringify(A4));
  ok('Z 에러 없음',errs.length===0,errs.join(' | '));
  await ctx.close();
 }catch(e){fail++;bad.push('예외 '+e.message);}finally{await b.close();}
 console.log('t112 '+pass+'/'+(pass+fail)+(bad.length?'\n  ✗ '+bad.join('\n  ✗ '):''));process.exit(fail?1:0);
})();
