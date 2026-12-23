/* t117 — ☀️ 「오늘」 카드 · 📱 폰 아래 메뉴 (v5.35 · 2027 기획 id 114 · U1·U2·F-5)
   🔒 할 것은 셋까지 · 새로 저장하지 않는다 · 메뉴의 주인은 .side 그대로 · PC 는 안 바뀐다 */
const {chromium}=require('playwright');const path=require('path');
const file=process.argv[2]||path.join(__dirname,'..','index.html');
let pass=0,fail=0;const bad=[];
const ok=(n,c,x)=>{if(c)pass++;else{fail++;bad.push(n+(x!==undefined?'  → '+x:''));}};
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
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||(require('fs').existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined)});
 try{
  const ctx=await b.newContext({viewport:{width:390,height:844}});
  await ctx.clock.setFixedTime(new Date('2027-01-05T10:00:00+09:00'));
  await ctx.addInitScript(FAKE);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await p.route('**/*supabase*',r=>r.abort());
  await p.goto('file://'+file);await p.waitForTimeout(2500);


  await p.evaluate(()=>{DB.saju=Object.assign(DB.saju||{},{ilgan:'丙',gongmang:['戌','亥'],natal:{year:'己巳',month:'丙子',day:'丙寅',hour:'戊子'}});renderDaily();});
  const C=()=>p.evaluate(()=>{const c=document.getElementById('tdcard');return {n:c.querySelectorAll('.tdt').length,t:c.innerText,ow:document.documentElement.scrollWidth,iw:innerWidth};});
  let c=await C();
  ok('A1 할 것은 셋까지 · 종류가 고루',c.n===3&&/가짜 오늘 낼 돈 12,000/.test(c.t)&&/가짜 오늘 일/.test(c.t)&&/행정사 드릴/.test(c.t),JSON.stringify(c));
  ok('A2 넘친 것은 수로 말한다',/그 밖에 [2-9]개/.test(c.t),c.t);
  ok('A3 일진 한 줄',/일진 ../.test(c.t));
  ok('A4 폰 폭 안 넘침',c.ow<=c.iw,c.ow+'/'+c.iw);
  await p.click('#tdcard .tdck');await p.waitForTimeout(200);
  ok('A5 여기서 업무를 끝낸다',await p.evaluate(()=>DB.work.tasks.find(x=>x.id==='w2').status==='done'));
  await p.evaluate(()=>[...document.querySelectorAll('#tdcard .tdq button')].find(b=>/지출/.test(b.textContent)).click());
  ok('A6 지출 적기 = 오늘 날짜 거래 창',await p.evaluate(()=>ov.classList.contains('on')&&/2027-01-05/.test(modal.innerHTML)));await p.evaluate(()=>closeModal());
  await p.evaluate(()=>[...document.querySelectorAll('#tdcard .tdq button')].find(b=>/식사/.test(b.textContent)).click());await p.waitForTimeout(200);
  ok('A7 식사 → 오늘 서랍 식사 칸',await p.evaluate(()=>dayOpen()&&dailyTab()==='meal'&&curDate()===todayStr()));await p.evaluate(()=>dayOpenSet(false));
  const N=()=>p.evaluate(()=>{const b=document.getElementById('bnav').getBoundingClientRect(),v=x=>getComputedStyle(document.querySelector(x)).display;return {h:b.height,bot:Math.round(innerHeight-b.bottom),side:v('.sidewrap'),nav:v('#bnav'),on:(document.querySelector('#bnav .on')||{}).textContent||'',cur:navCur()};});
  let n=await N();
  ok('B1 폰: 아래 다섯 칸 · 위 메뉴 줄은 없다',n.nav==='flex'&&n.side==='none'&&n.bot===0&&n.h>=56&&/오늘/.test(n.on),JSON.stringify(n));
  await p.click('#bnav [data-b="cal"]');n=await N();ok('B2 가계부로 간다',n.cur==='cal'&&/가계부/.test(n.on),JSON.stringify(n));
  await p.click('#bnav [data-b="more"]');await p.waitForTimeout(100);
  const M=await p.evaluate(()=>{const m=[...document.querySelectorAll('.side .m[data-v]')],r=m.map(x=>x.getBoundingClientRect());return {n:m.length,seen:r.filter(x=>x.width>60&&x.height>=44).length,ov:document.querySelector('.sidewrap').scrollWidth<=innerWidth};});
  ok('B3 더보기에 메뉴 전부 · 높이 44px 이상',M.n===M.seen&&M.n>=20&&M.ov,JSON.stringify(M));
  await p.click('.side .m[data-v="tax"]');await p.waitForTimeout(100);n=await N();
  ok('B4 고르면 닫히고 「더보기」가 켜진다',n.side==='none'&&n.cur==='tax'&&/더보기/.test(n.on),JSON.stringify(n));
  await p.click('#bnav [data-b="more"]');await p.mouse.click(190,60);n=await N();ok('B5 바깥을 누르면 닫힌다',n.side==='none'&&n.cur==='tax');
  await p.goBack();await p.waitForTimeout(150);n=await N();ok('B6 뒤로가기는 앞 화면 · 아래 표시도 따라간다',n.cur==='cal'&&/가계부/.test(n.on),JSON.stringify(n));
  await p.evaluate(()=>{HJ.ok=true;HJ.items={z:{id:'z',subj:'민법총칙',kind:'ox',src:'기출',year:2025,q:'가짜 문항',ans:'O',status:'ok'}};HJ.cards={};HJ.st={};dailyGo('hj');hjGo();});await p.waitForTimeout(150);
  n=await N();ok('B7 문제를 푸는 동안 메뉴가 숨는다',n.nav==='none',JSON.stringify(n));
  await p.evaluate(()=>hjSetTab('home'));await p.waitForTimeout(150);n=await N();ok('B8 드릴을 나가면 다시 나온다',n.nav==='flex');
  await p.setViewportSize({width:1280,height:800});await p.waitForTimeout(500);n=await N();
  ok('B9 PC 는 옆 메뉴 그대로',n.nav==='none'&&n.side!=='none');
  await p.evaluate(()=>{DB.work.tasks=[];DB.planned=[];DB.routines=[];DB.ui.stView='n4';gotoTab('daily');});c=await C();
  ok('A8 걸린 것이 없으면 없다고 말한다',/오늘 걸린 것이 없다/.test(c.t),c.t);
  ok('Z 에러 없음',errs.length===0,errs.join(' | '));
  await ctx.close();
 }catch(e){fail++;bad.push('예외 '+e.message);}finally{await b.close();}
 console.log('t117 '+pass+'/'+(pass+fail)+(bad.length?'\n  ✗ '+bad.join('\n  ✗ '):''));process.exit(fail?1:0);
})();
