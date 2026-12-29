/* t126 — v5.42 목표판: 속도 · 종류별 표시 · 해 넘김 · 이월 때 루틴 연결 (값은 전부 지어낸 것) */
const {chromium}=require('playwright');const file=require('path').resolve(process.argv[2]);let n=0,bad=0;
const ok=(t,c,d)=>{n++;if(!c){bad++;console.log('  ✗ '+t+(d!==undefined?'  → '+(typeof d==='string'?d:JSON.stringify(d)):''));}};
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
};const SEED=()=>{
  DB.health=DB.health||{};DB.health.weights=[{date:'2026-12-20',kg:64.2}];const Y=(o)=>Object.assign({kind:'year',parentId:null,period:'2026',due:'2026-12-31',startYM:'2026-08',source:'manual',status:'active',memo:''},o),A=(t,u)=>({type:'amount',target:t,unit:u}),B={type:'binary',target:0,unit:''};
  DB.goals=[Y({id:'a',code:'A',title:'가짜 보증금 모으기',metric:A(4000000,'원'),baseline:0,progress:1200000,at:'2026-12-20'}),Y({id:'b',code:'B',title:'가짜 체중 줄이기',metric:A(65,'kg'),baseline:70,source:'weight'}),
    Y({id:'c',code:'C',title:'가짜 시험',due:'2026-12-06',metric:A(100,'%'),baseline:0,progress:40}),Y({id:'d',code:'D',title:'가짜 소설 한 질',metric:B}),Y({id:'e',code:'E',title:'가짜 생활 다듬기',metric:B}),
    {id:'e8',code:'E.8',kind:'milestone',parentId:'e',period:'2026-08',title:'가짜 기상 굳히기',metric:B,manual:true,status:'active'}];
  DB.routines=[['r1','E1','가짜 아침약','e'],['r2','E.8a','가짜 기상','e8'],['r3','D1','가짜 쓰기','d'],['r4','B1','가짜 걷기','b']].map((x,i)=>({id:x[0],code:x[1],title:x[2],goalId:x[3],freq:'daily',days:[0,1,2,3,4,5,6],start:'2026-08-01',end:'',order:i+1,status:'active'}));
  DB.checks={'2026-12-28':{done:['E1','B1'],due:['E1','E.8a','D1','B1'],miss:{}},'2026-12-27':{done:['E1'],due:['E1','E.8a','D1','B1'],miss:{}}};
  DB.meta=DB.meta||{};DB.meta.seq=Object.assign({},DB.meta.seq,{year:5});DB.ui.goalTab=null;DB.ui.goalYear=null;window.confirm=()=>true;gotoTab('goal');};
const NEXT=()=>{const Y=(o)=>Object.assign({kind:'year',parentId:null,period:'2027',due:'2027-12-31',startYM:'2027-01',source:'manual',status:'active',memo:''},o),A=(t,u)=>({type:'amount',target:t,unit:u}),B={type:'binary',target:0,unit:''};
  DB.goals=DB.goals.filter(g=>g.period<'2027').concat([Y({id:'n1',code:'F',title:'가짜 자격시험 합격',due:'2027-10-02',metric:A(100,'%'),baseline:0,progress:20,nomile:true}),Y({id:'n2',code:'G',title:'가짜 체중 지키기',metric:A(65,'kg'),source:'weight',keep:true}),
    Y({id:'n3',code:'H',title:'가짜 게임 만들기',startYM:'2027-10',metric:B}),Y({id:'n4',code:'I',title:'가짜 연재 100화',startYM:'2027-10',metric:A(100,'화'),baseline:0,progress:0}),Y({id:'n5',code:'J',title:'가짜 여행',metric:B,cond:true}),Y({id:'n6',code:'K',title:'가짜 빚 줄이기',metric:A(0,'원'),baseline:9000000,progress:7600000,nomile:true})]);
  DB.goals.filter(g=>g.period==='2026'&&g.kind==='year').forEach(g=>{if(!g.closed)g.closed={v:'miss',at:'2027-01-01',value:0,pct:0};});DB.routines.forEach((r,i)=>r.goalId=['n2','n1','n1','n2'][i]);renderGoal();};
const OUT=process.argv[3];
(async()=>{const b=await chromium.launch();
 for(const [W,H] of [[1440,900],[375,800]]){const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600});await c.clock.setFixedTime(new Date('2026-12-29T10:00:00+09:00'));await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
  const at=async d=>{await c.clock.setFixedTime(new Date(d+'T10:00:00+09:00'));await p.evaluate(()=>renderGoal());},shot=async n=>{if(OUT){await p.waitForTimeout(150);await p.screenshot({path:OUT+'/'+n+'_'+W+'.png',fullPage:W<600});}};
  const wide=async n=>ok(W+' 넘침 없음 '+n,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const card=id=>p.evaluate(i=>{const e=document.querySelector('.gcard[data-gid="'+i+'"]');return e?e.textContent:'';},id),pace=id=>p.evaluate(i=>goalPace(goalById(i)),id);
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1200);await p.evaluate(SEED);await p.waitForTimeout(200);
  ok(W+' A1 연말: 해 넘김 띠에 2026 목표 다섯 · 끝난 달에 붙은 루틴 하나',await p.evaluate(()=>document.querySelectorAll('.groll .ghost').length===10&&document.querySelectorAll('.groll select').length===1));
  const pa=await pace('a'),px=await pace('c');ok(W+' A2 기대선: 8/1~12/31 가운데 12/29 = 99%, 30% 왔으니 크게 밀림 69%',pa.exp===99&&pa.k==='big'&&/69/.test(pa.l),pa);ok(W+' A3 마감이 지난 목표',px.k==='late',px);
  ok(W+' A4 완료형은 0%가 아니라 단계 · 루틴 날수로',/0 \/ 1 단계/.test(await card('e'))&&/밀린 단계 1/.test(await card('e'))&&!/0%/.test(await card('d'))&&/단계 없음/.test(await card('d'))&&/최근 4주 2회/.test(await card('e'))&&/루틴 쉬는 중/.test(await card('e')),await card('e'));
  ok(W+' A5 「N월 눈금」이 화면에 없다 · 이달 몫은 숫자로',await p.evaluate(()=>{document.querySelector('.gcard[data-gid="a"] [data-gopen]').click();const x=document.querySelector('#v-goal').textContent;return !/\d월 눈금/.test(x)&&/100%까지 모으기 \(지금 30%\)/.test(x)&&/12월까지 400만원/.test(x);}),await card('a'));
  ok(W+' A6 맨 위가 이번 달 할 것, 그다음 밀린 목표, 그다음 카드 · 금액은 카드 겉에 없다',await p.evaluate(()=>{toggleGoalOpen('a');const y=s=>document.querySelector('#v-goal '+s).getBoundingClientRect().top,r=y('.gmon')<y('.gsum')&&y('.gsum')<y('.gboard')&&!/만원/.test(document.querySelector('.gcard[data-gid="a"]').textContent)&&document.querySelectorAll('.gsum button').length>=3;toggleGoalOpen('a');return r;}));
  await wide('연말');await p.evaluate(()=>toggleGoalOpen('a'));await shot('a_dec');
  await p.evaluate(()=>goalClose('b','carry'));
  ok(W+' B1 이월: 새 코드 · 루틴이 따라가고 루틴 코드는 그대로 · 이룬 줄이기는 지키기로',await p.evaluate(()=>{const n=DB.goals.find(g=>g.fromGoal==='b'),r=routineById('r4');return n&&n.code==='F'&&n.period==='2027'&&n.keep===true&&r.goalId===n.id&&r.code==='B1'&&goalById('b').closed.v==='carry';}));
  await p.evaluate(()=>goalFold('d'));await p.fill('#g_note','가짜 회고');await p.click('.modal .btn, #modal .btn');
  ok(W+' B2 미완: 회고가 카드에 남고 붙어 있던 루틴을 다시 묻는다',/가짜 회고/.test(await card('d'))&&await p.evaluate(()=>rtLoose().map(r=>r.id).join()==='r2,r3'));
  await p.selectOption('.groll select[aria-label="가짜 쓰기 연결"]',{index:1});ok(W+' B3 고르면 붙는다',await p.evaluate(()=>!rtLoose().some(r=>r.id==='r3')&&!!goalById(routineById('r3').goalId)));
  await p.selectOption('.groll select[aria-label="가짜 기상 연결"]','-end');ok(W+' B4 오늘까지만',await p.evaluate(()=>routineById('r2').end===todayStr()&&!rtLoose().length));
  await p.click('.goaltab .sg[data-seg="yr"]');const cal=()=>p.evaluate(()=>[...document.querySelectorAll('.gyc tbody tr')].map(r=>[r.querySelector('th').firstChild.textContent].concat([...r.querySelectorAll('td')].map(c=>c.textContent+'/'+c.className))));
  const k1=await cal(),R=(k,n)=>k.find(r=>r[0]===n);ok(W+' Y1 연간 달력 2026: 이 달은 값과 색 · 기록 없는 달은 빈칸 · 지난 단계는 못 함 · 마감 깃발',/30%/.test(R(k1,'가짜 보증금 모으기')[12])&&/j-big/.test(R(k1,'가짜 보증금 모으기')[12])&&R(k1,'가짜 보증금 모으기').slice(1,12).every(x=>x==='/')&&/64.2kg/.test(R(k1,'가짜 체중 줄이기')[12])&&/못 함\/j-behind/.test(R(k1,'가짜 생활 다듬기')[8])&&/⚑/.test(R(k1,'가짜 시험')[12]),k1);
  await p.click('.gyc td.now button');ok(W+' Y2 칸을 누르면 그 달 세부 · 닫을 때 적은 한 줄도 보인다',await p.evaluate(()=>/12월/.test(document.querySelector('.gyd').textContent)&&/가짜 회고/.test(document.querySelector('#v-goal').textContent)));await wide('달력');await shot('y_dec');await p.click('.goaltab .sg[data-seg="board"]');
  await at('2027-01-01');await p.evaluate(()=>{DB.goals=DB.goals.filter(g=>g.period<'2027');renderGoal();});
  ok(W+' C1 1월 1일: 새해가 비어도 띠와 「목표를 하나 정한다」',await p.evaluate(()=>!!document.querySelector('.groll')&&!!document.querySelector('.gempty .btn')&&goalYear()==='2027'));await shot('b_jan1');
  await p.evaluate(NEXT);await at('2027-01-05');const o=await p.evaluate(()=>['n1','n2','n3','n4','n5','n6'].map(i=>goalPace(goalById(i)).k).join());
  ok(W+' C2 여섯 종류: 앞섬 · 지키기 · 대기 둘 · 조건부 · 줄이기',o==='ahead,on,wait,wait,cond,on',o);ok(W+' C3 다 정리되면 띠가 사라진다',await p.evaluate(()=>!document.querySelector('.groll')));await wide('새해');await shot('c_jan');
  /* K — 취소 */
  const keep=await p.evaluate(()=>JSON.stringify(goalById('n5'))),nb=await p.evaluate(()=>DB.goals.length);
  await p.evaluate(()=>goalFold('n5','drop'));await p.fill('#g_note','가짜 까닭');await p.click('.modal .btn, #modal .btn');
  ok(W+' K1 취소: 지우지 않고 목표판에서만 빠진다 · 맨 아래 접힌 줄에 남는다',await p.evaluate(n=>{const g=goalById('n5');return DB.goals.length===n&&g.closed.v==='drop'&&g.closed.note==='가짜 까닭'&&g.status==='dropped'&&!document.querySelector('.gcard[data-gid="n5"],.gwait [data-gid="n5"]')&&/취소한 목표 1개/.test(document.querySelector('.gdrop').textContent)&&!/undefined/.test(document.querySelector('#v-goal').textContent);},nb));
  await p.click('.gdrop summary');await wide('취소');await shot('k_drop');
  await p.click('.goaltab .sg[data-seg="yr"]');ok(W+' K2 연간 달력에는 「취소」로 남고 그 뒤 달은 빈칸',await p.evaluate(()=>{const t=goalById('n5').title,r=[...document.querySelectorAll('.gyc tbody tr')].find(x=>x.querySelector('th').firstChild.textContent===t);return r&&/취소/.test(r.querySelector('th').textContent)&&[...r.querySelectorAll('td')].every(c=>!c.textContent)&&/가짜 까닭/.test(document.querySelector('#v-goal').textContent);}));
  await p.click('.goaltab .sg[data-seg="board"]');await p.evaluate(()=>goalReopen('n5'));ok(W+' K3 되돌리면 그대로 돌아온다',await p.evaluate(k=>{const a=JSON.parse(k),b=goalById('n5');return !b.closed&&b.status===a.status&&b.title===a.title&&!document.querySelector('.gdrop')&&!!document.querySelector('[data-gid="n5"]');},keep));
  await at('2027-07-01');const m=await pace('n1'),w=await pace('n4');ok(W+' C4 7월: 시험은 크게 밀림, 10월 시작은 대기 줄에 D-n · 체중은 30일 넘게 안 재서 값 오래됨',m.k==='big'&&w.k==='wait'&&/D-92/.test(w.l)&&(await pace('n2')).k==='old'&&await p.evaluate(()=>document.querySelectorAll('.gwait [data-gid]').length===2&&!document.querySelector('.gcard[data-gid="n4"]')),[m,w]);
  await p.click('.goaltab .sg[data-seg="yr"]');const k2=await cal();ok(W+' Y3 연간 달력 2027: 10월에 「시작」 · 그 앞은 빈칸 · 시험은 10월 깃발',/시작\/j-fut/.test(R(k2,'가짜 게임 만들기')[10])&&R(k2,'가짜 게임 만들기').slice(1,10).every(x=>x[0]==='/')&&/⚑/.test(R(k2,'가짜 자격시험 합격')[10])&&!k2.some(r=>r.slice(1).some(x=>/^0%/.test(x))),k2);await shot('y_jul');await p.click('.goaltab .sg[data-seg="board"]');
  const J=await p.evaluate(()=>[[60,50],[61,50],[75,50],[76,50],[50,61]].map(x=>goalJudge(x[1],x[0])).join());ok(W+' C4b 경계: 10%p 넘게 뒤 = 밀림 · 25%p 넘게 뒤 = 크게 밀림',J==='on,behind,behind,big,ahead',J);
  await p.evaluate(()=>{DB.health.weights.push({date:'2027-06-30',kg:66});});const g1=(await pace('n2')).k;await p.evaluate(()=>{['2027-06-23','2027-06-16'].forEach(d=>DB.health.weights.push({date:d,kg:66}));renderGoal();});ok(W+' C5 지키기: 4주 중 1주 밖은 괜찮고 3주 밖이면 밀림 · 급한 카드가 앞',g1==='on'&&(await pace('n2')).k==='behind'&&/선 밖/.test(await card('n2'))&&await p.evaluate(()=>['n1','n2'].includes(document.querySelector('.gcard').dataset.gid)));await shot('d_jul');
  await at('2027-11-01');await p.evaluate(()=>{goalQuick('n4');});await p.fill('#g_now','45');await p.click('.modal .btn, #modal .btn');ok(W+' D1 값 적기 한 번 · 속도가 바뀐다',(await pace('n4')).k==='ahead'&&/45화/.test(await card('n4'))&&/11\/01에 적음/.test(await card('n4')),await card('n4'));
  await p.click('.goaltab .sg[data-seg="rt"]');ok(W+' D2 루틴 설계는 하위 탭',await p.evaluate(()=>!!document.querySelector('#v-goal .rtm')&&!document.querySelector('.gcard')));await wide('루틴');ok(W+' D3 9월이면 준비 칩과 첫 단계 칸',await (async()=>{await at('2027-09-10');await p.click('.goaltab .sg[data-seg="board"]');return p.evaluate(()=>/준비/.test(document.querySelector('.gwait').textContent)&&/첫 단계 적기/.test(document.querySelector('.gwait').textContent));})());
  const z=await p.evaluate(()=>{let s=99,h=99;document.querySelectorAll('.gboard *').forEach(e=>{if(e.offsetParent&&[...e.childNodes].some(k=>k.nodeType===3&&k.textContent.trim()))s=Math.min(s,parseFloat(getComputedStyle(e).fontSize));});document.querySelectorAll('.gboard button').forEach(e=>h=Math.min(h,e.getBoundingClientRect().height));return {s,h};});
  ok(W+' E 글자 12 이상 · 폰은 누르는 곳 44 이상',z.s>=12&&(W>600||z.h>=44),z);ok(W+' Z 오류 없음',!errs.length,errs);await c.close();}
 await b.close();console.log('t126 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
