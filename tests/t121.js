/* t121 — v5.37 데일리 「오늘」 칸: 늘 오른쪽 · 그 자리에서 적기 · 주간 기둥의 식사·쓴 돈 (값은 전부 지어낸 것) */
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
};const RICH=()=>{const y=todayStr().slice(0,4),m=todayStr().slice(0,7);
 const o={date:y+'-01-01',amt:900000};DB.accounts=[['a1','가짜은행 주거래','현금성'],['a2','가짜은행 비상금','현금성'],['a3','가짜페이','현금성'],['a4','가짜증권','투자'],['a5','가짜 달러통장','외환'],['a6','가짜 적금','저축'],['a7','가짜 보증금','기타']].map((x,i)=>({id:x[0],name:x[1],group:x[2],mode:'manual',value:300000*(i+1),balance:300000*(i+1),amt:300000*(i+1)}));
 const C=['식비','배달','간식/편의점','카페','교통비','통신비','월세','보험','의료','취미비용','생활용품','선물'];C.forEach(n=>{if(!DB.categories.some(c=>c.name===n))DB.categories.push({name:n,type:'expense'});});
 if(!DB.categories.some(c=>c.name==='급여'))DB.categories.push({name:'급여',type:'income'});
 const T=[];let i=0;for(let k=1;k<=12;k++){const d=y+'-'+String(k).padStart(2,'0');T.push({id:'q'+(i++),type:'income',amt:2900000,date:d+'-05',cat:'급여',acct:'a1',memo:'가짜'});
  C.forEach((c,j)=>{for(let r=0;r<3;r++)T.push({id:'q'+(i++),type:'expense',amt:3300+j*4100+r*2700,date:d+'-'+String((j*3+r*7+k)%27+1).padStart(2,'0'),cat:c,acct:r?'a1':'a2',method:'계좌이체',memo:'가짜 '+c});});}
 DB.transactions=T;DB.ui.watchCats=['식비','배달','간식/편의점'];DB.budgets=Object.fromEntries(C.map((c,j)=>[c,20000+j*9000]));DB.ui.cfPeriod='year';DB.ui.cfTab='flow';DB.ui.month=m;
 const t=todayStr();DB.routines=['7시 기상','아침약','저녁약','스트레칭','24시 전 취침'].map((x,i)=>({id:'r'+i,code:'R'+(i+1),title:x,days:[0,1,2,3,4,5,6],start:y+'-01-01'}));DB.meals={};
 const F=['김치찌개와 밥','비빔밥','닭가슴살 샐러드','사과'];for(let i=0;i<7;i++){if(i===1||i===3)continue;const d=addDays(t,-i);MEAL_SLOTS.slice(0,i?3:1).forEach((s,j)=>mealSet(d,s.k,'a',F[(i+j)%4]));}mealSet(t,MEAL_SLOTS[1].k,'p','두부조림');
 checkToggle(addDays(t,-2),'R2');checkToggle(t,'R1');};
(async()=>{const b=await chromium.launch();
 const open=async(W,H)=>{const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600});await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1500);await p.evaluate(RICH);await p.evaluate(()=>{DB.ui.dview='week';DB.ui.dweek=weekStart(todayStr());dayOpenSet(false);gotoTab('daily');});await p.waitForTimeout(200);return p;};
 const p=await open(1536,760);
 const box=()=>p.evaluate(()=>{const r=e=>{const x=document.querySelector(e);if(!x)return null;const b=x.getBoundingClientRect();return [Math.round(b.left),Math.round(b.width)];};return {cal:r('.dcalp'),td:r('.tdside'),dr:r('.ddraw'),ov:document.documentElement.scrollWidth-innerWidth};});
 const a=await box();ok('A1 오늘 칸이 달력 오른쪽에 있다',a.td&&a.td[0]>a.cal[0]+a.cal[1]&&a.ov<=0,a);
 await p.evaluate(()=>dayOpenTo(todayStr()));await p.waitForTimeout(300);await p.evaluate(()=>Promise.all(document.getAnimations().filter(x=>x.effect&&x.effect.target&&x.effect.target.closest('.ddraw')).map(x=>x.finished)));const o=await box();
 ok('A2 날짜를 누르면 같은 자리가 그 날 표 · 달력 폭 그대로',!o.td&&o.dr&&o.dr[0]===a.td[0]&&o.cal[1]===a.cal[1],{a,o});
 await p.evaluate(()=>dayOpenSet(false));ok('A3 닫으면 다시 오늘',!!(await box()).td);
 await p.fill('#tdm_d','가짜 저녁');await p.keyboard.press('Tab');await p.waitForTimeout(150);
 ok('B1 식사를 적고 넘어가면 저장 · 커서는 다음 칸',await p.evaluate(()=>mealCell(todayStr(),'d').a==='가짜 저녁'&&document.activeElement.id==='tdm_s'),await p.evaluate(()=>document.activeElement.id));
 await p.keyboard.type('가짜 간');await p.evaluate(()=>renderDaily());
 ok('B2 적는 중에 다시 그려도 글과 커서가 남는다',await p.evaluate(()=>document.activeElement.id==='tdm_s'&&document.activeElement.value==='가짜 간'&&document.activeElement.selectionStart===4));
 await p.fill('#tdm_s','');await p.click('.tdml button');await p.waitForTimeout(150);
 ok('B3 제안 그대로 · 제안은 남는다',await p.evaluate(()=>{const c=mealCell(todayStr(),'l');return c.a==='두부조림'&&c.p==='두부조림';}));
 ok('B4 안 적은 날을 알려 준다(제안만 있는 날도 안 적은 날)',await p.evaluate(()=>{const g=document.querySelector('.tdgap'),want=[1,2,3,4,5,6,7].map(i=>addDays(todayStr(),-i)).filter(d=>!mealHas(d,'a'));return want.length>=2&&g.querySelectorAll('button').length===Math.min(3,want.length)&&g.querySelector('button').textContent===(+want[0].slice(8))+'일';}));
 await p.click('.tdgap button');ok('B5 누르면 그 날 식사 칸',await p.evaluate(()=>dayOpen()&&dailyTab()==='meal'&&curDate()===addDays(todayStr(),-1)));await p.evaluate(()=>dayOpenSet(false));
 await p.click('.tdr:has-text("아침약")');ok('C1 루틴을 눌러 체크',await p.evaluate(()=>checkGet(todayStr(),'R2')&&document.querySelector('.tds h5 span')!==null&&/2\/5/.test(document.querySelector('.tdrs').parentNode.textContent)));
 await p.click('.tdr:has-text("아침약")');ok('C2 다시 누르면 풀린다',await p.evaluate(()=>!checkGet(todayStr(),'R2')));
 ok('D1 쓴 돈 = 오늘 지출 합 · 이번 주 합',await p.evaluate(()=>{const t=todayStr(),s=f=>DB.transactions.filter(x=>x.type==='expense'&&f(x.date)).reduce((a,x)=>a+x.amt,0),e=[...document.querySelectorAll('.tds h5')].find(x=>/쓴 돈/.test(x.textContent)).textContent;return e.includes('오늘 '+comma(s(d=>d===t)))&&e.includes('이번 주 '+comma(s(d=>d>=weekStart(t)&&d<=t)));}));
 const W=await p.evaluate(()=>{const t=todayStr(),col=d=>[...document.querySelectorAll('.dwc')].find(c=>c.querySelector('.dvh').dataset.gcal===d),out=[];for(let i=0;i<7;i++){const d=addDays(weekStart(t),i),c=col(d);if(d>t){if(c.querySelector('.dwg-mn'))out.push(d+' 올 날 돈');continue;}
   const s=daySpend(d),m=c.querySelector('.dwg-mn');if(s.length?!m.textContent.includes(comma(s.reduce((a,x)=>a+x.amt,0))):m)out.push(d+' 돈');if(mealHas(d,'a')&&!c.querySelector('.dwg-ml'))out.push(d+' 식사');
   if(d<t&&routinesForDay(d).length&&!doneOf(d).length&&(c.querySelector('.dwmiss')||!/기록 없음/.test(c.textContent)))out.push(d+' 루틴');}return out;});
 ok('E1 주간 기둥: 식사·쓴 돈 · 안 적은 날은 한 줄',!W.length,W);
 /* v5.68 안 적음과 안 함 — 지난주 하루에 하나만 체크 / 하나는 안 했다고 적음 */
 const M=await p.evaluate(()=>{const R=DB.routines,C=DB.checks,S=save;save=()=>{};const d=addDays(weekStart(todayStr()),-5);DB.ui.dweek=weekStart(d);
  DB.routines=['가짜 하나','가짜 둘','가짜 셋'].map((x,i)=>({id:'q'+i,code:'Q'+i,title:x,freq:'daily',start:'2020-01-01',end:'',status:'active',order:i}));
  const see=c=>{DB.checks={[d]:c};renderDaily();const e=[...document.querySelectorAll('.dwc')].find(x=>x.querySelector('.dvh').dataset.gcal===d);return {x:[...e.querySelectorAll('.dwmiss')].map(q=>q.textContent).join('|'),un:(e.querySelector('.dwun')||{}).textContent||'',t:e.textContent,log:tlPanel(d)};};
  const due=['Q0','Q1','Q2'],o={part:see({due,done:['Q0'],miss:{}}),no:see({due,done:['Q0'],miss:{Q1:{tag:'안 함',memo:''}}}),memo:see({due,done:[],miss:{Q1:{tag:'',memo:'가짜 이유'}}}),all:see({due,done:due,miss:{}}),none:see({due,done:[],miss:{}})};
  DB.routines=R;DB.checks=C;DB.ui.dweek=weekStart(todayStr());save=S;renderDaily();return o;});
 ok('G1 하나만 체크한 날 — 나머지는 ✗ 가 아니라 「2개 안 적음」',!M.part.x&&M.part.un==='2개 안 적음'&&/1개 완료/.test(M.part.t)&&!/안 한 루틴|못 한/.test(M.part.log),M.part.t);
 ok('G2 안 했다고 적은 것만 ✗',/가짜 둘/.test(M.no.x)&&!/셋/.test(M.no.x)&&M.no.un==='1개 안 적음'&&/안 한 루틴/.test(M.no.log)&&!/가짜 셋/.test(M.no.log),M.no.t);
 ok('G3 이유만 적은 것도 안 한 것',/가짜 둘/.test(M.memo.x)&&!/기록 없음/.test(M.memo.t),M.memo.t);
 ok('G4 다 하면 완전달성 · 하나도 없으면 기록 없음',/완전달성/.test(M.all.t)&&!M.all.un&&/기록 없음/.test(M.none.t)&&!M.none.x,[M.all.t,M.none.t]);
 ok('Z 오류 없음',!p.errs.length,p.errs);
 for(const [w,h] of [[390,844],[854,1280],[1000,760],[1280,720]]){const q=await open(w,h);const r=await q.evaluate(()=>({ov:document.documentElement.scrollWidth-innerWidth,one:document.querySelectorAll('#tdcard').length,side:!!document.querySelector('.tdside'),low:innerWidth<600?[...document.querySelectorAll('#tdcard button,#tdcard input')].filter(e=>e.offsetParent&&!e.matches('.tdck')&&e.getBoundingClientRect().height<43.5).length:0}));
  ok('F '+w+' 하나만 · 안 넘침 · 폰 단추 44px',r.ov<=0&&r.one===1&&r.side===(w>=1200)&&!r.low,r);ok('F '+w+' 오류 없음',!q.errs.length,q.errs);}
 await b.close();console.log('t121 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
