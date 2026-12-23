/* t119 — v5.35 흐름도 1년치 · 숫자 카드 촘촘하게 (값은 모두 지어낸 것)
   A 🔴 1년치를 넣어도 같은 길은 한 줄 · B 큰 12개 + 「그 밖에」, 펼치면 전부 · C 합계 보존(그림의 칸 합 = 거래 합)
   D 글자·칸이 그림 밖으로 안 나간다 · E 숫자 카드 한 줄 높이, 굵지 않다 · F 폰도 가로 넘침 0 */
const {chromium}=require('playwright');const file=require('path').resolve(process.argv[2]);const shot=process.argv[3];
let n=0,bad=0;const ok=(t,c,x)=>{n++;if(!c){bad++;console.log('  ✗ '+t+(x?'  → '+x:''));}};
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
const SEED=()=>{const y=todayStr().slice(0,4);DB.accounts=[{id:'a1',name:'가짜은행 생활통장',kind:'bank',opening:1},{id:'a2',name:'가짜은행 비상금',kind:'bank',opening:1}];
  const T=[];let i=0;const add=(o)=>T.push(Object.assign({id:'z'+(i++)},o));
  for(let m=1;m<=12;m++){const d=y+'-'+String(m).padStart(2,'0');add({type:'income',amt:2000000,date:d+'-01',cat:'가짜월급',acct:'a1'});add({type:'income',amt:100000,date:d+'-02',cat:'가짜부업',acct:'a2'});
    for(let k=0;k<25;k++)add({type:'expense',amt:(k+1)*3000,date:d+'-0'+(k%9+1),cat:'가짜과목'+k,acct:k%3?'a1':'a2',method:'계좌이체'});}
  DB.transactions=T;DB.ui.cfPeriod='all';DB.ui.cfTab='flow';DB.ui.cfMode='accrual';};
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const errs=[];
  await Promise.all([[1400,900],[390,844]].map(async([w,h])=>{
    const c=await b.newContext({viewport:{width:w,height:h},isMobile:w<600,hasTouch:w<600});await c.addInitScript(FAKE);const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
    await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(2200);
    await p.evaluate(SEED);await p.evaluate(()=>gotoTab('cashflow'));await p.waitForTimeout(400);
    const q=()=>p.evaluate(()=>{const v=document.querySelector('#v-cashflow'),s=v.querySelector('svg.cfsk');if(!s)return {none:v.innerText.slice(0,200)};const R=s.getBoundingClientRect();
      const g=[...s.querySelectorAll('g')],num=e=>+e.querySelector('title').textContent.replace(/^.*₩/,'').replace(/[^0-9]/g,'');
      const x=e=>+e.querySelector('rect').getAttribute('x'),mx=Math.max(...g.map(x));
      const over=g.filter(e=>{const r=e.querySelector('rect').getBoundingClientRect(),[a,z]=[...e.querySelectorAll('text')].map(t=>t.getBoundingClientRect());return a.right>z.left||a.top<r.top-2||r.bottom>R.bottom+1;}).map(e=>e.textContent);
      return {path:s.querySelectorAll('path').length,k:g.filter(e=>x(e)===mx).length,sum:g.filter(e=>x(e)===mx).reduce((t,e)=>t+num(e),0),want:DB.transactions.filter(t=>t.type==='expense').reduce((t,x)=>t+x.amt,0),over,ov:document.documentElement.scrollWidth>innerWidth+1,h:Math.round(R.height),btn:!!v.querySelector('.cfmore button')};});
    const a=await q();if(shot)await p.screenshot({path:shot+'/cf_'+w+'.png',fullPage:true});
    ok(w+' A 1년치 324건이 줄 20개 안쪽',a.path>0&&a.path<=20,JSON.stringify(a));ok(w+' B 사용처 13칸',a.k===13&&a.btn,String(a.k));ok(w+' C 합계 보존',a.sum===a.want,a.sum+' / '+a.want);
    ok(w+' D 글자가 칸 안',a.over&&!a.over.length,String(a.over));ok(w+' F 가로 넘침 0',!a.ov);
    await p.evaluate(()=>document.querySelector('.cfmore button').click());const d=await q();ok(w+' B2 펼치면 전부 25칸 · 합계 같음',d.k===25&&d.sum===d.want&&!d.over.length,JSON.stringify(d));
    await p.evaluate(()=>gotoTab('cal'));await p.waitForTimeout(400);
    const e=await p.evaluate(()=>[...document.querySelectorAll('#v-cal .kpi')].map(k=>({h:Math.round(k.getBoundingClientRect().height),w:getComputedStyle(k.querySelector('.kv')).fontWeight,cut:k.querySelector('.kv').scrollWidth>k.querySelector('.kv').clientWidth+1})));
    if(shot)await p.screenshot({path:shot+'/cal_'+w+'.png'});
    ok(w+' E 숫자 카드',e.length===6&&e.every(x=>x.h<=(w<600?64:42)&&+x.w<=500&&!x.cut),JSON.stringify(e));await c.close();}));
  ok('Z 에러 없음',!errs.length,errs.join('|'));await b.close();console.log('t119 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
