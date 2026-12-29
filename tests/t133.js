/* t133 — v5.50 자동 건강 값 화면 (값은 전부 지어낸 것) */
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
 await Promise.all([[1440,900],[375,800]].map(async([W,H])=>{const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600,timezoneId:'Asia/Seoul'});await c.clock.setFixedTime(new Date('2027-01-06T18:00:00+09:00'));await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1200);
  const T=W+' ';
  const set=async(rows,view)=>{await p.evaluate(async([rows,view])=>{window.__H=rows;HL.at=0;HL.sig='';HL.rows=[];gotoTab(view);if(view==='emr'){EMR.problems=[];EMR.sel=null;DB.ui.emrPerson='me';}hlLoad();await new Promise(r=>setTimeout(r,80));if(view==='emr')renderEmr();else renderDaily();},[rows,view]);};
  const day=n=>new Date(Date.parse('2027-01-06T00:00:00Z')-n*864e5).toISOString().slice(0,10);
  const hr=(n,v,m,src)=>({day:day(n),kind:'hr',src:src||'band',v,x:{m:m||'rest'}}),sl=(n,v)=>({day:day(n),kind:'sleep',src:'band',v,x:{from:'23:30',to:'06:30',nap:n?0:40}}),st=(n,v,src)=>({day:day(n),kind:'steps',src:src||'band',v,x:null});
  const R=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i));
  const txt=s=>p.evaluate(s=>[...document.querySelectorAll(s)].map(e=>e.innerText.replace(/\s+/g,' ')).join(' | '),s);
  await set([],'emr');ok(T+'A1 값이 없으면 칸이 없다',!(await txt('.hlg')),await txt('.hlg'));
  await set([],'daily');ok(T+'A2 데일리 줄도 없다',!(await txt('.hlline')));
  const good=[...R(0,20,n=>hr(n,60+n%3)),...R(0,20,n=>sl(n,400+n)),...R(0,14,n=>st(n,n?6000:900,n===3?'phone':'band')).filter((_,i)=>i!==5)];
  await set(good,'emr');let t=await txt('.hlg');
  ok(T+'B1 안정 심박 · 평소값',/안정 심박 60 .*평소 61/.test(t),t);ok(T+'B2 수면은 안 보인다',!/수면|낮잠|6시간/.test(t),t);
  ok(T+'B3 걸음은 오늘과 빈 날을 뺀 평균 · 폰 표시',/하루 6,000 최근 7일 중 6일 기록 · 폰 1일 · 그 전 7일 6,000/.test(t),t);ok(T+'B4 경고 · 끊김 없음',!/다시 보기|안 들어옴/.test(t),t);
  ok(T+'B5 옆으로 안 넘친다',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.hlc')].every(e=>e.scrollWidth<=e.clientWidth+1)));
  if(OUT){await p.evaluate(()=>document.querySelector('.hlg').scrollIntoView({block:'center'}));await p.screenshot({path:OUT+'/hl_emr_'+W+'.png'});}
  await p.evaluate(()=>{emrSetPerson('mom');});ok(T+'B6 부모님 칸에는 안 보인다',!(await txt('.hlg')));await p.evaluate(()=>emrSetPerson('me'));
  await set(good,'daily');t=await txt('.hlline');ok(T+'C1 데일리 한 줄 · 수면 없음',/안정 심박 60/.test(t)&&!/수면/.test(t),t);ok(T+'C2 데일리 안 넘친다',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(OUT)await p.screenshot({path:OUT+'/hl_daily_'+W+'.png'});
  const flag=async(rows)=>{await set(rows,'emr');return p.evaluate(()=>{const h=hlHr();return {f:h.flag,b:h.base,g:h.gap,n:h.n};});};
  let f=await flag([...R(0,2,n=>hr(n,75)),...R(3,20,n=>hr(n,60))]);ok(T+'D1 평소+10이 3일이면 표시',f.f==='hi',f);
  f=await flag([...R(0,1,n=>hr(n,75)),...R(2,20,n=>hr(n,60))]);ok(T+'D2 이틀이면 아직',f.f==='',f);
  f=await flag([hr(0,101)]);ok(T+'D3 100 이상은 바로',f.f==='hi'&&f.b===null,f);
  f=await flag(R(0,1,n=>hr(n,48)));ok(T+'D4 50 미만 이틀',f.f==='lo',f);f=await flag(R(0,1,n=>hr(n,48,'sleep')));ok(T+'D5 수면 평균은 낮음 판정 안 함',f.f==='',f);
  f=await flag([...R(0,2,n=>hr(n,75)),...R(3,20,n=>hr(n,60,'sleep'))]);ok(T+'D6 재는 방법이 다르면 안 섞는다',f.f===''&&f.b===null&&f.n===3,f);
  f=await flag([...R(4,20,n=>hr(n,120)),...R(0,3,n=>st(n,5000))]);t=await txt('.hlg');ok(T+'D7 끊기면 판정 없이 · 밴드 찬 날만 센다(오늘 빼고)',f.f===''&&/3일째 안 들어옴/.test(t),[f,t]);
  f=await flag([...R(4,20,n=>hr(n,120)),...R(0,3,n=>st(n,5000,'phone'))]);t=await txt('.hlg');ok(T+'D8 밴드를 안 찬 날은 끊긴 게 아니다 · 옛 값으로 경고도 안 한다',f.f===''&&!/안 들어옴/.test(t),[f,t]);
  await p.evaluate(()=>{window.__HERR=1;HL.at=0;HL.sig='';HL.rows=[];hlLoad();renderEmr();});ok(T+'E1 못 읽어도 화면은 그대로',!(await txt('.hlg')));
  ok(T+'E2 오류 없음',!errs.length,errs);await c.close();}));
 console.log('t133 '+(n-bad)+'/'+n);await b.close();process.exit(bad?1:0);})().catch(e=>{console.log('  ✗ 멈춤 '+e.message.slice(0,500));process.exit(1);});
