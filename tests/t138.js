/* t138 — v5.70 메뉴를 누르면 늘 오늘 · 켤 때 · 날이 바뀐 뒤 · 뒤로가기와 「그 날로 가기」는 그대로 (값은 전부 지어낸 것) */
const {chromium}=require('playwright');const file=require('path').resolve(process.argv[2]);let n=0,bad=0;
const ok=(t,c,d)=>{n++;if(!c){bad++;console.log('  ✗ '+t+(d!==undefined?'  → '+JSON.stringify(d):''));}};
const FAKE=()=>{
  const S={kv:{},saves:0}; window.__S=S; const at=new Date().toISOString();
  const words=[];for(let i=0;i<60;i++)words.push({id:'w'+i,kana:'か'+i,kanji:'漢'+i,ko:'뜻'+i});
  const seed={transactions:[],budgets:{},goals:[],routines:[],checks:{},timelog:{},meals:{},accounts:[],cards:[],schemaVersion:9,actTzFixed:1};
  Object.keys(seed).forEach(k=>S.kv[k]={data:seed[k],rev:1,at});
  S.kv['study/words']={data:words,rev:1,at}; S.kv['study/drills']={data:[],rev:1,at}; S.kv['study/rest']={data:{v:1},rev:1,at}; S.kv.pref={data:{},rev:1,at};
  function q(name){const st={cols:'',inKeys:null};const o={select(c){st.cols=c||'';return o},eq(){return o},order(){return o},limit(){return o},
    in(c,ks){st.inKeys=ks;return o},gt(){return o},update(){return o},upsert(){return Promise.resolve({})},insert(){return Promise.resolve({data:[],error:null})},delete(){return o},
    maybeSingle(){return Promise.resolve({data:null,error:null})},
    then(a,b){let data=[];if(name==='app_kv'){let ks=Object.keys(S.kv);if(st.inKeys)ks=ks.filter(k=>st.inKeys.includes(k));
      data=ks.map(k=>({key:k,data:JSON.parse(JSON.stringify(S.kv[k].data)),rev:S.kv[k].rev,updated_at:S.kv[k].at}));}
      return Promise.resolve({data,error:null}).then(a,b);}};return o;}
  function rpc(fn,args){
    if(fn!=='kv_save')return Promise.resolve({data:{ok:true,diff:[]},error:null});
    S.saves++; const revs={},ats={};
    args.p_changes.forEach(c=>{const cur=S.kv[c.key];S.kv[c.key]={data:c.data,rev:cur?cur.rev+1:1,at:new Date().toISOString()};revs[c.key]=S.kv[c.key].rev;ats[c.key]=S.kv[c.key].at;});
    return Promise.resolve({data:{ok:true,revs,ats},error:null});}
  const ch={on(){return ch;},subscribe(){return ch;}};
  window.supabase={createClient:()=>({from:q,rpc,channel:()=>ch,
    auth:{getSession:()=>Promise.resolve({data:{session:{user:{id:'u1'}}}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}})};
};
(async()=>{
 const b=await chromium.launch();
 for(const W of [1280,390]){
  const c=await b.newContext({viewport:{width:W,height:844},isMobile:W<600,hasTouch:W<600});await c.addInitScript(require('./_fakeseed').saju);await c.addInitScript(FAKE);
  /* 지난번에 보던 자리가 기기에 남아 있다 */
  await c.addInitScript(()=>{if(!localStorage.getItem('rb_ui'))localStorage.setItem('rb_ui',JSON.stringify({month:'2025-03',goalDate:'2025-03-05',goalMonth:'2025-03',dweek:'2025-03-03',sjSel:'2025-03-05',sjM:'03',sjD:'05',sajuTab:'tarot',sjSub:'natal',wkWeek:'2025-03-03',stCalYM:'2025-03',agYm:'2025-03',agPhase:'mid',goalYear:'2025',calView:'life',dview:'month'}));});
  const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file);await p.waitForTimeout(1500);const T=W+' ';
  const see=()=>p.evaluate(()=>{const t=todayStr(),a=agTurn();return {daily:curDate()===t&&curMonth()===t.slice(0,7)&&dweekStart()===weekStart(t)&&!dayOpen(),cal:DB.ui.month===t.slice(0,7)&&selDate===t&&!CAL_CAT,saju:sjSel()===t&&SJ.unit==='day'&&sjTab()==='main'&&sjSub()==='time',st:stCalYM()===t.slice(0,7)&&stCalSel()===t,work:!DB.ui.wkWeek,ag:agYm()===a.ym&&agPhase()===a.phase,goal:goalYear()===t.slice(0,4)};});
  const all=o=>Object.values(o).every(Boolean);
  let r=await see();ok(T+'A1 켜면 모든 화면이 오늘',all(r),r);
  ok(T+'A2 보기 방식은 그대로 남는다',await p.evaluate(()=>calView()==='life'&&dview()==='month'));
  await p.evaluate(()=>{DB.ui.calView='money';});
  const stale=()=>p.evaluate(()=>{DB.ui.month='2025-03';selDate='2025-03-05';CAL_CAT='식비';DB.ui.goalDate='2025-03-05';DB.ui.goalMonth='2025-03';DB.ui.dweek='2025-03-03';DB.ui.wkWeek='2025-03-03';DB.ui.sajuTab='tarot';DB.ui.sjSub='natal';DB.ui.goalYear='2025';sjPick('2025-03');setStCalSel('2025-03-05');AG.ym='2025-03';AG.phase='mid';AG.facts={ym:'2025-03'};});
  for(const v of ['cal','saju','daily','work','budget','study','agora','goal','cashflow']){await stale();await p.evaluate(v=>gotoTab(v),v);r=await see();ok(T+'B '+v+' 를 누르면 오늘',all(r)&&await p.evaluate(v=>navCur()===v,v),r);}
  await p.evaluate(()=>{dayOpenTo('2025-03-05');gotoTab('cal');gotoTab('daily');});ok(T+'B2 펼쳐 둔 하루 표는 오늘 것으로 바뀐다',await p.evaluate(()=>dayOpen()&&curDate()===todayStr()));await p.evaluate(()=>dayOpenSet(false));
  /* 화면에서 확인 — 실제로 누른다 */
  await p.evaluate(()=>gotoTab('cal'));await p.evaluate(()=>{jumpMonth('2025-03');renderDay('2025-03-05');});ok(T+'C1 가계부 안에서는 3월을 볼 수 있다',await p.evaluate(()=>!document.querySelector('#v-cal .cell.today')&&DB.ui.month==='2025-03'));
  if(W>600)await p.click('.side .hub[data-h="money"]');else await p.evaluate(()=>bnavGo('cal'));
  ok(T+'C2 다시 누르면 오늘 칸이 골라져 있다',await p.evaluate(()=>{const e=document.querySelector('#v-cal .cell.sel');return e&&e.dataset.date===todayStr()&&e.classList.contains('today')&&new RegExp(+todayStr().slice(5,7)+'월 '+(+todayStr().slice(8))+'일').test(dayPanel.textContent);}));
  if(W>600){await p.click('.side .m[data-v="saju"]');await p.evaluate(()=>{sjPick('2025-03-05');sjSetTab('tarot');});await p.click('.side .m[data-v="saju"]');
   ok(T+'C3 사주를 누르면 오늘 일진',await p.evaluate(()=>!!document.querySelector('#v-saju .sjc.day.on.now')));}
  /* 뒤로가기 · 그 날로 가기 */
  await p.evaluate(()=>{gotoTab('cal');jumpMonth('2025-03');});await p.evaluate(()=>{NAV_KEEP=true;gotoTab('saju');NAV_KEEP=false;});await p.goBack();await p.waitForTimeout(150);
  ok(T+'D1 뒤로가기는 보던 자리',await p.evaluate(()=>navCur()==='cal'&&DB.ui.month==='2025-03'));
  await p.evaluate(()=>{gotoTab('daily');calGoDay('2025-03-05');});ok(T+'D2 데일리에서 그 날 지출로 가기',await p.evaluate(()=>navCur()==='cal'&&DB.ui.month==='2025-03'&&selDate==='2025-03-05'));
  /* 켜 둔 채 날이 바뀐다 */
  await p.evaluate(()=>{gotoTab('daily');window.__T=todayStr;const nx=addDays(todayStr(),1);todayStr=()=>nx;openModal('<input id="zz">');window.dispatchEvent(new Event('focus'));});
  ok(T+'E1 쓰던 창이 있으면 안 건드린다',await p.evaluate(()=>curDate()===__T()&&ov.classList.contains('on')));
  await p.evaluate(()=>{closeModal();window.dispatchEvent(new Event('focus'));});r=await see();ok(T+'E2 날이 바뀐 뒤 돌아오면 새 오늘',all(r),r);
  await p.evaluate(()=>{todayStr=__T;});
  await p.evaluate(()=>{DAY_AT=todayStr();jumpMonth('2025-03');window.dispatchEvent(new Event('focus'));});ok(T+'E3 같은 날 창을 오가면 그대로',await p.evaluate(()=>DB.ui.month==='2025-03'));
  ok(T+'Z 오류 없음',!errs.length,errs);await c.close();}
 await b.close();console.log('t138 '+(n-bad)+'/'+n);process.exit(bad?1:0);})().catch(e=>{console.log(String(e).slice(0,600));process.exit(1);});
