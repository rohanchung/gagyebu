/* t149 — v5.82 데일리 부장 요청 (값은 전부 지어낸 것) */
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
  const T='2027-01-06';
  await p.evaluate(()=>gotoTab('daily'));ok(W+' A0 요청이 없으면 칸도 없다',await p.evaluate(()=>!document.querySelector('.aks')));
  await p.evaluate(()=>{DB.dietShop=[{id:'s1',name:'가짜 두부',once:true},{id:'s2',name:'가짜 귤',got:'2027-01-05'},{id:'s3',name:'가짜 다른 것'}];
    DB.asks=[{id:'o1',by:'식이',title:'가짜 장보기 주문',due:'2027-01-06',at:'21:00',note:'내일 도착\n가짜 두부',shop:['s1','s2']},{id:'o2',by:'내과',title:'가짜 값 재기',due:'2027-01-06',at:'09:00',val:'체중 kg'},
     {id:'o3',by:'외과',title:'가짜 밀린 것',due:'2027-01-04'},{id:'o4',by:'학습',title:'가짜 앞날 것',due:'2027-01-08'},{id:'o5',by:'생활',title:'가짜 때 지난 것',due:'2027-01-02',until:'2027-01-03'},
     {id:'o6',by:'점술',title:'가짜 날짜 틀림',due:'1/6'},{id:'o7',by:'생활',title:'가짜 더 밀린 아주아주 긴 요청 이름을 일부러 적어서 줄이 어떻게 넘어가는지 본다 정말 길다',due:'2027-01-03'},{id:'o8',by:'생활',title:'가짜 여섯째',due:'2027-01-02'},{id:'o9',by:'생활',title:'가짜 뺀 것',due:'2027-01-06',on:false}];
    window.__r0=JSON.stringify([DB.checks,DB.work,dayRate(todayStr())]);renderDaily();});
  const names=()=>p.evaluate(()=>[...document.querySelectorAll('#tdcard .aks .akr')].map(e=>e.querySelector('b').textContent.slice(0,9)+(e.classList.contains('on')?'✓':''))),txt=()=>p.textContent('#tdcard .aks');
  let L=await names();ok(W+' B1 오늘 것은 시각 순, 밀린 것은 최근부터, 다섯까지',L.length===5&&/값 재기/.test(L[0])&&/장보기/.test(L[1])&&/날짜 틀림/.test(L[2])&&/밀린 것/.test(L[3])&&/더 밀린/.test(L[4]),L);
  ok(W+' B2 방 · 마감 · 밀림',/식이 · 21:00까지/.test(await txt())&&/외과 · ↷ 1\/4부터/.test(await txt())&&/6건 남음/.test(await txt()),await txt());
  ok(W+' B3 앞날·때 지난 것·뺀 것은 안 보인다',!/앞날|때 지난|뺀 것/.test(await txt()));
  ok(W+' B4 맨 위다',await p.evaluate(()=>{const a=document.querySelector('#tdcard .aks'),b=document.querySelector('#tdcard .tdl');return a.getBoundingClientRect().bottom<=b.getBoundingClientRect().top+1;}));
  if(OUT)await (await p.$('#tdcard')).screenshot({path:OUT+'/card_'+W+'.png'});
  ok(W+' B5 안 넘치고 단추가 크다',await p.evaluate(m=>{const e=document.querySelector('#tdcard .aks');return document.documentElement.scrollWidth<=innerWidth&&e.scrollWidth<=e.clientWidth+1&&(!m||[...e.querySelectorAll('button,input')].every(x=>x.getBoundingClientRect().height>=43.5));},W<600),await p.evaluate(()=>[...document.querySelectorAll('#tdcard .aks button')].map(x=>[x.className,x.getBoundingClientRect().height])));
  await p.click('#tdcard .akm');ok(W+' B6 나머지 보기',(await names()).length===6);await p.click('#tdcard .akm');
  const row=n=>'#tdcard .akr:has-text("'+n+'")';
  await p.click(row('장보기')+' .skc');ok(W+' C1 한 번에 끝 · 장보기 줄도 지워진다',await p.evaluate(()=>{const s=DB.dietShop;return DB.asks[0].done==='2027-01-06'&&s[0].got==='2027-01-06'&&s[1].got==='2027-01-05'&&!s[1].ask&&!s[2].got;})&&/✓$/.test((await names()).pop()));
  await p.click(row('장보기')+' .skc');ok(W+' C2 되돌리면 장보기도 돌아온다',await p.evaluate(()=>!DB.asks[0].done&&!DB.dietShop[0].got&&DB.dietShop[1].got==='2027-01-05'));
  await p.click(row('값 재기')+' .skc');ok(W+' D1 값 없이 누르면 끝나지 않고 칸으로 간다',await p.evaluate(()=>!DB.asks[1].done&&document.activeElement.dataset.akv==='o2'));
  await p.fill('[data-akv="o2"]','70.5');await p.evaluate(()=>document.activeElement.blur());await p.waitForTimeout(80);ok(W+' D2 적으면 끝난다',await p.evaluate(()=>DB.asks[1].done==='2027-01-06'&&DB.asks[1].v==='70.5'));
  await p.click(row('장보기')+' .akt');ok(W+' E1 글을 누르면 자세히',/내일 도착/.test(await txt()));if(OUT)await (await p.$('#tdcard .aks')).screenshot({path:OUT+'/open_'+W+'.png'});
  await p.evaluate(()=>{AK_OPEN={};renderDaily();});
  await p.click('#tdcard .akr:has(b:text-is("가짜 밀린 것")) .akt');await p.click('#tdcard .rt7b:text-is("안 하기로 한다")');ok(W+' E2 안 함은 따로 남는다',await p.evaluate(()=>DB.asks[2].no==='2027-01-06'&&!DB.asks[2].done)&&/안 하기로 함/.test(await txt()));
  await p.waitForTimeout(2600);ok(W+' F1 서버에 저장',await p.evaluate(()=>{const a=__S.kv.asks;return !!a&&a.data.length===9&&a.data[2].no==='2027-01-06'&&a.data[1].v==='70.5';}));
  ok(W+' F2 할 일·루틴은 그대로',await p.evaluate(()=>window.__r0===JSON.stringify([DB.checks,DB.work,dayRate(todayStr())])));
  const day=d=>p.evaluate(d=>{dayOpenTab(d,'routine');const e=document.querySelector('.aks.medd');return e?{t:e.textContent,c:e.querySelectorAll('.skc').length}:null;},d);
  const f=await day('2027-01-08');ok(W+' G1 앞날은 보이기만 한다',!!f&&/앞날 것/.test(f.t)&&f.c===0,f);
  const g=await day('2027-01-04');ok(W+' G2 지난 날에서도 본다',!!g&&/밀린 것/.test(g.t)&&/안 하기로/.test(g.t)&&g.c===1,g);
  const q=await p.evaluate(()=>{const k=DB;DB=null;window.dispatchEvent(new Event('resize'));return new Promise(r=>setTimeout(()=>{DB=k;r(1);},400));});
  ok(W+' F 에러 0',errs.length===0,errs);await c.close();}));
 await b.close();console.log('t149 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
