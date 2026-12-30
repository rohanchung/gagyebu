/* t135 — 💳 할부는 이번 달 몫만(v5.62). 문장·금액·몸무게는 전부 지어낸 것 */
const {chromium}=require('playwright');const file=require('path').resolve(process.argv[2]),OUT=process.argv[3];let n=0,bad=0;
const ok=(t,c,d)=>{n++;if(!c){bad++;console.log('  ✗ '+t+(d!==undefined?'  → '+JSON.stringify(d).slice(0,500):''));}};
const FAKE=()=>{window.__H=[];window.__T={};window.__ERR=0;const Q=name=>{const f=[];let lim=0,desc=null;const o={};['select','is','lte','gte','gt','in','update','delete'].forEach(k=>o[k]=()=>o);o.eq=(k,v)=>{f.push(r=>r[k]===v);return o;};o.order=(k,x)=>{desc=k;return o;};o.limit=x=>{lim=x;return o;};o.upsert=()=>Promise.resolve({});o.insert=()=>Promise.resolve({data:[],error:null});o.maybeSingle=()=>Promise.resolve({data:null,error:null});
  o.then=(a,b)=>{let d=[];if(name==='handoffs'){if(window.__ERR)return Promise.resolve({data:null,error:{message:'x'}}).then(a,b);d=window.__H.filter(r=>f.every(g=>g(r))).sort((p,q)=>q.version-p.version);if(lim)d=d.slice(0,lim);}else if(window.__T[name]){if(window.__T[name]==='err')return Promise.resolve({data:null,error:{message:'x'}}).then(a,b);d=window.__T[name];}return Promise.resolve({data:d,error:null}).then(a,b);};return o;};
 const ch={on(){return ch;},subscribe(){return ch;}};window.supabase={createClient:()=>({from:Q,rpc:()=>Promise.resolve({data:null,error:null}),channel:()=>ch,functions:{invoke:()=>Promise.resolve({})},auth:{getSession:()=>Promise.resolve({data:{session:{user:{id:'u1'}}}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}})};};
(async()=>{const b=await chromium.launch();
 await Promise.all([[1440,900],[375,800]].map(async([W,H])=>{const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600,timezoneId:'Asia/Seoul'});await c.clock.setFixedTime(new Date('2027-01-06T18:00:00+09:00'));await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file);await p.waitForTimeout(1200);const tx=()=>p.textContent('#v-hong'),re=()=>p.evaluate(async()=>{hongLoad(true);await new Promise(r=>setTimeout(r,80));});
  const put=(slug,version,body)=>p.evaluate(([slug,version,body])=>{__H.push({id:900+__H.length,slug,version,title:'가짜 '+slug,room:'가짜',status:'',body,updated_at:'2027-01-05T03:00:00Z'});},[slug,version,body]);
  const R=await p.evaluate(()=>{DB.cards=[{id:'k1',name:'가짜카드',type:'credit',closeDay:12,payDay:25},{id:'k2',name:'가짜체크',type:'check'}];DB.payRules={};DB.budgets={'가짜의료':100000};DB.budgetsM={};
    DB.transactions=[{id:'i',type:'income',date:'2027-01-03',amt:1000000,cat:'급여'},{id:'a',type:'expense',date:'2027-01-05',amt:200000,cat:'식비',method:'가짜카드',card:true},
     {id:'b',type:'expense',date:'2027-01-20',amt:500000,cat:'가짜의료',method:'가짜카드',card:true,inst:5,instDone:0,memo:'가짜치료'},{id:'c',type:'expense',date:'2026-12-05',amt:100000,cat:'가짜의료',method:'가짜카드',card:false,inst:3,instDone:3,memo:'지난 것'},
     {id:'d',type:'expense',date:'2027-01-07',amt:30000,cat:'식비',method:'가짜체크',inst:3}];
    DB.categories=[{name:'식비',type:'expense'},{name:'가짜의료',type:'expense'}];DB.ui.month='2027-01';DB.ui.calView='money';DB.ui.plMode='accrual';CAL_CAT='';
    return {jan:monthPL('2027-01'),feb:monthPL('2027-02'),dec:monthPL('2026-12'),ah:instAhead('2027-01'),cat:catMonth('2027-01'),tot:['2026-12','2027-01','2027-02','2027-03','2027-04','2027-05','2027-06'].reduce((s,m)=>s+monthPL(m).inst,0),cash:monthCashPL('2027-02').exp};});
  ok(W+' A1 할부는 산 달에 전액이 아니라 회차 달에 몫만',R.jan.exp===230000&&R.jan.inst===33333&&R.jan.net===736667&&R.jan.fresh===500000&&R.jan.buy===730000,R.jan);
  ok(W+' A2 다음 달 몫 · 다 낸 회차도 센다',R.feb.inst===133333&&R.dec.inst===33334&&R.dec.exp===0,R);
  ok(W+' A3 회차를 모두 더하면 산 값 그대로 · 남은 할부',R.tot===600000&&R.ah===533333,R);
  ok(W+' A4 과목별 합 = 지출 + 할부 몫 · 카드결제 기준은 그대로',R.cat['가짜의료']===33333&&R.cat['식비']===230000&&R.cash===133333,R);
  await p.evaluate(()=>gotoTab('cal'));await p.waitForTimeout(80);
  const k=()=>p.evaluate(()=>({k:[...document.querySelectorAll('.view.on .kpi, #v-cal .kpi')].filter(e=>e.offsetParent).map(e=>e.textContent),ln:(document.querySelector('.instln')||{}).textContent||'',tot:(document.querySelector('.cch .mut')||{}).textContent,ov:document.documentElement.scrollWidth-innerWidth}));
  let a=await k();ok(W+' B1 숫자 넷 · 한 줄 · 넘침 없음',a.k.length===4&&/230,000/.test(a.k[1])&&/33,333/.test(a.k[2])&&/736,667/.test(a.k[3])&&/500,000/.test(a.ln)&&/533,333/.test(a.ln)&&/263,333/.test(a.tot)&&a.ov<=0,a);
  if(OUT)await p.screenshot({path:OUT+'/cal_'+W+'.png'});
  await p.click('#instKpi');const M=await p.evaluate(()=>modal.innerText.replace(/\s+/g,' '));ok(W+' B2 누르면 물건과 회차',/2\/3 지난 것/.test(M)&&/33,333/.test(M)&&!/가짜치료/.test(M),M);if(OUT)await p.screenshot({path:OUT+'/modal_'+W+'.png'});await p.evaluate(()=>closeModal());
  await p.evaluate(()=>calCatPick('가짜의료'));const L=await p.evaluate(()=>document.querySelector('#dayPanel').innerText.replace(/\s+/g,' '));ok(W+' B3 과목 내역도 이번 달 몫',/1건 · ₩33,333/.test(L)&&/2\/3/.test(L)&&!/500,000/.test(L),L);await p.evaluate(()=>calCatPick('가짜의료'));
  await p.evaluate(()=>setPlMode('cash'));a=await k();ok(W+' B4 카드결제 기준은 숫자 셋 그대로',a.k.length===3&&!a.ln,a);await p.evaluate(()=>setPlMode('accrual'));
  await p.evaluate(()=>gotoTab('budget'));const B=await p.evaluate(()=>document.querySelector('#v-budget').innerText.replace(/\s+/g,' '));ok(W+' C1 예산도 몫으로 견준다',/가짜의료 33%/.test(B)&&/총지출 ₩263,333/.test(B),B.slice(0,500));
  await p.evaluate(()=>{DB.transactions=DB.transactions.filter(t=>t.id==='i');gotoTab('cal');});a=await k();ok(W+' D1 할부가 없으면 한 줄도 없다',!a.ln&&/0/.test(a.k[2]),a);
  ok(W+' Z 오류 없음',!errs.length,errs);await c.close();}));
 await b.close();console.log('t135 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
