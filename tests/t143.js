/* t143 — v5.76 생활비까지 뺀 90일 잔액 · 수입이 속한 해 (시계 2027-01-05 고정 · 값은 지어낸 것) */
const {chromium}=require('playwright');const path=require('path');
const file=process.argv[2]||path.join(__dirname,'..','index.html');
let pass=0,fail=0;const bad=[];
const ok=(n,c,x)=>{if(c)pass++;else{fail++;bad.push(n+(x!==undefined?'  → '+JSON.stringify(x):''));}};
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
  put('tax',{units:[{id:'u1',label:'가짜 강사',code:'940903'},{id:'u2',label:'가짜 가게',code:'722000'}],catMap:{'급여':'u1','가게':'u2'},filings:[],vatHistory:[],biz:{},rates:{}});put('categories',[{id:'k3',name:'가게',type:'income'},{id:'k1',name:'식비',type:'expense'},{id:'k2',name:'급여',type:'income'}]);
  put('debts',[{id:'d1',name:'가짜대출',principal0:1200000,rate:3.65,schedule:{grace:'',start:'2026-12',method:'원금균등',monthly:1,remain:12,bank:{basis:365,payDay:21,firstYM:'2026-12',prevDate:'2026-11-23',principal:100000}}}]);
  put('transactions',[{id:'t1',type:'expense',date:'2026-12-21',amt:103000,cat:'식비',method:'이체',acct:'m',debtId:'d1',debtPrin:100000},
    {id:'t2',type:'expense',date:'2026-12-20',amt:90000,cat:'식비',method:'가짜카드',card:true,inst:3,instDone:0},
    {id:'t3',type:'expense',date:'2027-01-02',amt:7000,cat:'옛분류',method:'현금',acct:'m'}]);
  put('budgets',{'식비':310000,'카페':62000,'월세':400000,'이자':90000,'큰 지출 적립':70000,'선물':0});S.kv.transactions.data[0].cat='이자';S.kv.transactions.data[2].cat='식비';S.kv.transactions.data.push({id:'i1',type:'income',date:'2026-12-05',amt:900000,cat:'급여',tk:'biz',acct:'m',method:'이체'},{id:'i0',type:'income',date:'2026-01-05',amt:500000,cat:'급여',tk:'biz',acct:'m',method:'이체',ty:'2025'});
  put('planned',[{id:'p1',title:'가짜 월세',amt:400000,dir:'out',every:{day:31},from:'2027-01'},{id:'p2',title:'가짜 잔금',amt:2000000,dir:'out',date:'2027-01-29'},
    {id:'p3',title:'가짜 대출금',amt:1500000,dir:'in',date:'2027-02-10'},{id:'p4',title:'가짜 저축',amt:50000,dir:'move',acct:'m',to:'e',date:'2027-01-10'},{id:'p5',title:'가짜 지난 것',amt:7000,dir:'out',date:'2027-01-02',biz:true},
    {id:'p6',title:'가짜 구독',amt:10000,dir:'out',every:{day:15},until:'2027-01',biz:true}]);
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
(async()=>{const b=await chromium.launch();
 for(const [W,H] of [[1440,900],[375,800]]){const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600,timezoneId:'Asia/Seoul'});await c.clock.setFixedTime(new Date('2027-01-05T10:00:00+09:00'));await c.addInitScript(FAKE);
  const p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file);await p.waitForTimeout(1500);
  const T=W+' ',ev=f=>p.evaluate(f);let R=await ev(()=>{const a=planCalc(90),w=plWith(a),q=o=>w.V.M.map(m=>m[o]);return {sum:q('sum'),m:q('m'),l0:a.last,l1:w.last,start:w.start,end:w.end,on:w.V.M[0].L.map(x=>x.c+(x.on?1:0)+(x.plan?'P':'')+x.left),bal:w.rows.reduce((s,r)=>s+r.d,w.start),low:w.low.bal,min:Math.min(...w.pts.map(x=>x[1]))};});
  /* 1월 식비 310,000 − 쓴 7,000 − 할부 몫 30,000 · 카페 62,000 */
  ok(T+'A1 예산에서 이미 쓴 만큼 · 할부 몫을 뺀다',R.on.includes('식비1273000')&&R.on.includes('카페162000')&&R.sum[0]===335000,R);
  ok(T+'A2 월세(예정) · 이자(빚) · 적립 · 0원은 빠진다',R.on.includes('월세1P400000')&&R.on.includes('이자090000')&&R.on.includes('큰 지출 적립070000')&&!R.on.some(x=>/선물/.test(x)),R.on);
  ok(T+'A3 마지막 달은 날 수만큼만',R.m.length===4&&R.sum[3]===Math.round(372000*(+R.end.slice(8))/30),[R.sum,R.end]);
  ok(T+'A4 줄의 합 = 마지막 잔액 · 차이 = 생활비 합',R.bal===R.l1&&R.l0-R.l1===R.sum.reduce((a,x)=>a+x,0)&&R.low===R.min,R);
  R=await ev(()=>{const k=()=>{const w=plWith(planCalc(90));return w.last;},a=k();DB.transactions.push({id:'n1',type:'expense',date:'2027-01-05',amt:50000,cat:'식비',method:'가짜카드',card:true});const d=k();DB.transactions.pop();DB.transactions.push({id:'n1',type:'expense',date:'2027-01-05',amt:50000,cat:'식비',method:'현금',acct:'m'});const e=k();DB.transactions.pop();return [a,d,e];});
  ok(T+'A5 예산 안에서 카드나 현금으로 써도 마지막 잔액은 같다(두 번 안 뺀다)',R[0]===R[1]&&R[1]===R[2],R);
  await ev(()=>gotoTab('cashflow'));await p.waitForTimeout(250);R=await ev(()=>({t:document.getElementById('v-cashflow').innerText,ov:document.documentElement.scrollWidth-innerWidth}));
  ok(T+'B1 추정이라고 보이고 안 뺀 값도 보인다',/생활비 뺀 잔액\(추정\)/.test(R.t)&&/생활비 안 빼면/.test(R.t)&&/생활비 몫/.test(R.t)&&/월세 예정에 있음/.test(R.t.replace(/\s+/g,' '))&&R.ov<=0,R);if(process.argv[3])await p.screenshot({path:process.argv[3]+'/plan'+W+'.png',fullPage:true});
  R=await ev(()=>{const a=plWith(planCalc(90)).V.M[0].sum;[...document.querySelectorAll('#v-cashflow .tdr')].find(x=>/^카페/.test(x.innerText)).click();const d=plWith(planCalc(90)).V.M[0].sum;const o=DB.ui.planLive['카페'];plLiveTog('카페');return [a-d,o,plWith(planCalc(90)).V.M[0].sum===a];});ok(T+'B2 과목을 누르면 빠지고 다시 누르면 들어온다',R[0]===62000&&R[1]===false&&R[2],R);
  R=await ev(()=>{plLiveSet(0);const t=document.getElementById('v-cashflow').innerText;plLiveSet(1);return t;});ok(T+'B3 안 뺀 잔액으로 바꾸면 옛 셈',!/생활비 몫/.test(R)&&/식비처럼 그때그때/.test(R));
  R=await ev(()=>{const g=y=>((taxIncomeByUnit(y).units.u1||{}).gross||0);return {a:[g(2025),g(2026),g(2027)],m:monthPL('2026-01').inc};});ok(T+'C1 1월 입금이 앞 해로 · 월 가계부는 그대로',R.a.join()==='500000,900000,0'&&R.m===500000,R);
  const add=async(cat,ds)=>{await ev(()=>{selDate=todayStr();txnModal();});await p.waitForTimeout(150);await p.evaluate(([cat,ds])=>{const q=[...document.querySelectorAll('#modal button,.modal button,.seg button,.seg .sg')].find(x=>x.textContent.trim()==='수입');q.click();const s=document.getElementById('fCat');s.value=cat;catChange();const d=document.getElementById('fDate');d.value=ds;d.onchange();document.getElementById('fAmt').value='800000';},[cat,ds]);await p.waitForTimeout(100);};
  await add('급여','2027-01-05');R=await ev(()=>{const f=document.getElementById('tyField');return {v:f.style.display,t:f.innerText,on:f.querySelector('.on').innerText,ov:document.documentElement.scrollWidth-innerWidth};});ok(T+'C2 강사 급여 1월 초면 앞 해가 골라져 있다',R.v==='block'&&R.on==='2026년'&&R.ov<=0,R);if(process.argv[3])await p.screenshot({path:process.argv[3]+'/inc'+W+'.png'});
  await ev(()=>saveTxn());R=await ev(()=>{const t=DB.transactions[DB.transactions.length-1];window.__n=t.id;return {ty:t.ty,d:t.date,g:taxIncomeByUnit(2026).units.u1.gross,m:monthPL('2027-01').inc};});ok(T+'C3 저장하면 2026년 수입 · 가계부는 1월',R.ty==='2026'&&R.d==='2027-01-05'&&R.g===1700000&&R.m===800000,R);
  await ev(()=>txnModal(window.__n));await p.waitForTimeout(150);R=await ev(()=>{const a=document.querySelector('#tyField .on').innerText;document.querySelectorAll('#tyField button')[1].click();saveTxn(window.__n);const t=DB.transactions.find(x=>x.id===window.__n);return [a,'ty' in t,taxIncomeByUnit(2027).units.u1.gross];});ok(T+'C4 고치면 되돌아오고 칸을 남기지 않는다',R[0]==='2026년'&&!R[1]&&R[2]===800000,R);
  await add('가게','2027-01-05');R=await ev(()=>document.querySelector('#tyField .on').innerText);ok(T+'C5 가게 수입은 올해가 기본',R==='2027년',R);await add('급여','2027-04-05');ok(T+'C6 4월에는 안 묻는다',await ev(()=>document.getElementById('tyField').style.display==='none'&&!modal._tyV));
  await ev(()=>{closeModal();taxDrill(2025,'unit','u1');});ok(T+'C7 세무 내역에 입금일이 해까지 보인다',/2026-01-05 입금/.test(await ev(()=>document.body.innerText)));
  ok(T+'Z 에러 0',!errs.length,errs[0]);await c.close();}
 await b.close();bad.forEach(x=>console.log('✗ '+x));console.log('t143 '+pass+'/'+(pass+fail));process.exit(fail?1:0);})();
