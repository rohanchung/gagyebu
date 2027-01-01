/* t124 — v5.40 목표: 해 바꾸기 · 마감(달성/미달/이월) · 유지·조건부 · 내년 눈금은 1월부터 · 지난 7일 채우기 · 글자 단계 (값은 전부 지어낸 것) */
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
};const SEED=()=>{const t=todayStr(),y=+t.slice(0,4),cy=t.slice(5,7)==='12'?y:y-1;window.CY=cy;
  DB.health=DB.health||{};DB.health.weights=[{date:addDays(t,-1),kg:64.2}];
  DB.goals=[{id:'g1',kind:'year',code:'A',title:'가짜 저축',period:''+cy,due:cy+'-12-31',startYM:cy+'-10',metric:{type:'amount',target:100,unit:'원'},baseline:0,progress:40,source:'manual',status:'active'},
    {id:'g2',kind:'year',code:'B',title:'가짜 체중',period:''+cy,due:cy+'-12-31',startYM:cy+'-10',metric:{type:'amount',target:65,unit:'kg'},baseline:70,source:'weight',status:'active',keep:true},
    {id:'g3',kind:'year',code:'C',title:'가짜 여행',period:''+cy,due:cy+'-12-31',startYM:cy+'-10',metric:{type:'binary',target:0,unit:''},source:'manual',status:'active',cond:true}];
  DB.meta=DB.meta||{};DB.meta.seq=Object.assign({},DB.meta.seq,{year:3});
  DB.routines=[{id:'r1',code:'A1',title:'가짜 약',goalId:'g1',freq:'daily',days:[0,1,2,3,4,5,6],start:cy+'-01-01',order:1,status:'active'},{id:'r2',code:'A2',title:'가짜 산책',goalId:'g1',freq:'weekly',days:[dowOf(t)],start:cy+'-01-01',order:2,status:'active'}];
  DB.checks={};window.confirm=()=>true;goalSetYear(cy);gotoTab('goal');};
(async()=>{const b=await chromium.launch();
 for(const [W,H] of [[1536,900],[390,844]]){const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600});await c.clock.setFixedTime(new Date('2026-12-30T12:00:00+09:00'));await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1500);await p.evaluate(SEED);await p.waitForTimeout(300);
  const A=await p.evaluate(()=>({yr:[...document.querySelectorAll('.goalyr .sg')].map(x=>x.dataset.seg),on:document.querySelector('.goalyr .on').dataset.seg,cy:CY,tx:document.querySelector('#v-goal .gboard').textContent,ov:document.documentElement.scrollWidth-innerWidth}));
  ok(W+' A1 해를 고른다(마감할 해 · 다음 해)',A.on==A.cy&&A.yr.includes(''+A.cy)&&A.yr.includes(''+(A.cy+1))&&A.ov<=0,A);
  ok(W+' A2 유지 목표는 안/밖, 조건부는 %가 없다',/65kg 선 안/.test(A.tx)&&/조건부|가짜 여행마감 지남/.test(A.tx)&&await p.evaluate(()=>!/%/.test(document.querySelector('.gcard[data-gid="g3"]').textContent)),A.tx.slice(0,200));
  ok(W+' A3 유지·조건부엔 월 눈금이 안 생긴다',await p.evaluate(()=>milestonesOf('g1').length>0&&!milestonesOf('g2').length&&!milestonesOf('g3').length));
  await p.click('[data-gopen="g1"]');await p.click('.gclose button:has-text("미완")');await p.click('.modal .btn, #modal .btn');
  ok(W+' B1 미달 마감: 그날 값으로 굳는다',await p.evaluate(()=>{const g=goalById('g1'),v=g.closed.pct;g.progress=99;const s=g.closed.v==='miss'&&v===40&&goalPct(g)===40&&goalValue(g)===40;g.progress=40;return s;}));
  await p.click('.gclose button:has-text("마감 취소")');ok(W+' B2 마감 취소',await p.evaluate(()=>!goalById('g1').closed&&goalById('g1').status==='active'));
  await p.evaluate(()=>goalClose('g2','carry'));
  const C=await p.evaluate(()=>{const n=DB.goals.find(x=>x.fromGoal==='g2'),o=goalById('g2');DB.health.weights.push({date:todayStr(),kg:80});return {n,o,pct:goalPct(o),np:goalPct(n)};});
  ok(W+' B3 이월: 원래 기록은 남고 다음 해에 새 코드로',C.o.closed.v==='carry'&&C.pct===100&&C.np===0&&C.n.code==='D'&&C.n.period==A.cy+1&&C.n.startYM===(A.cy+1)+'-01'&&C.n.keep===true,C);
  await p.evaluate(()=>{goalClose('g3','done');});ok(W+' B4 달성',await p.evaluate(()=>goalById('g3').status==='done'&&goalPct(goalById('g3'))===100));
  await p.click('.goalyr .sg[data-seg="'+(A.cy+1)+'"]');ok(W+' C1 다음 해엔 이월한 것만',await p.evaluate(()=>[...document.querySelectorAll('#v-goal [data-gid]')].map(x=>x.dataset.gid).join()===DB.goals.find(x=>x.fromGoal==='g2').id));
  await p.click('#addYGoalBtn');await p.fill('#g_title','가짜 내년 목표');await p.fill('#g_base','0');await p.fill('#g_target','120');await p.click('.modal .btn, #modal .btn');
  const D=await p.evaluate(()=>{const g=DB.goals.find(x=>x.title==='가짜 내년 목표');return {g,m:g&&milestonesOf(g.id).map(x=>x.period)};});
  ok(W+' C2 내년 목표의 눈금은 그 해 1월부터',D.g&&D.g.period==A.cy+1&&D.m.length>0&&D.m.every(x=>x>=(A.cy+1)+'-01'),D);
  const L=await p.evaluate(()=>{const D=DB.debts,T=DB.transactions;DB.debts=[{id:'fd',name:'가짜 대출',balance:1000,principal0:1000,rate:1}];const a=sourceValue('loan');DB.transactions=T.concat([{id:'fx',type:'expense',amt:300,date:todayStr(),cat:'기타',card:true,method:'가짜카드'}]);const r=[a,sourceValue('loan'),debtBalance(DB.debts[0])];const g={id:'fg',kind:'year',metric:{type:'amount',target:0,unit:'원'},baseline:2000,source:'loan',status:'active'};r.push(goalPct(g));DB.debts=D;DB.transactions=T;return r;});
  ok(W+' C3 대출 잔액은 카드값에 흔들리지 않고 줄어든 만큼 오른다',L[0]===L[1]&&L[1]===L[2]&&L[2]===1000&&L[3]===50,L);
  await p.evaluate(()=>gotoTab('daily'));await p.click('.rt7b');
  const y1=await p.evaluate(()=>addDays(todayStr(),-1)),cell=await p.evaluate(()=>{const r=document.querySelector('.rt7 button').getBoundingClientRect();return {n:document.querySelectorAll('.rt7 button').length,h:r.height,ov:document.documentElement.scrollWidth-innerWidth,mv:modal.scrollWidth-modal.clientWidth};});
  ok(W+' D1 예정된 날만 칸이 있다(매일 7 + 주 1)',cell.n===8&&cell.ov<=0&&cell.mv<=1&&(W>600||cell.h>=44),cell);
  const st=()=>p.evaluate(d=>({done:doneOf(d).slice(),miss:missOf(d),due:(chkOf(d)||{}).due}),y1),tap=()=>p.click('.rt7 button[data-d="'+y1+'"][data-c="A1"]');
  await tap();const s1=await st();await tap();const s2=await st();await tap();const s3=await st();
  ok(W+' D2 했다 → 안 했다 → 안 적음',s1.done.join()==='A1'&&!s2.done.length&&s2.miss.A1&&s2.miss.A1.tag==='안 함'&&!s3.done.length&&!s3.miss.A1,[s1,s2,s3]);
  await p.evaluate(()=>closeModal());
  const F=await p.evaluate(()=>{const r={};['daily','cal','budget','reward','goal','tax'].forEach(v=>{gotoTab(v);const z=new Set();let b=0,n=0;document.querySelectorAll('#v-'+v+' *').forEach(e=>{if(!e.offsetParent||![...e.childNodes].some(k=>k.nodeType===3&&k.textContent.trim()))return;const s=getComputedStyle(e);z.add(parseFloat(s.fontSize));n++;if(+s.fontWeight>=700)b++;});r[v]={z:[...z].sort((a,b)=>a-b),b:Math.round(b/n*100)};});return r;});
  ok(W+' E1 글자는 정해진 단계만 · 11px 이상 · 굵은 글씨는 넷 중 하나 아래',Object.values(F).every(x=>x.z.every(q=>[11,12,13,14,16,18,19,22,24].includes(q))&&x.b<=25),F);
  ok(W+' Z 오류 없음',!errs.length,errs);await c.close();}
 await b.close();console.log('t124 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
