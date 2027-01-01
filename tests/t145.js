/* t145 — v5.78 덜 새로고침·저장 구분 (값은 전부 지어낸 것)
   두 기기(다른 곳의 변경) · 드릴 중 · 쓰던 글 · 미룬 그리기 · 펼친 칸 · 저장 실패 뒤 · 새 판 알림 · 지난 기록 */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const file=path.resolve(process.argv[2]),OUT=process.argv[3];
let n=0,bad=0;const ok=(t,c,d)=>{n++;if(!c){bad++;console.log('  ✗ '+t+(d!==undefined?'  → '+JSON.stringify(d):''));}};
const FAKE=()=>{
  /* 새로고침해도 남는 가짜 서버(localStorage __fk) */
  const now=()=>new Date(Date.now()+ (window.__skew||0)).toISOString();
  let S; try{S=JSON.parse(localStorage.getItem('__fk')||'null');}catch(e){S=null;}
  if(!S){
    const seed={transactions:[{id:'t1',type:'expense',amt:1000,date:'2026-11-01',cat:'식비',method:'현금'}],
      budgets:{식비:100,카페:50},study:{words:[{id:'w1',jp:'猫'}],pomos:[],v:1},
      goals:[],routines:[],checks:{},timelog:{},meals:{},accounts:[],cards:[],schemaVersion:9};
    S={kv:{},fetch:[],subs:[]};
    const at=now();
    Object.keys(seed).forEach(k=>{const v=seed[k];
      if(k==='study'){['words','pomos'].forEach(c=>S.kv['study/'+c]={data:v[c],rev:1,at});S.kv['study/rest']={data:{v:1},rev:1,at};return;}
      S.kv[k]={data:v,rev:1,at};});
    S.kv.pref={data:{},rev:1,at};
  }
  window.__S=S; const persist=()=>{try{localStorage.setItem('__fk',JSON.stringify(S));}catch(e){}};
  window.__persist=persist; S.fetch=[]; S.subs=[];
  function q(name){const st={cols:'',inKeys:null,gt:null};const o={
    select(c){st.cols=c||'';return o},eq(){return o},order(){return o},limit(){return o},
    in(c,ks){st.inKeys=ks;return o},gt(c,v){st.gt=v;return o},update(){return o},upsert(){return Promise.resolve({})},
    insert(){return Promise.resolve({data:[],error:null})},delete(){return o},
    maybeSingle(){return Promise.resolve({data:null,error:null})},
    then(a,b){let data=[];
      if(name==='app_kv'){
        let ks=Object.keys(S.kv);
        if(st.inKeys)ks=ks.filter(k=>st.inKeys.includes(k));
        if(st.gt)ks=ks.filter(k=>S.kv[k].at>st.gt);
        const withData=/data/.test(st.cols);
        if(withData)S.fetch.push(ks.slice());
        data=ks.map(k=>withData?{key:k,data:JSON.parse(JSON.stringify(S.kv[k].data)),rev:S.kv[k].rev,updated_at:S.kv[k].at}:{key:k,rev:S.kv[k].rev,updated_at:S.kv[k].at});
      }
      return Promise.resolve({data,error:null}).then(a,b);}};return o;}
  function rpc(fn,args){
    if(fn==='kv_verify')return Promise.resolve({data:{ok:true,diff:[]},error:null});
    if(fn!=='kv_save')return Promise.resolve({data:null,error:null});
    if(window.__down)return Promise.resolve({data:null,error:{message:'가짜 끊김'}});S.calls=(S.calls||0)+1;const ch=args.p_changes, conf=[];
    ch.forEach(c=>{const cur=S.kv[c.key];const want=c.rev||0;
      if(cur){if(cur.rev!==want)conf.push({key:c.key,data:JSON.parse(JSON.stringify(cur.data)),rev:cur.rev});}
      else if(want!==0)conf.push({key:c.key,data:null,rev:0});});
    if(conf.length)return Promise.resolve({data:{ok:false,conflicts:conf},error:null});
    const revs={},ats={};
    ch.forEach(c=>{if(c.del){delete S.kv[c.key];revs[c.key]=0;return;}
      const cur=S.kv[c.key];const at=now();S.kv[c.key]={data:JSON.parse(JSON.stringify(c.data)),rev:cur?cur.rev+1:1,at};revs[c.key]=S.kv[c.key].rev;ats[c.key]=at;});
    persist();
    return Promise.resolve({data:{ok:true,revs,ats},error:null});
  }
  window.__other=function(key,fn){const cur=S.kv[key];cur.data=fn(JSON.parse(JSON.stringify(cur.data)));cur.rev++;cur.at=now();persist();};
  const ch={on(ev,f,cb){S.subs.push(f);return ch;},subscribe(){return ch;}};
  window.supabase={createClient:()=>({from:q,rpc,channel:()=>ch,
    auth:{getSession:()=>Promise.resolve({data:{session:{user:{id:'u1'}}}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}})};
};

(async()=>{const b=await chromium.launch();
 await Promise.all([[1440,900],[375,800]].map(async([W,H])=>{const ctx=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600});await ctx.addInitScript(FAKE);const p=await ctx.newPage();p.setDefaultTimeout(8000);
  const errs=[],says=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{says.push(d.message());d.accept();});
  let ver='5.0',olds=0,loads=0;
  await p.route('**/*supabase*',r=>r.abort());
  await p.route('http://rb.test/**',r=>{const u=new URL(r.request().url()).pathname;
    if(u==='/'){loads++;return r.fulfill({path:file,contentType:'text/html; charset=utf-8'});}
    if(u==='/version.json')return r.fulfill({body:JSON.stringify({v:ver}),contentType:'application/json'});
    if(u==='/changelog.js'){olds++;return r.fulfill({path:path.join(path.dirname(file),'changelog.js'),contentType:'text/javascript; charset=utf-8'});}
    return r.fulfill({status:404,body:''});});
  await p.goto('http://rb.test/');await p.waitForTimeout(3000);const ev=(f,a)=>p.evaluate(f,a);
  /* A 보기만 바꾼 것은 서버 저장을 안 부른다 */
  await ev(()=>gotoTab('cal'));const A=await ev(async()=>{const c0=__S.calls||0;let pend=0;const o=pendWrite;pendWrite=function(){pend++;return o();};setPlMode('cash');setPlMode('accr');setCalView('cal');pfMonth(-1,'renderCal');pfMonth(0,'renderCal');jumpMonth('2026-11');await new Promise(r=>setTimeout(r,900));pendWrite=o;return {c:(__S.calls||0)-c0,pend,dirty:SAVE_DIRTY,kept:JSON.parse(localStorage.getItem('rb_ui')).month,badge:document.getElementById('savebadge').textContent};});
  ok(W+' A1 보던 달·보기 방식은 서버에 안 보낸다',A.c===0&&A.pend===0&&!A.dirty&&!A.badge,A);ok(W+' A2 기기에는 남는다',A.kept==='2026-11',A.kept);
  const A3=await ev(async()=>{const c0=__S.calls||0;calPin('식비');await new Promise(r=>setTimeout(r,900));return (__S.calls||0)-c0;});ok(W+' A3 두 기기가 같이 쓰는 설정은 보낸다',A3===1,A3);
  /* B 내용이 같으면 안 그린다 */
  const cnt=()=>ev(()=>{window.__r=0;const v=navCur(),o=window.__o||(window.__o=VIEW_RENDER[v]);VIEW_RENDER[v]=function(){window.__r++;return o.apply(this,arguments);};});
  await cnt();const B=await ev(async()=>{__other('budgets',d=>d);await kvPull('시험');const a=window.__r;__other('transactions',d=>{d.push({id:'t7',type:'expense',amt:7000,date:'2026-11-02',cat:'카페',method:'현금'});return d;});await kvPull('시험');return {a,b:window.__r};});
  ok(W+' B1 같은 내용이면 안 그리고, 바뀌면 한 번 그린다',B.a===0&&B.b===1,B);
  /* C 쓰던 글 — 커서를 떼도 지키고, 비우면 새 값으로 */
  const C=await ev(async()=>{const v=document.getElementById('v-cal'),x=document.createElement('textarea');x.id='zz';v.prepend(x);x.value='쓰다 만 글';document.activeElement.blur();window.__r=0;__other('transactions',d=>{d[0].amt=4321;return d;});await kvPull('시험');const o={r:window.__r,keep:(document.getElementById('zz')||{}).value,late:KV_LATE,db:DB.transactions[0].amt};x.value='';await new Promise(r=>setTimeout(r,3600));o.after=window.__r;o.late2=KV_LATE;return o;});
  ok(W+' C1 쓰던 글이 있으면 안 그린다 · 데이터는 받는다',C.r===0&&C.keep==='쓰다 만 글'&&C.late&&C.db===4321,C);ok(W+' C2 손을 떼면 알아서 그린다',C.after===1&&!C.late2,C);
  /* D 창이 떠 있다가 닫히면 */
  const D=await ev(async()=>{window.__r=0;openModal('<p>가짜 창</p>');__other('transactions',d=>{d[0].amt=5555;return d;});await kvPull('시험');const a=window.__r;closeModal();await new Promise(r=>setTimeout(r,3600));return {a,b:window.__r};});ok(W+' D 창을 닫으면 새 값으로 바뀐다',D.a===0&&D.b===1,D);
  /* E 펼친 칸과 보던 자리 */
  const E=await ev(async()=>{const o=VIEW_RENDER.cal;VIEW_RENDER.cal=function(){document.getElementById('v-cal').innerHTML='<details><summary>가짜 묶음 '+DB.transactions.length+'개</summary>속</details><div style="height:3000px"></div>';};VIEW_RENDER.cal();document.querySelector('#v-cal details').open=true;window.scrollTo(0,700);__other('transactions',d=>{d.push({id:'t8',type:'expense',amt:1,date:'2026-11-02',cat:'카페',method:'현금'});return d;});await kvPull('시험');const q=document.querySelector('#v-cal details'),r={open:q.open,t:q.textContent,y:window.scrollY};VIEW_RENDER.cal=o;o();return r;});
  ok(W+' E 펼친 칸과 보던 자리를 지킨다',E.open&&/3개/.test(E.t)&&Math.abs(E.y-700)<3,E);
  /* F 행정사 드릴 중 */
  const F=await ev(async()=>{const a=hjOn,c=hjTab,o=navCur;hjOn=()=>true;hjTab=()=>'drill';navCur=()=>'study';HJ.cur={part:'1'};let r=0;const q=VIEW_RENDER.study;VIEW_RENDER.study=()=>{r++;};__other('transactions',d=>{d[0].amt=6666;return d;});await kvPull('시험');const x={r,late:KV_LATE};HJ.cur=null;await new Promise(z=>setTimeout(z,3600));x.after=r;hjOn=a;hjTab=c;navCur=o;VIEW_RENDER.study=q;return x;});
  ok(W+' F 드릴 중에는 안 그리고 끝나면 그린다',F.r===0&&F.late&&F.after===1,F);
  /* G 저장이 다섯 번 실패한 뒤 */
  const G=await ev(async()=>{window.__down=true;DB.budgets.카페=91;save();await new Promise(r=>setTimeout(r,500));SAVE_TRIES=5;await new Promise(r=>setTimeout(r,2200));const x={tries:SAVE_TRIES,dirty:SAVE_DIRTY,srv:__S.kv.budgets.data.카페};window.__down=false;window.dispatchEvent(new Event('online'));await new Promise(r=>setTimeout(r,900));x.after=__S.kv.budgets.data.카페;x.d2=SAVE_DIRTY;return x;});
  ok(W+' G1 멈춘 저장을 연결이 돌아오면 보낸다',G.tries>5&&G.dirty&&G.srv!==91&&G.after===91&&!G.d2,G);ok(W+' G2 기기에 남았다고 말한다',says.some(x=>/이 기기에 남아 있다/.test(x)),says);
  /* H 새 판 */
  await ev(()=>verCheck(true));ok(W+' H0 옛 번호면 조용하다',!(await p.$('#verbar')));ver='99.1';await ev(()=>verCheck(true));
  const q=await p.$('#verbar');ok(W+' H1 새 판이면 알린다',!!q&&/99\.1/.test(await q.textContent()));
  if(OUT)await p.screenshot({path:OUT+'/ver_'+W+'.png'});
  ok(W+' H2 화면 안에 다 보인다',await ev(()=>{const r=document.getElementById('verbar').getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&document.getElementById('verbar').contains(e);}));
  const l0=loads;await ev(()=>{DB.budgets.카페=92;save();});await p.click('#verbar .btn');await p.waitForTimeout(3000);
  ok(W+' H3 안 보낸 것을 먼저 보내고 새로고침',loads===l0+1&&await ev(()=>__S.kv.budgets.data.카페===92&&DB.budgets.카페===92),{loads,l0});
  ok(W+' H4 되묻는 창이 없다',!says.some(x=>/사이트|leave/i.test(x)));
  /* I 지난 기록 */
  await ev(()=>{gotoTab('log');setLogTab('ver');});await p.waitForTimeout(300);ok(W+' I0 켤 때는 안 받는다',olds===0);
  const k=await ev(()=>LOG_TABS_ERR=document.getElementById('verMore')?1:0);if(k){await p.click('#verMore');await p.waitForTimeout(600);}
  const I2=await ev(()=>({n:document.querySelectorAll('#verRest .pill').length,old:/v4\.23/.test(document.getElementById('verRest').textContent)}));ok(W+' I1 누르면 전부 보인다',olds===1&&I2.n>250&&I2.old,{I2,olds,k});
  ok(W+' Z 에러 0',errs.length===0,errs);await ctx.close();}));
 await b.close();console.log('t145 '+(n-bad)+'/'+n);process.exit(bad?1:0);})().catch(e=>{console.log('예외 '+e.message);process.exit(1);});
