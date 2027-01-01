/* t146 — v5.79 사주 「관상」 탭 (점·뜻은 전부 지어낸 것)
   그림 방향 · 몰린 점 누르기 · 다섯 분야 · 빈 데이터 · 이상한 값 · 겹침과 넘침 */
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


const LONG='아주 긴 가짜 위치 설명을 일부러 늘여 쓴 글 '.repeat(8);
const P=(n,x,y,o)=>Object.assign({id:'a'+n,n,x,y,view:'front',side:x<.5?'left':'right',place:'가짜 위치 '+n,part:'가짜 이름',palace:'가짜 궁',look:'가짜 모양',kind:'mole',meaning:'가짜 뜻 '+n,tone:'care',topics:['wealth'],book:'가짜 책',conf:'low'},o||{});
const FACE={v:1,summary:'가짜 결론 한 줄',savedAt:'2027-01-01',
  points:[P(1,.2,.1),P(2,.96,.40),P(3,.965,.41,{kind:'unsure',topics:['love'],tone:'mixed'}),P(4,.97,.42,{topics:[],tone:'none'}),P(5,.5,.5,{place:LONG,meaning:LONG}),P(6,.4,.85,{view:'left',topics:['business']}),P(7,.6,.85,{view:'right',topics:[],tone:'이상한값',conf:'?'}),P(8,.1,.7,{topics:['health'],place:'<img src=x onerror="window.__xss=1">',id:'q"8'})],
  zones:[P(21,.5,.1,{id:'z1',age:'15~27',kind:undefined,tone:'good',topics:['success']}),P(22,.27,.42,{id:'z2',age:'35~40',kind:undefined,tone:'good'}),P(23,'글자',null,{id:'z3',kind:undefined})],
  topics:{wealth:{title:'재물',verdict:'가짜 재물 결론',good:'가짜 좋은 점',weak:'가짜 약한 점',when:'가짜 때',conf:'low',refs:['z1','a1','a6','없는것']},love:{verdict:'가짜 연애 결론',refs:['a3']},business:{verdict:'가짜 사업 결론',refs:['a6']},health:{verdict:'가짜 건강 결론',refs:[]}},
  limits:['가짜 한계'],sources:['가짜 책'],text:'■ 가짜 제목\n· 가짜 전문'};
(async()=>{const b=await chromium.launch();
for(const [W,H] of [[1440,900],[375,800],[344,800]]){
  const c=await b.newContext({viewport:{width:W,height:H},isMobile:W<600,hasTouch:W<600});await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file,{timeout:60000});await p.waitForTimeout(1500);
  await p.evaluate(()=>gotoTab('saju'));await p.waitForTimeout(200);
  await p.click('#v-saju [data-tab="face"]');
  ok(W+' A1 자료가 없으면 그렇다고 말한다',/관상 풀이는 점술부장이 아직 안 넣었다/.test(await p.innerText('#v-saju')));
  await p.evaluate(F=>{DB.saju=DB.saju||{};DB.saju.readings=Object.assign({},DB.saju.readings,{'face:rohan':F});renderSaju();},FACE);
  const shot=async n=>{if(OUT){fs.mkdirSync(OUT,{recursive:true});await p.screenshot({path:OUT+'/face_'+n+'_'+W+'.png',fullPage:true});}};
  await shot('all');
  ok(W+' A2 결론 · 근거가 약하다는 줄 · 여섯 탭',await p.evaluate(()=>/가짜 결론 한 줄/.test(document.querySelector('.phsum').textContent)&&/맞는다는 근거는 약하다/.test(document.querySelector('.ph .pjnote').textContent)&&document.querySelectorAll('#v-saju .logtabs .tab').length===6));
  ok(W+' A3 고른 탭 이름이 화면 안에 보인다',await p.evaluate(()=>{sjSetTab('face');const r=document.querySelector('#v-saju .logtabs .tab.on').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1;}));
  await p.evaluate(()=>scrollTo(0,0));await p.click('#phfig .phb[data-id="a1"]');
  ok(W+' A4 누르면 위치와 뜻이 아래 메뉴에 가리지 않는다',await p.evaluate(()=>{const r=document.querySelector('.phdet dl').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight-(innerWidth<600?56:0);}));
  await p.evaluate(()=>{PH.id=null;phPaint();});
  /* 그림 */
  const G=await p.evaluate(()=>{const r=e=>e.getBoundingClientRect(),hit=[...document.querySelectorAll('#phfig .phb .hit')].map(r),s=r(document.querySelector('.phsvg'));
    let ov=0;hit.forEach((a,i)=>hit.forEach((b,j)=>{if(j>i&&Math.abs(a.left-b.left)<20&&Math.abs(a.top-b.top)<a.height-1)ov++;}));
    const dx=id=>{const d=r(document.querySelector('[data-dot="'+id+'"]'));return (d.left+d.width/2-s.left)/s.width;};
    return {n:hit.length,ov,min:Math.min(...hit.map(h=>Math.min(h.width,h.height))),out:hit.filter(h=>h.top<s.top-1||h.bottom>s.bottom+1).length,l:dx('a1'),rr:dx('a2'),u:!!document.querySelector('circle.u[data-dot="a3"]'),z:!!document.querySelector('rect[data-dot="z1"]')};});
  ok(W+' B1 번호가 겹치지 않고 그림 안에 있다',G.n===8&&!G.ov&&!G.out,G);
  ok(W+' B2 누를 자리 40px 이상',G.min>=(W===344?40:43.5),G.min);
  ok(W+' B3 왼쪽 점은 그림 왼쪽 · 오른쪽 점은 오른쪽',G.l<.5&&G.rr>.5,G);
  ok(W+' B4 불확실은 속이 빈 점 · 부위는 네모',G.u&&G.z);
  for(const k of ['a2','a3','a4']){await p.click('#phfig .phb[data-id="'+k+'"]');const t=await p.innerText('.phdet');ok(W+' B5 몰린 점 '+k+' 하나씩 열린다',t.includes('가짜 위치 '+k.slice(1))&&t.includes('가짜 뜻 '+k.slice(1))&&/가짜 책/.test(t)&&/확신도/.test(t)&&(k!=='a3'||/점인지 불확실/.test(t)),t);}
  await p.click('#phfig .phb[data-id="a4"]');ok(W+' B6 다시 누르면 닫힌다',await p.evaluate(()=>!!document.querySelector('.phdet.none')));
  const d=await p.evaluate(()=>{const r=document.querySelector('[data-dot="a1"]').getBoundingClientRect();return [r.left+r.width/2+3,r.top+r.height/2+3];});await p.mouse.click(d[0],d[1]);
  ok(W+' B7 그림의 점을 바로 눌러도 열린다',/가짜 위치 1/.test(await p.innerText('.phdet')));
  await p.focus('#phfig .phb[data-id="a2"]');await p.keyboard.press('Enter');ok(W+' B8 키보드로 열리고 자리를 지킨다',await p.evaluate(()=>/가짜 위치 2/.test(document.querySelector('.phdet').textContent)&&document.activeElement.dataset.id==='a2'));
  await p.click('#phfig .phb[data-id="a5"]');await shot('long');
  ok(W+' B9 긴 글도 넘치지 않는다',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('.ph .sec,.phli button,.phdet')].every(e=>e.scrollWidth<=e.clientWidth+1)));
  /* 옆얼굴 */
  await p.click('.phvs [data-seg="left"]');const lx=await p.evaluate(()=>{const s=document.querySelector('.phsvg').getBoundingClientRect(),r=document.querySelector('[data-dot="a6"]').getBoundingClientRect();return [(r.left+r.width/2-s.left)/s.width,[...document.querySelectorAll('.phe')].map(e=>e.textContent).join()];});
  ok(W+' C1 왼쪽 옆얼굴은 앞이 오른쪽',lx[0]>.5&&lx[1]==='뒤,앞',lx);await shot('left');
  await p.click('.phvs [data-seg="right"]');ok(W+' C2 모르는 등급은 못 찾음으로 · 확신도는 지어내지 않는다',await p.evaluate(()=>{phPick('a7');const t=document.querySelector('.phdet').textContent;return /못 찾음/.test(t)&&/확신도적혀 있지 않다/.test(t);}));await shot('right');
  /* 분야 */
  const T=await p.evaluate(()=>{const o={};['wealth','business','love','health','success'].forEach(k=>{phSetT(k);o[k]={v:PH.v,on:[...document.querySelectorAll('#phfig .phb:not(.dim)')].map(e=>e.dataset.id).sort().join(),tx:document.querySelector('.phl2').innerText,li:document.querySelectorAll('.phli button').length};});return o;});
  ok(W+' D1 재물: 관련만 진하고 카드가 바뀐다',T.wealth.v==='right'||T.wealth.v==='front',T.wealth.v);
  ok(W+' D2 카드에 결론·좋은 점·약한 점·때·확신도',/가짜 재물 결론/.test(T.wealth.tx)&&/가짜 좋은 점/.test(T.wealth.tx)&&/가짜 약한 점/.test(T.wealth.tx)&&/가짜 때/.test(T.wealth.tx)&&/낮음/.test(T.wealth.tx));
  ok(W+' D3 사업은 옆얼굴에만 있어 그쪽으로 넘어간다',T.business.v==='left'&&T.business.on==='a6',T.business);
  ok(W+' D4 연애·건강',T.love.on==='a3'&&T.love.v==='front'&&T.health.on==='q"8',[T.love.on,T.health.on]);
  ok(W+' D5 풀이가 없는 분야는 없다고 말한다',/아직 적힌 풀이가 없다/.test(T.success.tx)&&T.success.on==='z1');
  await p.click('.phch [data-chip="wealth"]');await shot('wealth');await p.click('.phr button[data-id="a6"]');await p.waitForTimeout(700);
  ok(W+' D6 관련 번호를 누르면 그림의 그 자리로 간다',await p.evaluate(()=>{const r=document.getElementById('phfig').getBoundingClientRect();return PH.v==='left'&&/가짜 위치 6/.test(document.querySelector('.phdet').textContent)&&r.top>-5&&r.top<innerHeight*.6;}));
  await p.click('.phch [data-chip="all"]');
  ok(W+' E1 목록은 좌표가 없는 것까지 모두',await p.evaluate(()=>document.querySelectorAll('.phli button').length===11&&document.querySelectorAll('.phv button').length===5));
  ok(W+' E2 등급은 글자로도 보인다',await p.evaluate(()=>[...document.querySelectorAll('.phli .pht')].every(e=>/좋게 봄|갈림|조심할 자리|못 찾음/.test(e.textContent))));
  ok(W+' E3 적힌 글은 글로만 보인다',await p.evaluate(()=>!window.__xss&&!document.querySelector('.ph img')));
  ok(W+' E4 글자 12px 이상',await p.evaluate(()=>[...document.querySelectorAll('.ph *')].filter(e=>e.children.length===0&&e.textContent.trim()&&e.getClientRects().length).every(e=>parseFloat(getComputedStyle(e).fontSize)>=12)));
  ok(W+' F1 다른 탭은 그대로',await p.evaluate(()=>['main','summit','tojeong','tarot','parents'].every(k=>{sjSetTab(k);return sjTab()===k&&!document.querySelector('.ph');})));
  ok(W+' F2 데일리에 안 나온다',await p.evaluate(()=>{gotoTab('daily');return !/관상|가짜 재물/.test(document.getElementById('v-daily').innerText);}));
  ok(W+' G 오류 0',!errs.length,errs);await c.close();}
await b.close();console.log('t146 '+(n-bad)+'/'+n);process.exit(bad?1:0);})().catch(e=>{console.log('  ✗ 예외 '+e.message);process.exit(1);});
