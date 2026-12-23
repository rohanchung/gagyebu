/* t115 — 📘 행정사 1판 (v5.33 · 지시서 id 103 · 기획 id 114)
   🔒 A 학습 첫 화면 = 행정사 세 탭 · N4 보관으로 갔다 온다  B 출제 순서  C 1차 간격·졸업·애매  D 2차 사다리(지시서 v2 A·B)
      E 빈칸 채점 관대함(숫자는 안 봐준다)  F 끊겨도 기기에 남고 이어 보낸다  G 책 오답 30문항  H 폭 360·1024  Z 에러 0
   🔒 문항·카드는 전부 지어낸 것이다 — 교재 원문을 여기에 넣지 않는다 */
const {chromium}=require('playwright');const path=require('path');
const file=process.argv[2]||path.join(__dirname,'..','index.html');
let pass=0,fail=0;const bad=[];
const ok=(n,c,x)=>{if(c)pass++;else{fail++;bad.push(n+(x!==undefined?'  → '+x:''));}};
const HJF=()=>{const it=(id,o)=>Object.assign({id,subj:'행정법',kind:'ox',stem:'가짜 지문 '+id,answer:'O',src:'기출',verify:'대조',freq:1,status:'ok',year:2020},o);
  window.__HJ={got:[],books:[],reps:[],d:{items:[it('n1',{freq:2}),it('n2',{freq:9,answer:'X',expl:'가짜 해설',basis:'가짜 1쪽',trap:'숫자 바꾸기'}),it('g1',{src:'생성',freq:99}),it('g2',{src:'생성',verify:'미확인',freq:99}),it('h1',{status:'hold',freq:99}),
      it('m1',{kind:'mc',choices:['가','나','다','라','마'],answer:'2',freq:0}),it('due',{}),{id:'b:행정법:1장:7',subj:'행정법',kind:'book',src:'책',verify:'대조',book_unit:'1장',book_no:7,freq:0,status:'ok'}],
    cards:[{id:'A1',subj:'행정절차론',title:'가짜 논점 하나',grade:'A',freq:1,status:'ok',keywords:['파란우산','스무날'],toc:[{h:'뜻',lines:['가짜는 파란우산 을 말한다']},{h:'기간',lines:['받은 날부터 스무날 안에 한다']}],defs:'가짜 조문'},
      {id:'B1',subj:'사무관리론',title:'가짜 논점 둘',grade:'B',freq:9,status:'ok',keywords:['초록모자'],toc:[{h:'뜻',lines:['초록모자 를 쓴다']}]}],
    nodes:[],reports:[],log:[['l1',new Date(Date.now()-9*864e5).toISOString(),'due',null,null,true,true,'app',false]]}};};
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
    if(fn==='hj_pull')return Promise.resolve(window.__HJ.fail?{data:null,error:{message:'가짜 끊김'}}:{data:JSON.parse(JSON.stringify(window.__HJ.d)),error:null});
    if(fn==='hj_log'){if(window.__HJ.off)return Promise.resolve({error:{message:'가짜 끊김'}});args.p_rows.forEach(x=>window.__HJ.got.push(x));return Promise.resolve({data:{ok:true},error:null});}
    if(fn==='hj_book'){if(window.__HJ.off)return Promise.resolve({error:{message:'가짜 끊김'}});window.__HJ.books.push(args);return Promise.resolve({data:{ok:true},error:null});}
    if(fn==='hj_report'){window.__HJ.reps.push(args);return Promise.resolve({data:{ok:true},error:null});}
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
  const ctx=await b.newContext({viewport:{width:360,height:800}});
  await ctx.addInitScript(HJF);await ctx.addInitScript(FAKE);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept('가짜 신고'));
  await p.route('**/*supabase*',r=>r.abort());
  await p.goto('file://'+file);await p.waitForTimeout(2500);
  await p.evaluate(()=>gotoTab('study'));await p.waitForTimeout(500);
  const tabs=()=>p.evaluate(()=>[...document.querySelectorAll('#v-study .logtabs > *')].map(e=>e.textContent.trim()).join('|'));
  const wide=async(n)=>{for(const [w,h] of [[360,800],[1024,768]]){await p.setViewportSize({width:w,height:h});await p.waitForTimeout(120);
    const o=await p.evaluate(()=>{const r=document.getElementById('hjroot');const small=[...r.querySelectorAll('button')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<43.5).map(e=>e.textContent.slice(0,12));
      const tiny=[...r.querySelectorAll('*')].filter(e=>e.offsetParent&&[...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<12).length;
      return {over:document.documentElement.scrollWidth-innerWidth,in:r.scrollWidth-r.clientWidth,small,tiny};});
    ok('H '+n+' '+w+' — 옆으로 안 넘침 · 단추 44 · 글자 12',o.over<=0&&o.in<=0&&!o.small.length&&!o.tiny,JSON.stringify(o));
    if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'/hj_'+n+'_'+w+'.png'});}
    await p.setViewportSize({width:360,height:800});};
  ok('A 첫 화면 = 행정사 세 탭',(await tabs())==='📊 상황|✍️ 드릴|📕 책 오답',await tabs());
  ok('A 오늘 할 것 수가 보인다',/복습 1 · 새 문항 4/.test(await p.evaluate(()=>document.querySelector('.hjgo').textContent)),await p.evaluate(()=>document.querySelector('.hjgo').textContent));
  await wide('home');
  await p.evaluate(()=>hjView('n4'));await p.waitForTimeout(200);
  ok('A N4 보관 — 옛 두 탭',(await tabs())==='📜 N4 결산|📋 목록 암기',await tabs());
  await p.evaluate(()=>hjView('hj'));await p.waitForTimeout(200);
  ok('A 돌아온다',/상황/.test(await tabs()));
  const B=await p.evaluate(()=>{const r=[];hjSetPart('1');hjSetTab('drill');for(let i=0;i<5;i++){if(!HJ.cur)break;r.push(HJ.cur.x.id);const q=HJ.cur;hjPick(q.x.answer);hjSure(true);hjGo();}return r.join();});
  ok('B 복습 → 기출 빈도순 → 근거 확인된 생성 · 보류·미확인은 안 나온다',B==='due,n2,n1,m1,g1',B);
  const C=await p.evaluate(()=>{const run=a=>{HJ.st={};a.forEach(([d,ok,sure])=>hjApply({at:d+'T12:00:00',item:'z',ok:!!ok,sure:!!sure}));const s=HJ.st['i:z'];return s.grad+'/'+s.due;};
    const r={two:run([['2027-01-01',1,1],['2027-01-02',1,1]]),same:run([['2027-01-01',1,1],['2027-01-01',1,1]]),un:run([['2027-01-01',1,0],['2027-01-02',1,0],['2027-01-03',1,1]]),miss:run([['2027-01-01',1,1],['2027-01-02',1,1],['2027-02-01',0,0]])};return r;});
  ok('C 다른 날 두 번 확실 = 졸업(30일 뒤 다시)',C.two==='true/2027-02-01',JSON.stringify(C));
  ok('C 같은 날 두 번 · 애매 둘은 졸업이 아니다',C.same.startsWith('false')&&C.un.startsWith('false'),JSON.stringify(C));
  ok('C 졸업해도 틀리면 다음 날부터',C.miss==='false/2027-02-02',JSON.stringify(C));
  const D=await p.evaluate(()=>{const run=(id,a)=>{HJ.st={};const c=HJ.cards[id],out=[hjCardStep(c)];a.forEach(([d,ok,dk])=>{hjApply({at:d+'T12:00:00',card:id,step:hjCardStep(c),ok:!!ok,sure:!!ok,dk:!!dk});out.push(hjCardStep(c));});return out.join('')+(hjCardGrad(c)?'졸업':'');};
    return {Amiss:run('A1',[['2027-01-01',0],['2027-01-01',1],['2027-01-02',1],['2027-01-03',1],['2027-01-04',1],['2027-01-05',1],['2027-01-06',1]]),Adown:run('A1',[['2027-01-01',0],['2027-01-01',0]]),
      B:run('B1',[['2027-01-01',1],['2027-01-02',1]]),Bdown:run('B1',[['2027-01-01',0]]),dk:run('A1',[['2027-01-01',0],['2027-01-01',1],['2027-01-02',0,1]]),
      up:(()=>{run('B1',[['2027-01-01',1],['2027-01-02',1]]);HJ.cards.B1.grade='A';const v=hjCardStep(HJ.cards.B1);HJ.cards.B1.grade='B';return v;})()};});
  ok('D A: 5 막힘→3→4→5→졸업',D.Amiss==='53344555졸업'||D.Amiss==='5334455졸업',D.Amiss);
  ok('D A: 3도 막히면 1',D.Adown==='531',D.Adown);
  ok('D B: 3부터 · 이틀 확실이면 졸업 · 막히면 1',D.B==='333졸업'&&D.Bdown==='31',JSON.stringify(D));
  ok('D 모르겠음 = 한 칸 아래 · B→A 는 다음 칸부터',D.dk==='5332'&&D.up===4,JSON.stringify(D));
  const E=await p.evaluate(()=>[hjSame('파란 우산','파란우산'),hjSame('파란우신','파란우산'),hjSame('노란우산옷','파란우산'),hjSame('30일 이내','20일 이내'),hjSame('','가'),hjSame('기각','각하')].map(Number).join(''));
  ok('E 띄어쓰기·한 글자는 봐주고 숫자·빈칸·다른 말은 틀림',E==='110000',E);
  const F=await p.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,150));HJ.st={};HJ.recent=[];localStorage.removeItem('rb_hjq');window.__HJ.got=[];window.__HJ.off=1;hjGo();
    const id=HJ.cur.x.id;hjPick('O');hjSure(false);await w();const a={q:hjQ().length,msg:document.getElementById('hjsync').textContent};window.__HJ.off=0;hjFlush();await w();
    return Object.assign(a,{after:hjQ().length,got:window.__HJ.got.length,sure:window.__HJ.got[0].sure,same:window.__HJ.got[0].item===id});});
  ok('F 끊기면 기기에 남는다고 말하고, 다시 보내면 비운다',F.q===1&&/기기에 있다/.test(F.msg)&&F.after===0&&F.got===1&&F.sure===false&&F.same,JSON.stringify(F));
  await p.evaluate(()=>{HJ.recent=[];hjGo();});await wide('ox');
  await p.evaluate(()=>{hjPick('O');hjSure(true);});await wide('done');
  const R=await p.evaluate(async()=>{const id=HJ.cur.x.id;hjReport();await new Promise(r=>setTimeout(r,150));return {n:window.__HJ.reps.length,hold:HJ.items[id].status,next:HJ.cur&&HJ.cur.x.id!==id};});
  ok('B 신고하면 보류되고 다음 문제',R.n===1&&R.hold==='hold'&&R.next,JSON.stringify(R));
  const K=await p.evaluate(()=>{HJ.st={};HJ.recent=[];hjSetPart('2');return {id:HJ.cur.x.id,step:HJ.cur.step,leak:/스무날/.test(document.getElementById('hjroot').textContent)};});
  ok('D 새 카드 — A등급 먼저 · 백지 · 원문이 새지 않는다',K.id==='A1'&&K.step===5&&!K.leak,JSON.stringify(K));
  await wide('blank');
  await p.fill('#hjtx','가짜 답안');await p.evaluate(()=>hjCardShow());await wide('compare');
  const K2=await p.evaluate(()=>{document.getElementById('hjask').checked=true;hjCardEnd(false,false);return {org:document.querySelectorAll('.hjo mark').length,st:hjCardStep(HJ.cards.A1)};});await p.waitForTimeout(150);
  const last=await p.evaluate(()=>window.__HJ.got[window.__HJ.got.length-1]);
  ok('D 원문 비교 · 핵심어 표시 · 채점 요청이 간다',K2.org===2&&K2.st===3&&last.ask===true&&last.note==='가짜 답안'&&last.step===5,JSON.stringify([K2,last]));
  for(const st of [1,2,3,4]){await p.evaluate(s=>{HJ.st={'c:A1':{step:s,days:{},due:todayStr(),last:'2026-01-01'}};HJ.recent=[];hjGo();},st);await wide('L'+st);}
  const L=await p.evaluate(()=>{HJ.st={'c:A1':{step:2,days:{},due:todayStr()}};HJ.recent=[];hjGo();document.getElementById('hjb0').value='파란 우산';document.getElementById('hjb1').value='서른날';hjCardShow();const q=HJ.cur;return q.bl.map(b=>b.ok).join()+q.right;});
  ok('E L2 줄마다 채점',L==='true,falsefalse',L);
  await p.evaluate(()=>{hjSetTab('book');});await p.waitForTimeout(100);await p.fill('#hjunit','1장');await p.evaluate(()=>hjBkSet('unit','1장'));
  const n=await p.evaluate(()=>document.querySelectorAll('.hjn').length);
  await p.click('[data-hjn="3"]');await p.click('[data-hjn="7"]');await p.click('[data-hjn="9"]');await p.click('[data-hjn="9"]');await p.click('[data-hjn="11"]');await p.click('[data-hjn="11"]');await p.click('[data-hjn="11"]');
  await wide('book');
  const G=await p.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,200));window.__HJ.off=1;hjBkSave();await w();const c1=hjBk().cid,keep=Object.keys(hjBk().m).length,m1=document.querySelector('.hjmsg').textContent;window.__HJ.off=0;hjBkSave();await w();
    const a=window.__HJ.books;return {n:a.length,a:a[0],same:a[0].p_cid===c1,keep,m1:/저장 못/.test(m1),next:hjBk().a+'~'+hjBk().b+hjBk().unit,msg:document.querySelector('.hjmsg').textContent};});
  ok('G 30칸 · 틀림 3·7 · 애매 9 · 지운 11',n===30&&G.n===1&&G.a.p_wrong.join()==='3,7'&&G.a.p_unsure.join()==='9'&&G.a.p_from===1&&G.a.p_to===30,JSON.stringify(G));
  ok('G 끊기면 그대로 두고 같은 표로 다시 보낸다 · 다음 범위로 넘어간다',G.same&&G.keep===3&&G.m1&&G.next==='31~601장',JSON.stringify(G));
  const T=await p.evaluate(()=>{HJ_T={at:Date.now()-20*60000,last:Date.now()-60000,sub:'행정법'};const m=hjTFlush();return {m:Math.round(m),t:JSON.stringify(DB.timelog||{}).includes('📘 행정사 · 행정법')};});
  ok('A 푼 시간이 과목까지 타임로그에 남는다',T.m===20&&T.t,JSON.stringify(T));
  const X=await p.evaluate(async()=>{window.__HJ.fail=1;HJ.ok=false;hjLoad();await new Promise(r=>setTimeout(r,200));const t=document.getElementById('hjroot').textContent;window.__HJ.fail=0;hjLoad();await new Promise(r=>setTimeout(r,200));return /못 불러왔다/.test(t)&&HJ.ok;});
  ok('F 못 읽으면 빈 화면 대신 말하고 다시 읽는다',X);
  ok('Z DB 에 문항을 넣지 않는다',await p.evaluate(()=>!JSON.stringify(DB).includes('가짜 지문')));
  ok('Z 에러 없음',errs.length===0,errs.join(' | '));
  await ctx.close();
 }catch(e){fail++;bad.push('예외 '+e.message);}finally{await b.close();}
 console.log('t115 '+pass+'/'+(pass+fail)+(bad.length?'\n  ✗ '+bad.join('\n  ✗ '):''));process.exit(fail?1:0);
})();
