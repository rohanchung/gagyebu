/* t115 — 📘 행정사 1판 (v5.33 · 지시서 id 103 · 기획 id 114)
   🔒 A 학습 첫 화면 = 행정사 네 탭 · N4 보관으로 갔다 온다  B 출제 순서  C 1차 간격·졸업·애매  D 2차 사다리(지시서 v2 A·B)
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
    if(fn==='hj_read')return Promise.resolve(window.__HJ.fail?{data:null,error:{message:'가짜 끊김'}}:{data:args.p_subj==='행정법'?[{id:'a0',path:['첫편','가','논점'],kind:'개념',title:'가짜 노드',body:'파란우산 이야기',source:'가짜 1쪽',years:[2020]},{id:'a1',path:['둘째편','다'],kind:'판례',title:'다른 노드',body:'초록모자 이야기'}]:[],error:null});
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
  ok('A 첫 화면 = 행정사 다섯 탭',(await tabs())==='🧭 전략|📚 과목|🎯 약점|📖 원문|📊 기록',await tabs());
  ok('A 복습 수가 과목 줄에 보인다',/복습 1/.test(await p.evaluate(()=>document.querySelector('[data-subj="행정법"]').textContent)));
  /* v5.41 (지시서 id 160) — 과목·단원·세부 단원으로 고른다. 푸는 화면에 1차·2차 단추가 없다 */
  const seed=()=>p.evaluate(()=>{HJ.items={};HJ.st={};HJ.log=[];HJ.recent=[];HJ.sel=null;
    [['p1','둘째편','다',9,2024],['p2','첫편','가',2,2015],['p3','첫편','나',3,2024],['p4','첫편','가',2,2024],['p5','첫편','가',2,2023],['q1','첫편','가',1,2024,'행정학']].forEach(([id,a,b,o,y,s],i)=>HJ.items[id]={id,node_id:'a0',sect_unit:a,sect:b,sect_ord:o,subj:s||'행정법',kind:'ox',stem:'가짜',answer:'O',src:'기출',verify:'대조',year:y,qno:i+1,freq:1,status:'ok'});
    HJ.items.h={id:'h',sect_unit:'첫편',sect:'가',sect_ord:2,subj:'행정법',kind:'ox',answer:'O',src:'기출',verify:'대조',year:2024,qno:9,status:'hold'};DB.ui.hjSc=null;hjOpen('');});
  await p.evaluate(()=>{window.__keep=[HJ.items,HJ.st,HJ.log];});await seed();
  const U=await p.evaluate(()=>{const r=document.getElementById('hjroot'),$=q=>[...document.querySelectorAll(q)],o={};
    o.pans=$('.hjpan').map(e=>[...e.querySelectorAll('.hjsub b')].map(x=>x.textContent).join()).join('|');
    const g=$('.hjpan').map(e=>e.getBoundingClientRect());o.gap=Math.round(g[1].top-g[0].bottom);o.cnt=$('[data-subj="행정법"] small')[0].textContent;
    $('[data-subj="행정법"]')[0].click();o.heads=$('.hju header b').map(e=>e.textContent).join();o.seg=$('#hjroot .hjtop .sg').map(e=>e.textContent).join();o.fq=$('.hjur')[0].textContent;
    $('.hjur')[0].click();o.inl=!!document.querySelector('.hjdet.in');$('.hjdet.in .hjplay')[0].click();
    o.part=$('#hjroot button').filter(e=>/^[12]차$/.test(e.textContent.trim())).length;o.wh=$('.hjwh')[0].textContent;o.pos=[];const seen=[];
    for(let i=0;i<8&&HJ.cur;i++){o.pos.push($('.hjtop>small')[0].textContent);seen.push(HJ.cur.x.id);hjPick(i?'O':'X');hjSure(true);hjGo();}
    o.seen=seen.join();o.end=$('.hjend')[0].textContent;$('.hjend button').find(e=>/틀린 것 다시/.test(e.textContent)).click();o.w=HJ.cur&&HJ.cur.x.id;hjPick('X');hjSure(true);hjGo();o.wend=!HJ.cur;
    hjOpen('');hjPlay({s:'행정법',a:'첫편',b:'가',m:'y'});const ys=[];for(let i=0;i<8&&HJ.cur;i++){ys.push(HJ.cur.x.id);hjPick('O');hjSure(true);if(i===0){hjOpen('');o.cont=$('.hjcont')[0].textContent;$('.hjcont')[0].click();}else hjGo();}o.ys=ys.join();
    hjPlay({s:'행정법',m:'x',y:2024});const xs=[];for(let i=0;i<8&&HJ.cur;i++){xs.push(HJ.cur.x.id);hjPick('O');hjSure(true);hjGo();}o.xs=xs.join();return o;});
  ok('U 1차 판과 2차 판이 따로 · 28px 넘게 떨어진다',U.pans==='민법총칙,행정법,행정학|민법계약,행정절차론,사무관리론,행정사실무법'&&U.gap>=28,JSON.stringify(U));
  ok('U 책 순서의 단원 · 옆 과목은 같은 차수만 · 보류는 안 센다 · 최근 5년 수',U.heads==='첫편,둘째편'&&U.seg==='행정법,행정학'&&/^5문항/.test(U.cnt)&&/최근 5년 2문제/.test(U.fq),JSON.stringify(U));
  ok('U 폰은 고른 줄 아래에 펼치고, 그 세부 단원만 · 1차·2차 단추 없음 · 몇 번째인지',U.inl&&U.seen==='p2,p4,p5'&&U.part===0&&U.wh==='행정법 › 가'&&U.pos.join()==='1 / 3,2 / 3,3 / 3',JSON.stringify(U));
  ok('U 끝나면 성적 · 다음 단원 · 틀린 것 다시(또 틀려도 한 바퀴로 끝)',/3문항/.test(U.end)&&/67%/.test(U.end)&&/다음 단원 — 나/.test(U.end)&&U.w==='p2'&&U.wend,JSON.stringify(U));
  ok('U 연도순 처음부터 · 나갔다 와도 이어진다',U.ys==='p2,p5,p4'&&/2문항 남음/.test(U.cont),JSON.stringify(U));
  ok('U 연도별 시험지 = 그 해 문항만 번호순',U.xs==='p1,p3,p4',JSON.stringify(U));
  const V=await p.evaluate(async()=>{const $=q=>[...document.querySelectorAll(q)],o={};hjPlay({s:'행정법',a:'첫편',b:'가',m:'y'});hjPick('X');hjSure(true);HJ.vs='행정법';hjSetTab('weak');o.top=$('#hjroot aside .hjms button').map(e=>e.textContent).join('|');o.til=$('.hjtg button').length;
    $('#hjroot aside .hjms button')[0].click();o.w=HJ.cur&&HJ.cur.x.id+HJ_MODE[hjSc().m];hjReadGo();await new Promise(r=>setTimeout(r,200));o.hi=$('.hjnd.hi').length;o.nav=$('.hjrd nav button').length;
    hjRdFind('초록');await new Promise(r=>setTimeout(r,250));o.find=$('.hjnd').map(e=>e.dataset.nd).join();HJ.rd.q='';hjSetTab('drill');o.back=!!HJ.cur;return o;});
  ok('V 약점 — 먼저 고칠 곳에서 틀린 것만 연다',V.til===3&&/^가/.test(V.top)&&V.w==='p2틀린 것만',JSON.stringify(V));
  ok('V 원문 — 문제의 노드로 가고, 찾고, 풀던 문제로 돌아온다',V.hi===1&&V.nav===2&&V.find==='a1'&&V.back,JSON.stringify(V));
  await p.evaluate(()=>{HJ.vs='행정법';hjSetTab('weak');});await wide('weak');await p.evaluate(()=>{HJ.rd.tap=false;HJ.rd.hi=null;hjSetTab('read');});await wide('read');await p.evaluate(()=>hjRdSel(0));await wide('node');
  await p.evaluate(()=>{HJ.yr=1;hjOpen('행정법');HJ.yr=1;HJ.tap=true;HJ.sel=['행정법','첫편','가'];renderStudy();});await wide('subj2');
  await p.evaluate(()=>{[HJ.items,HJ.st,HJ.log]=window.__keep;HJ.recent=[];HJ.n=0;HJ.sel=null;HJ.vs='';DB.ui.hjSc=null;hjOpen('');});
  await wide('home');
  await p.evaluate(()=>hjOpen('행정법'));await wide('subj');await p.evaluate(()=>hjSetTab('stat'));await wide('stat');await p.evaluate(()=>hjOpen(''));
  await p.evaluate(()=>hjView('n4'));await p.waitForTimeout(200);
  ok('A N4 보관 — 옛 두 탭',(await tabs())==='📜 N4 결산|📋 목록 암기',await tabs());
  await p.evaluate(()=>hjView('hj'));await p.waitForTimeout(200);
  ok('A 돌아온다',/과목/.test(await tabs()));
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
  /* v5.71 단계 상한(id 297) — 기록은 HJ.log 로 두고 상한이 바뀔 때 다시 센다 */
  const cap=await p.evaluate(()=>{const keep=[HJ.st,HJ.log,DB.hjplan,HJ.cap],c=HJ.cards.A1,set=n=>{DB.hjplan=n===null?null:{rules:{capStep:n}};hjCapSync();},r={};HJ.log=[];
    const put=(d,ok,dk)=>{const x={at:d+'T12:00:00',card:'A1',step:hjCardStep(c),ok:!!ok,sure:!!ok,dk:!!dk};HJ.log.push(x);hjApply(x);};
    set(3);r.first=hjCardStep(c);put('2027-01-01',1);r.one=hjCardGrad(c);put('2027-01-02',1);r.two=[hjCardGrad(c),HJ.st['c:A1'].due,hjCardStep(c)].join();
    set(5);r.up=[hjCardStep(c),hjCardGrad(c)].join();set(3);r.back=[hjCardGrad(c),HJ.st['c:A1'].due].join();
    put('2027-02-01',1);r.rev=HJ.st['c:A1'].due;set(null);r.upRev=[hjCardStep(c),hjCardGrad(c)].join();
    set(3);put('2027-03-03',0);r.miss=[hjCardStep(c),hjCardGrad(c),HJ.st['c:A1'].due].join();set(5);r.upMiss=hjCardStep(c);
    HJ.log=[];HJ.st={};set(3);put('2027-01-01',0);r.down=hjCardStep(c);r.b=hjTop(HJ.cards.B1);set(5);r.b5=hjTop(HJ.cards.B1);
    r.bad=[0,-1,9,'x','',{},undefined].map(v=>{DB.hjplan={rules:{capStep:v}};return hjTop(c);}).join('');DB.hjplan={};r.bad+=hjTop(c);DB.hjplan={rules:{capStep:'3'}};r.str=hjTop(c);
    [HJ.st,HJ.log,DB.hjplan,HJ.cap]=keep;return r;});
  ok('D2 상한 3 — A 첫 출제 3 · 이틀 확실이면 7일 뒤(v5.89)',cap.first===3&&!cap.one&&cap.two==='true,2027-01-09,3',cap);
  ok('D2 상한을 올리면 4부터 · 다시 내리면 졸업 그대로',cap.up==='4,false'&&cap.back==='true,2027-01-09',cap);
  ok('D2 7일 뒤 맞히면 14일 뒤 · 그런 논점도 올리면 4부터',cap.rev==='2027-02-15'&&cap.upRev==='4,false',cap);
  ok('D2 틀리면 졸업이 풀리고, 올려도 3부터 다시',cap.miss==='3,false,2027-03-04'&&cap.upMiss===3,cap);
  ok('D2 첫 출제에서 막히면 1 · B 는 그대로 3',cap.down===1&&cap.b===3&&cap.b5===3,cap);
  ok('D2 없거나 이상한 값이면 지금과 같다',cap.bad==='55555555'&&cap.str===3,cap);
  /* v5.89 쉬운 빈칸부터(id 348) */
  const Y=await p.evaluate(async()=>{const keep=[HJ.cards,HJ.st,HJ.log,DB.hjplan,HJ.cap,HJ.recent,DB.ui.hjSc,DB.goals],r={},td=todayStr(),yd=addDays(td,-1),$=q=>[...document.querySelectorAll(q)];
    HJ.log=[];HJ.recent=[];DB.ui.hjSc=null;const kw=['가짜우산','「나무책상','다람쥐굴','30일','마른수건'];
    HJ.cards={Q:{id:'Q',subj:'행정절차론',title:'가짜',grade:'A',status:'ok',keywords:[kw[2],kw[0],kw[1],kw[3],kw[4]],toc:[{h:'뜻',lines:kw.slice(0,3).map(k=>'앞 '+k+' 뒤')},{h:'기간',lines:['받고 30일 안','끝 마른수건 끝']}]}};const c=HJ.cards.Q;
    const open=(st,ru)=>{DB.hjplan={rules:Object.assign({capStep:3},ru)};HJ.cap=3;HJ.st=st?{'c:Q':st}:{};HJ.recent=[];hjSetPart('2');hjSetTab('drill');hjGo();return HJ.cur;};
    r.none=open().step;r.from=[1,2,3,5,0,9,'x','1'].map(v=>open(null,{startStep:v}).step).join('');
    r.keep=open({step:3,days:{},due:td},{startStep:1}).step;
    const run=(a)=>{HJ.st={};const o=[hjCardStep(c)];a.forEach(([d,ok,su])=>{hjApply({at:d+'T12:00:00',card:'Q',step:hjCardStep(c),ok:!!ok,sure:!!su});o.push(hjCardStep(c));});return o.join('');};
    DB.hjplan={rules:{capStep:3,startStep:1}};r.up=run([['2027-01-01',1,1],['2027-01-02',1,1],['2027-01-03',1,1],['2027-01-04',1,1]]);r.fail=run([['2027-01-01',0,0]]);r.hint2=run([['2027-01-01',1,1],['2027-01-02',1,1],['2027-01-03',1,1],['2027-01-04',1,1],['2027-01-05',1,0],['2027-01-06',1,0]])+hjCardGrad(c);
    const inp=()=>$('#hjroot .hjln input').length;open({step:2,days:{},due:td});r.h1=inp();r.hl=$('.hjln').length;HJ.cur.bl.forEach((b,i)=>{if(!b.giv)document.getElementById('hjb'+i).value=b.w;});hjCardShow();r.hok=HJ.cur.right;
    open({step:2,days:{[td]:1},due:td});r.h2=inp();open({step:2,days:{[yd]:1},due:td});r.h3=inp();
    c.toc=[{h:'뜻',lines:['앞 가짜우산','앞 다람쥐굴']}];open({step:2,days:{},due:td});r.h4=inp();c.toc=[{h:'뜻',lines:kw.slice(0,3).map(k=>'앞 '+k+' 뒤')},{h:'기간',lines:['받고 30일 안','끝 마른수건 끝']}];
    open({step:3,days:{},due:td});r.b0=$('#hjhint button').length;document.getElementById('hjtx').value='쓰던 글';$('#hjhint button')[0].click();r.hint=$('#hjhint')[0].textContent;r.tx=document.getElementById('hjtx').value;hjCardShow();r.btn=$('.hjox button').map(e=>e.textContent).join('|');hjCardEnd(true,true);await new Promise(z=>setTimeout(z,150));
    const g=window.__HJ.got[window.__HJ.got.length-1];r.rec=[g.ok,g.sure,g.note.replace('\n','/'),g.step].join();r.days=Object.keys(HJ.st['c:Q'].days).length;
    open({step:3,days:{},due:td});hjCardShow();r.btn0=$('.hjox button').length;
    const tm=addDays(td,1);DB.hjplan={days:{[tm]:{mock:2020,new:0,mc:0,todo:[]},[td]:{mock:2020}}};r.wk=hjWkTx(hjDayOf(tm));DB.hjplan.days[tm]={new:0};r.wk0=hjWkTx(hjDayOf(tm));
    DB.goals=[{id:'gz',title:'가짜 합격',metric:{type:'binary'}}];r.gb=/지금 값 없음/.test(hgGoalRow({id:'z',y:'2027',title:'가짜',gid:'gz'}));r.gn=/지금 값 없음/.test(hgGoalRow({id:'z',y:'2027',title:'가짜'}));
    window.__long=()=>{c.keywords=Array.from({length:34},(_,i)=>'가나다라'[i%4]+'짜'+i);open({step:3,days:{},due:td});hjHint();};window.__half=()=>open({step:2,days:{},due:td});window.__back=()=>{[HJ.cards,HJ.st,HJ.log,DB.hjplan,HJ.cap,HJ.recent,DB.ui.hjSc,DB.goals]=keep;HJ.cur=null;hjSetPart('1');hjSetTab('drill');};return r;});
  ok('Y1 첫 칸은 startStep · 없거나 이상하면 지금대로 · 상한을 넘지 않는다 · 푼 카드는 그대로',Y.none===3&&Y.from==='12333331'&&Y.keep===3,JSON.stringify(Y));
  ok('Y1 1부터 이틀씩 오른다 · 첫날 막히면 1',Y.up==='11223'&&Y.fail==='11',JSON.stringify(Y));
  ok('Y2 첫날은 절반, 같은 날 또 풀어도 절반, 다음 날은 전부 · 둘이면 처음부터 전부',Y.h1===3&&Y.hl===5&&Y.hok&&Y.h2===3&&Y.h3===5&&Y.h4===2,JSON.stringify(Y));
  ok('Y3 첫 글자는 원문 순서 · 쓰던 글은 그대로',Y.b0===1&&Y.hint==='가 · 나 · 다 · 3 · 마'&&Y.tx==='쓰던 글',JSON.stringify(Y));
  ok('Y3 힌트를 보면 확실이 없고, 이틀 맞혀도 그 칸',Y.btn==='맞음 · 힌트 봄|틀림'&&Y.rec==='true,false,힌트/쓰던 글,3'&&Y.days===0&&Y.btn0===3&&Y.hint2==='1122333false',JSON.stringify(Y));
  ok('Y4 모의시험 날이 보인다 · 예/아니오 목표에 「지금 값 없음」이 없다',Y.wk==='모의시험'&&Y.wk0==='복습만'&&!Y.gb&&Y.gn,JSON.stringify(Y));
  await p.evaluate(()=>__half());await wide('half');await p.evaluate(()=>__long());await wide('hint');await p.evaluate(()=>__back());
  const GV=await p.evaluate(()=>{const keep=[HJ.st,DB.hjplan];DB.hjplan={rules:{capStep:3}};const run=a=>{HJ.st={};return a.map(([d,ok,su])=>{hjApply({at:d+'T12:00:00',card:'A1',step:3,ok:!!ok,sure:!!su});return HJ.st['c:A1'].due.slice(5);}).join();},g=[['2027-01-04',1,1],['2027-01-05',1,1]];
    const r={all:run(g.concat([['2027-01-12',1,1],['2027-01-26',1,1],['2027-02-25',1,1]])),same:run(g.concat([['2027-01-05',1,1]])),early:run(g.concat([['2027-01-08',1,1]])),un:run(g.concat([['2027-01-12',1,0],['2027-01-19',1,1]])),miss:run(g.concat([['2027-01-12',1,1],['2027-01-26',0,0],['2027-01-27',1,1],['2027-01-28',1,1]]))};[HJ.st,DB.hjplan]=keep;return r;});
  ok('Y5 졸업 뒤 7 → 14 → 30 → 30',GV.all==='01-05,01-12,01-26,02-25,03-27',JSON.stringify(GV));
  ok('Y5 미리 풀거나 애매하면 같은 간격 · 틀리면 처음부터',GV.same.endsWith('01-12,01-12')&&GV.early.endsWith('01-15')&&GV.un.endsWith('01-19,02-02')&&GV.miss.endsWith('01-26,01-27,01-28,02-04'),JSON.stringify(GV));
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
