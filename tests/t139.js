/* t139 — v5.72 건강 상태·다음 진료·자세 측정·루틴 할 것 · 사주 길흉 걷기·이의·주간 (값은 전부 지어낸 것) */
const {chromium}=require('playwright');const file=require('path').resolve(process.argv[2]);let n=0,bad=0;
const ok=(t,c,d)=>{n++;if(!c){bad++;console.log('  ✗ '+t+(d!==undefined?'  → '+JSON.stringify(d):''));}};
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
  const put=(k,data)=>{S.kv[k]={data,rev:1,at};};
  put('accounts',[{id:'m',name:'가짜통장',group:'현금성',mode:'auto',opening:{date:'2026-12-01',amount:1000000},hist:[]},
    {id:'e',name:'가짜ETF',group:'투자',mode:'manual',hist:[{date:'2026-12-20',amount:500000}]},{id:'f',name:'가짜외화',group:'외환',mode:'manual',currency:'JPY',hist:[{date:'2026-12-20',amount:300000}]}]);
  put('cards',[{id:'c1',name:'가짜카드',type:'credit',payDay:25,closeDay:12,acct:'m'}]);
  put('categories',[{id:'k1',name:'식비',type:'expense'},{id:'k2',name:'급여',type:'income'}]);
  put('debts',[{id:'d1',name:'가짜대출',principal0:1200000,rate:3.65,schedule:{grace:'',start:'2026-12',method:'원금균등',monthly:1,remain:12,bank:{basis:365,payDay:21,firstYM:'2026-12',prevDate:'2026-11-23',principal:100000}}}]);
  put('transactions',[{id:'t1',type:'expense',date:'2026-12-21',amt:103000,cat:'식비',method:'이체',acct:'m',debtId:'d1',debtPrin:100000},
    {id:'t2',type:'expense',date:'2026-12-20',amt:90000,cat:'식비',method:'가짜카드',card:true,inst:3,instDone:0},
    {id:'t3',type:'expense',date:'2027-01-02',amt:7000,cat:'옛분류',method:'현금',acct:'m'}]);
  put('budgets',{'식비':100000,'유령예산':50000});
  put('planned',[{id:'p1',title:'가짜 월세',amt:400000,dir:'out',every:{day:31},from:'2027-01'},{id:'p2',title:'가짜 잔금',amt:2000000,dir:'out',date:'2027-01-29'},
    {id:'p3',title:'가짜 대출금',amt:1500000,dir:'in',date:'2027-02-10'},{id:'p4',title:'가짜 저축',amt:50000,dir:'move',acct:'m',to:'e',date:'2027-01-10'},{id:'p5',title:'가짜 지난 것',amt:7000,dir:'out',date:'2027-01-02',biz:true},
    {id:'p6',title:'가짜 구독',amt:10000,dir:'out',every:{day:15},until:'2027-01',biz:true}]);
  put('work',{v:1,projects:[],tasks:[{id:'w1',title:'가짜 밀린 일',status:'todo',day:'2027-01-03',createdAt:'2027-01-01'},{id:'w2',title:'가짜 오늘 일',status:'todo',day:'2027-01-05',at:'14:00',createdAt:'2027-01-01'},{id:'w3',title:'가짜 셋째 일',status:'todo',day:'2027-01-05',createdAt:'2027-01-02'}]});
  S.kv.planned.data.push({id:'p9',title:'가짜 오늘 낼 돈',amt:12000,dir:'out',date:'2027-01-05'});
  put('routines',[{id:'r1',code:'R1',title:'가짜 루틴',days:[0,1,2,3,4,5,6],start:'2026-12-01'}]);
  window.__P=[];
  const pq=()=>{const f=[];let u=null;const o={select(){return o},order(){return o},limit(){return o},in(k,v){f.push(r=>v.includes(r[k]));return o},eq(k,v){f.push(r=>r[k]===v);return o},gte(k,v){f.push(r=>r[k]>=v);return o},update(v){u=v;return o},
    then(a,b){if(window.__FAIL&&u)return Promise.resolve({data:null,error:{message:'x'}}).then(a,b);const L=window.__P.filter(r=>f.every(g=>g(r)));if(u)L.forEach(r=>Object.assign(r,u));return Promise.resolve({data:JSON.parse(JSON.stringify(L)),error:null}).then(a,b);}};return o;};
  function q(name){if(name==='pay_inbox')return pq();if(name==='health_pick'){const o={select(){return o},gte(){return o},order(){return o},limit(){return o},then(a,b){return Promise.resolve(window.__HERR?{data:null,error:{message:'x'}}:{data:window.__H||[],error:null}).then(a,b);}};return o;}const st={inKeys:null};const o={select(){return o},eq(){return o},order(){return o},limit(){return o},is(){return o},lte(){return o},gte(){return o},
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
const OUT=process.argv[3];

(async()=>{const b=await chromium.launch();
 await Promise.all([[1440,900],[375,800]].map(async([W,H])=>{const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600,timezoneId:'Asia/Seoul'});await c.clock.setFixedTime(new Date('2027-01-06T18:00:00+09:00'));await c.addInitScript(FAKE);
  const p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{errs.al=d.message();d.accept();});await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1200);
  const T=W+' ',shot=async n=>{if(OUT)await p.screenshot({path:OUT+'/'+n+W+'.png',fullPage:true});};
  await p.evaluate(()=>{DB.health=DB.health||hBlank();const E=(id,date,status,name,x)=>Object.assign({id,date,status,name,symptom:'',treatment:'',memo:''},x||{});
   DB.health.events=[E('a','2026-12-01','진행중','가짜 진행'),E('b','2026-12-02','관찰','가짜 관찰 하나'),E('c','2026-12-03','관찰','가짜 관찰 둘'),E('d','2026-11-01','종결','가짜 끝'),E('e','2005-01-01','배경 기록 — 추적 안 함','가짜 배경'),
    E('f','2027-02-01','예정','가짜 방 일',{room:true}),E('g','2027-03-08','예정','가짜 진료',{treatment:'[볼 것] 가짜 값'}),E('h','2027-09-01','예정','가짜 먼 진료'),E('i','2026-10-01','완치','가짜 나음'),E('j','2026-09-01','<b>x</b>','가짜 태그')];
   DB.health.weights=[{date:'2027-01-01',kg:70}];DB.ui.pfL1=DB.ui.pfL1||{};gotoTab('weight');pfL1Set('weight','event');});
  let R=await p.evaluate(()=>({chips:[...document.querySelectorAll('#v-weight .evst')].map(x=>x.textContent),head:document.getElementById('v-weight').innerText,ov:document.documentElement.scrollWidth-innerWidth}));
  ok(T+'A1 적힌 상태 그대로 · 완치는 하나뿐',R.chips.filter(x=>x==='완치').length===1&&R.chips.filter(x=>x==='예정').length===3&&R.chips.includes('배경 기록 — 추적 안 함')&&R.chips.includes('<b>x</b>'),R.chips);
  ok(T+'A2 진행 중 1 · 관찰 2 · 배경은 안 셈',/진행 중 1건/.test(R.head)&&/관찰 2건/.test(R.head));ok(T+'A3 가로 안 넘침',R.ov<=0,R.ov);await shot('ev');
  await p.evaluate(()=>{EMR.problems=[];EMR.sel=null;gotoTab('emr');DB.ui.emrPerson='me';renderEmr();});
  R=await p.evaluate(()=>({first:document.querySelector('.emrtlh').nextElementSibling.innerText,n:document.querySelectorAll('.emrnx').length,tl:document.querySelector('.emrtlli').innerText,tab:document.querySelector('.emrptabs .on').innerText,mv:document.querySelector('.hlmv').innerText,ov:document.documentElement.scrollWidth-innerWidth}));
  ok(T+'B1 맨 위는 가장 가까운 진료 · 방 일은 빠짐',/다음 진료 · 3\/8/.test(R.first)&&/가짜 진료/.test(R.first)&&/준비/.test(R.first)&&/61일 뒤/.test(R.first)&&R.n===1,R.first);
  ok(T+'B2 진행 중 수가 두 화면에서 같다',/진행 중 1/.test(R.tl)&&/관찰 2/.test(R.tl)&&/1$/.test(R.tab.trim()),[R.tl,R.tab]);
  ok(T+'C1 측정 전에는 없음으로',/아직 잰 값 없음/.test(R.mv));ok(T+'C1b 안 넘침',R.ov<=0,R.ov);
  const pose=async(d,side,bk,wl)=>p.evaluate(([d,side,bk,wl])=>{poseModal();if(d)po_date.value=d;po_side.value=side;po_back.value=bk;po_wall.value=wl;poseSave();const o=document.getElementById('po_date');const open=!!(o&&o.offsetParent);if(open)closeModal();return {P:JSON.parse(JSON.stringify(DB.health.pose||[])),open,mv:document.querySelector('.hlmv').innerText};},[d,side,bk,wl]);
  R=await pose('2027-01-02','-1','3.5','');ok(T+'C2 한 칸만 · 빈칸은 안 생김 · 아래는 음수',R.P.length===1&&R.P[0].back===-3.5&&!('wall' in R.P[0])&&/뒷짐 높이 −3.5cm/.test(R.mv)&&/첫 값/.test(R.mv)&&!/벽/.test(R.mv),R);
  R=await pose('2027-01-02','1','','0');ok(T+'C3 같은 날은 적은 칸만 바뀜 · 0 은 값이다',R.P.length===1&&R.P[0].back===-3.5&&R.P[0].wall===0&&/뒤통수와 벽 0cm/.test(R.mv),R);
  R=await pose('','-1','1.5','');ok(T+'C4 2cm 차이는 비슷함 · 날짜는 오늘',R.P.length===2&&R.P[1].date==='2027-01-06'&&/첫 값과 비슷함/.test(R.mv),R);
  R=await pose('','1','1','');ok(T+'C5 차이 +4.5',/첫 값보다 \+4.5cm/.test(R.mv),R.mv);
  errs.al='';R=await pose('','1','1.3','');ok(T+'C6 0.5 단위 아니면 저장 안 함',R.open&&R.P[1].back===1&&/0.5/.test(errs.al),errs.al);
  R=await pose('','1','','');ok(T+'C7 둘 다 비면 저장 안 함',R.open);
  await p.evaluate(()=>poseModal());await shot('pose');await p.evaluate(()=>closeModal());await shot('emr');
  /* 주요 지표 */
  R=await p.evaluate(()=>{const H=DB.health;H.metrics=[{name:'가짜A',cat:'가',low:1,high:5,range:'1~5'},{name:'가짜B',cat:'가',low:1,high:5,range:'1~5'},{name:'가짜C',cat:'가',low:1,high:5}];H.labDates=['2026-11-20','2026-12-30'];H.labTypes=['외래','외래'];H.labMeds=[{},{}];H.labVisits=['',''];H.labValues={'가짜A':[9,null],'가짜B':[3,null],'가짜C':[9,8]};H.keyMetrics=[{n:'가짜A',mo:6},{n:'가짜B',mo:6},{n:'가짜C',mo:6}];
   gotoTab('labs');pfL1Set('labs','now');const g=()=>[...document.querySelectorAll('#v-labs .lnr')].filter(x=>/그 뒤 값 없음/.test(x.innerText)).map(x=>x.dataset.lab);const a=g(),ov=document.documentElement.scrollWidth-innerWidth;H.labValues['가짜A'][1]=4;renderLabs();return {a,b:g(),ov,t:document.getElementById('v-labs').innerText};});
  ok(T+'D1 벗어난 뒤 값이 없는 것만 표시 · 새 값이면 사라짐',R.a.join()==='가짜A'&&!R.b.length&&!/안 쟀다$/.test(R.a),R);ok(T+'D2 안 넘침',R.ov<=0);
  /* 루틴 할 것 */
  R=await p.evaluate(()=>{DB.routines=[{id:'r1',code:'R1',title:'가짜 루틴',days:[0,1,2,3,4,5,6],freq:'daily',start:'2026-12-01',status:'active'},{id:'r2',code:'R2',title:'가짜 글 있는 루틴',days:[0,1,2,3,4,5,6],freq:'daily',start:'2026-12-01',status:'active'}];DB.health.rtNotes={r2:'가짜 동작 하나\n가짜 <둘>'};gotoTab('daily');const V=document.getElementById('v-daily'),o={plain:[...V.querySelectorAll('.tdr')].map(x=>x.textContent),n:V.querySelectorAll('.tdr2').length,box0:V.querySelectorAll('.rtnb').length};
   V.querySelector('.tr2n').click();o.box1=(V.querySelector('.rtnb')||{}).textContent;o.chk0=checkGet(todayStr(),'R2');V.querySelector('.tr2c').click();o.chk1=checkGet(todayStr(),'R2');o.still=!!V.querySelector('.rtnb');o.ov=document.documentElement.scrollWidth-innerWidth;const k=V.querySelector('.tr2c').getBoundingClientRect();o.k=[k.width,k.height];return o;});
  ok(T+'E1 글 없는 루틴은 그대로',R.plain.length===1&&R.n===1&&R.box0===0,R);ok(T+'E2 이름 누르면 펼침 · 체크 안 됨 · 체크는 한 번',R.box1==='가짜 동작 하나\n가짜 <둘>'&&!R.chk0&&R.chk1&&R.still,R);ok(T+'E3 안 넘침'+(W<600?' · 44px':''),R.ov<=0&&(W>600||(R.k[0]>=43.5&&R.k[1]>=43.5)),R);await shot('rt');
  R=await p.evaluate(()=>{routineModal('r2');rt_note.value='바꾼 글';saveRoutine('r2');const a=DB.health.rtNotes.r2;routineModal('r2');rt_note.value='';saveRoutine('r2');return [a,'r2' in DB.health.rtNotes];});ok(T+'E4 창에서 고치고 비우면 없어진다',R[0]==='바꾼 글'&&R[1]===false,R);
  /* 사주 */
  await p.evaluate(()=>{DB.saju={birth:{solar:'1990-01-01',lunar:'1989-12-05',gender:'M'},natal:{year:'丙寅',month:'癸巳',day:'甲寅',hour:'乙亥'},ilgan:'甲',gongmang:['子','丑'],gyeok:'가짜격',daeun:{startAge:9,dir:'순행',list:[[9,'甲午'],[19,'乙未'],[29,'丙申'],[39,'丁酉']]},readings:{'day:2027-01-06':{text:'1/6 — 「가짜 그날 제목」\n본문',savedAt:'x'}}};
   const A=[{area:'재물',claim:'가짜 주장',falsify:'가짜 조건',confidence:'중'},{area:'관계',claim:'가짜 관계',falsify:'가짜 조건 둘',confidence:'하'}];
   SJ.fc=[{id:'y',period_type:'year',target_start:'2027-01-01',target_end:'2027-12-31',version:3,author:'consensus',status:'locked',timing:'prior',content:'가짜 전문',structured:{areas:A,sign:{decision:'이의',reason:'가짜 사유 — 관계 문장이 강하다'}}},
    {id:'w',period_type:'week',target_start:'2027-01-04',target_end:'2027-01-10',version:1,author:'claude',status:'locked',timing:'prior',content:'가짜 주간 전문',structured:{areas:A}}];SJ.ev={};SJ.notes=[];gotoTab('daily');});
  R=await p.evaluate(()=>{const o={td:(document.querySelector('#v-daily .tdx[onclick*=saju]')||{}).innerText};delete DB.saju.readings['day:2027-01-06'];renderDaily();o.td2=(document.querySelector('#v-daily .tdx[onclick*=saju]')||{}).innerText;DB.saju.readings['day:2027-01-06']={text:'1/6 — 「가짜 그날 제목」\n본문'};
   SJ.loading=true;gotoTab('saju');sjSetSub('time');o.t=document.getElementById('v-saju').innerText;o.ov=document.documentElement.scrollWidth-innerWidth;sjSetSub('fc');sjPick('2027');const B=document.querySelector('.sjpane[data-p=fc]');o.y=B.innerText;o.obj=[...B.querySelectorAll('.sjcl>div')].map(x=>/이의 있음/.test(x.innerText));sjPick('2027-01');document.querySelectorAll('.sjwk').forEach(x=>x.open=true);o.w=(document.querySelector('.sjweek')||{}).innerText;o.ov2=document.documentElement.scrollWidth-innerWidth;return o;});
  ok(T+'F1 오늘 카드에 일진과 그날 제목 · 없으면 걸린 이름만',/가짜 그날 제목/.test(R.td)&&!/가짜/.test(R.td2)&&/일진/.test(R.td2),[R.td,R.td2]);ok(T+'F2 길흉 글자 없음',!/[吉凶平]/.test(R.td+R.td2+R.t));
  ok(T+'F3 이의는 관계 밑에만',R.obj.join()==='false,true'&&/가짜 사유/.test(R.y),R.obj);ok(T+'F4 주간에 주장·틀리는 조건·확신',/가짜 주장/.test(R.w)&&/틀리는 조건/.test(R.w)&&/확신 중/.test(R.w),R.w);ok(T+'F5 옛 이름 없음 · 안 넘침',!/로버트/.test(R.t+R.y+R.w)&&/점술부장/.test(R.w)&&R.ov<=0&&R.ov2<=0,[R.ov,R.ov2]);await shot('sj');
  await p.evaluate(()=>{sjSetSub('time');});await shot('sjt');await p.evaluate(()=>{gotoTab('daily');DB.ui.dview='month';dayOpenSet(true);});await shot('mon');
  ok(T+'Z 에러 0',!errs.length,errs[0]);await c.close();}));
 await b.close();console.log((bad?'FAIL ':'OK ')+(n-bad)+'/'+n);process.exit(bad?1:0);})();
