/* t128 — v5.44 냉장고: 식비 한 건에 산 곳과 재료 · 냉장고는 거래를 읽는다 (값은 전부 지어낸 것) */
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
};
const OUT=process.argv[3];
(async()=>{const b=await chromium.launch();
 await Promise.all([[1440,900],[375,800]].map(async([W,H])=>{const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600});await c.clock.setFixedTime(new Date('2027-01-06T18:00:00+09:00'));await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[],says=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{says.push(d.message());d.accept();});
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1200);
  const txn=()=>p.evaluate(()=>DB.transactions.map(t=>Object.assign({},t))),rows=()=>p.evaluate(()=>[...document.querySelectorAll('#v-fridge .frg .frr')].map(e=>e.querySelector('.frn').textContent)),spent=()=>p.evaluate(()=>catMonth('2027-01')['식비']||0);
  const shot=async k=>{if(OUT)await p.screenshot({path:OUT+'/fr_'+k+'_'+W+'.png'});},click=(sel)=>p.click(sel);
  const row=async(i,o)=>{const r=p.locator('#buyField .buyr').nth(i);for(const k in o)await r.locator('.b_'+k).fill(String(o[k]));};
  await p.evaluate(()=>{['간식/편의점','생활용품'].forEach(x=>{if(!DB.categories.some(c=>c.name===x))DB.categories.push({id:x,name:x,type:'expense',isFood:x!=='생활용품'});});var f=DB.categories.filter(c=>c.name==='식비')[0];if(!f)DB.categories.push({id:'f',name:'식비',type:'expense',isFood:true});else f.isFood=true;DB.transactions=[];gotoTab('fridge');});
  ok(W+' A0 빈 냉장고는 어디서 적는지 말해 준다',/산 재료 적기/.test(await p.textContent('#v-fridge')));
  await p.evaluate(()=>txnModal());await p.waitForTimeout(80);
  ok(W+' A1 식비면 단추 하나만 · 접힌 채',await p.evaluate(()=>document.querySelectorAll('#buyField button').length===1&&!document.querySelector('.buyr')));
  await p.evaluate(()=>{selOpt(document.getElementById('fCat'),'생활용품');catChange();});ok(W+' A2 식비가 아니면 안 보인다',await p.evaluate(()=>document.getElementById('buyField').style.display==='none'));
  await p.evaluate(()=>{selOpt(document.getElementById('fCat'),'식비');catChange();});
  await p.fill('#fAmt','9000');await click('#txnSave');let T=await txn();ok(W+' A3 재료를 안 적은 식비는 새 칸 없이 그대로',T.length===1&&!('buys' in T[0])&&!('shop' in T[0])&&T[0].amt===9000,T);
  await p.evaluate(()=>txnModal());await p.waitForTimeout(80);await p.fill('#fAmt','12000');await click('.buyo');await p.fill('#buyS','가짜마트');await row(0,{name:'가짜 두부',qty:3,unit:'모',price:6000});await click('.buyc .dchip:has-text("줄 추가")');await row(1,{name:'가짜 고기',qty:400,unit:'g',price:5000});
  ok(W+' B1 합과 차이를 적고 막지 않는다',/재료 합 11,000원 · 결제액보다 1,000원 적다/.test(await p.textContent('#buySum')),await p.textContent('#buySum'));await p.locator('#buyField').scrollIntoViewIfNeeded();await shot('txn');
  const m=await p.evaluate(()=>{const M=document.querySelector('.modal');return {ov:M.scrollWidth-M.clientWidth,h:Math.min(...[...document.querySelectorAll('#buyField button,.buyr input')].map(e=>e.getBoundingClientRect().height))};});ok(W+' B2 창이 옆으로 안 넘친다 · 폰은 44 이상',m.ov<=0&&(W>600||m.h>=44),m);
  await click('#txnSave');T=await txn();const id=T[1].id;ok(W+' B3 거래는 한 건 · 식비는 한 번만',T.length===2&&T[1].buys.length===2&&T[1].shop==='가짜마트'&&T[1].buys[0].qty===3&&await spent()===21000,T[1]);
  let R=await rows();ok(W+' B4 냉장고에 두 줄이 바로',R.length===2&&/두부 3모/.test(R.join())&&/고기 400g/.test(R.join())&&/1\/6 삼 · 가짜마트/.test(R[0]),R);
  await p.waitForTimeout(2600);ok(W+' B5 서버로 간다',await p.evaluate(i=>{const t=__S.kv.transactions.data.filter(x=>x.id===i)[0];return t&&t.buys.length===2&&t.shop==='가짜마트';},id));
  await click('[aria-label="가짜 두부 줄이기"]');await click('[aria-label="가짜 고기 줄이기"]');R=await rows();ok(W+' C1 줄이기: 세는 것은 하나 · 무게는 1/4',/두부 2모/.test(R.join())&&/고기 300g/.test(R.join()),R);
  await p.waitForTimeout(2600);ok(W+' C2 줄인 양이 서버에 · 거래의 양은 그대로',await p.evaluate(i=>{const f=__S.kv.fridge&&__S.kv.fridge.data;return f&&f.length===2&&DB.transactions.filter(x=>x.id===i)[0].buys[0].qty===3;},id));
  await p.evaluate(i=>txnModal(i),id);await p.waitForTimeout(80);await click('#txnSave');R=await rows();ok(W+' D1 같은 거래를 다시 저장해도 두 배가 안 된다 · 줄인 양도 남는다',R.length===2&&/두부 2모/.test(R.join())&&(await txn()).length===2,R);
  await p.evaluate(i=>txnModal(i),id);await p.waitForTimeout(80);await row(0,{qty:5});await p.locator('.buyr').nth(1).locator('button').click();await click('#txnSave');R=await rows();ok(W+' D2 양을 5로 고치면 먹은 하나를 뺀 4 · 뺀 줄은 사라진다',R.length===1&&/두부 4모/.test(R[0]),R);
  await click('[aria-label="가짜 두부 다 먹음"]');ok(W+' D3 다 먹음',(await rows()).length===0);await click('.frgo summary');await click('.frgo button');R=await rows();ok(W+' D4 되돌리면 남은 양 그대로',R.length===1&&/4모/.test(R[0]),R);
  await click('#v-fridge .frn');await p.fill('#frL','2.5');await click('#frP button:has-text("냉동")');await p.fill('#frE','2027-01-09');await click('#frSave');const Z=await p.evaluate(()=>[...document.querySelectorAll('.frg section')].map(e=>e.textContent));ok(W+' D5 남은 양·자리·유통기한을 고친다',/2.5모/.test(Z[1])&&/유통기한 1\/9/.test(Z[1]),Z);
  await click('button:has-text("직접 넣기")');await p.fill('#frN','가짜 김치');await click('#frSave');R=await rows();ok(W+' E1 결제 없이 직접 넣는다 · 거래는 안 생긴다',R.some(x=>/가짜 김치/.test(x)&&/넣음/.test(x))&&(await txn()).length===2,R);
  await p.evaluate(()=>{DB.dietShop=[{id:'s1',name:'가짜 계란',qty:'10개',price:7777,got:'2027-01-06'},{id:'s2',name:'가짜 안 산 것'},{id:'s3',name:'가짜 두부',got:'2027-01-06'}];txnModal();});await p.waitForTimeout(80);await p.fill('#fAmt','8000');await click('.buyo');
  await click('.buyc .dchip:has-text("장보기에서 1개")');const Q=await p.evaluate(()=>modal._buys);ok(W+' E2 장보기에서 산 것만 · 어림값은 안 가져온다',Q.length===1&&Q[0].name==='가짜 계란'&&Q[0].qty==='10'&&Q[0].unit==='개'&&!Q[0].price,Q);
  await click('.buyc .dchip:has-text("가짜 두부")');ok(W+' E3 전에 산 재료는 눌러서 · 단위까지',await p.evaluate(()=>modal._buys[1].name==='가짜 두부'&&modal._buys[1].unit==='모'));await row(1,{qty:2,price:5000});await click('#txnSave');
  await shot('have');const F=await p.evaluate(()=>{const e=[...document.querySelectorAll('.frg .frr button')].map(x=>x.getBoundingClientRect().height);return {h:Math.min(...e),ov:document.documentElement.scrollWidth-innerWidth,pl:[...document.querySelectorAll('.frg section')][1].textContent};});ok(W+' F1 넘침 없음 · 폰 44 이상 · 같은 이름은 지난 자리(냉동)로',F.ov<=0&&(W>600||F.h>=44)&&/두부 2모/.test(F.pl),F);
  await p.evaluate(()=>{FR_TAB='price';renderFridge();});await click('.frp summary');const V=await p.textContent('.frp');ok(W+' F2 산 값: 최근 1모 2,500원 · 두 번 삼',/2,500원 \/ 1모/.test(V)&&/2번 삼/.test(V)&&/가짜마트/.test(V),V);await shot('price');
  await p.evaluate(i=>{FR_TAB='have';delTxn(i);renderFridge();},id);R=await rows();ok(W+' G1 거래를 지우면 그 재료만 사라진다',R.filter(x=>/두부/.test(x)).length===1&&/2모/.test(R.filter(x=>/두부/.test(x))[0])&&R.some(x=>/김치/.test(x))&&R.some(x=>/계란 10개/.test(x)),R);
  await p.evaluate(()=>{const t=DB.transactions.filter(x=>x.buys)[0];txnModal(t.id);selOpt(document.getElementById('fCat'),'생활용품');catChange();});await click('#txnSave');R=await rows();ok(W+' G2 식비가 아니게 고치면 재료도 빠진다',R.length===1&&!(await txn()).some(t=>t.buys||t.shop),R);
  await p.evaluate(()=>txnModal());await p.waitForTimeout(80);await p.fill('#fAmt','1000');await click('.buyo');await row(0,{qty:2});await click('#txnSave');ok(W+' G3 이름 없는 줄은 버리지 않고 말한다',/이름이 빈/.test(says[says.length-1])&&(await txn()).length===2,says);
  ok(W+' Z 오류 없음',!errs.length,errs);await c.close();}));
 await b.close();console.log('t128 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
