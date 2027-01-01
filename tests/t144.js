/* t144 — v5.77 냉장고 재료 여러 줄 한 번에 (값은 전부 지어낸 것) */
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
  const P=l=>p.evaluate(x=>{const o=frParse(x);delete o.raw;return o;},l),eq=(a,b)=>JSON.stringify(Object.entries(a).sort())===JSON.stringify(Object.entries(b).sort());
  for(const [l,w] of [['두부 2모 냉장 1/20',{name:'두부',qty:2,unit:'모',place:'냉장',exp:'2027-01-20'}],['김치',{name:'김치'}],['냉동 만두 1봉',{name:'만두',qty:1,unit:'봉',place:'냉동'}],['두부2모',{name:'두부',qty:2,unit:'모'}],['국산 콩 두부 300g 실온',{name:'국산 콩 두부',qty:300,unit:'g',place:'실온'}],['우유 1.5 L 2027-01-09',{name:'우유',qty:1.5,unit:'L',exp:'2027-01-09'}],['양파 반개',{name:'양파',qty:.5,unit:'개'}],['두부 1/2모',{name:'두부',qty:.5,unit:'모'}],['달걀 10 1월20일까지',{name:'달걀',qty:10,exp:'2027-01-20'}],['어묵 9/1',{name:'어묵',exp:'2027-09-01'}],['저지방 2.3% 우유',{name:'저지방 2.3% 우유'}],['만두 12/28',{name:'만두',exp:'2027-12-28'}]]){const r=await P(l);ok(W+' A 「'+l+'」',eq(r,w),r);}
  for(const l of ['2모 냉장','두부 2모 3개','두부 2/30','두부 3000원','두부 냉장 냉동','두부 0개','두부 3일']){const r=await P(l);ok(W+' B 못 읽음 「'+l+'」',!!r.err,r);}
  await p.evaluate(()=>{DB.transactions=[];DB.fridge=[{id:'z1',name:'가짜 햄',place:'냉동',at:'2027-01-02'}];gotoTab('fridge');});
  await p.click('button:has-text("직접 넣기")');ok(W+' C0 빈 칸이면 저장이 안 눌린다',await p.isDisabled('#frSave'));
  const ten=['두부 2모 냉장 1/20','김치','만두 1봉 냉동','달걀 10개','우유 1L 1/9','양파 3개 실온','가짜 햄','대파 1단','버섯 200g','아주아주 긴 이름을 가진 가짜 재료 모둠 세트 1팩 냉동 12/31'];
  await p.fill('#frT',ten.join('\n')+'\n두부 2/30\n\n3000원');
  const pv=await p.evaluate(()=>[...document.querySelectorAll('#frPv .frpv')].map(e=>e.textContent));ok(W+' C1 읽은 대로 미리 보인다',pv.length===12&&/냉동.*이미 있음/.test(pv[6])&&/없는 날짜/.test(pv[10]),pv);
  ok(W+' C2 단추에 개수',(await p.textContent('#frSave'))==='10개 저장');
  if(OUT)await p.screenshot({path:OUT+'/add_'+W+'.png'});
  ok(W+' C3 옆으로 안 넘친다',await p.evaluate(()=>{const m=document.querySelector('#frPv');return m.scrollWidth<=m.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth;}));
  await p.click('#frSave');ok(W+' D1 한 번에 10개',await p.evaluate(()=>DB.fridge.length===11&&new Set(DB.fridge.map(x=>x.id)).size===11));
  ok(W+' D2 못 읽은 두 줄만 남는다',(await p.inputValue('#frT'))==='두부 2/30\n3000원');
  if(OUT)await p.screenshot({path:OUT+'/left_'+W+'.png'});
  await p.fill('#frT','두부 2/3');await p.click('#frSave');ok(W+' D3 고치면 들어가고 닫힌다',await p.evaluate(()=>DB.fridge.length===12&&!(document.getElementById('frT')||{}).offsetParent));
  await p.waitForTimeout(2600);ok(W+' D4 서버에 저장',await p.evaluate(()=>{const f=__S.kv.fridge&&__S.kv.fridge.data;return !!f&&f.length===12;}));
  const rows=await p.evaluate(()=>[...document.querySelectorAll('#v-fridge .frg .sec')].map(e=>e.querySelectorAll('.frr').length));ok(W+' D5 자리별로 · 같은 이름은 지난 자리',JSON.stringify(rows)==='[7,4,1]',rows);
  await p.click('button:has-text("직접 넣기")');await p.fill('#frT','쓰다 만 것');await p.evaluate(()=>closeModal());await p.click('button:has-text("직접 넣기")');ok(W+' E1 쓰다 닫아도 남는다',(await p.inputValue('#frT'))==='쓰다 만 것');await p.evaluate(()=>closeModal());
  await p.click('#v-fridge .frn');ok(W+' E2 고치는 창은 그대로',await p.evaluate(()=>!!document.getElementById('frL')&&!document.getElementById('frT')));
  const q=await p.evaluate(()=>{const k=DB;DB=null;window.dispatchEvent(new Event('resize'));return new Promise(r=>setTimeout(()=>{DB=k;r(1);},400));});
  ok(W+' F 에러 0',errs.length===0,errs);await c.close();}));
 await b.close();console.log('t144 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
