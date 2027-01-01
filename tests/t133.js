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
  await set([],'emr');ok(T+'A1 값이 없으면 걸음 글이 없다(자세 측정 줄만)',!/걸음|평균/.test(await txt('.hlg')),await txt('.hlg'));
  await set([],'daily');ok(T+'A2 데일리 줄도 없다',!(await txt('.hlline')));
  const good=[...R(0,20,n=>hr(n,60+n%3)),...R(0,20,n=>sl(n,400+n)),...R(0,14,n=>st(n,n?6000:900,n===3?'phone':'band')).filter((_,i)=>i!==5)];
  await set(good,'emr');let t=await txt('.hlg');
  ok(T+'B1 심박 값이 와도 안 보인다',!/심박|평소/.test(t),t);ok(T+'B2 수면은 안 보인다',!/수면|낮잠|6시간/.test(t),t);
  ok(T+'B3 걸음은 오늘과 빈 날을 뺀 평균',/하루 6,000 최근 7일 중 6일 평균 · 그 전 7일 6,000/.test(t),t);ok(T+'B4 경고 · 끊김 없음',!/다시 보기|안 들어옴/.test(t),t);
  ok(T+'B5 옆으로 안 넘친다',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.hlc')].every(e=>e.scrollWidth<=e.clientWidth+1)));
  if(OUT){await p.evaluate(()=>document.querySelector('.hlg').scrollIntoView({block:'center'}));await p.screenshot({path:OUT+'/hl_emr_'+W+'.png'});}
  await p.evaluate(()=>{emrSetPerson('mom');});ok(T+'B6 부모님 칸에는 안 보인다',!(await txt('.hlg')));await p.evaluate(()=>emrSetPerson('me'));
  await set(good,'daily');t=await txt('.hlline');ok(T+'C1 데일리 한 줄 · 심박 수면 없음',/어제 걸음 6,000/.test(t)&&!/심박|수면/.test(t),t);ok(T+'C2 데일리 안 넘친다',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(OUT)await p.screenshot({path:OUT+'/hl_daily_'+W+'.png'});
  /* v5.63 — 어제 걸음 · 밴드 끊김 · 덜 찬 날 · 14일 막대 · 체중 다시 보기 */
  const sx=(n,v,to,src)=>({day:day(n),kind:'steps',src:src||'band',v,x:to?{to}:null});
  await set([sx(1,4321,'22:10'),sx(0,55,'17:00')],'daily');t=await txt('.hlline');ok(T+'F1 어제 걸음 · 오늘 값은 없다',/어제 걸음 4,321/.test(t)&&!/55|폰|덜 참/.test(t),t);
  await set([sx(1,4321,null,'phone'),sx(2,900,'22:00')],'daily');t=await txt('.hlline');ok(T+'F2 폰 값이면 폰',/어제 걸음 4,321 폰/.test(t),t);
  await set([sx(2,900,'22:00')],'daily');t=await txt('.hlline');ok(T+'F3 없으면 기록 없음',/어제 걸음 기록 없음/.test(t)&&!/ 0/.test(t),t);
  await set([sx(1,4321,'18:29')],'daily');t=await txt('.hlline');ok(T+'F4 일찍 끝난 밴드 날도 그대로',/어제 걸음 4,321/.test(t)&&!/덜 참/.test(t),t);
  t=await p.evaluate(d=>[hlLine(d[0]),hlLine(d[1]),hlLine(d[2])].map(x=>x.replace(/<[^>]+>/g,'')),[day(1),day(30),day(-1)]);ok(T+'F5 지난 날은 「걸음」 · 시작 전과 앞날은 말 없음',/^걸음 4,321/.test(t[0])&&!t[1]&&!t[2],t);
  await set([...R(3,14,n=>sx(n,6000,'22:00')),...R(0,2,n=>sx(n,3000,null,'phone'))],'emr');t=await txt('.hlmv');ok(T+'G1 밴드가 없어도 폰 값이 있으면 말하지 않는다',!/안 들어옴|밴드 \d/.test(t),t);
  await set(R(3,14,n=>sx(n,6000)),'emr');t=await txt('.hlmv');ok(T+'G2 둘 다 이틀 없으면 아직',!/안 들어옴/.test(t),t);
  await set(R(4,14,n=>sx(n,6000)),'emr');t=await txt('.hlmv');ok(T+'G3 둘 다 사흘 없으면 한 줄',/3일째 안 들어옴/.test(t),t);
  await set([sx(1,1000,'13:00'),sx(2,2000,null,'phone'),sx(3,6000)],'emr');t=await txt('.hlmv');ok(T+'H1 값이 있는 날은 모두 평균에',/하루 3,000 최근 7일 중 3일 평균/.test(t)&&/폰을 두고 움직인 걸음은 빠짐/.test(t),t);
  ok(T+'H2 막대는 밴드와 폰 두 가지',await p.evaluate(()=>document.querySelectorAll('.hlbs i').length===3&&document.querySelectorAll('.hlbs i.ph').length===1&&document.querySelectorAll('.hlbs button').length===14));
  await set([sx(0,9000),sx(1,1000),sx(2,2000)],'emr');t=await txt('.hlmv');ok(T+'H3 오늘을 빼고 이틀이면 평균 없음',/평균 낼 날이 모자람 최근 7일 중 2일(?! 평균)/.test(t),t);
  await set([...R(1,3,n=>sx(n,6000)),...R(8,9,n=>sx(n,100))],'emr');t=await txt('.hlmv');ok(T+'H4 그 전 주가 모자라면 견주지 않는다',/3일 평균/.test(t)&&!/그 전/.test(t),t);
  await set([...R(1,14,n=>sx(n,n===6?100000:n*700,n===1?'18:29':'22:00',n===3||n===9?'phone':'band')).filter((_,i)=>i!==4)],'emr');
  await p.evaluate(()=>document.querySelectorAll('.hlbs button')[13].click());t=await txt('.hlsay');ok(T+'I1 막대를 누르면 그 날 값',/1\/5 화 · 700 밴드/.test(t),t);if(OUT)await p.evaluate(()=>{renderEmr();document.querySelector('.hlmv').scrollIntoView({block:'center'});});if(OUT)await p.screenshot({path:OUT+'/h63_emr_'+W+'.png'});
  ok(T+'I2 안 넘친다',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.hlc,.hlk')].every(e=>e.scrollWidth<=e.clientWidth+1)));
  await p.evaluate(d=>{DB.health=DB.health||{};DB.health.weights=[{date:d,kg:123.4}];gotoTab('daily');renderDaily();},day(0));t=await txt('.hlline');ok(T+'J1 걸음 · 체중 한 줄',/어제 걸음 700 체중 123.4kg/.test(t)&&await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),t);
  if(OUT)await p.screenshot({path:OUT+'/h63_daily_'+W+'.png'});await p.evaluate(()=>{EMR.problems=[{id:'q1',slug:'fake-q',title:'가짜 문제',status:'active',person:'me',turns:[],rooms:{}}];DB.ui.emrSel='fake-q';document.querySelector('.hlline').click();});await p.waitForTimeout(400);ok(T+'J2 누르면 움직임으로',await p.evaluate(()=>{const e=document.querySelector('.hlmv');if(!e)return false;const q=e.getBoundingClientRect();return navCur()==='emr'&&q.top>=0&&q.bottom<=innerHeight;}));
  const wt=L=>p.evaluate(L=>{DB.health.weights=L;gotoTab('weight');renderWeight();const e=document.querySelector('.wtre');return [e?e.textContent:'',document.getElementById('v-weight').innerText.replace(/\s+/g,' ')];},L),k=(n,kg)=>({date:day(n),kg});
  t=await wt([k(5,60),k(3,62.1),k(1,62)]);ok(T+'K1 늘고 그대로면 다시 보기 · 잰 날짜',/2.0kg 늘었고/.test(t[0])&&/1\/5 잼/.test(t[1])&&!/정상/.test(t[1]),t);
  t=await wt([k(5,60),k(3,62.1)]);ok(T+'K2 다음 측정이 없으면 말 없음',!t[0],t[0]);t=await wt([k(5,60),k(3,62.1),k(1,60.5)]);ok(T+'K3 돌아오면 말 없음',!t[0],t[0]);t=await wt([k(9,60),k(3,62.1),k(1,62)]);ok(T+'K4 나흘 넘게 걸리면 말 없음',!t[0],t[0]);
  t=await wt([k(29,65),k(1,62)]);ok(T+'K5 30일 3kg 감소',/3.0kg 줄었다/.test(t[0]),t[0]);t=await wt([k(31,65),k(1,62)]);ok(T+'K6 30일 밖은 안 본다',!t[0],t[0]);t=await wt([k(1,62)]);ok(T+'K7 한 번만 쟀으면 말 없음',!t[0],t[0]);t=await wt([]);ok(T+'K8 기록이 없어도 그려진다',!t[0]&&/기록 없음/.test(t[1]),t[0]);
  /* 새 어깨 루틴 — 2027-01-06(수). 옛 B1 은 12/29 에 끝났다 */
  t=await p.evaluate(()=>{const R=DB.routines,C=DB.checks;DB.routines=[{id:'b',code:'B1',title:'가짜 옛 스트레칭',freq:'daily',days:[1,2,3,4,5],start:'2026-08-18',end:'2026-12-29',status:'active'},{id:'z',code:'Z1',title:'가짜 어깨',freq:'weekly',days:[1,2,3,4,5],start:'2027-01-01',end:'',status:'active'}];DB.checks={'2027-01-04':{done:['Z1'],due:['Z1'],miss:{}}};
    const o=[hlMove().replace(/<[^>]+>/g,' ').replace(/\s+/g,' '),dueOf('2026-12-31').join(),dueOf('2027-01-01').join(),dueOf('2027-01-02').join()];DB.routines=R;DB.checks=C;return o;});ok(T+'L1 어깨 줄이 새 루틴을 찾는다 · 1/1부터 · 주말 제외',/어깨 이번 주 1\/5/.test(t[0])&&t[1]===''&&t[2]==='Z1'&&t[3]==='',t);
  t=await p.evaluate(()=>{const R=DB.routines,C=DB.checks,T=todayStr;DB.checks={};DB.routines=[{id:'b',code:'B1',title:'가짜 옛 스트레칭',freq:'daily',start:'2026-08-18',end:'2026-12-29',status:'active'},{id:'z',code:'Z1',title:'가짜 어깨',freq:'weekly',days:[1,2,3,4,5],start:'2027-01-04',end:'',status:'active'}];
    const o=['2026-12-29','2026-12-31','2027-01-01','2027-01-03','2027-01-04'].map(d=>{todayStr=()=>d;const m=hlMove().replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').match(/어깨 이번 주 (\S+)/);return m?m[1]:'';});todayStr=T;DB.routines=R;DB.checks=C;return o;});ok(T+'L2 끝난 루틴의 0/2 를 되살리지 않는다 · 새 루틴은 시작한 주부터',t.join()==='0/2,,,,0/5',t);
  /* 쉬는 날 — 1/29(금)과 2/1(월) */
  t=await p.evaluate(()=>{const R=DB.routines,C=DB.checks,T=todayStr;DB.checks={'2027-01-25':{done:['Z2'],due:['Z2'],miss:{}}};DB.routines=[{id:'s',code:'Z2',title:'근력',freq:'weekly',days:[1,3,5],start:'2027-01-04',end:'',status:'active',rest:['2027-01-29','2027-02-01']}];
    const w=d=>{todayStr=()=>d;const v=(hlWeek(DB.routines[0])||[]).join('/');return v;},o={jan3:w('2027-01-03'),w1:w('2027-01-06'),w4:w('2027-01-28'),w5:w('2027-02-03'),w6:w('2027-02-10'),due:['2027-01-29','2027-02-01','2027-02-03'].map(d=>dueOf(d).join())};todayStr=()=>'2027-01-28';o.line=hlMove().replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');todayStr=T;
    routineModal('s');o.chips=document.getElementById('rt_rest').textContent;const i=document.getElementById('rt_restd');i.value='2027-02-05';i.onchange();i.value='2027-02-05';i.onchange();document.querySelector('#rt_rest button').click();o.over=modal.scrollWidth-modal.clientWidth;saveRoutine('s');o.saved=DB.routines[0].rest.join();
    routineModal('s');while(document.querySelector('#rt_rest button'))document.querySelector('#rt_rest button').click();saveRoutine('s');o.gone='rest' in DB.routines[0];DB.routines=R;DB.checks=C;return o;});
  ok(T+'M1 쉬는 날은 분모에서 빠진다',t.jan3===''&&t.w1==='0/3'&&t.w4==='1/2'&&t.w5==='0/2'&&t.w6==='0/3'&&t.due.join('|')==='||Z2',t);ok(T+'M2 움직임 칸에 근력 줄',/근력 이번 주 1\/2/.test(t.line),t.line);
  ok(T+'M3 화면에서 넣고 뺀다 · 같은 날은 한 번',/1\/29 금/.test(t.chips)&&/2\/1 월/.test(t.chips)&&t.saved==='2027-02-01,2027-02-05'&&!t.gone&&t.over<=0,t);
  await p.evaluate(()=>{window.__HERR=1;HL.at=0;HL.sig='';HL.rows=[];hlLoad();renderEmr();});ok(T+'E1 못 읽어도 화면은 그대로',!/걸음|평균/.test(await txt('.hlg')));
  ok(T+'E2 오류 없음',!errs.length,errs);await c.close();}));
 console.log('t133 '+(n-bad)+'/'+n);await b.close();process.exit(bad?1:0);})().catch(e=>{console.log('  ✗ 멈춤 '+e.message.slice(0,500));process.exit(1);});
