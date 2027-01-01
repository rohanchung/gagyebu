/* t141 — v5.74 보기 전용 계정 · 점술부장 자체 채점과 성적표 (값은 전부 지어낸 것) */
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
    in(c,ks){st.inKeys=ks;return o},gt(){return o},update(){window.__R.push('update '+name);return o},upsert(){window.__R.push('upsert '+name);return Promise.resolve({})},insert(){window.__R.push('insert '+name);return Promise.resolve({data:[],error:null})},delete(){window.__R.push('delete '+name);return o},
    maybeSingle(){return Promise.resolve({data:null,error:null})},
    then(a,b){let data=[];if(name==='app_kv'){let ks=Object.keys(S.kv);if(st.inKeys)ks=ks.filter(k=>st.inKeys.includes(k));
      data=ks.map(k=>({key:k,data:JSON.parse(JSON.stringify(S.kv[k].data)),rev:S.kv[k].rev,updated_at:S.kv[k].at}));}
      return Promise.resolve({data,error:null}).then(a,b);}};return o;}
  window.__R=[];function rpc(fn,args){window.__R.push(fn);
    if(fn!=='kv_save')return Promise.resolve({data:{ok:true,diff:[]},error:null});
    S.saves++; const revs={},ats={};
    args.p_changes.forEach(c=>{S.keys.push(c.key);const cur=S.kv[c.key];S.kv[c.key]={data:c.data,rev:cur?cur.rev+1:1,at:new Date().toISOString()};revs[c.key]=S.kv[c.key].rev;ats[c.key]=S.kv[c.key].at;});
    return Promise.resolve({data:{ok:true,revs,ats},error:null});}
  const ch={on(){return ch;},subscribe(){return ch;}};
  window.supabase={createClient:()=>({from:q,rpc,channel:()=>ch,functions:{invoke:()=>Promise.resolve({})},
    auth:{getSession:()=>Promise.resolve({data:{session:{user:window.__OWN?{id:'u1',email:'own@x'}:{id:'v9',email:'view@x',app_metadata:{view_of:'u1'}}}}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}})};
};
const OUT=process.argv[3];

(async()=>{const b=await chromium.launch();
 await Promise.all([[1440,900],[375,800]].map(async([W,H])=>{const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600,timezoneId:'Asia/Seoul'});await c.clock.setFixedTime(new Date('2027-02-06T18:00:00+09:00'));await c.addInitScript(FAKE);
  const p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{errs.al=d.message();d.accept();});await p.route('**/*supabase*',r=>r.abort());
  const open=async()=>{await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1500);};
  /* 로한이 이 브라우저에 남긴 저장 대기·풀이 줄이 있어도 보기 계정은 건드리지 않는다 */
  await c.addInitScript(()=>{if(!localStorage.__once){localStorage.__once=1;localStorage.rb_hjq=JSON.stringify([{cid:'keep1',item:'x',ok:true,at:'2027-02-01T00:00:00Z'}]);}});
  await open();const T=W+' ',shot=async n=>{if(OUT)await p.screenshot({path:OUT+'/'+n+W+'.png'});};
  let R=await p.evaluate(()=>({v:VIEW,id:USER.id,tx:(DB.transactions||[]).length,badge:getComputedStyle(document.getElementById('savebadge')).display+document.getElementById('savebadge').innerText+getComputedStyle(document.getElementById('savebadge')).fontSize,foot:document.getElementById('footWho').textContent,r:window.__R.slice(),ls:Object.keys(localStorage)}));
  ok(T+'A1 로한의 자료가 보인다',R.v===true&&R.id==='u1'&&R.tx===3,R);ok(T+'A2 보기 전용이라고 적혀 있다',/block보기 전용12px/.test(R.badge)&&/보기 전용/.test(R.foot),[R.badge,R.foot]);
  const bad0=x=>x.filter(z=>/^(insert|update|upsert|delete) |^kv_save|^hj_log|^kv_verify/.test(z));ok(T+'A3 켤 때 쓰기 0',bad0(R.r).length===0,R.r);ok(T+'A4 이 브라우저에 사본을 안 남긴다',!R.ls.some(k=>/^rb_bak_|pend/i.test(k)),R.ls);
  R=await p.evaluate(async()=>{DB.transactions.push({id:'zz',type:'expense',date:'2027-02-06',amt:1,cat:'식비'});save();doSave();pendWrite();hjRecord({item:'q1',ok:true,sure:true});HJ_MK={v:1,uid:'u1',ids:['a'],a:{},u:{},s:{},i:0,used:0};hjMkPut();
    const a=await SB.from('saju_notes').insert({a:1}),b=await SB.from('pay_inbox').update({a:1}).eq('id',1).select('id').maybeSingle(),c=await SB.rpc('hj_report',{}),d=await jnpBox0();return {r:window.__R.slice(),e:[a,b,c,d].map(x=>x.error&&x.error.message),q:localStorage.rb_hjq,mk:localStorage.rb_hjmock||'',ls:Object.keys(localStorage)};
    async function jnpBox0(){SB.storage=SB.storage||{from:()=>({upload(){window.__R.push('insert file');},remove(){window.__R.push('delete file');}})};return await jnpBox().upload('a');}});
  await p.waitForTimeout(1500);ok(T+'B1 무엇을 불러도 안 나간다',bad0(await p.evaluate(()=>window.__R)).length===0,R.r);ok(T+'B2 막았다고 말한다',R.e.every(x=>/보기 전용/.test(x||'')),R.e);
  ok(T+'B3 로한의 대기 줄은 그대로 · 모의시험도 안 남는다',JSON.parse(R.q).length===1&&/keep1/.test(R.q)&&!R.mk&&!R.ls.some(k=>/^rb_bak_|pend/i.test(k)),[R.q,R.mk,R.ls]);
  for(const t of ['budget','journal','study','emr','saju','goal','work'])await p.evaluate(t=>{try{gotoTab(t);}catch(e){window.__e=t+e.message;}},t);ok(T+'B4 여러 화면을 열어도 쓰기 0',bad0(await p.evaluate(()=>window.__R)).length===0&&!await p.evaluate(()=>window.__e),await p.evaluate(()=>[window.__e,window.__R]));await shot('view');
  /* 자체 채점 */
  await p.evaluate(()=>{const A=['공부','재물','건강'].map(k=>({area:k,claim:'가짜 주장 '+k,falsify:'가짜 조건',confidence:'중'}));DB.saju={birth:{solar:'1990-01-01'},natal:{year:'甲子',month:'乙丑',day:'丙寅',hour:'丁卯'},ilgan:'丙',gongmang:['戌','亥'],gyeok:'가짜',daeun:{list:[[5,'丙寅'],[15,'丁卯'],[25,'戊辰'],[35,'己巳']]},readings:{}};
   SJ.fc=[{id:'m',period_type:'month',target_start:'2027-01-01',target_end:'2027-01-31',version:1,author:'claude',status:'locked',timing:'prior',content:'가짜 1월',structured:{areas:A}},{id:'w',period_type:'week',target_start:'2027-01-11',target_end:'2027-01-17',version:1,author:'claude',status:'locked',timing:'prior',content:'가짜 주',structured:{areas:A}},{id:'n',period_type:'month',target_start:'2027-02-01',target_end:'2027-02-28',version:1,author:'claude',status:'locked',timing:'prior',content:'가짜 2월',structured:{areas:A}}];
   SJ.ev={};SJ.se={m:[{area:'공부',verdict:'hit',known_overlap:'none',evidence:'가짜 근거 <b>x</b>',reasoning:'가짜 까닭',evaluated_at:'2027-02-01'},{area:'재물',verdict:'hit',known_overlap:'full',evidence:'가짜 달력',evaluated_at:'2027-02-01'}],w:[{area:'건강',verdict:'miss',evidence:'가',evaluated_at:'2027-01-18'}],n:[{area:'공부',verdict:'hit',evidence:'가'}]};SJ.loading=true;gotoTab('saju');sjPick('2027-01');DB.ui.sjSub='fc';renderSaju();});await p.waitForTimeout(150);
  R=await p.evaluate(()=>({t:document.querySelector('#v-saju').innerText,s:[...document.querySelectorAll('.sjscr tr')].map(x=>[...x.cells].map(y=>y.innerText).join(' ')),per:document.querySelector('.sjper').innerText,ov:document.documentElement.scrollWidth-innerWidth}));
  ok(T+'C1 성적표는 따로 센다 · 달력은 적중이 아니다',/수연 공식 기록 없음/.test(R.s[1])&&/점술부장 자체 2 0 1 0 1/.test(R.s[2]),R.s);ok(T+'C2 공식 대기와 자체 채점이 다른 칸',/수연의 검수를 기다린다/.test(R.t)&&/점술부장 · 자체 채점/.test(R.t)&&/가짜 근거 <b>x<\/b>/.test(R.t)&&/자체 적중 달력/.test(R.t),R.t.slice(0,900));
  ok(T+'C3 기간 목록에 「자체 채점」',/자체 채점/.test(R.per),R.per);ok(T+'C4 안 넘침',R.ov<=0,R.ov);if(OUT){await p.screenshot({path:OUT+'/self'+W+'.png',fullPage:true});}
  await p.evaluate(()=>{SJ.ev={m:[{area:'공부',verdict:'miss',evaluated_at:'2027-02-02'}]};renderSaju();});R=await p.evaluate(()=>[...document.querySelectorAll('.sjch')].map(x=>x.innerText.replace(/\s+/g,' '))[0]);ok(T+'C5 둘이 갈려도 나란히',/수연 불일치/.test(R)&&/자체 적중/.test(R),R);
  /* 같은 브라우저에 로한이 들어온다 */
  await c.addInitScript(()=>{window.__OWN=1;});await c.addInitScript(FAKE);await open();R=await p.evaluate(()=>({v:VIEW,tx:DB.transactions.length,b:document.body.className,foot:document.getElementById('footWho').textContent,q:localStorage.rb_hjq,c:typeof HJ_MK==='object'&&HJ_MK}));
  ok(T+'D1 로한 계정은 그대로 · 보기 때 만진 것이 없다',R.v===false&&R.tx===3&&!/viewonly/.test(R.b)&&/own@x/.test(R.foot),R);await p.evaluate(()=>{DB.transactions.push({id:'ok',type:'expense',date:'2027-02-06',amt:1,cat:'식비'});save();});await p.waitForTimeout(2500);ok(T+'D2 로한은 저장된다',await p.evaluate(()=>window.__S.saves>0));
  ok(T+'Z 에러 0',!errs.length,errs[0]);await c.close();}));
 await b.close();console.log('t141 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
