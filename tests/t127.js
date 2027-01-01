/* t127 — v5.43 식이: 저녁 한 번 누르기 · 남은 돈 · 장보기 (값은 전부 지어낸 것) */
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
};
const OUT=process.argv[3];
(async()=>{const b=await chromium.launch();
 for(const [W,H] of [[1440,900],[375,800]]){const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600});await c.clock.setFixedTime(new Date('2027-01-06T18:00:00+09:00'));await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));let ask=0,yes=false;p.on('dialog',d=>{ask++;yes?d.accept():d.dismiss();});
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1200);
  const din=()=>p.evaluate(()=>mealCell(todayStr(),'d').a),tap=async t=>{await p.evaluate(()=>{document.querySelector('.tddn').dataset.old=1;});await p.click('.tddm:has-text("'+t+'")');
    if(!(ask&&!yes))await p.waitForFunction(()=>{const e=document.querySelector('.tddn');return e&&!e.dataset.old;});};   /* 다시 그릴 때까지 기다린다 */
  await p.evaluate(()=>{DB.meals={'2027-01-05':{d:{a:'가짜 어제',p:''},dietOk:true}};gotoTab('daily');});
  ok(W+' A1 메뉴가 없으면 저녁 칸이 없고 지금처럼 적는다',await p.evaluate(()=>!document.querySelector('.tddn')&&!!document.querySelector('#tdm_d')&&!document.querySelector('.tdfl')&&!document.querySelector('.tdsh')));
  await p.evaluate(()=>{DB.dietMenu=[{id:'m1',name:'가짜 두부덮밥',price:4000,protein:30,k:999,na:888,note:'가짜 메모',on:true},{id:'m2',name:'가짜 계란국수',price:3000,protein:20},{id:'m3',name:'가짜 숨긴 것',on:false}];
    DB.dietShop=[{id:'s1',name:'가짜 두부',qty:'2모',price:3000},{id:'s2',name:'가짜 계란',price:7000},{id:'s3',name:'가짜 한 번',once:true,got:'2026-12-30'},{id:'s4',name:'가짜 지난주 산 것',got:'2026-12-30'}];
    DB.budgets={'식비':100000,'배달':20000,'간식/편의점':30000,'카페':50000};['배달','간식/편의점','카페'].forEach(function(x){DB.categories.push({id:x,name:x,type:'expense'});});
    [['배달',15000],['배달',9000],['식비',30000],['카페',5000]].forEach(function(x,i){DB.transactions.push({id:'q'+i,type:'expense',date:'2027-01-0'+(i+2),amt:x[1],cat:x[0],method:'현금',acct:'m'});});renderDaily();});
  const A=await p.evaluate(()=>({m:[...document.querySelectorAll('.tddm')].map(e=>e.textContent),tx:document.querySelector('#tdcard').textContent,fl:[...document.querySelectorAll('.tdfl')].map(e=>e.textContent)}));
  ok(W+' A2 켜진 메뉴만 · 값과 단백질과 메모 · 칼륨과 나트륨은 안 보인다',A.m.length===3&&/4,000원 · 단백질 30g/.test(A.m[0])&&/가짜 메모/.test(A.m[0])&&A.m[2]==='다른 것'&&!/999|888|숨긴/.test(A.tx),A.m);
  ok(W+' A3 남은 돈: 식비 4만(지난달 할부 이달 몫 3만 포함) · 배달 2건 4천 넘음 · 카페는 없다',/40,000/.test(A.fl[0])&&/2건/.test(A.fl[1])&&/4,000 넘음/.test(A.fl[1])&&A.fl.length===3&&!/카페/.test(A.fl.join()),A.fl);
  if(OUT){await p.screenshot({path:OUT+'/diet_'+W+'.png',fullPage:true});}
  await tap('두부덮밥');ok(W+' B1 한 번 누르면 그날 저녁으로',await din()==='가짜 두부덮밥'&&await p.evaluate(()=>document.querySelector('.tddm.on').textContent.indexOf('두부덮밥')>0));
  await p.waitForTimeout(2600);ok(W+' B2 서버로 간다 · 어제 기록은 그대로',await p.evaluate(()=>{const m=__S.kv.meals.data;return m['2027-01-06'].d.a==='가짜 두부덮밥'&&m['2027-01-05'].d.a==='가짜 어제'&&m['2027-01-05'].dietOk===true&&m['2027-01-06'].dietOk===undefined;}));
  await tap('다른 것');ok(W+' B3 「다른 것」을 열어 보기만 하면 안 지워진다',await din()==='가짜 두부덮밥'&&await p.evaluate(()=>!!document.querySelector('#tdm_d')));
  await p.fill('#tdm_d','가짜 손글');await p.press('#tdm_d','Tab');await p.waitForFunction(()=>[...document.querySelectorAll('.tddm.on')].length===1&&document.querySelector('#tdm_d').value==='가짜 손글');ok(W+' B4 적으면 그 글로',await din()==='가짜 손글');
  await p.click('.tddm:has-text("계란국수")');ok(W+' B5 손으로 적은 글은 묻고 바꾼다 — 아니오면 그대로',ask===1&&await din()==='가짜 손글');yes=true;await tap('계란국수');ok(W+' B6 예면 바뀐다',await din()==='가짜 계란국수');
  await tap('계란국수');ok(W+' B7 다시 누르면 지워진다(기록 없음)',await din()===''&&await p.evaluate(()=>DB.meals['2027-01-06']===undefined));
  await p.evaluate(()=>{DB.dietMenu[1].name='가짜 새 메뉴';renderDaily();});ok(W+' C1 데이터를 바꾸면 화면이 바뀐다',await p.evaluate(()=>/가짜 새 메뉴/.test(document.querySelector('.tddn').textContent)));
  const s0=await p.evaluate(()=>[...document.querySelectorAll('.tdsh')].map(e=>e.textContent+e.classList.contains('got')));ok(W+' D1 장보기: 지난주에 산 것은 돌아오고 한 번짜리는 사라진다',s0.length===3&&s0.every(x=>/false$/.test(x))&&!/한 번/.test(s0.join()),s0);
  await p.click('.tdsh:has-text("가짜 두부")');ok(W+' D2 누르면 지워진다 · 산 날이 남는다',await p.evaluate(()=>document.querySelector('.tdsh').classList.contains('got')&&DB.dietShop[0].got==='2027-01-06'));
  await p.click('.tdsh:has-text("가짜 두부")');ok(W+' D3 다시 누르면 돌아온다',await p.evaluate(()=>DB.dietShop[0].got===undefined));await p.click('.tdsh:has-text("가짜 두부")');await p.waitForTimeout(2600);ok(W+' D4 서버로 간다',await p.evaluate(()=>__S.kv.dietShop&&__S.kv.dietShop.data[0].got==='2027-01-06'));
  const E=await p.evaluate(()=>{const r=[...document.querySelectorAll('.tddm,.tdsh')].map(e=>e.getBoundingClientRect().height),red=[...document.querySelectorAll('.tddn *,.tdfl *')].some(e=>{const m=getComputedStyle(e).color.match(/\d+/g).map(Number);return m[0]>170&&m[1]<90;});return {h:Math.min(...r),red,ov:document.documentElement.scrollWidth-innerWidth,h1:goalN(66.7,'화')};});
  ok(W+' E1 넘침 없음 · 빨강 없음 · 폰은 44 이상 · 셀 수 있는 것은 소수 없이',E.ov<=0&&!E.red&&(W>600||E.h>=44)&&E.h1==='67화',E);ok(W+' Z 오류 없음',!errs.length,errs);await c.close();}
 await b.close();console.log('t127 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
