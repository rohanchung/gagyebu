/* t123 — v5.39 사주 읽는 자리: 제목 달력 · 마디로 나눈 글(한 글자도 안 버림) · 주/달/해 이어 읽기 · 글 찾기 · 틀리는 조건 (글은 전부 지어낸 것) */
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
};const SEED=()=>{DB.saju={birth:{solar:'1990-01-01',lunar:'1989-12-05',gender:'M'},natal:{year:'丙寅',month:'癸巳',day:'甲寅',hour:'乙亥'},ilgan:'甲',gongmang:['子','丑'],gyeok:'식신격',daeun:{startAge:9,dir:'순행',list:[[9,'甲午'],[19,'乙未'],[29,'丙申'],[39,'丁酉'],[49,'戊戌'],[59,'己亥'],[69,'庚子'],[79,'辛丑']]},readings:{}};
 {const R=DB.saju.readings,t=todayStr(),y=+t.slice(0,4),m=+t.slice(5,7),T=['큰 나무가 볕을 받는 날','찬물 위에 달이 뜬 날','가위가 가지를 고르는 날','마른 밭에 비가 오는 날','도끼를 내려놓는 날'];
 for(let d=1;d<=31;d++){if(d%9===0)continue;const k=t.slice(0,8)+String(d).padStart(2,'0');R['day:'+k]={savedAt:t,text:k+' '+dayFlags(y,m,d).gz+'일 · 「'+T[d%5]+'」\n(가짜 풀이)\n\n■ 오늘의 글자 풀이\n· 가짜 글자 하나 — 뜻풀이가 길게 이어진다. 두 번째 문장도 있다.\n· 가짜 글자 둘\n\n■ 내 사주와 만나면\n· 하늘은 합, 땅은 충. 가짜 문장이 이어진다.\n\n■ 오늘 이런 장면이 나오기 쉽다\n· 가짜 장면 하나\n· 가짜 장면 둘\n\n■ 조심할 것\n· 가짜 조심 — 늦은 밤 결제\n· 가짜 조심 둘\n\n■ 오늘의 점술 조언\n· 큰 것 하나만 끝낸다.'};}
 R['week:'+sjMon(t)]={savedAt:t,text:'📅 가짜 주간 점괘 — 「물이 차오르는 주」\n\n━━━━━━━━\n■ 이번 주의 그림\n━━━━━━━━\n· 가짜 그림\n■ 1. 반성 — 지난주 채점\n· 가짜 반성'};
 R['month:'+t.slice(0,7)]={savedAt:t,text:'🗓 가짜 월운 — 「뿌리가 물을 먹는 달」\n\n■ 이달의 그림\n가짜 그림\n■ 분야별 점괘\n【재물】\n가짜 재물\n【건강】\n가짜 건강\n■ 이달 할 일\n가짜 할 일'};R['year:'+y]={savedAt:t,text:y+'년 가짜 세운 — 「태양이 뜬 해」\n■ 총평: 가짜 총평'};
 SJ.loading=true;SJ.fc=[{id:'fx',period_type:'month',target_start:t.slice(0,7)+'-01',target_end:t.slice(0,7)+'-31',version:1,author:'claude',status:'locked',timing:'prior',locked_at:t,content:'【가짜 예측】 「뿌리가 물을 먹는 달」\n가짜 본문',structured:{areas:[{area:'재물',claim:'계획 밖 지출이 한 번 나간다.',falsify:'10만 원 넘는 지출이 0건이면 틀림.',confidence:'중'},{area:'건강',claim:'새 기록이 하나 생긴다.',falsify:'0건이면 틀림.',confidence:'하'}],excluded:[{area:'공부',why:'계획이라 셀 수 없다'}]}}];}
 DB.ui.sajuTab='main';delete DB.ui.sjSel;delete DB.ui.sjSub;SJ.unit='day';gotoTab('saju');};
(async()=>{const b=await chromium.launch();
 for(const [W,H] of [[1536,900],[390,844]]){const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600});await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1500);await p.evaluate(SEED);await p.waitForTimeout(300);
  const A=await p.evaluate(()=>{const t=todayStr(),q=s=>document.querySelector('#v-saju '+s),cs=[...document.querySelectorAll('.sjcal .sjc')],on=q('.sjcal .on'),wd=[...document.querySelectorAll('.sjwd span')];
   return {t,sel:on&&on.querySelector('.cn').textContent===String(+t.slice(8)),col:on&&Math.abs(on.getBoundingClientRect().left-wd[dowOf(t)].getBoundingClientRect().left)<3,miss:cs.filter((x,i)=>{const r=DB.saju.readings['day:'+t.slice(0,8)+String(i+1).padStart(2,'0')];return !!r!==!!x.querySelector('.ct');}).length,
    ov:document.documentElement.scrollWidth-innerWidth,has:!!DB.saju.readings['day:'+t],also:[...document.querySelectorAll('.sjal>summary>b')].map(x=>x.textContent)};});
  ok(W+' A1 오늘이 골라져 있고 요일 줄이 맞는다',A.sel&&A.col&&A.ov<=0,A);ok(W+' A2 글이 있는 날만 제목이 붙는다',A.miss===0,A);
  ok(W+' A3 주·달·해가 넓혀 가며 이어진다',A.also.join('/')==='물이 차오르는 주/뿌리가 물을 먹는 달/태양이 뜬 해',A.also);
  const B=await p.evaluate(()=>{const k=Object.keys(DB.saju.readings).filter(x=>/^day/.test(x))[0];sjPick(k.slice(4));const r=document.querySelector('.sjread'),z=s=>s.replace(/[\s■━─「」—·:：【】]/g,'');
   const src=z(DB.saju.readings[k].text),got=z([...r.querySelectorAll('.sjdt,.sjdh,.sjdl,.sjdk>div,.sjds>summary>b,.sjds>div')].map(x=>x.textContent).join('')),cnt=s=>[...s].sort().join('');
   return {same:cnt(src)===cnt(got),care:r.querySelector('.care')&&r.querySelector('.care').textContent,first:r.querySelector('.sjdk').getBoundingClientRect().top<r.querySelector('.sjds').getBoundingClientRect().top,closed:![...r.querySelectorAll('.sjds')].some(x=>x.open)};});
  ok(W+' B1 글은 한 글자도 버리지 않는다',B.same,B);ok(W+' B2 조심할 것·조언이 풀이보다 먼저 · 풀이는 접혀 있다',/조심할 것/.test(B.care||'')&&B.first&&B.closed,B);
  const P=await p.evaluate(()=>{const o=sjParse('2026-10-05 壬子일 · 6.5/10 — 「맑은 샘의 날」 (고침)\n본문 줄\n■ 조심: 늘어짐.\n■ 하면 좋은 것: 정리.\n■ 주의일과 쓰는 날\n· 5일'),h=sjDoc('<b>x</b>\n■ <i>y</i>\n<img src=x>');return {o,plain:sjParse('제목 없는 글').head,h};});
  ok(W+' B3 옛 모양(한 줄짜리 마디)도 읽는다',P.o.title==='맑은 샘의 날'&&/6\.5\/10/.test(P.o.head)&&P.o.lead==='본문 줄'&&P.o.sec.map(x=>x.k).join()==='care,todo,'&&P.o.sec[0].b==='늘어짐.'&&P.plain==='제목 없는 글',P);
  ok(W+' B4 글 속 꺾쇠는 태그가 되지 않는다',!/<img|<i>/.test(P.h),P.h);
  await p.evaluate(()=>sjPick(todayStr()));await p.fill('#sjq','분야별');
  ok(W+' C1 낱말로 찾는다',await p.evaluate(()=>{const h=[...document.querySelectorAll('#sjhits button')];return h.length===1&&/^month:/.test(h[0].dataset.k)&&h[0].querySelector('mark').textContent==='분야별';}));
  await p.click('#sjhits button');ok(W+' C2 누르면 그 글로 간다 · 찾던 말은 남는다',await p.evaluate(()=>SJ.unit==='month'&&/뿌리가 물을 먹는 달/.test(document.querySelector('.sjread').textContent)&&document.getElementById('sjq').value==='분야별'&&document.querySelectorAll('#sjhits button').length===1));
  await p.fill('#sjq','');ok(W+' C3 지우면 목록이 사라진다',await p.evaluate(()=>!document.getElementById('sjhits').innerHTML));
  ok(W+' C4 달을 고르면 그 달의 주간 글이 이어진다',await p.evaluate(()=>!!document.querySelector('.sjal[data-sjk^="week:"]')));
  await p.evaluate(()=>{document.querySelector('.sjal').open=true;});await p.waitForTimeout(80);ok(W+' C5 펼친 글은 다시 그려도 펼쳐져 있다',await p.evaluate(()=>{renderSaju();return document.querySelector('.sjal').open;}));
  ok(W+' D1 예측마다 틀리는 조건 · 뺀 것 · 전문',await p.evaluate(()=>{const x=document.querySelector('.sjflow').textContent;return document.querySelectorAll('.sjcl>div').length===2&&/10만 원 넘는 지출이 0건이면 틀림/.test(x)&&/채점에서 뺀 것/.test(x)&&/가짜 본문/.test(x);}));
  if(W<600)ok('390 E1 월 줄에서 고른 달이 보인다',await p.evaluate(()=>{const r=document.querySelectorAll('.sjrow')[1],c=r.querySelector('.on').getBoundingClientRect(),b=r.getBoundingClientRect();return c.left>=b.left-1&&c.right<=b.right+1;}));
  await p.click('.sjsub .sg:has-text("예측과 검증")');
  const G=await p.evaluate(()=>{const n=document.querySelector('.sjsub').getBoundingClientRect(),b=document.querySelector('.sjbody').getBoundingClientRect(),v=[...document.querySelectorAll('.sjpane')].filter(x=>x.offsetParent).map(x=>x.dataset.p).join();return {v,below:b.top>=n.bottom,row:new Set([...document.querySelectorAll('.sjsub .sg')].map(x=>Math.round(x.getBoundingClientRect().top))).size===1,per:[...document.querySelectorAll('[data-p="fc"] .sjper button')].map(x=>x.textContent),flow:!!document.querySelector('.sjflow').offsetParent,ov:document.documentElement.scrollWidth-innerWidth};});
  ok(W+' G1 하위 탭은 위에 가로 한 줄 · 고른 칸만 보인다',G.v==='fc'&&G.flow&&G.ov<=0&&G.below&&G.row,G);ok(W+' G2 예측이 있는 기간 목록 · 상태와 제목',G.per.length>=1&&/진행 중/.test(G.per.join())&&/뿌리가 물을 먹는 달/.test(G.per.join()),G);
  await p.evaluate(()=>{DB.saju.readings.natal={text:'가짜 원국\n■ 강점: 가짜 강점'};DB.saju.readings['life-overview']={text:'【가짜】\n■ 9~18세 · 甲午 대운 「가짜 숲」\n가짜 숲 이야기'};DB.saju.readings['daeun:29']={text:'丙申 대운 · 가짜 십년'};});
  await p.click('.sjsub .sg:has-text("총운")');ok(W+' G3 총운: 네 기둥과 글이 바로 보인다',await p.evaluate(()=>{const x=document.querySelector('[data-p="natal"]');return x.offsetParent&&x.querySelectorAll('.sjpil>div').length===4&&/가짜 원국/.test(x.textContent)&&/가짜 숲/.test(x.textContent);}));
  await p.click('.sjsub .sg:has-text("대운")');const D0=await p.evaluate(()=>{const c=sajuCurDaeun(),x=document.querySelector('[data-p="daeun"]');return {ok:x.querySelector('.sjper .on b').textContent===c.gz,n:x.querySelectorAll('.sjper button').length};});
  await p.click('[data-p="daeun"] .sjper button:has-text("甲午")');ok(W+' G4 대운: 지금이 골라져 있고 누르면 그 대운 글',D0.ok&&D0.n===8&&await p.evaluate(()=>/가짜 숲 이야기/.test(document.querySelector('[data-p="daeun"]').textContent)&&document.querySelector('[data-p="daeun"] .sjper .on b').textContent==='甲午'),D0);
  await p.evaluate(()=>{sajuRead('month:'+todayStr().slice(0,7),'월운');});ok(W+' F1 말풍선 창도 같은 틀',await p.evaluate(()=>!!modal.querySelector('.sjdoc .sjdt')));
  ok(W+' H1 어느 단위로 보든 연 예측 상태가 같다',await p.evaluate(()=>{const y=todayStr().slice(0,4),u=SJ.unit;SJ.fc.push({id:'fy',period_type:'year',target_start:y+'-01-01',target_end:y+'-12-31',version:1,status:'locked',content:'가짜'});const r=['year','month','day'].map(k=>{SJ.unit=k;return sjState(y).k;}).join();SJ.unit=u;SJ.fc.pop();return r==='now,now,now';}));
  ok(W+' Z 오류 없음',!errs.length,errs);await c.close();}
 await b.close();console.log('t123 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
