/* t131 — v5.46 결제 알림 「확인 대기」 (가맹점·금액·문장 전부 지어낸 것) */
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
  function q(name){if(name==='pay_inbox')return pq();const st={inKeys:null};const o={select(){return o},eq(){return o},order(){return o},limit(){return o},is(){return o},lte(){return o},gte(){return o},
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
 await Promise.all([[1440,900],[375,800]].map(async([W,H])=>{const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600,timezoneId:'Asia/Seoul'});await c.clock.setFixedTime(new Date('2027-01-06T18:00:00+09:00'));await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[],said=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{said.push(d.message());d.accept();});
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1200);
  const go=()=>p.evaluate(async()=>{PAY.undo=null;PAY.all=true;payLoad(true);await new Promise(r=>setTimeout(r,60));if(PAY.q)closeModal();}),T=()=>p.evaluate(()=>JSON.parse(JSON.stringify(DB.transactions))),P=id=>p.evaluate(i=>__P.find(r=>r.id===i),id);
  const row=m=>p.locator('#payBox .pbr',{has:p.locator('summary',{hasText:m})}),say=m=>row(m).locator('.pbs').textContent(),hit=async(m,t)=>{await row(m).getByRole('button',{name:t,exact:true}).click();await p.waitForTimeout(80);};
  await p.evaluate(()=>{DB.cards.push({id:'c9',name:'가짜체크',type:'check',acct:'m'});DB.accounts.push({id:'m2',name:'가짜둘째통장',group:'현금성',mode:'auto',opening:{date:'2026-12-01',amount:0},hist:[]});[['카페',1],['생활용품'],['비즈니스'],['교통비']].forEach(([x,f])=>{if(!DB.categories.some(c=>c.name===x))DB.categories.push({id:x,name:x,type:'expense',isFood:!!f});});
   DB.payRules={shops:[{t:'콩다방',cat:'카페'},{t:'만물상',cat:'생활용품',ask:true},{t:'가짜구독',cat:'비즈니스',scope:'business'},{t:'가짜전자',cat:'생활용품'}],cards:[{t:'가짜신용앱',to:'가짜카드'},{t:'가짜체크앱',to:'가짜체크'}]};DB.ui.month='2027-01';selDate='2027-01-06';
   DB.transactions=[{id:'old1',type:'expense',scope:'personal',date:'2027-01-05',amt:4400,cat:'카페',method:'가짜체크',card:false},{id:'old2',type:'expense',scope:'personal',date:'2027-01-06',amt:7700,cat:'식비',method:'가짜카드',card:true},{id:'old3',type:'expense',scope:'personal',date:'2027-01-04',amt:3300,cat:'카페',method:'가짜체크',card:false}];gotoTab('cal');});
  await p.waitForTimeout(150);ok(W+' A0 알림이 없으면 칸도 없다',(await p.innerHTML('#payBox'))==='');
  await p.evaluate(()=>{let i=0;const a=(at,kind,m,amt,o)=>__P.push(Object.assign({id:++i,phone_at:new Date('2027-01-06T'+at+':00+09:00').toISOString(),app:'com.fake',raw_title:'가짜체크앱',raw_text:m+' '+amt+'원',amount:amt,currency:'KRW',kind,merchant:m,method:null,inst:null,status:'대기',tx_id:null,pair_id:null,grp:null},o||{}));
   a('09:10','승인','콩다방 하나점',5500);a('10:00','승인','만물상',8800);a('10:20','승인','가짜전자',300000,{raw_title:'가짜신용앱',raw_text:'3개월',inst:3});a('10:30','승인','가짜구독',22000,{raw_title:'가짜신용앱'});a('11:00','승인','이미적음',4400);a('11:10','승인','수단다름',7700);a('11:20','승인','취소원본',6600);a('11:30','취소','취소원본 취소',6600,{pair_id:7});
   a('12:00','승인','짝카드',9900);a('12:03','출금','짝은행',9900);a('12:30','납부','가짜대금',500000);a('12:40','이동','가짜충전',30000);a('13:00','입금','가짜입금',120000);a('13:10','승인','FAKE STORE',12.5,{currency:'USD'});a('13:20','취소','짝없음',100);a('13:30','승인','<b>태그</b>',1000);
   a('08:00','승인','반영된것',3300,{status:'반영',tx_id:'old3'});a('08:10','승인','사라진것',3333,{status:'반영',tx_id:'gone'});a('08:20','취소','반영된것 취소',3300,{pair_id:17});});
  await go();ok(W+' A1 대기 건수',/확인 대기 18건/.test(await p.textContent('.pbx header')),await p.textContent('.pbx header'));if(OUT){await p.evaluate(()=>{PAY.all=false;payPaint();});await p.screenshot({path:OUT+'/pay_'+W+'.png',fullPage:W<600});await p.evaluate(()=>{PAY.all=true;payPaint();});}
  ok(W+' A2 규칙이 있으면 추정',/추정 카페 · 가짜체크/.test(await say('콩다방')),await say('콩다방'));ok(W+' A3 늘 묻는 가게는 바로 반영이 없다',!(await row('만물상').getByRole('button',{name:'반영',exact:true}).count()));ok(W+' A4 태그는 글자로',await p.evaluate(()=>!document.querySelector('.pbx summary b')));
  const base=(await T()).length;await hit('콩다방','반영');let L=await T(),t=L[L.length-1];ok(W+' B1 반영 = 손으로 적은 것과 같은 모양',L.length===base+1&&t.amt===5500&&t.cat==='카페'&&t.method==='가짜체크'&&t.card===false&&!('credit' in t)&&t.date==='2027-01-06'&&t.memo==='콩다방 하나점'&&t.acct===undefined,t);
  let x=await P(1);ok(W+' B2 알림에 거래 id 가 남고 줄이 사라진다',x.status==='반영'&&x.tx_id===t.id&&!(await row('콩다방').count()),x);await go();ok(W+' B3 다시 읽어도 안 나온다',!(await row('콩다방').count()));
  await hit('가짜전자','반영');L=await T();t=L[L.length-1];ok(W+' B4 할부는 한 건 · 개월 수',L.length===base+2&&t.amt===300000&&t.inst===3&&t.instDone===0&&t.card===true&&t.method==='가짜카드',t);
  await hit('가짜구독','반영');L=await T();t=L[L.length-1];ok(W+' B5 사업 분류',t.scope==='business'&&t.cat==='비즈니스'&&t.card===true&&t.memo==='가짜구독',t);
  await hit('만물상','고쳐서 반영');ok(W+' B6 고쳐서 반영은 채운 채 연다',await p.evaluate(()=>fAmt.value==='8,800'&&fCat.value==='생활용품'&&fDate.value==='2027-01-06'&&fMethod.value==='가짜체크'&&fNote.value==='만물상'));await p.evaluate(()=>closeModal());ok(W+' B7 닫으면 그대로 대기',(await P(2)).status==='대기');
  await p.evaluate(()=>{txnModal(null);fAmt.value='1,234';saveTxn(null);});ok(W+' B8 닫은 뒤 손으로 적은 거래에 알림이 붙지 않는다',(await P(2)).status==='대기');
  const m0=(await T()).length;ok(W+' C1 이미 적은 거래',/이미 적은 거래 · 1\/5 카페/.test(await say('이미적음')),await say('이미적음'));await hit('이미적음','그 거래에 붙이기');ok(W+' C2 붙이면 거래가 늘지 않는다',(await T()).length===m0&&(await P(5)).tx_id==='old1');
  ok(W+' C3 수단만 다르면 겹침 의심',/겹침 의심.*가짜카드/.test(await say('수단다름')));ok(W+' C4 카드와 은행이 같이 오면 은행은 무시 권유',/같은 결제/.test(await say('짝은행')));
  await hit('취소원본 취소','둘 다 무시');ok(W+' C5 취소는 원 결제와 같이 무시',(await P(7)).status==='무시'&&(await P(8)).status==='무시');await p.locator('.pbu button').click();await p.waitForTimeout(80);ok(W+' C6 되돌리기',(await P(7)).status==='대기'&&(await P(8)).status==='대기'&&(await row('취소원본').count())===2);
  ok(W+' C7 반영된 결제의 취소는 원 거래를 보인다',/원 거래가 가계부에 있다/.test(await say('반영된것 취소')));ok(W+' C8 짝 없는 취소 · 납부는 반영 단추가 없다',!(await row('짝없음').getByText('반영').count())&&!(await row('가짜대금').getByRole('button',{name:/반영/}).count()));
  ok(W+' C9 거래를 지우면 다시 나온다',/가계부에 없다/.test(await say('사라진것')));
  await hit('가짜입금','고쳐서 반영');ok(W+' D1 입금은 수입',await p.evaluate(()=>modal._type==='income'&&fAmt.value==='120,000'));await p.evaluate(()=>closeModal());await hit('가짜충전','고쳐서 반영');ok(W+' D2 이동은 이체',await p.evaluate(()=>modal._type==='transfer'));await p.evaluate(()=>{fFrom.value='m';fTo.value='m2';saveTxn(null);});await p.waitForTimeout(80);x=await P(12);t=(await T()).pop();ok(W+' D3 이체도 이어진다',t.type==='transfer'&&x.tx_id===t.id,[t,x]);
  /* v5.60 선불 지갑 충전 */
  {const w0=await p.evaluate(()=>{DB.accounts.push({id:'w',name:'가짜지갑',group:'현금성',mode:'auto',fundedBy:'m',opening:{date:'2026-12-01',amount:0},hist:[]});DB.cards.push({id:'cw',name:'가짜지갑(이체)',type:'check',acct:'w'});
    const a=(id,at,kind,m,amt)=>__P.push({id,phone_at:new Date('2027-01-06T'+at+':00+09:00').toISOString(),app:'com.fake.bank',raw_title:'가짜은행 알림',raw_text:'[출금] '+m+' '+amt.toLocaleString()+'원 1-2***계좌',amount:amt,currency:'KRW',kind,merchant:'1-2***계좌',method:null,inst:null,status:'대기',tx_id:null,pair_id:null,grp:null});a(901,'14:00','이동','가짜지갑충전',20000);a(902,'14:01','승인','지갑커피',1900);a(903,'14:05','이동','딴지갑충전',21000);return DB.transactions.length;});
   await go();const s1=await say('가짜지갑충전');await hit('가짜지갑충전','반영');await p.waitForTimeout(80);let L=await T(),t=L[L.length-1];ok(W+' G1 충전은 한 번에 이체로',/가짜지갑 충전 · 지출이 아니다/.test(s1)&&L.length===w0+1&&t.type==='transfer'&&t.from==='m'&&t.to==='w'&&t.amt===20000&&t.memo==='가짜지갑 충전'&&(await P(901)).tx_id===t.id,[s1,t]);
   await p.evaluate(()=>{payOpen(902);selOpt(fCat,'카페');selOpt(fMethod,'가짜지갑(이체)');walletSync();saveTxn(null);});await p.waitForTimeout(80);L=await T();t=L[L.length-1];ok(W+' G2 뒤의 결제는 그 잔액에서 — 충전을 또 만들지 않는다',L.length===w0+2&&t.type==='expense'&&t.amt===1900&&!t.linkId&&(await p.evaluate(()=>acctBalAt(acctById('w'),'2027-01-06')))===18100,t);
   ok(W+' G3 모르는 지갑은 계좌를 고르게 한다',/내 계좌끼리/.test(await say('딴지갑충전'))&&!(await row('딴지갑충전').getByRole('button',{name:'반영',exact:true}).count()));
   await p.evaluate(()=>{__P.push(Object.assign({},__P.find(r=>r.id===901),{id:904,status:'대기',tx_id:null}));DB.transactions.push({id:'auto1',type:'transfer',from:'m',to:'w',amt:20000,date:'2027-01-06',linkId:'z',cat:'이체'},{id:'oth',type:'transfer',from:'m',to:'m2',amt:21000,date:'2027-01-06',cat:'이체'});});await go();const s4=await say('가짜지갑충전');ok(W+' G4 결제 때 저절로 만든 충전이 있으면 붙인다',/이미 적은|겹침 의심/.test(s4),s4);await hit('가짜지갑충전','그 거래에 붙이기');ok(W+' G5 붙이면 늘지 않는다',(await P(904)).tx_id==='auto1'&&(await T()).length===w0+4);
   await p.evaluate(()=>{for(const i of [901,902,903,904])__P.splice(__P.findIndex(r=>r.id===i),1);DB.transactions=DB.transactions.filter(t=>!['auto1','oth'].includes(t.id)&&t.to!=='w'&&t.method!=='가짜지갑(이체)');DB.accounts=DB.accounts.filter(a=>a.id!=='w');DB.cards=DB.cards.filter(a=>a.id!=='cw');});await go();}
  await hit('FAKE STORE','고쳐서 반영');ok(W+' D4 외화는 금액을 비우고 메모에 적는다',await p.evaluate(()=>fAmt.value===''&&/USD 12\.5/.test(fMemo.value)));await p.evaluate(()=>closeModal());
  await p.evaluate(()=>{window.__FAIL=1;});said.length=0;await hit('짝없음','무시');await p.waitForTimeout(120);await p.evaluate(()=>{window.__FAIL=0;});ok(W+' D5 서버가 거절하면 알리고 되살린다',/저장하지 못했다/.test(said.join())&&(await row('짝없음').count())===1,said);
  await p.evaluate(()=>{DB.payRules.cards.push({t:'가짜사업앱',to:'가짜체크',scope:'business'});let i=100;const a=(at,app,ttl,m,amt,o)=>__P.push(Object.assign({id:++i,phone_at:new Date('2027-01-06T'+at+':00+09:00').toISOString(),app,raw_title:ttl,raw_text:m,amount:amt,currency:'KRW',kind:'승인',merchant:m,method:null,inst:null,status:'대기',tx_id:null,pair_id:null,grp:null},o||{}));
   a('14:00','가짜페이','가짜간편','콩다방 페이쪽',4100);a('14:01','가짜카드앱','가짜신용앱','콩다방 카드쪽',4100);a('14:30','가짜카드앱','가짜신용앱','콩다방 두번1',2100);a('14:32','가짜카드앱','가짜신용앱','콩다방 두번2',2100);a('15:00','가짜페이','가짜간편','멀리1',3100);a('15:20','가짜카드앱','가짜신용앱','멀리2',3100);a('16:00','가짜사업앱','가짜사업앱','콩다방 사업',5100);});await go();
  ok(W+' F1 카드 + 간편결제는 카드 한 줄만 보인다',!(await row('콩다방 페이쪽').count())&&(await row('콩다방 카드쪽').count())===1);
  await hit('콩다방 카드쪽','반영');ok(W+' F2 반영하면 묶인 알림도 닫힌다',!(await row('콩다방 페이쪽').count())&&(await P(101)).status==='무시',await P(101));
  ok(W+' F3 같은 앱 두 건 · 10분 넘은 두 건은 묶지 않는다',!/같은 결제/.test((await say('두번1'))+(await say('두번2'))+(await say('멀리1'))+(await say('멀리2'))));
  await hit('콩다방 사업','반영');t=(await T()).pop();ok(W+' F4 사업자 카드는 사업 지출',t.scope==='business'&&t.cat==='카페'&&t.amt===5100,t);
  /* H — 페이 앱 + 은행 출금 */
  await p.evaluate(()=>{let i=150;const a=(at,app,kind,m,amt,o)=>__P.push(Object.assign({id:++i,phone_at:new Date('2027-01-06T'+at+'+09:00').toISOString(),app,raw_title:amt+'원',raw_text:m,amount:amt,currency:'KRW',kind,merchant:m,method:null,inst:null,status:'대기',tx_id:null,pair_id:null,grp:null},o||{}));
   a('16:10:01','가짜토크','승인','가짜간식',2222,{raw_text:'가짜페이 · 가짜은행 · 가짜간식 · 포인트 30원 사용'});a('16:10:03','가짜은행앱','출금','가짜토크페이',2222);a('16:11:20','가짜은행앱','출금','따로 보낸 돈',2222);});await go();
  ok(W+' H1 페이 + 은행 출금은 한 줄',(await row('가짜간식').count())===1&&!(await row('가짜토크페이').count()));ok(W+' H2 같은 금액을 또 쓴 것은 남는다',(await row('따로 보낸 돈').count())===1);
  ok(W+' H3 통장 연결 페이는 이체로 추정',/이체/.test(await say('가짜간식')),await say('가짜간식'));await hit('가짜간식','무시');ok(W+' H4 무시하면 같이 닫힌다',(await P(152)).status==='무시'&&(await P(153)).status==='대기');
  await p.locator('.pbu button').click();await p.waitForTimeout(80);ok(W+' H5 되돌려도 한 줄',(await P(152)).status==='대기'&&!(await row('가짜토크페이').count())&&(await row('가짜간식').count())===1);
  await p.evaluate(()=>{const r=__P.find(x=>x.id===151);r.status='반영';r.tx_id=DB.transactions[0].id;});await go();ok(W+' H6 반영한 뒤 늦게 온 겹침은 조용히 닫힌다',(await P(152)).status==='무시'&&(await P(153)).status==='대기',await P(152));
  /* G — 한 건씩 */
  await p.waitForTimeout(400);await p.evaluate(()=>{if(PAY.q)closeModal();__P.length=0;PAY.hold={};PAY.undo=null;let i=200;const a=(at,m,amt,o)=>__P.push(Object.assign({id:++i,phone_at:new Date('2027-01-06T'+at+':00+09:00').toISOString(),app:'가짜체크앱',raw_title:'가짜체크앱',raw_text:m,amount:amt,currency:'KRW',kind:'승인',merchant:m,method:null,inst:null,status:'대기',tx_id:null,pair_id:null,grp:null},o||{}));
   a('07:00','콩다방 아침',6100);a('07:30','처음 보는 곳',6200);a('07:40','무시할 곳',6300);a('07:50','가짜모르는수단',6400,{app:'딴앱',raw_title:'딴앱'});a('07:55','외화점',9.5,{currency:'USD'});});
  const box=()=>p.evaluate(()=>{const b=document.getElementById('payStepBox');return b&&ov.classList.contains('on')?b.textContent:'';}),pop=()=>p.evaluate(async()=>{PAY.want=true;payLoad(true);await new Promise(r=>setTimeout(r,60));}),bt=async t=>{await p.locator('#payStepBox').getByRole('button',{name:t,exact:true}).click();await p.waitForTimeout(80);};
  await p.evaluate(()=>gotoTab('study'));await p.waitForTimeout(300);await pop();ok(W+' G1 공부 화면에는 안 끼어든다',!(await box()));
  await p.evaluate(()=>gotoTab('daily'));await p.waitForTimeout(100);await p.evaluate(()=>txnModal(null));await pop();ok(W+' G2 다른 창이 떠 있으면 안 덮는다',!(await box()));await p.evaluate(()=>closeModal());
  await p.evaluate(()=>{payWake();});await p.waitForTimeout(1800);ok(W+' G3 켜거나 돌아오면 데일리에서도 뜬다',/5건 남음/.test(await box())&&/콩다방 아침/.test(await box())&&/6,100원/.test(await box()),await box());if(OUT)await p.screenshot({path:OUT+'/step_'+W+'.png'});
  const q0=(await T()).length;await bt('점심');await p.locator('.psf').fill('가짜라떼');await bt('반영하고 다음');t=(await T()).pop();ok(W+' G4 한 번에 반영 · 끼니까지',(await T()).length===q0+1&&t.cat==='카페'&&t.amt===6100&&t.method==='가짜체크'&&t.slot==='l'&&t.food==='가짜라떼'&&(await P(201)).tx_id===t.id,t);
  ok(W+' G5 바로 다음 건',/4건 남음/.test(await box())&&/처음 보는 곳/.test(await box()));ok(W+' G6 분류를 안 고르면 못 누른다',await p.evaluate(()=>psGo.disabled));await bt('교통비');await p.evaluate(()=>payPaint());ok(W+' G7 고르던 것이 다시 그려도 남는다',await p.evaluate(()=>PAY.sel.cat==='교통비'&&!psGo.disabled));await bt('사업');await bt('반영하고 다음');t=(await T()).pop();ok(W+' G8 고른 값 그대로',t.cat==='교통비'&&t.scope==='business'&&t.method==='가짜체크'&&t.memo==='처음 보는 곳',t);
  await bt('무시');ok(W+' G9 무시하면 다음',(await P(203)).status==='무시'&&/가짜모르는수단/.test(await box()));await bt('방금 무시한 것 되돌리기');ok(W+' G10 되돌리면 다시 앞에',(await P(203)).status==='대기'&&/무시할 곳/.test(await box()));await bt('무시');
  ok(W+' G11 수단을 모르면 못 누른다',await p.evaluate(()=>psGo.disabled));await bt('교통비');await p.evaluate(()=>payPick('method','이체'));await bt('계좌 고르고 반영');ok(W+' G12 이체는 계좌를 고르는 창으로',await p.evaluate(()=>modal._pay===204&&fMethod.value==='이체'&&fCat.value==='교통비'));await p.evaluate(()=>saveTxn(null));await p.waitForTimeout(80);ok(W+' G13 저장하면 이어서 다음',(await P(204)).status==='반영'&&/외화점/.test(await box()));
  await bt('나중에');await p.evaluate(()=>gotoTab('cal'));await p.waitForTimeout(400);await pop();ok(W+' G14 나중에로 닫으면 다시 안 뜬다',!(await box())&&(await row('외화점').count())===1);
  await p.evaluate(()=>__P.push(Object.assign({},__P[0],{id:300,merchant:'새 결제',amount:7100,status:'대기',tx_id:null,phone_at:new Date('2027-01-06T17:00:00+09:00').toISOString()})));await pop();ok(W+' G15 새 결제가 오면 뜬다',/2건 남음/.test(await box()));
  await p.evaluate(()=>closeModal());await p.locator('.pbx header .btn').click();ok(W+' G16 단추로 다시 연다',/2건 남음/.test(await box()));const small=await p.evaluate(()=>Math.min(...[...document.querySelectorAll('#payStepBox button')].map(e=>e.offsetHeight)));ok(W+' G17 폰 단추 44px',W>600||small>=44,small);await bt('무시');await bt('무시');ok(W+' G18 다 하면 닫힌다',await p.evaluate(()=>!ov.classList.contains('on')&&!PAY.q));
  /* J — 폰에서 처리한 것을 PC 가 다시 묻지 않는다(12/31) */
  {const z=(id,o)=>p.evaluate(([i,o])=>__P.push(Object.assign({id:i,phone_at:new Date('2027-01-06T16:00:00+09:00').toISOString(),app:'가짜체크앱',raw_title:'가짜체크앱',raw_text:'폰',amount:5100,currency:'KRW',kind:'승인',merchant:'폰에서 넣은 곳',method:null,inst:null,status:'반영',tx_id:'ph'+i,pair_id:null,grp:null,done_at:new Date('2027-01-06T17:00:00+09:00').toISOString()},o||{})),[id,o]),old=new Date('2027-01-06T17:00:00+09:00').toISOString();
   await p.evaluate(()=>{closeModal();__P.length=0;PAY.hold={};});await p.waitForTimeout(1800);await z(401);
   /* 거래는 서버에만 있다 — 이 기기는 아직 못 받았다 */
   await p.evaluate(()=>{const r=__S.kv.transactions;__S.kv.transactions={data:r.data.concat([{id:'ph401',type:'expense',date:'2027-01-06',amt:5100,cat:'교통비',method:'가짜체크'}]),rev:r.rev+1,at:new Date().toISOString()};});
   await pop();await p.waitForTimeout(300);ok(W+' J1 거래가 늦게 와도 다시 묻지 않는다',!(await box())&&await p.evaluate(()=>DB.transactions.some(t=>t.id==='ph401')&&!payList().length),await box());
   await z(402,{done_at:await p.evaluate(()=>new Date().toISOString())});await pop();await p.waitForTimeout(200);ok(W+' J2 막 넣은 것은 거래가 올 때까지 기다린다',!(await box()));
   await z(403,{done_at:old});await pop();await p.waitForTimeout(200);ok(W+' J3 정말 없으면 알린다',/반영했던 거래가 가계부에 없다/.test(await box())&&/1건 남음/.test(await box()),await box());
   await bt('나중에');await p.waitForTimeout(1500);ok(W+' J4 「나중에」가 서버로 간다',await p.evaluate(()=>!!((__S.kv.pref.data||{}).payHold||{})[403]),await p.evaluate(()=>__S.kv.pref.data));
   await p.evaluate(()=>{PAY.hold={};});await pop();ok(W+' J5 다른 기기에서도 안 뜬다 · 목록에는 있다',!(await box())&&await p.evaluate(()=>payList().length===1));
   await z(404,{status:'대기',tx_id:null,done_at:null,merchant:'새로 온 곳'});await pop();ok(W+' J6 새 결제는 뜬다',/2건 남음/.test(await box()));await p.evaluate(()=>closeModal());}
  /* I — 늘 하던 결제는 지난번 그대로 */
  await p.evaluate(()=>{__P.length=0;PAY.hist=null;PAY.hold={};DB.ui.payHold={};PAY.undo=null;DB.categories.push({id:'간식',name:'가짜간식류',type:'expense',isFood:true});
   const X=(id,date,amt,o)=>DB.transactions.push(Object.assign({id,type:'expense',scope:'personal',date,amt,cat:'가짜간식류',method:'이체',acct:'m2',card:false,memo:''},o));
   X('h1','2026-12-20',2948.5-.5+3,{food:'가짜빵 15알',slot:'s'});X('h2','2026-12-21',4700,{food:'가짜면',slot:'l',method:'가짜체크',acct:undefined});X('h3','2026-12-22',5813,{cat:'교통비',memo:'가짜 추정 (대사)'});X('h4','2026-12-23',6911,{food:'가'});X('h5','2026-12-24',6911,{food:'나'});X('h6','2026-12-25',9000,{cat:'교통비',memo:'가짜 적요',method:'가짜체크',acct:undefined});
   let i=400;const a=(at,app,kind,m,amt,o)=>__P.push(Object.assign({id:++i,phone_at:new Date('2027-01-06T'+at+':00+09:00').toISOString(),app,raw_title:'가짜',raw_text:m,amount:amt,currency:'KRW',kind,merchant:m,method:null,inst:null,status:'대기',tx_id:null,pair_id:null,grp:null},o||{}));
   a('09:00','가짜토크','승인','가짜빵집',2951,{raw_text:'가짜페이 · 가짜은행 · 가짜빵집'});a('09:30','가짜체크앱','승인','새 면집',4700);a('09:40','가짜은행앱','출금','12-34***계좌',5813,{raw_text:'[출금] 가짜교통　 5,813원 12-34***계좌 잔액 1원'});a('09:50','가짜은행앱','출금','엇갈림',6911);a('10:00','가짜체크앱','승인','단골집',9000);
   a('08:00','가짜체크앱','승인','단골집',9000,{status:'반영',tx_id:'h6'});});await pop();
  let bx=await box();ok(W+' I1 드문 금액은 지난 기록대로 · 먹은 것까지',/12\/20 기록대로 「가짜빵 15알」/.test(bx)&&/가짜둘째통장에서/.test(bx)&&await p.evaluate(()=>document.querySelector('.psf').value==='가짜빵 15알'),bx);if(OUT)await p.screenshot({path:OUT+'/past_'+W+'.png'});
  await bt('자세히');ok(W+' I1b 자세히에도 끼니 · 계좌가 골라져 있다',await p.evaluate(()=>modal._slot==='s'&&fAcct.value==='m2'&&/간식/.test((modal.querySelector('#fSlotWrap .dchip.on')||{}).textContent||'')));await p.evaluate(()=>closeModal());await p.evaluate(()=>payStart());
  await bt('반영하고 다음');t=(await T()).pop();ok(W+' I2 한 번 눌러 그대로 들어간다',t.amt===2951&&t.cat==='가짜간식류'&&t.food==='가짜빵 15알'&&t.slot==='s'&&t.method==='이체'&&t.acct==='m2'&&(t.shop||t.memo)==='가짜빵집',t);
  bx=await box();ok(W+' I3 흔한 금액은 가게가 다르면 안 채운다',/새 면집/.test(bx)&&!/기록대로/.test(bx),bx);await bt('무시');
  bx=await box();ok(W+' I4 은행 알림의 가게 이름 · 대사 메모는 안 옮긴다',/가짜교통/.test(bx)&&/12\/22 기록대로 채웠다/.test(bx)&&!/추정 \(대사/.test(bx),bx);await bt('무시');
  bx=await box();ok(W+' I5 지난 기록끼리 다르면 안 채운다',/엇갈림/.test(bx)&&!/기록대로/.test(bx),bx);await bt('무시');
  bx=await box();ok(W+' I6 같은 가게 · 같은 금액은 적요까지',/단골집/.test(bx)&&/12\/25 기록대로 「가짜 적요」/.test(bx),bx);await bt('반영하고 다음');t=(await T()).pop();ok(W+' I7 적요가 그대로 들어간다',t.memo==='가짜 적요'&&t.cat==='교통비'&&t.method==='가짜체크',t);
  ok(W+' I8 편의점은 같은 가게 · 같은 금액이어도 안 채운다',await p.evaluate(()=>{const X=(m,g)=>payPast({merchant:m,amount:9000,currency:'KRW',kind:'승인',phone_at:new Date('2027-01-06T10:00:00+09:00').toISOString()},Object.assign({cat:'',method:''},g));
   DB.transactions.push({id:'c1',type:'expense',date:'2027-01-02',amt:9000,cat:'교통비',method:'가짜체크',shop:'지에스２５ 가짜점',food:'가'},{id:'c2',type:'expense',date:'2027-01-02',amt:9000,cat:'교통비',method:'가짜체크',shop:'가짜골목점'});
   return [X('지에스２５　가짜점'),X('CU 가짜점'),X('가짜골목점',{cat:'간식/편의점'})].every(v=>v===null)&&!!X('가짜골목점')&&!!X('단골집');}));
  await p.evaluate(()=>{__P.push(Object.assign({},{phone_at:new Date('2027-01-06T17:30:00+09:00').toISOString(),app:'가짜체크앱',raw_title:'가짜체크앱',raw_text:'끝줄',currency:'KRW',kind:'승인',method:null,inst:null,pair_id:null,grp:null},{id:301,merchant:'끝줄',amount:7200,status:'대기',tx_id:null}));});await go();
  const Q=await p.evaluate(()=>({over:document.documentElement.scrollWidth-innerWidth,h:Math.min(...[...document.querySelectorAll('.pbb button')].map(e=>e.offsetHeight))}));ok(W+' E1 넘침 없음 · 폰 단추 44px',Q.over<=0&&(W>600||Q.h>=44),Q);ok(W+' Z 오류 없음',!errs.length,errs);}));
 await b.close();console.log('t131 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
