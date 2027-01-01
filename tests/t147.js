/* t147 — v5.80 화장대 (값은 전부 지어낸 것) */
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
  const P=l=>p.evaluate(x=>{const o=vnParse(x);delete o.raw;return o;},l),eq=(a,b)=>JSON.stringify(Object.entries(a).sort())===JSON.stringify(Object.entries(b).sort());
  for(const [l,w] of [['가짜크림 2500 2개 15ml 새것',{name:'가짜크림 2500',n:2,size:'15ml',st:'new'}],['가짜크림 2500 1개 15ml 쓰던 것',{name:'가짜크림 2500',n:1,size:'15ml',st:'use'}],['가짜샷 100 15ea (가게. 2/27부터)',{name:'가짜샷 100',n:15,note:'가게. 2/27부터'}],
    ['가짜로션',{name:'가짜로션'}],['가짜로션 12/20 뜯음',{name:'가짜로션',st:'use',open:'2026-12-20'}],['가짜로션 뜯음 1/3 2028-05-01',{name:'가짜로션',st:'use',open:'2027-01-03',exp:'2028-05-01'}],['가짜 퀵 크림 새 것',{name:'가짜 퀵 크림',st:'new'}]]){const r=await P(l);ok(W+' A 「'+l+'」',eq(r,w),r);}
  for(const l of ['2개 15ml','로션 새것 쓰던 것','로션 2/30','로션 2개 3개','로션 0개','로션 2027-03-01 뜯음']){const r=await P(l);ok(W+' B 못 읽음 「'+l+'」',!!r.err,r);}
  await p.evaluate(()=>{DB.fridge=[{id:'z1',name:'가짜 햄',at:'2027-01-02'}];DB.items=[{id:'i1',name:'가짜 물건',price:0}];window.__it=JSON.stringify([DB.fridge,DB.items,DB.transactions]);gotoTab('vanity');});
  ok(W+' C0 처음엔 넣는 법을 말한다',/한 줄에 하나씩/.test(await p.textContent('#v-vanity')));
  ok(W+' C1 냉장고 바로 옆 탭',await p.evaluate(()=>{const v=HUBS.store.v;return v[v.indexOf('fridge')+1]==='vanity';}));
  await p.click('#v-vanity button:has-text("화장품 넣기")');ok(W+' C2 빈 칸이면 저장이 안 눌린다',await p.isDisabled('#vnSave'));
  await p.fill('#vnT','가짜크림 2500 2개 15ml 새것\n가짜크림 2500 1개 15ml 쓰던 것\n가짜샷 100 15ea (가게. 2/27부터)\n아주아주 긴 이름을 가진 가짜 수분 톤업 진정 집중 크림 대용량 기획 세트 1000ml (아주 긴 메모를 일부러 적어 본다 정말 길게)\n가짜로션\n로션 2/30');
  if(OUT)await p.screenshot({path:OUT+'/add_'+W+'.png'});
  await p.click('#vnSave');ok(W+' D1 다섯 개 들어가고 못 읽은 줄은 남는다',(await p.inputValue('#vnT'))==='로션 2/30'&&await p.evaluate(()=>DB.health.vanity.length===5));
  ok(W+' D2 모르는 칸은 비어 있다',await p.evaluate(()=>{const x=DB.health.vanity[4];return Object.keys(x).sort().join()==='at,id,name'&&!DB.health.vanity[1].open;}));
  await p.evaluate(()=>closeModal());const rows=()=>p.evaluate(()=>[...document.querySelectorAll('#v-vanity .frg .sec')].map(e=>e.querySelector('h4').textContent+':'+e.querySelectorAll('.frr').length));
  ok(W+' D3 쓰는 중·새것·모름으로 갈린다',JSON.stringify(await rows())==='["쓰는 중 1:1","새것 1:1","상태 모름 3:3"]',await rows());
  if(OUT)await p.screenshot({path:OUT+'/list_'+W+'.png',fullPage:true});
  ok(W+' D4 안 넘치고 단추가 크다',await p.evaluate(m=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('#v-vanity .frr .ghost')].every(b=>{const r=b.getBoundingClientRect();return r.right<=innerWidth&&(!m||(r.height>=44&&r.width>=44));}),W<600));
  await p.click('#v-vanity button:text-is("뜯기")');ok(W+' E1 둘 중 하나만 뜯고 오늘이 뜯은 날',await p.evaluate(()=>{const v=DB.health.vanity,y=v[5];return v[0].n===1&&v[0].st==='new'&&!v[0].open&&y.st==='use'&&y.open==='2027-01-06'&&y.n===1&&y.size==='15ml';}));
  await p.click('#v-vanity button:text-is("뜯기")');ok(W+' E2 마지막 하나는 그 줄이 옮겨 간다',await p.evaluate(()=>DB.health.vanity.length===6&&DB.health.vanity[0].st==='use'));
  await p.click('#v-vanity button:text-is("−1개")');ok(W+' E3 하나 줄이기',await p.evaluate(()=>DB.health.vanity[2].n===14));
  await p.click('#v-vanity .frr:has-text("가짜로션") button:text-is("다 씀")');ok(W+' E4 다 씀',await p.evaluate(()=>DB.health.vanity[4].gone==='2027-01-06')&&/다 쓴 것 1개/.test(await p.textContent('#v-vanity')));
  await p.click('#v-vanity summary');await p.click('#v-vanity button:text-is("되돌리기")');ok(W+' E5 되돌리기',await p.evaluate(()=>!DB.health.vanity[4].gone));
  await p.click('#v-vanity .frn:has-text("가짜로션")');await p.fill('#vnZ','80ml');await p.click('#vnS button:has-text("새것")');await p.fill('#vnE','2026-12-01');ok(W+' F0 고치는 칸이 창 밖으로 안 나간다',await p.evaluate(()=>{const s=document.getElementById('vnSave').parentNode,R=s.getBoundingClientRect();return [...s.querySelectorAll('input,button')].every(i=>{const r=i.getBoundingClientRect();return r.left>=R.left&&r.right<=R.right-8;});}));if(OUT)await p.screenshot({path:OUT+'/edit_'+W+'.png'});await p.click('#vnSave');
  ok(W+' F1 고치기 · 지난 유통기한',await p.evaluate(()=>{const x=DB.health.vanity[4];return x.size==='80ml'&&x.st==='new'&&!('open' in x)&&!('n' in x);})&&/2026\/12\/1 지남/.test(await p.textContent('#v-vanity')));
  p.once('dialog',d=>d.accept());await p.click('#v-vanity .frn:has-text("가짜로션")');await p.click('button:text-is("지우기")');ok(W+' F2 지우기',await p.evaluate(()=>DB.health.vanity.length===5));
  await p.waitForTimeout(2600);ok(W+' G1 서버 health/rest 에 저장',await p.evaluate(()=>{const r=__S.kv['health/rest'];return !!r&&r.data.vanity.length===5;}),await p.evaluate(()=>__S.keys));
  ok(W+' G2 냉장고·물품·거래는 그대로',await p.evaluate(()=>window.__it===JSON.stringify([DB.fridge,DB.items,DB.transactions])));
  await p.evaluate(()=>gotoTab('fridge'));ok(W+' G3 냉장고에 안 섞인다',!/가짜크림/.test(await p.textContent('#v-fridge')));
  const q=await p.evaluate(()=>{const k=DB;DB=null;window.dispatchEvent(new Event('resize'));return new Promise(r=>setTimeout(()=>{DB=k;r(1);},400));});
  ok(W+' F 에러 0',errs.length===0,errs);await c.close();}));
 await b.close();console.log('t147 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
