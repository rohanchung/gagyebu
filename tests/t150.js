/* t150 — v5.83 데일리는 누른 것만 바뀐다 (값은 전부 지어낸 것) */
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
  await p.evaluate(()=>{DB.dietShop=[{id:'s1',name:'가짜 두부'},{id:'s2',name:'가짜 귤'}];DB.dietMenu=[{id:'m1',name:'가짜 덮밥'},{id:'m2',name:'가짜 국밥'}];
    DB.health.skin=[{id:'a',slot:'am',name:'가짜 아침',steps:['가짜 세안'],how:'가짜 방법'}];
    DB.asks=[1,2,3,4,5,6,7].map(n=>({id:'o'+n,by:'내과',title:'가짜 요청 '+n,due:'2027-01-06',at:'1'+n+':00',note:'가짜 설명 '+n,val:n===3?'체중 kg':undefined}));gotoTab('daily');renderDaily();});
  await p.waitForTimeout(300);
  /* 화면 조각에 표를 달고, 누른 뒤에도 그 조각이 남아 있는지 본다 */
  const mark=()=>p.evaluate(()=>{window.__cut=0;if(window.__mo)window.__mo.disconnect();const v=document.getElementById('v-daily');
    window.__n={side:document.querySelector('.tdside'),card:document.getElementById('tdcard'),cal:document.querySelector('.dcalp'),head:v.querySelector('.phead'),secs:[...document.querySelectorAll('#tdcard>section')]};
    const s=window.__n.side;if(s){s.scrollTop=120;window.__st=s.scrollTop;}else{window.scrollTo(0,200);window.__st=window.scrollY;}
    window.__mo=new MutationObserver(l=>l.forEach(m=>{window.__cut+=m.removedNodes.length;}));window.__mo.observe(v,{childList:true,subtree:true});});
  const kept=()=>p.evaluate(()=>{const n=window.__n,s=n.side;return {y:[window.__st,s?s.scrollTop:window.scrollY,s?s.scrollHeight-s.clientHeight:document.documentElement.scrollHeight-innerHeight],card:n.card.isConnected,cal:n.cal.isConnected,head:n.head.isConnected,side:!s||s.isConnected,secs:n.secs.filter(e=>!e.isConnected).length,st:Math.abs((s?s.scrollTop:window.scrollY)-window.__st)<2,cut:window.__cut};});
  const good=k=>k.card&&k.head&&k.side&&k.secs===0&&k.st;
  const tap=async(name,sel,cal=true,mv=false)=>{await mark();await p.evaluate(x=>{const e=eval(x);if(!e)throw Error('없음 '+x);e.click();},sel);const k=await kept();if(mv)k.st=true;ok(W+' '+name,good(k)&&(!cal||k.cal),k);return k;};
  const S=(c,t)=>`[...document.querySelectorAll('#tdcard ${c}')].find(e=>e.textContent.includes('${t}'))`;
  const k1=await tap('A1 요청 펼치기',S('.akt','요청 2'));ok(W+' A2 펼칠 때 없어지는 조각이 거의 없다',k1.cut<=1,k1);
  ok(W+' A3 바로 아래에 열린다',await p.evaluate(()=>{const e=[...document.querySelectorAll('#tdcard .akr')][1];return /가짜 설명 2/.test(e.textContent)&&document.querySelectorAll('#tdcard .akr p').length===1;}));
  await tap('A4 요청 접기',S('.akt','요청 2'));ok(W+' A5 접힌다',await p.evaluate(()=>!document.querySelector('#tdcard .akr p')));
  await tap('B1 그 밖에 보기',`document.querySelector('#tdcard .akm')`);ok(W+' B2 일곱 건',await p.evaluate(()=>document.querySelectorAll('#tdcard .akr').length===7));
  await tap('C1 요청 끝내기',`document.querySelector('#tdcard .akr .skc')`);ok(W+' C2 끝난 것이 아래로',await p.evaluate(()=>{const r=[...document.querySelectorAll('#tdcard .akr')];return r.length===7&&/요청 1/.test(r[6].textContent)&&r[6].classList.contains('on')&&/요청 2/.test(r[0].textContent)&&!r[0].classList.contains('on');}));
  await tap('D1 피부 방법',S('.sks .rt7b','방법'));await tap('D2 피부 체크',`document.querySelector('#tdcard .sks .skc')`);
  await tap('E1 장보기 체크',S('.tdsh','두부'));await tap('E2 장보기 접기',S('.rt7b','접기'));
  await tap('F1 저녁 고르기',S('.tddm','덮밥'));await tap('F2 다른 것',S('.tddm','다른 것'),true,true);
  await tap('G1 루틴 체크',S('.tdr','가짜 루틴'),false);ok(W+' G2 체크가 보이고 달력도 살아 있다',await p.evaluate(()=>!!document.querySelector('#tdcard .tdr.on')&&document.querySelectorAll('#v-daily .dcalp').length===1&&!document.querySelector('.dcalp-slot')));
  await p.waitForTimeout(200);await mark();await p.waitForTimeout(2800);const sv=await kept();ok(W+' H1 서버 저장 뒤에도 그대로',good(sv)&&sv.cal&&sv.cut===0,sv);
  /* 적던 글 */
  await p.evaluate(()=>{const e=document.getElementById('tdm_b')||document.querySelector('#tdcard [id^=tdm_]');e.focus();e.value='적던 글';window.__ty=e.id;renderDaily();});
  ok(W+' H2 적던 글과 커서가 남는다',await p.evaluate(()=>document.activeElement.id===window.__ty&&document.activeElement.value==='적던 글'));await p.evaluate(()=>{document.activeElement.value='';document.activeElement.blur();});
  /* 새로 그린 것과 한 글자도 다르지 않다 */
  const eq=()=>p.evaluate(()=>{const v=document.getElementById('v-daily'),f=()=>[...v.children].map(e=>{const c=e.cloneNode(true);c.querySelectorAll('.dmmore').forEach(x=>x.remove());c.querySelectorAll('[style]').forEach(x=>{if(/display|height/.test(x.getAttribute('style')))x.removeAttribute('style');});[c,...c.querySelectorAll('*')].forEach(x=>{const l=[...x.attributes].sort((m,n)=>m.name<n.name?-1:1);l.forEach(y=>x.removeAttribute(y.name));l.forEach(y=>x.setAttribute(y.name,y.value));});return c.outerHTML;}).join('');renderDaily();const a=f();v.__sig='';renderDaily();const b=f();const q=a.split('').findIndex((c,i)=>c!==b[i]);return a===b?1:q<0?[a.length,b.length,b.slice(a.length-60)]:[a.slice(Math.max(0,q-80),q+120),b.slice(Math.max(0,q-80),q+120)];});
  const e1=await eq();ok(W+' I1 고쳐 그린 것 = 새로 그린 것',e1===1,e1);
  await p.evaluate(()=>dayOpenTab('2027-01-06','routine'));await p.evaluate(()=>{window.__d=document.querySelector('.ddraw');const b=document.querySelector('.ddraw .akt');b.click();});
  ok(W+' J1 하루 서랍도 그대로 열려 있다',await p.evaluate(()=>window.__d.isConnected&&!!document.querySelector('.ddraw .akr p')));
  await p.evaluate(()=>setDailyTab('work'));await p.fill('#wkqd','가짜 새 일');await p.press('#wkqd','Enter');await p.waitForTimeout(100);
  ok(W+' J2 할 일을 넣으면 칸이 비고 줄이 생긴다',await p.evaluate(()=>document.getElementById('wkqd').value===''&&/가짜 새 일/.test(document.querySelector('.ddraw').textContent)));
  const e2=await eq();ok(W+' J3 서랍에서도 새로 그린 것과 같다',e2===1,e2);
  await p.evaluate(()=>dayOpenSet(false));ok(W+' J4 닫으면 오늘 칸',await p.evaluate(()=>!!document.getElementById('tdcard')&&!document.querySelector('.ddraw')));
  const ms=await p.evaluate(()=>{const a=performance.now();for(let i=0;i<10;i++)renderDaily();return Math.round((performance.now()-a)/10);});console.log(W+' 한 번 '+ms+'ms');
  const q=await p.evaluate(()=>{const k=DB;DB=null;window.dispatchEvent(new Event('resize'));return new Promise(r=>setTimeout(()=>{DB=k;r(1);},400));});
  ok(W+' F 에러 0',errs.length===0,errs);await c.close();}));
 await b.close();console.log('t150 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
