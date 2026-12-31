/* t130 — v5.45 피검사 표의 약 칸: 메모는 칸을 넓히지 않고 툴팁으로 (약 이름·수치 전부 지어낸 것) */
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
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1100,height:700}});await c.addInitScript(FAKE);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1200);
 const M=await p.evaluate(()=>['가짜약 100mg (1/1~1/9 중단)','가짜복합 12.5/850mg','가짜복합 10/10mg (저녁만)','가짜약 100mg','가짜약 (중단)','가짜약(서방정)','가짜약 5g'].map(medParse));
 ok('A1 용량 뒤 괄호는 메모',M[0].n==='가짜약'&&M[0].d==='100mg'&&M[0].v===100&&M[0].nt==='1/1~1/9 중단',M[0]);ok('A2 복합 용량도 용량 · 셈하지 않는다',M[1].n==='가짜복합'&&M[1].d==='12.5/850mg'&&M[1].v===null,M[1]);ok('A3 복합 용량 뒤 메모',M[2].d==='10/10mg'&&M[2].nt==='저녁만',M[2]);
 ok('A4 메모 없으면 빈칸',M[3].nt===''&&M[3].v===100,M[3]);ok('A5 용량 없이 중단만',M[4].n==='가짜약'&&M[4].nt==='중단',M[4]);ok('A6 이름에 든 괄호는 이름',M[5].n==='가짜약(서방정)'&&!M[5].nt,M[5]);
 await p.evaluate(()=>{DB.ui.person='me';const H=DB.health;H.labDates=['2026-06-01','2026-08-01','2026-10-01','2026-12-01'];H.labVisits=[];H.labTypes=['외래','외래','외래','건강검진'];H.labValues={};H.metrics=H.metrics||[];const a=['가짜약가 8mg','가짜약나 100mg','가짜복합다 12.5/850mg'];
  setMedDose(true);H.labMeds=[{am:a,pm:[]},{am:a,pm:[]},{am:a,pm:[]},{am:['가짜약가 8mg','가짜약나 100mg (11/11~11/23 중단)','가짜복합다 12.5/850mg'],pm:['가짜복합다 12.5/850mg']}];gotoTab('labs');pfL1Set('labs','tbl');});await p.waitForTimeout(400);
 const R=await p.evaluate(()=>{const c=[...document.querySelectorAll('.labtbl .medcell')].slice(0,4),w=e=>getComputedStyle(e).fontWeight;return {w:c.map(e=>Math.round(e.getBoundingClientRect().width)),t:c[3].innerText,b:[...c[3].querySelectorAll('.medn')].map(w),up:c[3].querySelectorAll('.medup,.meddn,.mednew').length,raw:DB.health.labMeds[3].am[1]};});
 ok('B1 메모가 칸을 넓히지 않는다',R.w[3]===R.w[2],R.w);ok('B2 칸에는 메모 글이 없다',!/중단/.test(R.t)&&/가짜약나\s*100mg/.test(R.t),R.t);ok('B3 메모 있는 약만 굵다',R.b.join()==='400,700,400',R.b);ok('B4 같은 용량이면 화살표도 ＋ 도 없다',R.up===0,R);ok('B5 저장된 글은 그대로',/중단\)$/.test(R.raw),R.raw);
 await p.hover('.labtbl .medw.nt');const tip=await p.evaluate(()=>[_labtip.style.display,_labtip.textContent]);ok('B6 올리면 메모가 보인다',tip[0]==='block'&&/11\/11~11\/23 중단/.test(tip[1]),tip);if(OUT)await p.screenshot({path:OUT+'/med.png',clip:{x:0,y:0,width:1100,height:460}});
 await p.click('.labtbl .medw.nt');await p.waitForTimeout(150);ok('B7 누르면(폰) 원문이 있는 창',await p.evaluate(()=>[...document.querySelectorAll('.modal textarea,.modal input')].some(e=>/중단/.test(e.value))));
 const N=await p.evaluate(()=>{closeModal();const H=DB.health;H.labDates=['2023-02-01','2023-06-01','2026-06-01','2026-08-01','2026-12-01'];H.labTypes=['응급실','외래','외래','응급실','건강검진'];H.labMeds=H.labDates.map(()=>({am:[],pm:[]}));H.labVisits=[];
  const m=n=>({name:n,low:0,high:10,range:'0-10',cat:'가짜'});H.metrics=['응급만','옛응급','응급만정상','옛한번','최근외래','응급도외래도','지금','다시잼'].map(m);H.labValues={'응급만':[50,null,null,60],'옛응급':[70],'응급만정상':[5],'옛한번':[null,40],'최근외래':[null,null,30],'응급도외래도':[null,null,5,20],'지금':[null,null,5,5,15],'다시잼':[50,null,null,null,5]};
  pfL1Set('labs','now');const q=e=>[...e.querySelectorAll('.lnn')].map(x=>x.firstChild.textContent.trim()),o={};document.querySelectorAll('#v-labs .cols2 .sec').forEach(e=>{const h=e.querySelector('h4,summary');o[h.firstChild.textContent.trim()]=q(e);});const d=document.querySelector('.lnpast');return {o,open:d.open,s:d.querySelector('summary').textContent,g:[...d.querySelectorAll('.lnc')].map(e=>q(e).join())};});
 ok('C1 다시 재지 않은 것 = 최근 2년에 벗어난 것(응급 포함)',N.o['벗어난 뒤 다시 재지 않은 것'].sort().join()==='응급도외래도,응급만,최근외래',N.o);ok('C2 지금 벗어난 것 · 돌아온 것은 그대로',N.o['정상범위를 벗어난 것'].join()==='지금'&&N.o['돌아온 것'].join()==='다시잼',N.o);
 ok('C3 지난 기록은 접힌 채 개수를 말한다',!N.open&&/3개 · 그때 벗어난 것 2개/.test(N.s)&&N.g.join('|')==='옛응급,응급만정상|옛한번',N);ok('C4 나머지에 옛 값이 섞이지 않는다',!/응급만|옛한번/.test((N.o['나머지']||[]).join()),N.o);
 if(OUT){await p.click('.lnpast summary');await p.screenshot({path:OUT+'/now.png'});}
 ok('D1 건강검진을 고치고 저장해도 외래로 안 바뀐다',await p.evaluate(()=>{labDate(4);return document.getElementById('ld_type').value==='건강검진';}));
 const KM=await p.evaluate(()=>{closeModal();const H=DB.health;H.keyMetrics=[{n:'다시잼',mo:12,note:'가짜 기준',pair:'지금'},{n:'지금'},{n:'옛한번',mo:6},{n:'없는지표'}];pfL1Set('labs','now');const o={};document.querySelectorAll('#v-labs .cols2 .sec').forEach(e=>{o[e.querySelector('h4,summary').firstChild.textContent.trim()]=[...e.querySelectorAll('.lnn')].map(x=>x.firstChild.textContent.trim()).join();});const row=n=>[...document.querySelectorAll('#v-labs .lnr')].find(e=>e.dataset.lab===n),late=[!!row('다시잼').querySelector('.lnlate'),!!row('옛한번').querySelector('.lnlate')],note=/가짜 기준/.test(row('다시잼').textContent);labCell('다시잼',4);const pair=/함께 볼 것 · 지금 15/.test(modal.textContent);closeModal();const f=document.querySelector('#v-labs .cols2 h4').firstChild.textContent.trim();delete H.keyMetrics;renderLabs();return {o,f,late,note,pair};});
 ok('C5 주요 지표가 맨 위 · 정한 순서 · 두 번 나오지 않는다',KM.f==='주요 지표'&&KM.o['주요 지표']==='다시잼,지금,옛한번'&&!KM.o['돌아온 것']&&KM.o['그 밖에 벗어난 것'].split(',').sort().join()==='응급도외래도,응급만,최근외래'&&!/옛한번/.test(KM.o['지난 기록']),KM);ok('C6 주요 지표를 정하면 「다시 재지 않은 것」 칸은 없다',!('벗어난 뒤 다시 재지 않은 것' in KM.o),KM);
 ok('C7 오래 안 잰 날짜만 색 · 작은 글 · 함께 볼 지표',KM.late.join()==='false,true'&&KM.note&&KM.pair,KM);
 /* E 용량 숨김 — 용량 모양을 전부 */
 const H1=await p.evaluate(()=>{closeModal();DB.health.labMeds[4]={am:['가약 8mg','나약 12.5/850mg','다약 10/10mg (저녁만)','라 산 5g','마약 2.5mg','바약 100mg (중단)','사약 1정','아약'],pm:['나약 12.5/850mg']};delete DB.ui.medShow;DB.ui.medDose=true;pfL1Set('labs','tbl');const g=()=>[...document.querySelectorAll('.labtbl .medcell')].map(e=>e.innerText).join(' ');const d0=g();setMedDose(true);const a=g();setMedDose(false);const b=g(),t=[...document.querySelectorAll('.labtbl .medw')].map(e=>e.dataset.tip||e.title).join(' ');setMedDose(true);return {d0,a,b,t,c:g()};});
 ok('E1 켜면 전부 보인다',(H1.a.match(/12\.5\/850mg/g)||[]).length===2&&/10\/10mg/.test(H1.a)&&/1정/.test(H1.a),H1.a);ok('E2 숨기면 하나도 남지 않는다',!/\d/.test(H1.b)&&/나약/.test(H1.b),H1.b);ok('E3 숨겨도 올리면 용량이 나온다',/12\.5\/850mg/.test(H1.t)&&/10\/10mg · 저녁만/.test(H1.t),H1.t);ok('E4 다시 켜면 돌아온다',H1.a===H1.c);ok('E5 고른 적이 없으면 숨김 · 예전에 켜 둔 기기도',!/\d/.test(H1.d0)&&/나약/.test(H1.d0),H1.d0);
 /* F 수치 한 번에 넣기 */
 const vis=()=>p.evaluate(()=>[...document.querySelectorAll('#labbulk .lbi:not([hidden])')].map(e=>HP().metrics[+e.dataset.k].name));
 await p.evaluate(()=>{const H=DB.health;H.labValues['다시잼']=[50,null,5,null,5];H.labValues['지금']=[null,null,5,5,15];});
 let said='';p.removeAllListeners('dialog');p.on('dialog',d=>{said=d.message();d.accept();});
 await p.click('#labAddBtn');await p.waitForTimeout(200);const o=await vis();ok('F1 자주 재는 것만 먼저',o.includes('지금')&&o.includes('다시잼')&&!o.includes('응급만'),o);
 ok('F2 첫 칸에 커서',await p.evaluate(()=>!!document.activeElement.closest('#labbulk .lbi')));if(OUT)await p.screenshot({path:OUT+'/bulk.png'});
 await p.fill('#lb_date','2026-12-20');await p.dispatchEvent('#lb_date','change');await p.evaluate(()=>document.querySelector('#labbulk .lbi:not([hidden]) input').focus());
 const nx=await p.evaluate(()=>{const L=[...document.querySelectorAll('#labbulk .lbi:not([hidden]) input')];return L.length;});await p.keyboard.type('12');await p.keyboard.press('Enter');await p.keyboard.type('1+');
 ok('F3 Enter 로 다음 칸 · 개수가 보인다',nx>=2&&(await p.textContent('#lb_n'))==='2개 적음',await p.textContent('#lb_n'));
 await p.evaluate(()=>renderLabs());ok('F4 다시 그려도 적던 값이 남는다',(await p.textContent('#lb_n'))==='2개 적음');
 await p.evaluate(()=>labBulkAll('true'));ok('F5 전체를 누르면 다 나온다',(await vis()).length===8);await p.fill('#lb_q','응급만정');ok('F6 찾기',(await vis()).join()==='응급만정상',await vis());await p.fill('#lb_q','');
 await p.click('#labbulk footer .btn');await p.waitForTimeout(200);const S=await p.evaluate(()=>{const H=DB.health,i=H.labDates.indexOf('2026-12-20');return {i,n:H.labDates.length,t:H.labTypes[i],m:H.labMeds.length,v:Object.values(H.labValues).map(a=>a[i]).filter(x=>x!=null),old:H.labValues['지금'][4],len:Object.values(H.labValues).every(a=>a.length===H.labDates.length),open:!!document.getElementById('labbulk')};});
 ok('F7 한 번에 저장 · 1+ 는 글자 그대로',S.i===5&&S.n===6&&S.m===6&&S.v.length===2&&S.v.includes(12)&&S.v.includes('1+')&&S.len&&!S.open,S);ok('F8 다른 날 값은 그대로',S.old===15,S);
 const G=await p.evaluate(()=>{labBulk(4);const e=[...document.querySelectorAll('#labbulk .lbi')].find(x=>HP().metrics[+x.dataset.k].name==='지금').querySelector('input');const was=e.value;e.value='';labBulkSet(e);labBulkSave();return {was,now:DB.health.labValues['지금'][4],n:DB.health.labDates.length,x:DB.health.labValues['다시잼'][4]};});ok('F9 있는 검사일 고치기 — 비운 것만 지워진다',G.was==='15'&&G.now===null&&G.n===6&&G.x===5,G);
 const V=await p.evaluate(()=>['1,234','0-4','<0.5','-3','.5','','12a'].map(labVal));ok('F10 숫자만 숫자',JSON.stringify(V)===JSON.stringify([1234,'0-4','<0.5',-3,0.5,null,'12a']),V);
 await p.setViewportSize({width:390,height:800});await p.evaluate(()=>labBulk());await p.waitForTimeout(250);const Q=await p.evaluate(()=>{const b=document.querySelector('#labbulk footer .btn'),r=b.getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {top:e===b,h:r.height,over:document.documentElement.scrollWidth-innerWidth,ih:Math.min(...[...document.querySelectorAll('#labbulk .lbi:not([hidden]) input')].map(x=>x.offsetHeight))};});ok('F11 폰: 저장이 가려지지 않고 칸이 44px',Q.top&&Q.h>=44&&Q.ih>=44&&Q.over<=0,Q);if(OUT)await p.screenshot({path:OUT+'/bulk_m.png'});
 ok('Z 오류 없음',!errs.length,errs);await b.close();console.log('t130 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
