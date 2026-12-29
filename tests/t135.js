/* t135 — v5.53 학습 「전략」 탭(id 210): 오늘 + 이번 주. 카드 · 문항 · 계획 전부 지어낸 것 */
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

const OUT=process.argv[3],NOW='2027-01-06T10:00:00+09:00';   /* 수요일 */
const at=(d,h)=>new Date(d+'T'+(h||'09')+':00:00+09:00').toISOString();
/* log 줄: [cid,at,item,card,step,ok,sure,via,dk] */
const SET=a=>{HJ.cards={};for(let i=1;i<=a.nc;i++)HJ.cards['c'+i]={id:'c'+i,subj:'행정절차론',title:'가짜 논점 '+i+(i===3?' 아주 긴 이름 '.repeat(6):''),grade:'B',freq:1,status:i===2?'hold':'ok',keywords:['가짜말'],toc:[{h:'뜻',lines:['가짜말 이다']}],path:['가짜']};
 HJ.items={};for(let i=1;i<=30;i++)HJ.items['q'+i]={id:'q'+i,subj:i<=20?'행정법':'행정학',kind:'ox',stem:'가짜 '+i,answer:'O',src:'기출',verify:'대조',year:2024,qno:i,freq:1,status:'ok'};
 HJ.log=a.log.map((x,i)=>({cid:'z'+i,at:x[0],item:x[1],card:x[2],step:x[2]?3:null,ok:x[3]!==0,sure:x[3]!==0,via:'app'}));HJ.st={};HJ.lastAt=0;HJ.log.forEach(hjApply);HJ.recent=[];HJ.cur=null;HJ.wd='';HJ.ok=true;HJ.calcK='';
 if(a.plan)DB.hjplan=a.plan;else delete DB.hjplan;if(a.day)DB.hjday=a.day;else delete DB.hjday;delete DB.ui.hjTab;DB.ui.hjSc=null;DB.ui.hjSub='';HJ.opened=false;gotoTab('study');};
const D=(o)=>Object.assign({blocks:[['09:00','11:00'],['22:20','23:20']],new:2,mc:3,mcS:'행정법',todo:['가짜 다시 말하기']},o);
const PLAN=o=>Object.assign({v:1,setAt:'2026-12-30',queue:['c1','c2','없는것',{id:'c3',y:['2021','2024']},'c4','c5','c6','c7'],days:{'2027-01-04':D(),'2027-01-05':D(),'2027-01-06':D(),'2027-01-07':D({new:1}),'2027-01-08':D()},off:[{from:'2027-01-09',to:'2027-01-10',why:'가짜 이사'}],rules:{dueStop:12,floorCards:1}},o);
(async()=>{const b=await chromium.launch();
 await Promise.all([[1440,900],[375,740]].map(async([W,H])=>{const T=W+' ',c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600,timezoneId:'Asia/Seoul'});await c.clock.setFixedTime(new Date(NOW));await c.addInitScript(HJF);await c.addInitScript(FAKE);
  const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+path.resolve(file),{timeout:60000});await p.waitForTimeout(2000);
  const set=async a=>{await p.evaluate(SET,Object.assign({nc:20,log:[],plan:PLAN()},a));await p.waitForTimeout(80);},tx=(s,i)=>p.evaluate(([s,i])=>{const e=document.querySelectorAll(s)[i||0];return e?e.innerText.replace(/\s+/g,' '):'';},[s,i]);
  const wide=()=>p.evaluate(()=>({o:document.documentElement.scrollWidth-innerWidth,s:[...document.querySelectorAll('#hjroot button,#v-study .logtabs button')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<(innerWidth<600?43.5:30)).map(e=>e.textContent.slice(0,14)),cut:[...document.querySelectorAll('#v-study .logtabs > *')].some(e=>e.getBoundingClientRect().right>innerWidth+1)}));
  await set({plan:null});ok(T+'A1 계획이 아예 없으면 과목이 먼저',await p.evaluate(()=>hjTab()==='home'));await p.click('#v-study .tab[data-tab="plan"]');let t=await tx('#hjroot');ok(T+'A2 전략을 누르면 계획 없음 · 안 깨진다',/오늘은 계획 없음/.test(t)&&/이번 주/.test(t),t);
  await set({});ok(T+'A3 계획이 있으면 전략이 먼저',await p.evaluate(()=>hjTab()==='plan'&&document.querySelector('#v-study .tab.on').dataset.tab==='plan'));
  t=await tx('.hjz');ok(T+'B1 오늘 — 시간 · 새 논점 앞에서 둘(보류 · 없는 카드는 건너뜀) · 기출 연도 · 1차',/09:00~11:00 · 22:20~23:20/.test(t)&&/가짜 논점 1 /.test(t)&&/가짜 논점 3/.test(t)&&!/가짜 논점 [24]/.test(t)&&/기출 2021 · 2024/.test(t)&&/1차 3문제 행정법/.test(t)&&/가짜 다시 말하기/.test(t),t);
  const y=await p.evaluate(()=>{const e=[...document.querySelectorAll('.hjzr .btn')][0].getBoundingClientRect();return [e.bottom,innerHeight];});ok(T+'B2 첫 「시작」이 스크롤 없이 보인다',y[0]<y[1]-(W<600?60:0),y);
  let w=await wide();ok(T+'B3 안 넘친다 · 누르는 자리 · 탭 다섯이 안 잘린다',w.o<=0&&!w.s.length&&!w.cut,w);if(OUT)await p.screenshot({path:OUT+'/plan_'+W+'.png',fullPage:true});
  await p.click('.hjzr .btn');ok(T+'C1 시작 → 그 카드만 푼다',await p.evaluate(()=>hjTab()==='drill'&&HJ.cur.x.id==='c1'&&HJ.left.due+HJ.left.fresh===1));ok(T+'C2 위에 논점 이름 · 돌아가기는 전략',/‹ 전략.*가짜 논점 1/.test(await tx('.hjtop')),await tx('.hjtop'));
  await p.evaluate(()=>{hjRecord({card:'c1',step:3,ok:true,sure:true});HJ.cur=null;renderStudy();});t=await tx('#hjroot');ok(T+'C3 끝나면 전략으로',/다 풀었다/.test(t)&&/전략으로/.test(t)&&!/막힌 것/.test(t),t);await p.click('.hjend .btn');
  t=await tx('.hjzr');ok(T+'C4 돌아오면 끝으로 표시 · 줄은 그대로',/가짜 논점 1 .*✓ 끝/.test(t)&&/가짜 논점 3/.test(await tx('.hjz')),t);
  await p.evaluate(()=>{const b=[...document.querySelectorAll('.hjzr')].find(e=>/1차 3문제/.test(e.textContent)).querySelector('.btn');b.click();});
  ok(T+'C5 1차는 그 과목만 · 셋',await p.evaluate(()=>HJ.cur.x.subj==='행정법'&&hjSc().n===3),await p.evaluate(()=>hjSc()));
  for(let i=0;i<3;i++)await p.evaluate(()=>{const x=HJ.cur.x;hjRecord({item:x.id,ok:true,sure:true});HJ.cur=null;renderStudy();});
  ok(T+'C6 셋을 풀면 멈춘다',/다 풀었다/.test(await tx('#hjroot')),await tx('#hjroot'));await p.click('.hjend .btn');ok(T+'C7 1차도 끝 표시',/1차 3문제 행정법 ✓ 끝/.test(await tx('.hjz')),await tx('.hjz'));
  await p.evaluate(()=>hjDid(0));ok(T+'C8 손으로 누른 것은 서버 칸 hjday 로',await p.evaluate(()=>DB.hjday['2027-01-06'].did['가짜 다시 말하기']===1)&&/✓ 했다/.test(await tx('.hjz')));await p.waitForTimeout(2500);
  await p.evaluate(()=>{window.__S.keys.length=0;hjHard();});await p.waitForTimeout(2500);
  ok(T+'C9 저장은 hjday 만 · 계획은 안 건드린다',await p.evaluate(()=>[...new Set(window.__S.keys)].join()==='hjday'),await p.evaluate(()=>window.__S.keys));
  await set({log:[[at('2027-01-04'),null,'c1'],[at('2027-01-04'),'q1',null],[at('2027-01-04'),'q2',null]]});t=await tx('.hjz',1);
  ok(T+'D1 월요일은 센 것 · 화요일은 기록 없음',/월 4 새 1\/2 (· )?1차 2\/3/.test(t)&&/화 5 기록 없음/.test(t),t);ok(T+'D2 이사는 쉬는 날',/토 9 쉬는 날/.test(t)&&/일 10 쉬는 날/.test(t),t);
  t=await tx('.hjz');ok(T+'D3 하루를 비워도 오늘은 둘 · 앞 순서부터',/가짜 논점 3/.test(t)&&/가짜 논점 4/.test(t)&&!/가짜 논점 5/.test(t),t);
  await p.click('.hjzw button[data-d="2027-01-07"]');t=await tx('.hjzd');ok(T+'D4 내일을 누르면 그다음 논점',/가짜 논점 5/.test(t)&&!/가짜 논점 [346]/.test(t),t);await p.click('.hjzw button[data-d="2027-01-04"]');t=await tx('.hjzd');ok(T+'D5 지난 날은 한 것 / 계획',/새 논점 1 \/ 2개/.test(t)&&/2 \/ 3문제/.test(t),t);if(OUT)await p.screenshot({path:OUT+'/week_'+W+'.png',fullPage:true});
  await p.click('.hjzw button[data-d="2027-01-04"]');ok(T+'D6 다시 누르면 닫힌다',!(await tx('.hjzd')));
  const L=n=>Array.from({length:n},(_,i)=>[at('2027-01-05'),null,'c'+(i+8)]);
  await set({log:L(11)});t=await tx('.hjz');ok(T+'E1 복습 11장이면 새 논점 그대로',/복습 11장/.test(t)&&/가짜 논점 1 /.test(t),t);
  await set({log:L(12)});t=await tx('.hjz');ok(T+'E2 12장이면 새 논점을 쉰다 · 까닭',/새 논점은 쉰다 복습이 12장/.test(t)&&!/가짜 논점/.test(t),t);
  await p.evaluate(()=>{hjRecord({card:'c8',step:3,ok:true,sure:true});renderStudy();});t=await tx('.hjz');ok(T+'E3 하나 풀어도 아침 기준 그대로',/새 논점은 쉰다/.test(t)&&/1\/12/.test(t),t);
  await p.evaluate(()=>hjAnyway());t=await tx('.hjz');ok(T+'E4 그래도 할래',/가짜 논점 1 /.test(t)&&/가짜 논점 3/.test(t),t);
  await set({log:L(3)});await p.click('.hjz h4 button');t=await tx('.hjz');ok(T+'F1 힘든 날은 복습 한 장만',/복습 1장만/.test(t)&&!/새 논점|1차/.test(t),t);
  await p.click('.hjzr .btn');ok(T+'F2 한 장만 나온다',await p.evaluate(()=>hjTab()==='drill'&&HJ.left.due+HJ.left.fresh===1));await p.evaluate(()=>{hjRecord({card:HJ.cur.x.id,step:3,ok:true,sure:true});hjSetTab('plan');});ok(T+'F3 그것만으로 한 날',/✓ 끝/.test(await tx('.hjz'))&&/수 6 ✓ 힘든 날 ✓/.test(await tx('.hjz',1)),await tx('.hjz',1));
  await set({});await p.click('.hjz h4 button');await p.click('.hjzr .btn');ok(T+'F4 복습할 것이 없어도 힘든 날이 막히지 않는다',await p.evaluate(()=>!!(HJ.cur&&HJ.cur.x)));
  await set({plan:PLAN({days:{},off:[]}),log:L(2)});t=await tx('.hjz');ok(T+'G1 그날 계획이 없어도 복습은 나온다',/오늘은 계획 없음/.test(t)&&/복습 2장/.test(t),t);
  await set({plan:PLAN({off:[{from:'2027-01-06',to:'2027-01-06',why:'가짜 이사'}]}),log:L(2)});t=await tx('.hjz');ok(T+'G2 쉬는 날은 까닭만 · 새 논점 없음',/쉬는 날 · 가짜 이사/.test(t)&&!/새 논점|1차|힘든 날/.test(t),t);
  await set({plan:PLAN({days:{'2027-01-06':D({blocks:[['09:00','11:00',['new']],['22:20','23:20',['review','mc']]]})}}),log:L(2)});t=await tx('.hjz');ok(T+'G3 시간대별로 나눌 수 있다',/09:00~11:00 가짜 논점 1.*22:20~23:20 복습 2장.*1차 3문제.*시간 정하지 않음 가짜 다시/.test(t),t);
  await set({plan:{v:1,queue:'깨짐',days:{'2027-01-06':{new:'x',blocks:'깨짐',todo:3}},off:{}}});ok(T+'G4 깨진 계획에도 안 죽는다',/오늘/.test(await tx('.hjz')));
  const st=await p.evaluate(()=>{const a=JSON.stringify(HJ.st);HJ.calcK='';hjCalc();return a===JSON.stringify(HJ.st);});ok(T+'G5 세는 동안 숙달 기록이 안 바뀐다',st);
  w=await wide();ok(T+'H1 안 넘친다',w.o<=0,w);ok(T+'Z 오류 없음',!errs.length,errs);await c.close();}));
 for(const x of bad)console.log('  ✗ '+x);console.log('t135 '+pass+'/'+(pass+fail));await b.close();process.exit(fail?1:0);})().catch(e=>{for(const x of bad)console.log('  ✗ '+x);console.log('  ✗ 멈춤 '+e.message.slice(0,500));process.exit(1);});
