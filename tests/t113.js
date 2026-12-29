/* t113 — 📜 학습 N4 결산 · 목록 암기만 남김 (v5.31 · 학습사 id 8 · 로한 12/7 「JLPT는 끝났으니 상단에 탭 만들어서 공부기간·기록·성과·반성 정리 · 다른 건 다 정리하고 목록 암기만」)
   🔒 R1 결산(retro)이 있으면 탭은 「📜 N4 결산 / 📋 목록 암기」 둘 · 결산이 기본 · 헤더 상태 = retro.status
      R2 결산 화면 — 제목 · 기간 · 기록 카드 · 성과 표 · 월별 막대(타임로그 파생 · 저장 0) · 잘된/안 된 · 다음
      R3 목록 암기 탭 — 목록이 바로 뜬다 · 「← 드릴」 없음 · 결산으로 돌아가면 목록 닫힘
      R4 데일리 — 🈶 드릴 대신 📋 목록 암기 · 🎓 학습 칸 숨김 · 바로가기 → 목록 탭
      R5 🧰 N4 학습 도구 → 옛 다섯 탭 · 📜 결산으로 → 다시 두 탭 · 기기 설정(서버 저장 아님)
      R6 360·1024 넘침 0 · 패드 가로 두 열 · Z 에러 0
   🔒 결산 글·단어는 지어낸 값이다(실데이터 아님) */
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
  await ctx.addInitScript(FAKE);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await p.route('**/*supabase*',r=>r.abort());
  await p.goto('file://'+file);await p.waitForTimeout(2500);
  await p.evaluate(()=>{hjView('n4');gotoTab('study');});  /* v5.33 — 결산은 「📦 N4 보관」 안에 있다 */
  await p.waitForTimeout(400);
  const tabs=()=>p.evaluate(()=>[...document.querySelectorAll('#v-study .logtabs > *')].map(e=>e.textContent.trim()).join('|'));
  const R1=await p.evaluate(()=>({tabs:[...document.querySelectorAll('#v-study .logtabs > *')].map(e=>e.textContent.trim()).join('|'),
    rt:!!document.querySelector('#v-study .rtg'),head:(document.querySelector('#v-study .sthead')||{}).textContent||''}));
  ok('R1 탭 둘 · 결산이 기본 · 헤더 = 상태 줄',R1.tabs==='📜 N4 결산|📋 목록 암기'&&R1.rt&&R1.head==='가짜 상태 줄',JSON.stringify(R1));
  const R2=await p.evaluate(()=>{const g=document.querySelector('#v-study .rtg');const tx=g.textContent;
    return {t:/가짜 시험 결산/.test(tx),per:/~/.test(g.querySelector('.rtper').textContent)&&/40일/.test(tx)&&/가짜 메모/.test(tx),
      nums:g.querySelectorAll('.rtnum>div').length,ms:g.querySelectorAll('.rtms tr').length,
      bars:[...g.querySelectorAll('.rtbar')].map(e=>e.querySelector('span').textContent+'='+e.querySelector('b').textContent).join(','),
      w:g.querySelectorAll('.rtli')[0].children.length,d:g.querySelectorAll('.rtli')[1].children.length,n:g.querySelectorAll('.rtli')[2].children.length,
      retroKept:JSON.stringify(studyDB().retro).length>100};});
  ok('R2 제목·기간·메모',R2.t&&R2.per,JSON.stringify(R2));
  ok('R2 기록 카드 2 · 성과 표 2',R2.nums===2&&R2.ms===2,JSON.stringify(R2));
  ok('R2 월별 막대 둘(지난달 0.2h · 이번달 1h)',/^\d+월=0\.2h,\d+월=1h$/.test(R2.bars),R2.bars);
  ok('R2 잘된 2 · 안 된 1 · 다음 3',R2.w===2&&R2.d===1&&R2.n===3,JSON.stringify(R2));
  const R3=await p.evaluate(async()=>{const s0=window.__S.saves;setStTab('list');await new Promise(z=>setTimeout(z,300));
    const a={rows:document.querySelectorAll('#v-study .stlr').length,back:!!document.querySelector('#v-study .stlh button'),lst:!!ST_LIST,tab:stTab()};
    setStTab('retro');await new Promise(z=>setTimeout(z,300));
    return Object.assign(a,{after:!!ST_LIST,rt:!!document.querySelector('#v-study .rtg')});});
  ok('R3 목록 탭 — 목록이 바로 · ← 드릴 없음',R3.rows===2&&!R3.back&&R3.lst&&R3.tab==='list',JSON.stringify(R3));
  ok('R3 결산으로 돌아가면 목록 닫힘',!R3.after&&R3.rt,JSON.stringify(R3));
  const R4=await p.evaluate(async()=>{DB.ui.dailyTab='study';gotoTab('daily');await new Promise(z=>setTimeout(z,400));
    const q=[...document.querySelectorAll('.dquick button')].map(e=>e.textContent).join('|');
    const st=!!document.querySelector('[data-dtab="study"]'), tab=dailyTab();
    [...document.querySelectorAll('.dquick button')].find(e=>/행정사 드릴/.test(e.textContent)).click();await new Promise(z=>setTimeout(z,400));
    const hj=hjOn()&&hjTab()==='home'&&!!document.querySelector('.hjpans');dailyGo('list');await new Promise(z=>setTimeout(z,400));
    return {hj,q,st,tab,go:stTab(),rows:document.querySelectorAll('#v-study .stlr').length};});
  ok('R4 데일리 — 📘 행정사 드릴 바로가기(v5.33) · 학습 칸 숨김',R4.hj&&/📘 행정사 드릴/.test(R4.q)&&!/🈶/.test(R4.q)&&!R4.st&&R4.tab==='routine',JSON.stringify(R4));
  ok('R4 바로가기 → 목록 탭',R4.go==='list'&&R4.rows===2,JSON.stringify(R4));
  const R5=await p.evaluate(async()=>{window.__S.keys=[];
    [...document.querySelectorAll('#v-study button')].find(e=>/N4 학습 도구/.test(e.textContent)).click();await new Promise(z=>setTimeout(z,300));
    const on=[...document.querySelectorAll('#v-study .logtabs > *')].map(e=>e.textContent.trim()).join('|');
    const ls=JSON.parse(localStorage.getItem('rb_ui')||'{}').stTools;
    [...document.querySelectorAll('#v-study button')].find(e=>/결산으로/.test(e.textContent)).click();await new Promise(z=>setTimeout(z,300));
    const off=[...document.querySelectorAll('#v-study .logtabs > *')].map(e=>e.textContent.trim()).join('|');
    await new Promise(z=>setTimeout(z,2500));
    return {on,ls,off,rt:!!document.querySelector('#v-study .rtg'),keys:window.__S.keys.join()};});
  ok('R5 🧰 → 옛 다섯 탭',/캘린더/.test(R5.on)&&/전략/.test(R5.on)&&/드릴/.test(R5.on)&&/오답/.test(R5.on)&&/진단/.test(R5.on)&&R5.ls===true,JSON.stringify(R5));
  ok('R5 결산으로 → 두 탭',R5.off==='📜 N4 결산|📋 목록 암기'&&R5.rt,JSON.stringify(R5));
  ok('R5 기기 설정 — study 키를 저장하지 않는다',!/study/.test(R5.keys),R5.keys);
  for(const [w,h] of [[360,740],[1024,768]]){
    await p.setViewportSize({width:w,height:h});await p.evaluate(()=>setStTab('retro'));await p.waitForTimeout(300);
    const R6=await p.evaluate(()=>{const g=document.querySelector('#v-study .rtg');const sw=document.documentElement.scrollWidth;
      return {over:sw-innerWidth,cols:getComputedStyle(g).gridTemplateColumns.split(' ').length};});
    ok('R6 '+w+' 넘침 0 · 열 '+(w>=900?2:1),R6.over<=0&&R6.cols===(w>=900?2:1),JSON.stringify(R6));
  }
  ok('Z 에러 없음',errs.length===0,errs.join(' | '));
  await ctx.close();
 }catch(e){fail++;bad.push('예외 '+e.message);}finally{await b.close();}
 console.log('t113 '+pass+'/'+(pass+fail)+(bad.length?'\n  ✗ '+bad.join('\n  ✗ '):''));process.exit(fail?1:0);
})();
