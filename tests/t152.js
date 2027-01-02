/* t152 — v5.85 식사 ↔ 냉장고 태그: 치면 뜨고 · 고르면 빠지고 · 빼면 돌아온다 (값은 전부 지어낸 것) */
const {chromium}=require('playwright');const file=require('path').resolve(process.argv[2]),out=process.argv[3];let n=0,bad=0;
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
(async()=>{const b=await chromium.launch();
 await Promise.all([1440,375].map(async W=>{
  const c=await b.newContext({viewport:{width:W,height:900},isMobile:W<600,hasTouch:W<600,timezoneId:'Asia/Seoul'});await c.clock.setFixedTime(new Date('2027-01-05T12:00:00+09:00'));await c.addInitScript(FAKE);
  const p=await c.newPage(),errs=[];p.setDefaultTimeout(7000);p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file);await p.waitForTimeout(1500);const T=W+' ',D='2027-01-05';
  await p.evaluate(()=>{DB.fridge=[{id:'e1',name:'날계란',qty:3,unit:'개',at:'2027-01-01'},{id:'e2',name:'삶은 계란',qty:2,unit:'개',at:'2027-01-01'},{id:'k',name:'김치',at:'2027-01-01'},{id:'o',name:'양파',qty:1,unit:'개',at:'2027-01-01'},{id:'o2',name:'양파',qty:5,unit:'개',at:'2027-01-03'},
    {id:'m',name:'가짜 고기',qty:400,unit:'g',at:'2027-01-01'},{id:'z',name:'다 먹은 계란',qty:1,unit:'개',used:1,gone:'2027-01-02'},{id:'L',name:'아주아주 이름이 긴 가짜 닭가슴살 스테이크 매운맛 대용량 묶음',qty:12,unit:'개',at:'2027-01-01'}];
   DB.dietMenu=[];DB.meals={};gotoTab('daily');});await p.waitForTimeout(200);
  const cell=(k,d)=>p.evaluate(([k,d])=>{const v=(DB.meals[d]||{})[k];return v?JSON.parse(JSON.stringify(v)):null;},[k,d||D]),left=id=>p.evaluate(id=>frGet(id).left,id),opts=()=>p.evaluate(()=>[...document.querySelectorAll('.mts button')].map(x=>x.innerText.replace(/\s+/g,' ')));
  const type=async(s,t)=>{await p.click(s);await p.fill(s,'');await p.type(s,t);};
  await type('#tdm_b','계란');let o=await opts();ok(T+'A1 치면 있는 것만 뜬다',o.length===2&&/날계란 3개 남음/.test(o.join())&&!/다 먹은/.test(o.join()),o);
  if(out)await p.screenshot({path:out+'/a'+W+'.png'});
  if(W<600)ok(T+'A2 고를 줄 44px',await p.evaluate(()=>document.querySelector('.mts button').offsetHeight>=44));
  await p.click('.mts button:has-text("날계란")');let v=await cell('b');
  ok(T+'B1 고르면 태그 · 글에도 남는다',v.a==='날계란 1개'&&v.f.length===1&&v.f[0].id==='e1'&&await left('e1')===2,v);
  ok(T+'B2 칸은 비고 커서가 남는다',await p.evaluate(()=>document.activeElement.id==='tdm_b'&&document.activeElement.value===''&&!document.querySelector('.mts button')&&document.querySelectorAll('.mtg').length===1));
  await p.type('#tdm_b','콜라, 삶은 계란 2개');await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');v=await cell('b');
  ok(T+'B3 양을 같이 치면 그만큼 · 화살표와 엔터',v.a==='콜라+날계란 1개+삶은 계란 2개'&&await left('e2')===0&&await p.evaluate(()=>frGet('e2').gone==='2027-01-05'),v);
  await p.locator('#tdm_b').blur();await p.waitForTimeout(120);v=await cell('b');ok(T+'B4 칸을 떠나도 그대로',v.a==='콜라+날계란 1개+삶은 계란 2개'&&v.f.length===2&&await p.inputValue('#tdm_b')==='콜라',v);
  await type('#tdm_l','김치');await p.keyboard.press('Enter');v=await cell('l');ok(T+'C1 이름이 똑같으면 엔터 · 양 모르는 것은 태그만',v.a==='김치'&&v.f[0].n==null&&await p.evaluate(()=>!frGet('k').gone&&DB.fridge.find(x=>x.id==='k').used==null),v);
  await type('#tdm_l','묵은김치찌개');await p.locator('#tdm_l').blur();await p.waitForTimeout(120);v=await cell('l');ok(T+'C2 비슷한 글과 안 섞인다',v.a==='묵은김치찌개+김치'&&await p.inputValue('#tdm_l')==='묵은김치찌개',v);
  await type('#tdm_s','없는음식');ok(T+'C3 없으면 안 뜬다',(await opts()).length===0);await p.keyboard.press('Tab');await p.waitForTimeout(120);ok(T+'C4 글로 남는다',(await cell('s')).a==='없는음식'&&!(await cell('s')).f);
  await type('#tdm_s','양파 반 개');o=await opts();ok(T+'D1 같은 이름은 먼저 산 것 하나',o.length===1&&/1개 남음/.test(o[0]),o);await p.click('.mts button');ok(T+'D2 반 개',await left('o')===.5&&(await cell('s')).a==='양파 0.5개');
  await p.click('.mtg:has-text("양파") .mtn');await p.click('[aria-label="양파 더"]');ok(T+'D3 더',await left('o')===0&&(await cell('s')).a==='양파 1개',await cell('s'));
  await p.click('[aria-label="양파 더"]');ok(T+'D4 남은 것보다 더는 안 된다',await left('o')===0&&(await cell('s')).a==='양파 1개');
  await p.click('[aria-label="양파 덜"]');await p.click('[aria-label="양파 덜"]');ok(T+'D5 덜 · 0 밑으로 안 간다',await left('o')===.5&&(await cell('s')).a==='양파 0.5개'&&await p.evaluate(()=>!frGet('o').gone));
  if(W<600)ok(T+'D6 단추 44px',await p.evaluate(()=>[...document.querySelectorAll('.mtg button')].every(x=>x.offsetHeight>=44&&x.offsetWidth>=44)));
  await p.click('[aria-label="양파 빼기"]');ok(T+'D7 빼면 돌아온다',await left('o')===1&&await cell('s')===null&&await p.evaluate(()=>DB.fridge.find(x=>x.id==='o').used===undefined));
  await type('#tdm_s','고기');await p.click('.mts button');ok(T+'D8 무게는 1/4',await left('m')===300&&(await cell('s')).a==='가짜 고기 100g');
  await type('#tdm_s','스테이크');await p.click('.mts button');
  ok(T+'E1 긴 이름도 안 넘친다',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.mtg')].every(x=>{const a=x.getBoundingClientRect(),b=x.closest('.tds').getBoundingClientRect();return a.right<=b.right+1;})));
  if(out)await p.screenshot({path:out+'/e'+W+'.png'});
  /* 거래가 글을 이어 붙여도 · 다른 방이 글을 통째로 바꿔도 */
  await p.evaluate(D=>{const a=mealCell(D,'b').a;mealSet(D,'b','a',a+', 가짜 김밥');renderDaily();},D);v=await cell('b');ok(T+'F1 이어 붙인 글은 나머지로',v.f.length===2&&await p.evaluate(D=>mtRest(mealCell(D,'b')),D)==='콜라, 가짜 김밥',await p.evaluate(D=>mtRest(mealCell(D,'b')),D));
  await p.evaluate(D=>mealSet(D,'b','a','날계란 1개'),D);ok(T+'F2 글에서 사라진 재료는 돌아온다',await left('e2')===2&&await left('e1')===2&&(await cell('b')).f.length===1);
  await p.evaluate(D=>{DB.fridge=DB.fridge.filter(x=>x.id!=='e1');mealSet(D,'b','a','');},D);ok(T+'F3 지운 재료는 되살리지 않는다',await p.evaluate(()=>!DB.fridge.some(x=>x.id==='e1')));
  /* 저녁 메뉴 */
  await p.evaluate(()=>{DB.dietMenu=[{id:'d1',name:'가짜 볶음밥',note:'양파 반 개'},{id:'d2',name:'가짜 덮밥'}];renderDaily();});await p.click('.tddm:has-text("볶음밥")');await p.waitForSelector('#tdm_di');
  await type('#tdm_di','양파');await p.click('.mts button');v=await cell('d');ok(T+'G1 메뉴에 쓴 재료를 단다',v.a==='가짜 볶음밥+양파 1개'&&await left('o')===0&&await p.evaluate(()=>document.querySelector('.tddm.on').innerText.includes('볶음밥')),v);
  if(out)await p.screenshot({path:out+'/g'+W+'.png',fullPage:true});
  await p.click('.tddm:has-text("덮밥")');await p.waitForTimeout(120);v=await cell('d');ok(T+'G2 메뉴를 바꿔도 재료는 남는다',v.a==='가짜 덮밥+양파 1개',v);
  await p.click('[aria-label="양파 빼기"]');ok(T+'G3 빼면 메뉴만',(await cell('d')).a==='가짜 덮밥'&&await left('o')===1);
  /* 지난 날 서랍 */
  await p.evaluate(()=>dayOpenTab('2027-01-03','meal'));await p.waitForSelector('#ml_b');await p.fill('#ml_s','적던 간식');await type('#ml_b','양파');await p.locator('.mts button').first().click();v=await cell('b','2027-01-03');
  ok(T+'H1 지난 날도 · 적던 다른 칸도 남는다',v.a==='양파 1개'&&(await cell('s','2027-01-03')).a==='적던 간식'&&await p.evaluate(()=>frGet('o').gone==='2027-01-03'),v);
  if(out)await p.screenshot({path:out+'/h'+W+'.png'});
  await p.fill('#ml_b','가짜 빵');await p.evaluate(()=>mealSaveAll('2027-01-03'));v=await cell('b','2027-01-03');ok(T+'H2 저장해도 태그가 남는다',v.a==='가짜 빵+양파 1개'&&v.f.length===1,v);
  ok(T+'H3 서랍이 안 넘친다',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.waitForTimeout(900);ok(T+'I 냉장고와 식사가 함께 저장된다',await p.evaluate(()=>__S.keys.includes('fridge')&&__S.keys.includes('meals')));
  ok(T+'J 오류 없음',!errs.length,errs);await c.close();}));
 await b.close();console.log('t152 '+(n-bad)+'/'+n);process.exit(bad?1:0);})().catch(e=>{console.log('ERR',e.message.slice(0,600));process.exit(1);});
