/* t120 — v5.36 화면 뼈대: 메뉴 9줄 · 숫자는 글자만큼 · 「어디에 썼나」 · 넓은 화면 두세 단 (값은 전부 지어낸 것) */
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
 DB.transactions=T;DB.ui.watchCats=['식비','배달','간식/편의점'];DB.budgets=Object.fromEntries(C.map((c,j)=>[c,20000+j*9000]));DB.ui.cfPeriod='year';DB.ui.cfTab='flow';DB.ui.month=m;};
(async()=>{const b=await chromium.launch();
 const open=async(W,H)=>{const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600});await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1500);await p.evaluate(RICH);return p;};
 const p=await open(1536,760);
 const A=await p.evaluate(()=>{const s=document.querySelector('.side'),v=[...s.querySelectorAll('.m,.hub')].filter(e=>e.offsetHeight);return {n:v.length,all:s.querySelectorAll('.m[data-v]').length,over:s.scrollHeight-s.clientHeight,w:s.offsetWidth};});
 ok('A1 옆 메뉴 9줄 · 화면 22개는 그대로 · 스크롤 없음',A.n===9&&A.all===22&&A.over<=0&&A.w<=90,A);
 await p.click('.side .hub[data-h="money"]');ok('A2 재정을 누르면 가계부',await p.evaluate(()=>navCur())==='cal');
 await p.click('#v-cal .ph-n button:has-text("예산")');ok('A3 제목 줄에서 예산으로 · 묶음은 켜진 채',await p.evaluate(()=>navCur()==='budget'&&document.querySelector('.hub[data-h="money"]').classList.contains('on')));
 await p.evaluate(()=>gotoTab('daily'));await p.click('.side .hub[data-h="money"]');ok('A4 다시 누르면 마지막에 본 화면',await p.evaluate(()=>navCur())==='budget');
 const H=await p.evaluate(()=>{const out=[];for(const h in HUBS)for(const v of HUBS[h].v){gotoTab(v);const r=document.querySelector('#v-'+v+' .ph-n');if(!r||r.querySelectorAll('button').length!==HUBS[h].v.length||r.querySelectorAll('.on').length!==1)out.push(v);}return out;});
 ok('A5 묶음에 든 화면마다 이웃 줄이 있다',!H.length,H);
 await p.evaluate(()=>gotoTab('cal'));
 const K=await p.evaluate(()=>({k:[...document.querySelectorAll('#v-cal .kpi')].map(e=>{const l=e.querySelector('.kl').getBoundingClientRect(),v=e.querySelector('.kv').getBoundingClientRect();return Math.round(v.left-l.right);}),w:Math.round(document.querySelector('#v-cal .kpis').getBoundingClientRect().width),wb:!!document.querySelector('.watchbar'),
  bot:Math.round([...document.querySelectorAll('#v-cal .cell')].pop().getBoundingClientRect().bottom),ov:document.documentElement.scrollWidth-innerWidth}));
 ok('B1 이름과 값이 붙어 있다(20px 안) · 숫자 줄은 화면의 반을 넘지 않는다',K.k.every(x=>x>=0&&x<20)&&K.w<768,K);
 ok('B2 과목 세 칸은 없어졌다 · 한 달이 760 높이에 다 들어온다 · 가로 넘침 없음',!K.wb&&K.bot<=760&&K.ov<=0,K);
 const C=await p.evaluate(()=>{const m=DB.ui.month,s=catMonth(m),r=[...document.querySelectorAll('#v-cal .ccr')].map(e=>({n:e.querySelector('.ccn').textContent,a:+e.querySelector('.cca').textContent.replace(/,/g,''),s:e.querySelector('.ccs').classList.contains('on'),p:e.querySelector('.ccp1').textContent}));
  return {r,okSum:r.every(x=>x.a===(s[x.n]||0)),okPct:r.every(x=>!budVal(m,x.n)||x.p===Math.round(x.a/budVal(m,x.n)*100)+'%'),tot:document.querySelector('#v-cal .cch .mut').textContent===won(monthPL(m).exp)};});
 ok('C1 지켜볼 과목이 위 · 나머지는 많이 쓴 순',C.r.slice(0,3).every(x=>x.s)&&C.r.slice(3).every((x,i,a)=>!x.s&&(!i||a[i-1].a>=x.a)),C.r);
 ok('C2 과목 합 = 그 달 거래 합 · % = 예산 대비 · 합계 = 이 달 지출',C.okSum&&C.okPct&&C.tot,C);
 await p.click('#v-cal .ccb[data-cat="배달"]');
 const D=await p.evaluate(()=>{const m=DB.ui.month,d=new Set(monthTxns(m).filter(t=>t.cat==='배달').map(t=>t.date)),c=[...document.querySelectorAll('#v-cal .cell[data-date]')];
  return {off:c.every(e=>e.classList.contains('off')!==d.has(e.dataset.date)),one:[...document.querySelectorAll('#v-cal .cl .c')].every(e=>e.textContent==='배달'),li:document.querySelectorAll('#dayPanel .ccl').length,want:monthTxns(m).filter(t=>t.cat==='배달').length};});
 ok('C3 과목을 누르면 달력에 그것만 · 아래에 이 달 내역',D.off&&D.one&&D.li===D.want&&D.li>0,D);
 await p.click('#dayPanel .ccl');ok('C4 내역을 누르면 고치는 창',await p.evaluate(()=>document.querySelector('.ov,#ov').classList.contains('on')));await p.evaluate(()=>closeModal());
 await p.click('#v-cal .ccb[data-cat="배달"]');ok('C5 다시 누르면 원래대로',await p.evaluate(()=>!document.querySelector('#v-cal .cell.off')&&!!document.querySelector('#addTxn')));
 await p.click('#v-cal .ccs[data-cat="선물"]');ok('C6 ★ 로 지켜볼 과목에 넣는다',await p.evaluate(()=>DB.ui.watchCats.indexOf('선물')>=0));
 await p.click('#v-cal .ccs[data-cat="선물"]');ok('C7 ★ 로 뺀다',await p.evaluate(()=>DB.ui.watchCats.indexOf('선물')<0));
 const G=await p.evaluate(()=>{const col=s=>new Set([...document.querySelectorAll(s)].filter(e=>e.offsetHeight).map(e=>Math.round(e.getBoundingClientRect().left))).size;gotoTab('dash');const d=col('#v-dash .cols3>*');gotoTab('goal');const g=col('#v-goal .cols2>*');gotoTab('tax');const t=col('#v-tax .flow2>*');return {d,g,t};});
 ok('D1 넓은 화면: 현황판 세 단 · 목표·세무 두 단',G.d===3&&G.g===2&&G.t===2,G);
 await p.evaluate(()=>{DB.ui.month=DB.ui.month.slice(0,4)+(DB.ui.month.slice(5)==='03'?'-04':'-03');gotoTab('dash');});await p.click('#v-dash .ccb[data-cat="선물"]');ok('D2 현황판에서 과목을 누르면 이 달 가계부의 그 과목(지난달에 머물러 있었어도)',await p.evaluate(()=>navCur()==='cal'&&CAL_CAT==='선물'&&DB.ui.month===todayStr().slice(0,7)));
 ok('E1 오류 없음',!p.errs.length,p.errs);
 for(const [W,Hh] of [[390,800],[820,1100],[1280,800]]){const q=await open(W,Hh);const o=await q.evaluate(()=>{const o=[];for(const m of document.querySelectorAll('.side .m[data-v]')){gotoTab(m.dataset.v);const x=document.documentElement.scrollWidth-innerWidth;if(x>1)o.push(m.dataset.v+':'+x);}
   gotoTab('cal');const cut=[...document.querySelectorAll('#v-cal .dsum')].filter(e=>e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().right>e.closest('.cell').getBoundingClientRect().right+1).length;return {o,cut};});
  ok('F '+W+' 가로 넘침 없음 · 달력 금액 안 잘림',!o.o.length&&!o.cut,o);ok('F '+W+' 오류 없음',!q.errs.length,q.errs);}
 await b.close();console.log('t120 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
