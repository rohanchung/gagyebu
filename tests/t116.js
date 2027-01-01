/* t116 — 🔭 앞으로 90일 · 금리 이력 · 매도 · 대출 받음 · 분류 밖 예산 (v5.34 · 2027 기획 id 114 · 2판 돈)
   🔒 예정은 거래가 아니다 · 카드와 상환표는 두 번 빠지지 않는다 · 매도·대출은 총자산(순자산)을 만들어내지 않는다
   🔒 시계는 2027-01-05 고정 · 값은 지어낸 것이다 */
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

  const sum=()=>p.evaluate(()=>({a:totalAssets(),d:totalDebt(),c:cashAccts().reduce((s,a)=>s+accVal(a),0)}));
  const A=await p.evaluate(()=>{const c=planCalc(90);return {start:c.start,rows:c.rows.map(r=>r.date+' '+r.title+' '+r.d),late:c.late.map(r=>r.title),low:c.low,last:c.last,end:c.end};});
  const has=x=>A.rows.some(r=>r.indexOf(x)===0);
  ok('A1 시작 = 현금성+외환 지금 값',A.start===1000000-103000-7000+300000,A.start);
  ok('A2 매달 31일은 2월에 말일',has('2027-01-31 가짜 월세 -400000')&&has('2027-02-28 가짜 월세 -400000')&&has('2027-03-31 가짜 월세 -400000'),A.rows.join('|'));
  ok('A3 카드 할부는 회차마다 결제일에(주말이면 다음 영업일)',A.rows.filter(r=>/가짜카드/.test(r)&&/-30000$/.test(r)).length===3,A.rows.filter(r=>/가짜카드/.test(r)).join('|'));
  ok('A4 은행 상환표가 저절로 들어온다 · 이미 낸 12월은 없다',A.rows.filter(r=>/가짜대출/.test(r)).length===3&&!A.late.includes('가짜대출 1회차'),A.rows.filter(r=>/가짜대출/.test(r)).join('|'));
  ok('A5 투자로 옮기는 돈은 현금에서 빠진다',has('2027-01-10 가짜 저축 -50000'));
  ok('A6 끝난 달 뒤로는 안 나온다',A.rows.filter(r=>/가짜 구독/.test(r)).length===1);
  ok('A7 지난 예정은 따로 · 셈에 안 들어간다',A.late.join()==='가짜 지난 것',A.late.join());
  const bal=A.rows.reduce((s,r)=>s+(+r.split(' ').pop()),A.start);
  ok('A8 마지막 잔액 = 시작 + 모든 줄',bal===A.last,bal+' vs '+A.last);
  ok('A9 가장 낮은 날은 하루 끝 값의 최소',await p.evaluate(()=>{const c=planCalc(90);return c.low.bal===Math.min(...c.pts.map(x=>x[1]))&&c.low.bal<0;}));
  await p.evaluate(()=>{DB.ui.plRaw=true;gotoTab('cashflow');});await p.waitForTimeout(300);
  const V=await p.evaluate(()=>{const v=document.getElementById('v-cashflow');return {t:v.innerText,ow:document.documentElement.scrollWidth,iw:innerWidth};});
  ok('B1 첫 탭 = 앞으로 90일 · 모자란다고 말한다',/모자란다/.test(V.t)&&/가장 낮은 날/.test(V.t)&&/매달 나가는 것/.test(V.t));
  ok('B1b 모자란 날 잔액에 −부호',/−1,403,410/.test(V.t)&&/−₩|₩−|−\\?₩?1,/.test(V.t),(V.t.match(/.*1,403,410.*/g)||[]).join('|'));
  ok('B2 폰 폭 안 넘침',V.ow<=V.iw,V.ow+'/'+V.iw);
  ok('B3 매달 합계 생활·사업 갈림',/생활[^·]*400,000/.test(V.t)&&/사업[^\n]*10,000/.test(V.t),(V.t.match(/이번 달 기준.*/)||[''])[0]);
  await p.evaluate(()=>cfSetTab('flow'));ok('B4 지난 흐름은 옛 화면 그대로',await p.evaluate(()=>/🌊 흐름/.test(document.getElementById('v-cashflow').innerText)));
  await p.evaluate(()=>cfSetTab('plan'));
  await p.evaluate(()=>planLink('p5','one','2027-01-02'));
  ok('C1 지난 예정을 거래와 잇는다',await p.evaluate(()=>{const b=[...document.querySelectorAll('.plpick')].find(x=>/7,000/.test(x.textContent));if(!b)return false;b.click();return planCalc(90).late.length===0&&DB.planned.find(x=>x.id==='p5').done.one==='t3';}));
  const C2=await p.evaluate(()=>{const n=DB.transactions.length;planModal();document.getElementById('pl_t').value='가짜 관리비';document.getElementById('pl_a').value='55,000';document.getElementById('pl_k').value='m';planForm();document.getElementById('pl_day').value='5';planSave(null);const x=DB.planned[DB.planned.length-1];return x.title+x.amt+x.every.day+(x.date||'')+(DB.transactions.length-n);});
  ok('C2 새 매달 예정 · 거래는 안 생긴다',C2==='가짜 관리비5500050',C2);
  const s0=await sum();
  await p.evaluate(()=>{sellModal('e');document.getElementById('se_v').value='200000';document.getElementById('se_a').value='199000';document.getElementById('se_to').value='m';sellSave('e');});
  const s1=await sum();
  ok('D1 매도 — 총자산은 수수료만큼만 준다 · 현금은 받은 만큼',s1.a-s0.a===-1000&&s1.c-s0.c===199000,JSON.stringify([s0,s1]));
  await p.evaluate(()=>{const t=DB.transactions.find(x=>x.sell);delTxn(t.id);});const s2=await sum();
  ok('D2 매도를 지우면 원래대로',s2.a===s0.a&&s2.c===s0.c,JSON.stringify(s2));
  await p.evaluate(()=>{sellModal('f');document.getElementById('se_v').value='300000';document.getElementById('se_to').value='m';sellSave('f');});const s3=await sum();
  const fc=await p.evaluate(()=>acctComputed(acctById('f')));
  ok('D3 외화를 다 팔아도 두 번 빠지지 않는다',s3.a===s0.a&&s3.c===s0.c&&fc===0,JSON.stringify(s3)+' '+fc);
  await p.evaluate(()=>{drawModal('d1');document.getElementById('dr_a').value='800000';drawSave('d1');});const s4=await sum();
  ok('E1 대출 받음 — 현금과 빚이 같이 는다',s4.c-s3.c===800000&&s4.d-s3.d===800000,JSON.stringify(s4));
  ok('E2 수입이 아니다',await p.evaluate(()=>monthPL('2027-01').inc===0));
  await p.evaluate(()=>{delTxn(DB.transactions.find(x=>x.draw).id);});const s5=await sum();
  ok('E3 지우면 둘 다 돌아온다',s5.c===s3.c&&s5.d===s3.d);
  const G=await p.evaluate(()=>{const d=DB.debts[0],a=JSON.stringify(bankSchedule(d).rows);debtSetRate(d,3.65,'2026-11-01');const b=JSON.stringify(bankSchedule(d).rows);
    debtSetRate(d,7.3,'2027-01-21');const c=bankSchedule(d).rows,o=JSON.parse(a);return {same:a===b,r2:c[1].interest===o[1].interest,r3:Math.abs(c[2].interest-o[2].interest*2)<=1,now:d.rate};});
  ok('F1 같은 금리 이력이면 표가 그대로',G.same);ok('F2 바뀐 날 뒤 회차만 새 금리',G.r2&&G.r3,JSON.stringify(G));ok('F3 지금 금리는 오늘 기준',G.now===3.65,G.now);
  const T=await p.evaluate(()=>bankSchedTable(DB.debts[0]));ok('F4 지난 회차는 낸 돈을 보인다',/낸 돈 103,000/.test(T)&&/부터 7\.3%/.test(T));
  await p.evaluate(()=>{DB.ui.month='2027-01';gotoTab('budget');});await p.waitForTimeout(300);
  const H=await p.evaluate(()=>document.getElementById('v-budget').innerText);
  ok('G1 분류에 없는 예산·지출도 보이고 합계에 든다',/유령예산/.test(H)&&/옛분류/.test(H)&&/150,000/.test(H)&&/분류 목록에 없음/.test(H));
  ok('Z 에러 없음',errs.length===0,errs.join(' | '));
  await ctx.close();
 }catch(e){fail++;bad.push('예외 '+e.message);}finally{await b.close();}
 console.log('t116 '+pass+'/'+(pass+fail)+(bad.length?'\n  ✗ '+bad.join('\n  ✗ '):''));process.exit(fail?1:0);
})();
