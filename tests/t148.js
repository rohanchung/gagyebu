/* t148 — v5.81 데일리 피부 루틴 (값은 전부 지어낸 것) */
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
const OUT=process.argv[3];
(async()=>{const b=await chromium.launch();
 await Promise.all([[1440,900],[375,800]].map(async([W,H])=>{const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600});await c.clock.setFixedTime(new Date('2027-01-06T18:00:00+09:00'));await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1200);
  const long='아주아주 길게 적은 가짜 단계 이름을 일부러 넣어서 줄이 넘어가는지 본다';
  await p.evaluate(()=>gotoTab('daily'));ok(W+' A0 내용이 없으면 칸도 없다',await p.evaluate(()=>!document.querySelector('.sks')));
  await p.evaluate(long=>{DB.health.skin=[{id:'a',slot:'am',name:'가짜 아침',steps:['가짜 세안','가짜 로션',long],how:'가짜 방법 하나\n둘',from:'2027-01-02'},
    {id:'b',slot:'pm',name:'가짜 저녁',steps:'가짜 세안\n가짜 크림',how:'가짜 저녁 방법',from:'2027-01-02'},{id:'c',slot:'pm',name:'가짜 특별',steps:['가짜 세안','가짜 특별 크림'],how:'특별 방법',from:'2027-01-06',dates:['2027-01-06','2027-01-13']},
    {id:'d',slot:'pm',name:'가짜 요일',steps:['요일 크림'],from:'2027-02-04',days:[1,4]},{id:'e',slot:'am',name:'꺼진 것',steps:['꺼짐'],from:'2027-01-05',on:false}];
    window.__r0=JSON.stringify([DB.checks,dayRate(todayStr())]);renderDaily();},long);
  const on=(d,s)=>p.evaluate(([d,s])=>skOn(d,s).map(x=>x.id).join(),[d,s]);
  for(const [d,s,w] of [['2027-01-01','am',''],['2027-01-02','am','a'],['2027-01-05','pm','b'],['2027-01-06','pm','c,b'],['2027-01-07','pm','b'],['2027-02-04','pm','d,b'],['2027-02-05','pm','b'],['2027-02-08','pm','d,b']])ok(W+' B '+d+' '+s+' → '+w,(await on(d,s))===w,await on(d,s));
  const box='#tdcard .sks',txt=()=>p.textContent(box);
  ok(W+' C1 눌러 보지 않아도 순서가 보인다',/가짜 세안.*가짜 로션.*아주아주/.test(await txt())&&/가짜 특별 크림/.test(await txt())&&!/가짜 크림/.test(await txt())&&!/가짜 방법 하나/.test(await txt()),await txt());
  ok(W+' C2 체크는 둘뿐',await p.evaluate(b=>document.querySelectorAll(b+' .skc').length===2,box));
  if(OUT)await (await p.$(W<600?'#tdcard':'#tdcard')).screenshot({path:OUT+'/card_'+W+'.png'});
  ok(W+' C3 안 넘치고 단추가 크다',await p.evaluate(([b,m])=>{const e=document.querySelector(b);return document.documentElement.scrollWidth<=innerWidth&&e.scrollWidth<=e.clientWidth+1&&(!m||[...e.querySelectorAll('.skc')].every(x=>x.getBoundingClientRect().height>=44));},[box,W<600]));
  await p.click(box+' .rt7b:text-is("방법")');ok(W+' C4 방법 펼치기',/가짜 방법 하나/.test(await txt()));if(OUT)await (await p.$(box)).screenshot({path:OUT+'/open_'+W+'.png'});
  await p.click(box+' .skc >> nth=0');ok(W+' D1 아침 체크 · 펼친 것은 그대로',await p.evaluate(()=>DB.health.skinLog['2027-01-06'].am==='a')&&/가짜 방법 하나/.test(await txt()));
  await p.click(box+' .skc >> nth=1');ok(W+' D2 특별한 저녁은 그 id 로 남는다',await p.evaluate(()=>DB.health.skinLog['2027-01-06'].pm==='c'));
  await p.click(box+' .skc >> nth=1');ok(W+' D3 다시 누르면 빈칸',await p.evaluate(()=>!('pm' in DB.health.skinLog['2027-01-06'])));
  await p.click(box+' .skalt');ok(W+' D4 평소대로 한 날은 평소 id · 화면도 평소 순서',await p.evaluate(()=>DB.health.skinLog['2027-01-06'].pm==='b')&&/가짜 크림/.test(await txt())&&!/가짜 특별/.test(await txt()));
  await p.waitForTimeout(2600);ok(W+' E1 서버 health/rest 에 저장',await p.evaluate(()=>{const r=__S.kv['health/rest'];return !!r&&r.data.skinLog['2027-01-06'].pm==='b'&&r.data.skin.length===5;}));
  ok(W+' E2 루틴 달성률과 체크는 그대로',await p.evaluate(()=>window.__r0===JSON.stringify([DB.checks,dayRate(todayStr())])));
  await p.evaluate(()=>{dayOpenTab('2027-01-13','routine');});
  const day=()=>p.evaluate(()=>{const e=[...document.querySelectorAll('.sks.medd')][0];return e?{t:e.textContent,c:e.querySelectorAll('.skc,.skalt').length}:null;});
  const fu=await day();ok(W+' F1 앞날은 내용만 보이고 체크는 없다',!!fu&&/가짜 특별 크림/.test(fu.t)&&fu.c===0,fu);
  await p.evaluate(()=>{dayOpenTab('2027-01-05','routine');skTap('2027-01-05','pm','b');});const pa=await day();ok(W+' F2 어제 저녁도 적을 수 있다',!!pa&&pa.c===2&&await p.evaluate(()=>DB.health.skinLog['2027-01-05'].pm==='b'),pa);
  const q=await p.evaluate(()=>{const k=DB;DB=null;window.dispatchEvent(new Event('resize'));return new Promise(r=>setTimeout(()=>{DB=k;r(1);},400));});
  ok(W+' F 에러 0',errs.length===0,errs);await c.close();}));
 await b.close();console.log('t148 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
