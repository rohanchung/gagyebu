/* t136 — v5.54 가르치는 기본서 · 기출 연도(id 190 · 192). 카드와 설명은 전부 지어낸 것 */
const {chromium}=require('playwright');const path=require('path');
const file=process.argv[2]||path.join(__dirname,'..','index.html');
let pass=0,fail=0;const bad=[];
const ok=(n,c,x)=>{if(c)pass++;else{fail++;bad.push(n+(x!==undefined?'  → '+(typeof x==='string'?x:JSON.stringify(x)):''));}};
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
    if(fn==='hj_teach'){(window.__TC=window.__TC||[]).push(args.p_subj);return Promise.resolve(window.__TCF?{data:null,error:{message:'가짜 끊김'}}:{data:window.__TD[args.p_subj]||{},error:null});}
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

const OUT=process.argv[3];
const SET=()=>{const C=(id,o)=>HJ.cards[id]=Object.assign({id,subj:'행정절차론',title:'가짜 논점 '+id,grade:'A',freq:1,status:'ok',keywords:['파란우산','스무날'],path:['가짜법','첫 장'],toc:[{h:'뜻',lines:['가짜는 파란우산 을 말한다']},{h:'기간',lines:['받은 날부터 스무날 안에 한다']}],tch:true},o);
 HJ.cards={};C('c1',{years:[2023,2017,2020,2024,2025]});C('c2',{years:[]});C('c3',{path:['가짜법','둘째 장'],years:[2021]});C('c4',{});C('c5',{tch:undefined});C('c6',{toc:[{h:'뜻',lines:['하나']}]});C('d1',{subj:'행정사실무법',tch:undefined});C('h1',{status:'hold'});
 const T=(o)=>Object.assign({why:'가짜 까닭',one:'가짜 한 문장',steps:[{q:'가짜 질문 하나?',say:'가짜로 이렇게 말한다 '.repeat(8),hook:'가짜 기억',trap:'가짜 함정'},{q:'가짜 질문 둘?',say:'둘째 말 <b>태그</b>',hook:'',trap:''}],mix:{title:'가짜 비교',cols:['구분','갑','을','병'],rows:[['뜻','아주긴가짜글자'.repeat(4),'나','다']]},last:'가짜 마지막 질문?'},o);
 window.__TD={'행정절차론':{c1:T(),c2:T({mix:null}),c3:T(),c4:T(),c6:T(),h1:T()}};window.__TC=[];window.__TCF=false;
 HJ.items={};HJ.log=[];HJ.st={};HJ.lastAt=0;HJ.recent=[];HJ.cur=null;HJ.ok=true;HJ.calcK='';HJ.tc={d:{},ing:'',err:'',id:'',say:false,tap:false,fr:''};HJ.rd={d:{}};HJ.vs='';DB.hjday={};
 DB.hjplan={v:1,queue:['c1','c5'],days:{'2027-01-06':{new:2}},rules:{dueStop:12}};DB.ui.hjSc=null;DB.ui.hjTab='plan';HJ.opened=true;gotoTab('study');renderStudy();};
(async()=>{const b=await chromium.launch();
 await Promise.all([[1440,900],[375,740]].map(async([W,H])=>{const T=W+' ',c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600,timezoneId:'Asia/Seoul'});await c.clock.setFixedTime(new Date('2027-01-06T10:00:00+09:00'));await c.addInitScript(HJF);await c.addInitScript(FAKE);
  const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+path.resolve(file),{timeout:60000});await p.waitForTimeout(2000);
  const w=()=>p.waitForTimeout(80),tx=s=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.innerText.replace(/\s+/g,' '):'';},s),wide=()=>p.evaluate(()=>({o:document.documentElement.scrollWidth-innerWidth,s:[...document.querySelectorAll('#hjroot button,#hjroot summary')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<(innerWidth<600?43.5:28)).map(e=>e.textContent.slice(0,14))}));
  await p.evaluate(SET);await w();let t=await tx('.hjz');ok(T+'A1 전략 줄에 기출 연도 · 설명 있는 것만 「배우기」',/기출 2023|기출 2017/.test(t)&&await p.evaluate(()=>[...document.querySelectorAll('.hjzr .ghost')].filter(e=>e.textContent==='배우기').length===1),t);
  ok(T+'A2 첫 화면에서는 설명을 받지 않는다',await p.evaluate(()=>window.__TC.length===0));let v=await wide();ok(T+'A3 단추 둘이어도 안 넘친다',v.o<=0&&!v.s.length,v);if(OUT)await p.screenshot({path:OUT+'/tplan_'+W+'.png'});
  await p.click('.hjzr .ghost:has-text("배우기")');await w();t=await tx('.hjtc .sec');ok(T+'B1 바로 그 논점의 기본서',/가짜 논점 c1/.test(t)&&/가짜 까닭/.test(t)&&/가짜 한 문장/.test(t),t);
  ok(T+'B2 연도와 회차',/기출 5번 · 2017년\(5회\), 2020년\(8회\), 2023년\(11회\)/.test(t),t);ok(T+'B3 원문과 설명이 이름표로 갈린다',/시험에 쓰는 문장 가짜는 파란우산/.test(t)&&/이렇게 설명한다 가짜로/.test(t)&&/기억 가짜 기억/.test(t)&&/주의 가짜 함정/.test(t),t);
  ok(T+'B4 핵심어 강조 · 꺾쇠는 글자로',await p.evaluate(()=>document.querySelectorAll('.hjtco mark').length===2)&&/<b>태그<\/b>/.test(t));ok(T+'B5 비교표',await p.evaluate(()=>document.querySelectorAll('.hjtcm th').length===4));
  v=await wide();ok(T+'B6 안 넘친다 · 누르는 자리',v.o<=0&&!v.s.length,v);if(OUT)await p.screenshot({path:OUT+'/teach_'+W+'.png',fullPage:true});
  await p.click('.hjbar .btn');await w();t=await tx('.hjtc .sec');ok(T+'C1 설명하기는 질문만',/가짜 질문 하나/.test(t)&&!/파란우산|이렇게 설명한다/.test(t)&&/가짜 마지막 질문/.test(t),t);
  await p.fill('.hjtcq textarea','가짜 내 말');await p.click('.hjtcq summary');ok(T+'C2 맞춰 보기 → 원문 · 핵심어',/파란우산/.test(await tx('.hjtcq')));await p.click('.hjtck button');ok(T+'C3 말한 것 표시 · 친 글이 남아 있다',await p.evaluate(()=>document.querySelector('.hjtck button').getAttribute('aria-pressed')==='true'&&document.querySelector('.hjtcq textarea').value==='가짜 내 말'));
  v=await wide();ok(T+'C4 안 넘친다',v.o<=0&&!v.s.length,v);if(OUT)await p.screenshot({path:OUT+'/say_'+W+'.png',fullPage:true});
  ok(T+'C5 읽기·설명하기는 기록이 아니다',await p.evaluate(()=>HJ.log.length===0&&!HJ.st['c:c1']));
  await p.click('.hjbar .btn');await w();t=await tx('#hjroot');ok(T+'D1 드릴로 → 그 카드 · 돌아가기는 전략',await p.evaluate(()=>HJ.cur&&HJ.cur.x.id==='c1')&&/‹ 전략/.test(t)&&/기출 5번/.test(t)&&!/연도순/.test(t),t);
  await p.evaluate(()=>{hjRecord({card:'c1',step:5,ok:true,sure:true});HJ.cur=null;hjSetTab('read');});await w();await p.evaluate(()=>{HJ.tc.fr='';hjTcSel('c1');});await w();await p.evaluate(()=>[...document.querySelectorAll('.hjbar button')].find(b=>/드릴로/.test(b.textContent)).click());await w();
  ok(T+'D2 오늘 이미 푼 카드도 다시 풀 수 있다 · 돌아가기는 기본서',await p.evaluate(()=>HJ.cur&&HJ.cur.x.id==='c1')&&/‹ 기본서/.test(await tx('.hjtop')),await tx('.hjtop'));
  await p.evaluate(()=>{HJ.cur=null;HJ.tc.tap=false;hjSetTab('read');});await w();const N=await p.evaluate(()=>[...document.querySelectorAll('.hjtc nav button')].map(e=>e.textContent));
  ok(T+'E1 목록 — 설명 없는 카드 · 보류 카드는 없다 · 장 순서',N.length===5&&/c1.*기출 5번/.test(N[0])&&/c2단독 기출 없음/.test(N[1])&&/c4연도 미확인/.test(N[2])&&/c6/.test(N[3])&&/c3기출 2021$/.test(N[4]),N);if(OUT&&W<600)await p.screenshot({path:OUT+'/list_'+W+'.png'});
  await p.click('.hjtc nav button:nth-of-type(2)');await w();t=await tx('.hjtc .sec');ok(T+'E2 비교표가 없으면 빈 표도 없다',/단독 기출 없음/.test(t)&&await p.evaluate(()=>!document.querySelector('.hjtcm')),t);
  await p.click('.hjtcp button:last-child');await w();ok(T+'E3 다음 논점',/논점 c4/.test(await tx('.hjtc .hjdh')));await p.evaluate(()=>hjTcSel('c6'));t=await tx('.hjtc .sec');ok(T+'E4 목차가 어긋나면 설명을 숨긴다',/설명 고치는 중/.test(t)&&!/가짜 까닭/.test(t)&&/하나/.test(t),t);
  ok(T+'E5 설명은 과목마다 한 번만 받는다',await p.evaluate(()=>window.__TC.join()==='행정절차론'),await p.evaluate(()=>window.__TC));
  await p.click('.hjtcv .sg:has-text("원문")');await w();ok(T+'F1 원문으로 바꾼다',await p.evaluate(()=>!document.querySelector('.hjtc')&&!!document.querySelector('.hjfind')&&!!document.querySelector('.hjtcv')));
  await p.evaluate(()=>{HJ.vs='행정사실무법';HJ.rd.mode='';renderStudy();});await w();ok(T+'F2 설명이 없는 과목은 원문만',await p.evaluate(()=>!document.querySelector('.hjtcv')&&!document.querySelector('.hjtc')));
  await p.evaluate(()=>{window.__TCF=true;HJ.tc.d={};HJ.vs='행정절차론';HJ.rd.mode='book';renderStudy();});await w();ok(T+'G1 못 받으면 다시 불러오기',/기본서를 못 불러왔다/.test(await tx('#hjroot')));await p.evaluate(()=>{window.__TCF=false;});await p.click('#hjroot .btn');await w();ok(T+'G2 다시 받는다',!!(await tx('.hjtc')));
  await p.evaluate(()=>{for(let i=10;i<70;i++){HJ.cards['z'+i]=Object.assign({},HJ.cards.c1,{id:'z'+i,title:'가짜 긴 목록 '+i});HJ.tc.d['행정절차론']['z'+i]=window.__TD['행정절차론'].c1;}HJ.calcK='';hjTcSel('z60');});await w();
  const see=()=>p.evaluate(()=>{const o=document.querySelector('.hjtc nav .on').getBoundingClientRect(),n=document.querySelector('.hjtc nav').getBoundingClientRect();return {in:o.top>=Math.max(0,n.top)&&o.bottom<=Math.min(innerHeight,n.bottom)+1,o:o.top,n:n.top,b:n.bottom};});
  if(W>=900){let q=await see();ok(T+'H1 긴 목록에서 지금 논점이 보인다',q.in,q);await p.click('.hjtcp button:last-child');await w();q=await see();ok(T+'H2 다음 논점으로 가도 따라온다',q.in&&/61/.test(await tx('.hjtc nav .on')),q);}
  else{await p.click('.hjtc .hjbk');await w();const q=await see();ok(T+'H1 목록으로 돌아오면 보던 논점 자리',q.in,q);}
  ok(T+'Z 오류 없음',!errs.length,errs);await c.close();}));
 for(const x of bad)console.log('  ✗ '+x);console.log('t136 '+pass+'/'+(pass+fail));await b.close();process.exit(fail?1:0);})().catch(e=>{for(const x of bad)console.log('  ✗ '+x);console.log('  ✗ 멈춤 '+e.message.slice(0,500));process.exit(1);});
