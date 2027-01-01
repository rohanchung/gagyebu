/* t140 — v5.73 1차 모의시험 · 걸린 시간 · 복수정답 (문제는 전부 지어낸 것) */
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
const SET=()=>{HJ.items={};const S=['민법총칙','행정법','행정학'];for(let i=1;i<=75;i++){const s=S[Math.floor((i-1)/25)];[2026,2025].forEach(y=>{if(y===2025&&i===30)return;HJ.items['q'+y+'_'+i]={id:'q'+y+'_'+i,subj:s,kind:'mc',src:'기출',year:y,qno:i,stem:'가짜 문제 '+i+' <b>x</b>',choices:['가짜 하나','가짜 <i>둘</i>','셋','넷','다섯'],answer:i===2?'2,4':i===3?'1,2,3,4,5':'1',expl:'가짜 해설 '+i,status:'ok',verify:'대조'};});}
 HJ.items.zz={id:'zz',subj:'행정법',kind:'mc',src:'기출',year:2019,qno:30,stem:'가',choices:['a','b'],answer:'1',status:'ok',verify:'대조'};HJ.items.ox={id:'ox',subj:'행정법',kind:'ox',src:'기출',year:2026,qno:30,stem:'가',answer:'O',status:'ok',verify:'대조'};
 HJ.cards={};HJ.log=[];HJ.st={};HJ.lastAt=0;HJ.cur=null;HJ.ok=true;HJ.calcK='';DB.hjday={};DB.hjplan={v:1,queue:[],days:{'2027-01-06':{new:0,mock:2026,todo:['가짜 할 일']}},rules:{}};DB.ui.hjSc=null;DB.ui.hjSub='';DB.ui.hjTab='plan';HJ.opened=true;gotoTab('study');renderStudy();};
(async()=>{const b=await chromium.launch();
 await Promise.all([[1440,900],[375,740]].map(async([W,H])=>{const T=W+' ',c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600,timezoneId:'Asia/Seoul'});await c.clock.setFixedTime(new Date('2027-01-06T10:00:00+09:00'));await c.addInitScript(HJF);await c.addInitScript(FAKE);
  const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];let yes=true,said='';p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{said=d.message();yes?d.accept():d.dismiss();});await p.route('**/*supabase*',r=>r.abort());
  const open=async()=>{await p.goto('file://'+path.resolve(file),{timeout:60000});await p.waitForTimeout(1800);};await open();
  const w=()=>p.waitForTimeout(60),tx=s=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.innerText.replace(/\s+/g,' '):'';},s),wide=()=>p.evaluate(()=>({o:document.documentElement.scrollWidth-innerWidth,s:[...document.querySelectorAll('#hjroot button,#hjroot summary')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<(innerWidth<600?43.5:28)).map(e=>e.textContent.slice(0,14))})),shot=async n=>{if(OUT)await p.screenshot({path:OUT+'/'+n+'_'+W+'.png'});};
  const chk=async n=>{const v=await wide();ok(T+n+' 안 넘침 · 누르는 자리',v.o<=0&&!v.s.length,v);};
  await p.evaluate(SET);await w();let t=await tx('.hjz');ok(T+'A1 전략에 모의시험 줄 · 할 일도 남는다',/2026년 1차 모의시험/.test(t)&&/75문제/.test(t)&&/가짜 할 일/.test(t),t);
  await p.evaluate(()=>hjOpen(''));await w();await p.click('.hjmix:has-text("모의시험")');await w();t=await tx('#hjroot');ok(T+'A2 세 과목이 다 있는 해만',/2026/.test(t)&&/2025/.test(t)&&!/2019/.test(t),t);
  await p.click('.hjyrs button:has-text("2025")');await w();ok(T+'A3 빠진 문제를 말한다',/74문제/.test(await tx('.hjmkg'))&&/1문제는 빠집니다/.test(await tx('.hjmkg')));await p.click('.hjyrs button:has-text("2026")');await w();await chk('A4');await shot('mpick');
  await p.click('.hjmkg .btn');await w();t=await tx('#hjroot');ok(T+'B1 1번부터 · 75:00 · 태그는 글자로',/민법총칙 1번/.test(t)&&/75:00/.test(t)&&/0 \/ 75/.test(t)&&/<i>둘<\/i>/.test(t),t.slice(0,300));ok(T+'B2 정답·해설이 안 보인다',!/정답 |해설/.test(t.replace(/채점/g,''))&&await p.evaluate(()=>HJ_MK.ids.length===75&&HJ_MK.ids[74]==='q2026_75'&&!HJ_MK.ids.includes('ox')));await chk('B3');
  await p.click('.hjmc button:nth-of-type(1)');await w();ok(T+'B4 고르면 표시 · 기록은 아직 0',await p.evaluate(()=>document.querySelector('.hjmc .on')&&HJ.log.length===0&&JSON.parse(localStorage.rb_hjmock).a.q2026_1===1));
  await p.evaluate(()=>hjMkTick(61000));await p.click('.hjbar .btn');await w();await p.click('.hjmc button:nth-of-type(4)');await p.click('.hjbar button:has-text("애매")');await p.evaluate(()=>hjMkTick(30000));await w();await shot('mask');
  await p.click('.hjbar .btn');await w();ok(T+'B5 안 고르면 「건너뛰기」',/건너뛰기/.test(await tx('.hjbar')));await p.evaluate(()=>hjMkTo(29));await w();await p.click('.hjmc button:nth-of-type(3)');await w();
  /* 앱을 닫았다 연다 */
  await open();await p.evaluate(SET);await w();t=await tx('.hjcont');ok(T+'C1 다시 열면 이어서 · 답과 남은 시간',/2026년 1차 이어서/.test(t)&&/3 \/ 75/.test(t)&&/73:29/.test(t),t);await p.click('.hjcont');await w();ok(T+'C2 보던 문제로',/행정법 30번/.test(await tx('.hjmkq'))&&/73:29/.test(await tx('#hjmkc')));
  if(W<600){await p.click('.hjmkt [aria-expanded]');await w();}await chk('C3');await shot('mlist');ok(T+'C4 목록에서 고른 것과 애매가 갈린다',await p.evaluate(()=>document.querySelectorAll('.hjmkn .a').length===3&&document.querySelectorAll('.hjmkn .u').length===1));await p.click('.hjmkn button:nth-of-type(1)');await w();
  await p.evaluate(()=>{gotoTab('daily');});const u0=await p.evaluate(()=>HJ_MK.used);await p.waitForTimeout(1300);ok(T+'C5 나가 있으면 시계가 멈춘다',await p.evaluate(()=>HJ_MK.used)===u0);await p.evaluate(()=>{gotoTab('study');hjMkGo();});await w();
  await p.evaluate(()=>hjMkTick(73.5*60000));await w();t=await tx('#hjroot');ok(T+'D1 시간이 지나면 말하고 계속 풀 수 있다',/75분이 지났습니다/.test(t)&&/\+/.test(await tx('#hjmkc')),t.slice(0,120));
  yes=false;await p.evaluate(()=>hjMkEnd());ok(T+'D2 안 고른 수를 말하고 취소하면 그대로',/72개/.test(said)&&await p.evaluate(()=>!HJ_MK.done&&HJ.log.length===0),said);
  await p.evaluate(()=>{for(let i=51;i<=75;i++)HJ_MK.a['q2026_'+i]=1;});yes=true;await p.evaluate(()=>hjMkEnd());await w();t=await tx('#hjroot');
  const R=await p.evaluate(()=>({n:HJ.log.length,mk:DB.hjday['2027-01-06'].mock,row:HJ.log.filter(x=>x.item==='q2026_2')[0],got:window.__HJ.got.concat(hjQ()).filter(x=>x.item==='q2026_1')[0]}));
  ok(T+'E1 점수 — 복수정답 하나면 맞음 · 전원 정답은 비워도 맞음',/3 \/ 25/.test(t)&&/0 \/ 25/.test(t)&&/25 \/ 25/.test(t)&&R.mk[0].avg===37.3,[R.mk,t.slice(0,400)]);ok(T+'E2 40점 아래 과목',/40점 아래: 민법총칙, 행정법/.test(t));
  ok(T+'E3 고른 것만 기록 · 애매 · 초',R.n===28&&R.row.ok===true&&R.row.sure===false&&R.got&&R.got.sec>=61&&R.mk[0].blank===47,R);ok(T+'E4 문제별 정답과 해설',/행정법 30번/.test(t)&&/정답 1/.test(t));await chk('E5');await shot('mout');
  await p.evaluate(()=>{HJ_MK.rec=0;hjMkRec();});ok(T+'E6 두 번 넣어도 그대로',await p.evaluate(()=>HJ.log.length===28&&DB.hjday['2027-01-06'].mock.length===1));
  await p.evaluate(()=>hjSetTab('plan'));await w();t=await tx('.hjz');ok(T+'E7 전략 줄이 끝남',/모의시험.*✓ 끝/.test(t)&&!await p.evaluate(()=>!!document.querySelector('.hjcont')),t);
  /* 드릴: 걸린 시간 · 복수정답 */
  await p.evaluate(()=>{HJ.log=[];HJ.st={};HJ.items={d2:Object.assign({},HJ.items.q2026_2,{id:'d2'})};DB.ui.hjPart='1';hjPlay({p:'1',s:'민법총칙'});});await w();await c.clock.setFixedTime(new Date('2027-01-06T10:00:50+09:00'));await p.evaluate(()=>hjPick(4));await c.clock.setFixedTime(new Date('2027-01-06T10:20:50+09:00'));await p.evaluate(()=>hjSure(true));await w();
  const D=await p.evaluate(()=>({r:HJ.cur.right,g:window.__HJ.got.concat(hjQ()).filter(x=>x.item==='d2')[0]}));ok(T+'F1 복수정답 하나 고르면 맞다',D.r===true);ok(T+'F2 50초 + 자리 비움은 1분만',D.g&&D.g.sec===110,D.g);
  ok(T+'Z 에러 0',!errs.length,errs[0]);await c.close();}));
 await b.close();bad.forEach(x=>console.log('  ✗ '+x.slice(0,600)));console.log('t140 '+pass+'/'+(pass+fail));process.exit(fail?1:0);})();
