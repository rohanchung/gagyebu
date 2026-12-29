/* t134 — v5.51 사주 「부모님」 탭 (이름·생일·팔자·풀이 전부 지어낸 것) */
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
const SEED=(who)=>{const Y=(a,g)=>a.map((l,i)=>({id:'y'+(2027+i),year:2027+i,gz:g[i],level:l,why:'가짜 이유 '+(2027+i),months:l==='high'?[{ym:(2027+i)+'-07',why:'가짜 달 이유'},{ym:(2028+i)+'-01',why:'해를 넘긴 가짜 달'}]:[]}));
 const g=['丁未','戊申','己酉','庚戌','辛亥','壬子','癸丑','甲寅','乙卯','丙辰'];
 DB.saju={birth:{solar:'1990-01-01',gender:'M'},natal:{year:'丙寅',month:'癸巳',day:'甲寅',hour:'乙亥'},ilgan:'甲',gongmang:['子','丑'],gyeok:'식신격',daeun:{startAge:9,dir:'순행',list:[[9,'甲午'],[19,'乙未'],[29,'丙申'],[39,'丁酉']]},readings:{'ref:parents':{text:'가짜 옛 글'}}};
 if(who!=='none'){DB.saju.readings['parents:mom']={v:1,who:'mom',birth:{solar:'1901-02-03',lunar:'1900-12-15',time:'가짜 시각',note:''},natal:{year:'辛丑',month:'庚寅',day:'丙午',hour:'己丑',hourAlt:'庚寅'},daeun:[{id:'d1',from:70,to:79,gz:'丁酉',note:'가짜 대운 어머니'}],years:Y(['mid','low','high','mid','low','low','high','mid','low','엉뚱'],g).reverse(),todo:[{id:'t1',t:'가짜 할 일 <b>하나</b>'}],text:'가짜 어머니 전문\n■ 가짜 마디\n본문',savedAt:'2026-12-30'};
  DB.saju.readings['parents:dad']={v:1,who:'dad',natal:{year:'己亥',month:'丙子',day:'庚申',hour:''},daeun:[{id:'d1',from:72,to:81,gz:'戊辰',note:'가짜 대운 아버지'}],years:Y(['high','low'],g),todo:[],text:''};}
 SJ.loading=true;SJ.fc=[];DB.ui.sajuTab='main';delete DB.ui.sjPar;SJ.py=null;gotoTab('saju');};
(async()=>{const b=await chromium.launch();
 await Promise.all([[1440,900],[375,800]].map(async([W,H])=>{const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600,timezoneId:'Asia/Seoul'});await c.clock.setFixedTime(new Date('2027-03-06T18:00:00+09:00'));await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1200);const T=W+' ',txt=s=>p.evaluate(s=>[...document.querySelectorAll('#v-saju '+s)].map(e=>e.innerText.replace(/\s+/g,' ')).join(' | '),s);
  const wide=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
  await p.evaluate(SEED,'none');await p.click('#v-saju .tab[data-tab="parents"]');let t=await txt('.pj');ok(T+'A1 자료가 없으면 안 넣었다고',/점술부장이 아직 안 넣었다/.test(t)&&!/보통/.test(t),t);
  await p.evaluate(SEED,'all');for(const k of ['main','summit','tojeong','tarot','parents']){await p.click('#v-saju .tab[data-tab="'+k+'"]');ok(T+'A2 탭 '+k,await p.evaluate(k=>sjTab()===k&&document.querySelector('#v-saju .tab.on').dataset.tab===k,k));}
  t=await txt('.pj');ok(T+'B1 여섯 칸',['지금','해마다','원국','말년 대운','챙길 것','풀이 전문'].every(x=>t.includes(x)),t);
  ok(T+'B2 지금 = 올해 등급·이유·가까운 달',/지금 살핌 2027년 가짜 이유 2027 가장 가까운 조심할 달 2029년 7월/.test(t),t);
  ok(T+'B3 띠 열 칸 · 순서대로',await p.evaluate(()=>[...document.querySelectorAll('.pjband b')].map(x=>x.textContent).join()===Array.from({length:10},(_,i)=>2027+i).join()));
  ok(T+'B4 모르는 등급은 보통이 아니다',/2036 丙辰 등급 없음/.test(t),t);ok(T+'B5 시주 A 또는 B',/시주 A/.test(t)&&/시주 B/.test(t));
  const ss=await p.evaluate(()=>{const x=document.querySelectorAll('.pj .sjpil>div')[0].lastElementChild.textContent;return [x,sipsin('丙','辛')+' · '+jiSipsin('丙','丑'),sipsin('甲','辛')];});ok(T+'B6 십신은 어머니 일간으로',ss[0]===ss[1]&&!ss[0].startsWith(ss[2]),ss);
  ok(T+'B7 글 속 꺾쇠는 글자로',/<b>하나<\/b>/.test(t));ok(T+'B8 전문은 접혀 있다',await p.evaluate(()=>!document.querySelector('.pjall').open));ok(T+'B9 안 넘친다',await wide());
  ok(T+'B10 처음엔 올해 이유를 두 번 안 보인다 · 기둥은 한 줄 · 위에 로한 원국이 없다',!(await txt('.pjdet'))&&!/식신격|1990/.test(await p.evaluate(()=>document.querySelector('#v-saju').innerText))&&await p.evaluate(()=>new Set([...document.querySelectorAll('.pj .sjpil>div')].map(e=>Math.round(e.getBoundingClientRect().top))).size===1));
  if(OUT)await p.screenshot({path:OUT+'/pj_'+W+'.png',fullPage:true});
  await p.click('.pjband button:nth-child(3)');t=await txt('.pjdet');ok(T+'C1 해를 누르면 이유와 달',/조심 2029년 己酉 가짜 이유 2029 2029년 7월 가짜 달 이유 2030년 1월 해를 넘긴/.test(t),t);
  await p.click('.pjband button:nth-child(3)');ok(T+'C2 다시 누르면 닫힌다',!(await txt('.pjdet')));
  await p.click('.pjseg .sg[data-seg="dad"]');t=await txt('.pj');ok(T+'D1 아버지로 바꾸면 전부 아버지',/가짜 대운 아버지/.test(t)&&/庚|申/.test(t)&&!/어머니 전문|대운 어머니|챙길 것|풀이 전문/.test(t),t);ok(T+'D2 모르는 시주는 모름',/시주 \? \? 모름/.test(t),t);ok(T+'D3 로한 대운이 안 섞인다',!/甲午|乙未|식신격/.test(t));
  await p.evaluate(()=>{renderSaju();});ok(T+'D4 다시 그려도 그 사람 · 그 탭',await p.evaluate(()=>sjTab()==='parents'&&pjWho()==='dad'));
  const S1=await p.evaluate(()=>window.__S.keys.filter(k=>/saju/.test(k)));ok(T+'D5 읽기만 한다',!S1.length||await p.evaluate(()=>DB.saju.readings['ref:parents'].text==='가짜 옛 글'),S1);
  if(W<600)ok(T+'E1 누르는 자리 44px',await p.evaluate(()=>[...document.querySelectorAll('.pjseg .sg,.pjtop .ghost,.pjband button')].every(e=>e.getBoundingClientRect().height>=44)));
  await p.click('.pjtop .ghost');ok(T+'E2 피검사는 그 사람 것으로',await p.evaluate(()=>navCur()==='labs'&&hPerson()==='dad'));
  await p.evaluate(()=>{const x=DB.saju.readings['parents:mom'];x.years='깨짐';x.natal=null;x.daeun=null;x.todo={};DB.ui.sjPar='mom';gotoTab('saju');sjSetTab('parents');});ok(T+'F1 깨진 자료에도 안 죽는다',/2027년 풀이는 아직 없다/.test(await txt('.pj')));
  ok(T+'F2 오류 없음',!errs.length,errs);await c.close();}));
 console.log('t134 '+(n-bad)+'/'+n);await b.close();process.exit(bad?1:0);})().catch(e=>{console.log('  ✗ 멈춤 '+e.message.slice(0,500));process.exit(1);});
