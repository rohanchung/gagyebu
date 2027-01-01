/* t142 — v5.75 약은 거른 날만 적는다 (값은 전부 지어낸 것) */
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
  put('checks',{'2026-12-31':{due:['R1','E1','E2'],done:['R1','E1'],miss:{}},'2027-01-06':{due:['R1','E1','E2'],done:['R1'],miss:{}}});put('routines',[{id:'rx_ammed',code:'E1',title:'☀ 아침약',freq:'daily',days:[0,1,2,3,4,5,6],start:'2026-09-01',order:1},{id:'rx_pmmed',code:'E2',title:'🌙 저녁약',freq:'daily',days:[0,1,2,3,4,5,6],start:'2026-09-01',order:2},{id:'r1',code:'R1',title:'가짜 루틴',days:[0,1,2,3,4,5,6],start:'2026-12-01'}]);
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
  const p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1300);
  const T=W+' ',ev=f=>p.evaluate(f),shot=async n=>{if(OUT)await p.screenshot({path:OUT+'/'+n+W+'.png',fullPage:true});};
  let R=await ev(()=>({d:dueOf('2026-12-31').join(),n:dueOf('2027-01-06').join(),r:dayRate('2027-01-06'),o:dayRate('2026-12-31').total,L:routinesForDay('2027-01-07').map(x=>x.code).join()}));
  ok(T+'A1 1월부터 분모에서 빠지고 12월은 그대로',R.d==='R1,E1,E2'&&R.n==='R1'&&R.r.rate===1&&R.o===3&&R.L==='R1',R);
  await ev(()=>{gotoTab('daily');renderDaily();});R=await ev(()=>({b:[...document.querySelectorAll('.tdmed')].filter(x=>x.offsetParent).map(x=>x.innerText),h:[...document.querySelectorAll('.tdmed')].filter(x=>x.offsetParent).map(x=>x.getBoundingClientRect().height),t:document.getElementById('v-daily').innerText,ov:document.documentElement.scrollWidth-innerWidth}));
  ok(T+'B1 아침·저녁 따로 · 체크 목록에는 없다',R.b.length>=2&&/아침약 걸렀으면/.test(R.b[0])&&!/☀ 아침약/.test(R.t)&&/1월 적은 거름 0회/.test(R.t),R.b);ok(T+'B2 안 넘침 · 누르는 자리',R.ov<=0&&(W>600||R.h.every(x=>x>=43.5)),[R.ov,R.h]);
  await p.locator('.tdmed:visible').first().click();await p.waitForTimeout(120);R=await ev(()=>({m:JSON.stringify(DB.checks['2027-01-06']),t:document.getElementById('v-daily').innerText,on:[...document.querySelectorAll('.tdmed.on')].length}));
  ok(T+'B3 누르면 거름 하나 · 루틴 체크는 그대로',/"E1":\{"tag":"거름"/.test(R.m)&&/"done":\["R1"\]/.test(R.m)&&!/"due":\[[^\]]*E1/.test(R.m)&&/적은 거름 1회/.test(R.t)&&R.on>=1,R);await shot('med');
  await ev(()=>rt7Open());R=await ev(()=>[...document.querySelectorAll('.rt7 tbody tr')].map(x=>x.innerText.replace(/\s+/g,' ').trim()+'|'+x.querySelectorAll('button').length));ok(T+'C1 지난 7일 — 약은 한 줄씩 · 12월 칸은 옛 체크 · 1월은 거름',R.some(x=>/^아침약 거름만 ✓ ✕\|7$/.test(x))&&R.some(x=>/^저녁약 거름만\|7$/.test(x))&&R.filter(x=>/약/.test(x)).length===2,R);
  await ev(()=>{[...document.querySelectorAll('.rt7 tbody tr')].filter(x=>/저녁약/.test(x.innerText))[0].querySelectorAll('button')[2].click();});await p.waitForTimeout(80);R=await ev(()=>({c:DB.checks['2027-01-02'],n:medSkipN('E2','2027-01-01','2027-01-31'),ov:document.documentElement.scrollWidth-innerWidth}));ok(T+'C2 지난 날도 적힌다',R.c&&R.c.miss.E2&&R.n===1&&R.ov<=0,R);await shot('rt7');
  await ev(()=>medSkip('2027-01-02','E2'));ok(T+'C3 다시 누르면 흔적 없이 사라진다',await ev(()=>!DB.checks['2027-01-02']));await ev(()=>{medSkip('2027-01-09','E1');medSkip('2026-12-30','E1');closeModal();});ok(T+'C4 오지 않은 날·12월에는 안 적힌다',await ev(()=>!DB.checks['2027-01-09']&&!DB.checks['2026-12-30']));
  R=await ev(()=>({n:calLifeBody('2027-01-06'),z:calLifeBody('2027-01-05'),o:calLifeBody('2026-12-31')}));ok(T+'D1 달력 — 거른 날만 표시 · 12월은 옛 모양',/아침약 거름/.test(R.n)&&!/cpill/.test(R.z)&&(R.o.match(/cpill/g)||[]).length>=3,R);
  R=await ev(()=>hgLate().map(x=>x.l).join());ok(T+'D2 홍연이 약 체크로 잔소리하지 않는다',!/약/.test(R),R);
  R=await ev(()=>{const o=[],k=SB.auth.signInWithPassword,E=document.getElementById('email'),P=document.getElementById('pw');SB.auth.signInWithPassword=x=>{o.push(x.email);return new Promise(()=>{});};P.value='x';E.value='viewer ';doLogin();E.value='a@b.c';doLogin();E.value='';doLogin();SB.auth.signInWithPassword=k;return o;});ok(T+'E1 아이디만 적으면 뒤를 붙인다',R.join()==='viewer@rohanbook.local,a@b.c,',R);
  ok(T+'Z 에러 0',!errs.length,errs[0]);await c.close();}));
 await b.close();console.log('t142 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
