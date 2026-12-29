/* t125 — v5.40 피검사 아버지 탭(내과 id 124): 탭 셋 · 한쪽만 있는 범위 · 글자 값 · 검사 한 번 (전부 지어낸 것) */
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
};const LAB=()=>{const H=DB.health;H.labDates=['2026-01-10','2026-04-10','2026-07-10'];H.labTypes=['외래','외래','외래'];H.labVisits=['','',''];H.labMeds=[{am:[],pm:[]},{am:[],pm:[]},{am:[],pm:[]}];H.catOrder=['가짜군'];
 const M=(name,range,low,high)=>({name,range,low,high,cat:'가짜군',func:''});
 H.metrics=[M('가짜A','1-5',1,5),M('가짜B','1-5',1,5),M('가짜C','1-5',1,5),M('가짜D','1-5',1,5),M('가짜E','',null,null),M('가짜F','1-5',1,5),M('가짜G','1-5',1,5),M("가짜'H\"<b>",'1-5',1,5)];
 H.labValues={'가짜A':[3,4,6.5],'가짜B':[3,7,4],'가짜C':[8,null,null],'가짜D':[2,3,3],'가짜E':[9,9,9],'가짜F':[null,null,'음성'],'가짜G':[null,null,null],"가짜'H\"<b>":[3,3,0.5]};DB.ui.hPerson='me';if(DB.ui.pfl1)delete DB.ui.pfl1.labs;gotoTab('labs');};
(async()=>{const b=await chromium.launch();const out=process.argv[3];
 for(const [W,H] of [[1536,900],[390,844]]){const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600});await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1500);
  await p.evaluate(()=>{const M=[],V={},add=(name,cat,low,high,v)=>{M.push({name,cat,low,high,unit:'가짜',range:low==null&&high==null?'':(low==null?high+' 이하':high==null?low+' 이상':low+'~'+high)});V[name]=[v];};
   for(let i=0;i<8;i++)add('가짜지표'+i,'가짜분류A',10,20,12+i);add('가짜높음','가짜분류B',10,20,25);add('가짜낮음','가짜분류B',10,20,5);add('가짜위만넘음','가짜분류B',null,30,40);add('가짜위만','가짜분류B',null,30,3);add('가짜아래만','가짜분류B',50,null,90);add('가짜글자','가짜분류C',null,null,'가짜음성');
   DB.healthPeople=DB.healthPeople||{};DB.healthPeople.dad={person:'가짜',height:170,labDates:['2026-12-01'],labTypes:['가짜검진'],labVisits:[''],labMeds:[{am:[],pm:[]}],catOrder:['가짜분류A','가짜분류B','가짜분류C'],metrics:M,labValues:V,weights:[],events:[],bp:[{date:'2026-12-01',sys:120,dia:80}]};
   DB.ui.hPerson='me';window.__me=JSON.stringify([DB.health.metrics,DB.health.labValues,DB.healthPeople.mom||null]);gotoTab('labs');});await p.waitForTimeout(200);
  const T=await p.evaluate(()=>{const b=[...document.querySelectorAll('.hptabs button')].map(x=>x.getBoundingClientRect());return {k:[...document.querySelectorAll('.hptabs button')].map(x=>x.dataset.hp).join(),row:new Set(b.map(x=>Math.round(x.top))).size,r:Math.max(...b.map(x=>x.right)),h:Math.min(...b.map(x=>x.height)),ov:document.documentElement.scrollWidth-innerWidth,w:innerWidth};});
  ok(W+' H1 사람 탭 셋이 한 줄에 들어간다',T.k==='me,mom,dad'&&T.row===1&&T.r<=T.w&&T.ov<=0,T);
  await p.click('.hptabs [data-hp="dad"]');await p.waitForTimeout(150);
  const N=await p.evaluate(()=>{const v=document.getElementById('v-labs');return {n:v.querySelectorAll('.lnr').length,out:[...v.querySelectorAll('.lnr:not(.mini)')].map(x=>x.dataset.lab).sort().join(),tx:v.textContent,ov:document.documentElement.scrollWidth-innerWidth};});
  ok(W+' H2 한눈에: 지표 14개 · 벗어난 것 3개',N.n===14&&N.out==='가짜낮음,가짜높음,가짜위만넘음'&&/범위 안 10개/.test(N.tx)&&/판정할 범위 없음 1개/.test(N.tx)&&/아버지/.test(N.tx)&&N.ov<=0,N);
  if(out)await p.screenshot({path:out+'/dad_'+W+'.png'});
  const Q=await p.evaluate(()=>{const e=[];HP().metrics.forEach(m=>{try{labCell(m.name,0);if(/NaN|undefined|null/.test(modal.textContent+[...modal.querySelectorAll('svg *')].map(x=>[...x.attributes].map(y=>y.value).join()).join()))e.push(m.name);if(typeof HP().labValues[m.name][0]==='number'&&(m.low!=null||m.high!=null)&&!modal.querySelector('svg rect'))e.push(m.name+' 띠');}catch(x){e.push(m.name+':'+x.message);}});closeModal();try{labDate(0);closeModal();}catch(x){e.push('date '+x.message);}return e;});
  ok(W+' H3 지표를 하나씩 눌러도 열린다(한쪽 범위 · 글자 값 · 한 번만 잼)',!Q.length,Q);
  await p.evaluate(()=>{const b=[...document.querySelectorAll('#v-labs .tabs .tab')].find(x=>/전체/.test(x.textContent));b.click();});await p.waitForTimeout(150);
  ok(W+' H4 전체 표에도 14개',await p.evaluate(()=>{const t=document.querySelector('#v-labs .labtbl').textContent;return HP().metrics.every(m=>t.includes(m.name));}));
  await p.click('.hptabs [data-hp="me"]');ok(W+' H5 나·엄마 자료는 그대로',await p.evaluate(()=>JSON.stringify([DB.health.metrics,DB.health.labValues,DB.healthPeople.mom||null])===__me));
  ok(W+' Z 오류 없음',!errs.length,errs);await c.close();}
 await b.close();console.log('t125 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
