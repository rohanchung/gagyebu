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
  ok(W+' A1 식비면 먹은 것 · 장본 것 중 고른다 · 처음은 먹은 것',await p.evaluate(()=>buyKind.offsetHeight>0&&buySeg.children[0].classList.contains('on')&&foodField.offsetHeight>0&&!document.querySelector('.buyr')));
  await p.evaluate(()=>{selOpt(document.getElementById('fCat'),'생활용품');catChange();});ok(W+' A2 식비가 아니면 안 보인다',await p.evaluate(()=>document.getElementById('buyField').style.display==='none'&&buyKind.offsetHeight===0));
  await p.evaluate(()=>{selOpt(document.getElementById('fCat'),'식비');catChange();});
  await p.fill('#fAmt','9000');await click('#txnSave');let T=await txn();ok(W+' A3 재료를 안 적은 식비는 새 칸 없이 그대로',T.length===1&&!('buys' in T[0])&&!('shop' in T[0])&&T[0].amt===9000,T);
  await p.evaluate(()=>txnModal());await p.waitForTimeout(80);await p.fill('#fAmt','12000');await click('.buyo');await p.fill('#buyS','가짜마트');await row(0,{name:'가짜 두부',qty:3,unit:'모',price:6000});await click('.buyc .dchip:has-text("줄 추가")');await row(1,{name:'가짜 고기',qty:400,unit:'g',price:5000});
  ok(W+' B1 재료 값이 있으면 결제액은 합계로 뜬다',await p.inputValue('#fAmt')==='11,000'&&await p.evaluate(()=>fAmt.readOnly));await click('#amtNote button');await p.fill('#fAmt','12000');ok(W+' B1b 다르면 풀어서 적고 차이를 보인다',/재료 합계 11,000원 · 결제액이 1,000원 많다/.test(await p.textContent('#amtNote')),await p.textContent('#amtNote'));await p.locator('#buyField').scrollIntoViewIfNeeded();await shot('txn');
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
  await click('button:has-text("직접 넣기")');await p.fill('#frT','가짜 김치');await click('#frSave');R=await rows();ok(W+' E1 결제 없이 직접 넣는다 · 거래는 안 생긴다',R.some(x=>/가짜 김치/.test(x)&&/넣음/.test(x))&&(await txn()).length===2,R);
  await p.evaluate(()=>{DB.dietShop=[{id:'s1',name:'가짜 계란',qty:'10개',price:7777,got:'2027-01-06'},{id:'s2',name:'가짜 안 산 것'},{id:'s3',name:'가짜 두부',got:'2027-01-06'}];txnModal();});await p.waitForTimeout(80);await p.fill('#fAmt','8000');await click('.buyo');
  await click('.buyc .dchip:has-text("장보기에서 1개")');const Q=await p.evaluate(()=>modal._buys);ok(W+' E2 장보기에서 산 것만 · 어림값은 안 가져온다',Q.length===1&&Q[0].name==='가짜 계란'&&Q[0].qty==='10'&&Q[0].unit==='개'&&!Q[0].price,Q);
  await click('.buyc .dchip:has-text("가짜 두부")');ok(W+' E3 전에 산 재료는 눌러서 · 단위까지',await p.evaluate(()=>modal._buys[1].name==='가짜 두부'&&modal._buys[1].unit==='모'));await row(1,{qty:2,price:5000});await click('#txnSave');
  await shot('have');const F=await p.evaluate(()=>{const e=[...document.querySelectorAll('.frg .frr button')].map(x=>x.getBoundingClientRect().height);return {h:Math.min(...e),ov:document.documentElement.scrollWidth-innerWidth,pl:[...document.querySelectorAll('.frg section')][1].textContent};});ok(W+' F1 넘침 없음 · 폰 44 이상 · 같은 이름은 지난 자리(냉동)로',F.ov<=0&&(W>600||F.h>=44)&&/두부 2모/.test(F.pl),F);
  await p.evaluate(()=>{FR_TAB='price';renderFridge();});await click('.frp summary');const V=await p.textContent('.frp');ok(W+' F2 산 값: 최근 1모 2,500원 · 두 번 삼',/2,500원 \/ 1모/.test(V)&&/2번 삼/.test(V)&&/가짜마트/.test(V),V);await shot('price');
  await p.evaluate(i=>{FR_TAB='have';delTxn(i);renderFridge();},id);R=await rows();ok(W+' G1 거래를 지우면 그 재료만 사라진다',R.filter(x=>/두부/.test(x)).length===1&&/2모/.test(R.filter(x=>/두부/.test(x))[0])&&R.some(x=>/김치/.test(x))&&R.some(x=>/계란 10개/.test(x)),R);
  await p.evaluate(()=>{const t=DB.transactions.filter(x=>x.buys)[0];txnModal(t.id);selOpt(document.getElementById('fCat'),'생활용품');catChange();});await click('#txnSave');R=await rows();ok(W+' G2 식비가 아니게 고치면 재료도 빠진다',R.length===1&&!(await txn()).some(t=>t.buys||t.shop),R);
  await p.evaluate(()=>txnModal());await p.waitForTimeout(80);await p.fill('#fAmt','1000');await click('.buyo');await row(0,{qty:2});await click('#txnSave');ok(W+' G3 이름 없는 줄은 버리지 않고 말한다',/이름이 빈/.test(says[says.length-1])&&(await txn()).length===2,says);
  /* H — 같은 것을 두 번 적지 않는다 (v5.48) */
  await p.evaluate(()=>{closeModal();txnModal();});await p.waitForTimeout(80);await p.evaluate(()=>{selOpt(fCat,'식비');catChange();});
  ok(W+' H1 회색 예시 금액이 값처럼 보이지 않는다',await p.evaluate(()=>fAmt.placeholder==='0'));
  await p.fill('#fFood','가짜 베이글');await click('.buyo');
  ok(W+' H2 장본 것이면 먹은 것 칸은 없고 이름은 따라온다',await p.evaluate(()=>foodField.offsetHeight===0&&modal._buys.length===1&&modal._buys[0].name==='가짜 베이글'&&fFood.value===''));
  await p.fill('#buyS','가짜빵집');await row(0,{qty:21,unit:'개',price:20900});ok(W+' H3 재료 값을 적으면 결제액이 찬다',await p.inputValue('#fAmt')==='20,900',await p.inputValue('#fAmt'));await row(0,{price:20800});ok(W+' H4 값을 고치면 따라온다',await p.inputValue('#fAmt')==='20,800');
  await click('#amtNote button');await p.fill('#fAmt','19800');await row(0,{price:20900});ok(W+' H5 손으로 적은 결제액은 안 바꾼다(할인)',await p.inputValue('#fAmt')==='19,800'&&/1,100원 적다/.test(await p.textContent('#amtNote')));await shot('bagel');
  await p.evaluate(()=>buyMode(0));ok(W+' H6 먹은 것으로 되돌려도 이름이 따라온다',await p.inputValue('#fFood')==='가짜 베이글'&&await p.evaluate(()=>buyField.offsetHeight===0));await p.evaluate(()=>buyMode(1));ok(W+' H7 다시 장본 것이면 적던 줄 그대로',await p.evaluate(()=>modal._buys.length===1&&modal._buys[0].price==='20900'&&modal._buys[0].unit==='개'));
  await click('#txnSave');T=await txn();let L=T[T.length-1];ok(W+' H8 묻지 않고 저장 · 음식 칸은 안 생긴다',L.amt===19800&&L.buys[0].price===20900&&L.shop==='가짜빵집'&&!('food' in L)&&!('slot' in L),L);
  await p.evaluate(()=>txnModal());await p.waitForTimeout(80);await p.evaluate(()=>{selOpt(fCat,'식비');catChange();});await click('.buyo');await row(0,{name:'가짜 우유'});await p.fill('#fAmt','3300');ok(W+' H9 하나만 샀으면 값 칸은 비워도 된다고 말한다',/3,300원으로 적힌다/.test(await p.textContent('#buySum')));await click('#txnSave');T=await txn();L=T[T.length-1];ok(W+' H10 결제액이 그 재료 값',L.buys[0].price===3300&&L.amt===3300,L);
  await p.evaluate(()=>{DB.transactions.push({id:'old1',type:'expense',scope:'personal',cat:'식비',method:DB.cards[0]?DB.cards[0].name:'현금',amt:5000,date:'2027-01-05',memo:'',food:'가짜 옛 음식',slot:'l',buys:[{id:'ob',name:'가짜 옛 재료',price:5000}]});txnModal('old1');});await p.waitForTimeout(80);await click('#txnSave');T=await txn();L=T.filter(x=>x.id==='old1')[0];ok(W+' H11 둘 다 적힌 옛 거래는 열었다 저장해도 안 잃는다',L.food==='가짜 옛 음식'&&L.slot==='l'&&L.buys.length===1,L);
  await p.evaluate(()=>txnModal('old1'));await p.waitForTimeout(80);const cc=await p.evaluate(()=>{const c=document.querySelector('#fCatChips .on');const a=!!c===(fCat.offsetHeight===0),m=document.getElementById('catMore');if(!m)return a;m.click();const b=fCat.offsetHeight>0;return a&&b;});ok(W+' H12 단추에 보이는 과목은 목록에 또 안 나온다 · 전체는 펼친다',cc);await p.evaluate(()=>closeModal());
  /* M — 결제액은 재료 합계 (v5.49) */
  await p.evaluate(()=>txnModal());await p.waitForTimeout(80);await p.evaluate(()=>{selOpt(fCat,'식비');catChange();});await p.fill('#fAmt','500');await click('.buyo');await row(0,{name:'가짜 갑',price:21000});const amt=()=>p.evaluate(()=>[fAmt.value,fAmt.readOnly,amtLabel.textContent,(document.querySelector('.modal').innerText.match(/21,000/g)||[]).length]);
  let M=await amt();ok(W+' M1 먼저 적은 금액이 있어도 합계로 · 입력칸이 아니다 · 「재료 합」 줄은 없다',M[0]==='21,000'&&M[1]&&M[2]==='재료 합계'&&!/재료 합/.test(await p.textContent('#buySum')),M);await shot('sum');await click('.buyc .dchip');ok(W+' M1b 빈 칸 이름이 안 잘린다',await p.evaluate(()=>{const c=document.createElement('canvas').getContext('2d');return [...document.querySelectorAll('.buyr input')].every(e=>{const s=getComputedStyle(e);c.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;return c.measureText(e.placeholder).width<=e.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)+0.5;});}));await p.locator('.buyr').nth(1).locator('button').click();
  await click('.buyc .dchip');await row(1,{name:'가짜 을',price:4000});ok(W+' M2 줄을 더하면 바로',await p.inputValue('#fAmt')==='25,000');await p.locator('.buyr').nth(1).locator('button').click();ok(W+' M3 빼도 바로',await p.inputValue('#fAmt')==='21,000');
  await row(0,{price:''});M=await amt();ok(W+' M4 값을 다 지우면 다시 직접 적는다',M[0]===''&&!M[1]&&M[2]==='금액',M);await row(0,{price:21000});await click('#txnSave');T=await txn();const mid=T[T.length-1].id;ok(W+' M5 합계로 저장',T[T.length-1].amt===21000);
  await p.evaluate(i=>txnModal(i),mid);await p.waitForTimeout(80);M=await amt();ok(W+' M6 다시 열어도 합계 표시',M[0]==='21,000'&&M[1],M);await p.evaluate(()=>buyMode(0));M=await amt();ok(W+' M7 먹은 것으로 바꾸면 금액은 남고 입력칸으로',M[0]==='21,000'&&!M[1],M);await p.evaluate(()=>closeModal());
  await p.evaluate(()=>{DB.transactions.push({id:'fix1',type:'expense',scope:'personal',cat:'식비',method:'가짜카드',card:true,amt:30000,date:'2027-01-05',memo:''});txnModal('fix1');});await p.waitForTimeout(80);await p.evaluate(()=>buyMode(1));await row(0,{name:'가짜 일부',price:9000});M=await amt();
  ok(W+' M8 이미 적힌 결제액은 안 덮고 차이를 보인다',M[0]==='30,000'&&!M[1]&&/재료 합계 9,000원 · 결제액이 21,000원 많다/.test(await p.textContent('#amtNote')),[M,await p.textContent('#amtNote')]);await click('#txnSave');T=await txn();ok(W+' M9 저장해도 결제액 그대로',T.filter(x=>x.id==='fix1')[0].amt===30000);
  await p.evaluate(()=>txnModal('fix1'));await p.waitForTimeout(80);await click('#amtNote button');ok(W+' M10 누르면 합계로 맞춘다',await p.inputValue('#fAmt')==='9,000'&&await p.evaluate(()=>fAmt.readOnly));await p.evaluate(()=>{selOpt(fCat,'생활용품');catChange();});ok(W+' M11 다른 과목으로 바꾸면 입력칸으로 돌아온다',await p.evaluate(()=>!fAmt.readOnly&&amtNote.style.display==='none'));await p.evaluate(()=>closeModal());
  /* I — 할부를 아무리 길게 잡아도 창이 안 늘어난다 (v5.48) */
  await p.evaluate(()=>{DB.cards[0].name='가짜 아주 긴 이름의 신용카드 플래티넘';DB.accounts[0].name='가짜은행 주거래 통장 이름이 긴 것';txnModal();selOpt(fMethod,DB.cards[0].name);methodChange();fAmt.value='12,345,678';instPreview();});
  const I=await p.evaluate(()=>[...instSeg.children].map(b=>{b.click();const M=document.querySelector('.modal'),m=M.getBoundingClientRect();return {t:b.textContent,h:M.scrollHeight,over:M.scrollWidth-M.clientWidth,cut:[...instSeg.children].filter(e=>e.scrollWidth>e.clientWidth+1).length,out:[...M.querySelectorAll('.field,.seg,input,select')].filter(e=>e.offsetWidth&&e.getBoundingClientRect().right>m.right-4).length,s:instHint.textContent};}));
  ok(W+' I1 일시불부터 24개월까지 창 높이가 같다',new Set(I.map(x=>x.h)).size===1,I.map(x=>x.t+x.h));ok(W+' I2 넘치거나 잘리는 칸이 없다',I.every(x=>x.over<=0&&!x.cut&&!x.out),I);
  ok(W+' I3 매달 금액 · 첫 달 우수리 · 끝나는 달',/매달 514,403원 · 첫 달 514,409원/.test(I[5].s)&&/~ 2028년 12월/.test(I[5].s)&&/1월 결제분 12,345,678원/.test(I[0].s),I[5].s);
  const J=await p.evaluate(()=>{const y=['methodField','payKindField'].map(i=>document.getElementById(i).querySelector('label').getBoundingClientRect().top);return {d:Math.abs(y[0]-y[1]),c:Math.min(...[...document.querySelectorAll('.txcchips .dchip,.txdate .dchip')].map(e=>e.offsetHeight))};});ok(W+' I4 이름줄이 나란하고 폰 단추 44px',J.d<1&&(W>600||J.c>=44),J);await p.evaluate(()=>closeModal());
  /* K — 과목이 결제수단을 정한다 (v5.48) */
  await p.evaluate(()=>{DB.cards=[{id:'c1',name:'가짜카드',type:'credit',payDay:25,closeDay:12,acct:'m'},{id:'c2',name:'가짜통신카드',type:'credit',payDay:25,closeDay:12,acct:'m'},{id:'c3',name:'가짜사업체크',type:'check',acct:'m'}];
    DB.accounts.push({id:'m2',name:'가짜월세통장',group:'현금성',mode:'auto',opening:{date:'2026-12-01',amount:100},hist:[]});['통신비','월세','구독','카페','바뀐것','한번'].forEach((n,i)=>DB.categories.push({id:'z'+i,name:n,type:'expense'}));let i=0;
    const T=(cat,method,o)=>DB.transactions.push(Object.assign({id:'u'+(++i),type:'expense',scope:'personal',cat,method,amt:1000,date:'2026-12-'+String(i%28+1).padStart(2,'0'),memo:''},o||{}));
    for(let k=0;k<4;k++)T('통신비','가짜통신카드');for(let k=0;k<3;k++)T('월세','이체',{acct:'m2'});for(let k=0;k<3;k++)T('구독','가짜사업체크',{scope:'business'});for(let k=0;k<4;k++){T('카페','가짜카드');T('카페','현금');}
    for(let k=0;k<9;k++)T('바뀐것','현금',{date:'2026-11-0'+(k+1)});for(let k=0;k<3;k++)T('바뀐것','가짜통신카드',{date:'2026-12-2'+k});T('한번','현금');});
  const pick=async n=>p.evaluate(n=>{selOpt(fCat,n);catChange();return {m:fMethod.value,s:modal._scope,seg:[...document.querySelectorAll('#txnBody .seg')][0].querySelector('.on').textContent,a:fAcct.value,u:methodUsual.textContent};},n);
  await p.evaluate(()=>txnModal());await p.waitForTimeout(60);const def=await p.evaluate(()=>fMethod.value);let k=await pick('통신비');ok(W+' K1 늘 쓰던 카드가 저절로',k.m==='가짜통신카드'&&/늘 쓰던/.test(k.u),k);
  k=await pick('월세');ok(W+' K2 이체면 출금계좌까지',k.m==='이체'&&k.a==='m2',k);k=await pick('구독');ok(W+' K3 사업으로만 쓰던 과목은 사업까지',k.m==='가짜사업체크'&&k.s==='business'&&k.seg==='사업',k);
  k=await pick('카페');ok(W+' K4 갈리는 과목은 정하지 않고 기본으로 돌아온다',k.m===def&&k.s==='personal'&&k.seg==='개인'&&!k.u,k);k=await pick('바뀐것');ok(W+' K5 카드를 바꾸면 세 번 만에 따라온다',k.m==='가짜통신카드',k);k=await pick('한번');ok(W+' K6 한 번 쓴 것으로는 정하지 않는다',k.m===def,k);
  await p.selectOption('#fMethod','현금');k=await pick('통신비');ok(W+' K7 손으로 고른 결제수단은 안 덮는다',k.m==='현금'&&!k.u,k);
  await p.evaluate(()=>{closeModal();txnModal();});await p.waitForTimeout(60);await pick('통신비');await p.evaluate(()=>setScope([...document.querySelectorAll('#txnBody .seg')][0].children[1],'business'));ok(W+' K8 사업을 눌러도 고른 과목은 그대로',await p.evaluate(()=>fCat.value==='통신비'&&modal._scope==='business'));
  await p.evaluate(()=>{closeModal();DB.categories.push({id:'zz',name:'둘다',type:'expense'});for(let k=0;k<4;k++){DB.transactions.push({id:'w'+k,type:'expense',scope:'personal',cat:'둘다',method:'가짜통신카드',amt:1,date:'2026-12-0'+(k+1)},{id:'x'+k,type:'expense',scope:'business',cat:'둘다',method:'이체',acct:'m2',amt:1,date:'2026-12-0'+(k+1)});}txnModal();});await p.waitForTimeout(60);
  k=await pick('둘다');const k2=await p.evaluate(()=>{const s=[...document.querySelectorAll('#txnBody .seg')][0];setScope(s.children[1],'business');const a=[fMethod.value,fAcct.value,acctField.style.display];setScope(s.children[0],'personal');return a.concat(fMethod.value);});ok(W+' K10 개인과 사업이 다르면 누를 때마다 따라온다',k.m==='가짜통신카드'&&k2[0]==='이체'&&k2[1]==='m2'&&k2[2]==='block'&&k2[3]==='가짜통신카드',[k,k2]);
  await p.evaluate(()=>{closeModal();txnModal('u1');});await p.waitForTimeout(60);k=await pick('월세');ok(W+' K9 옛 거래를 고칠 때는 안 바꾼다',k.m==='가짜통신카드',k);await p.evaluate(()=>closeModal());
  /* L — 가계부 목록의 할부·카드결제 줄이 칸을 안 벗어난다 (v5.49) */
  const LL=await p.evaluate(async()=>{const d='2027-01-06',n=DB.transactions.length;[2,5,12,24].forEach((k,i)=>DB.transactions.push({id:'in'+i,type:'expense',scope:'personal',cat:'식비',method:'가짜통신카드',card:true,inst:k,instDone:k>2?1:0,amt:12345678,date:d,memo:''}));
    DB.transactions.push({id:'stx',type:'settle',cat:'카드결제',acct:'m',cycle:'2027-01',method:'가짜통신카드 결제',amt:12345678,date:d,catMix:{'가짜아주긴계정과목이름':1234567,'의료보험및건강':234567,'선물및경조사비':34567,'구독서비스요금':999999}});gotoTab('cal');renderCal();renderDay(d);await new Promise(r=>setTimeout(r,60));
    const P=document.getElementById('dayPanel'),R=P.getBoundingClientRect(),x=[...P.querySelectorAll('.instline')].map(e=>e.textContent),out=[...P.querySelectorAll('.instline,.instline span')].filter(e=>e.getBoundingClientRect().right>R.right-4).length,pg=document.documentElement.scrollWidth-innerWidth;DB.transactions.length=n;renderCal();return {n:x.length,x,out,ov:P.scrollWidth-P.clientWidth,pg};});
  ok(W+' L1 할부 24개월도 카드결제 구성도 칸 안에',LL.n>=5&&!LL.out&&LL.ov<=0&&LL.pg<=0,LL);ok(W+' L2 매달 금액 · 기간 · 낸 횟수',LL.x.some(s=>/매달 2,469,135.*1월~5월.*1\/5 결제/.test(s))&&LL.x.some(s=>/~2028년 12월/.test(s))&&!LL.x.some(s=>/월월/.test(s)),LL.x);
  ok(W+' Z 오류 없음',!errs.length,errs);await c.close();}));
 await b.close();console.log('t128 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
