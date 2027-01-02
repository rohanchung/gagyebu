/* t151 — v5.86 기록 「아이디어」: 필연이 넣은 글 · 접기 · 읽는 창 · 적기 · 고치기 · 지우기 · 특수문자 (값은 전부 지어낸 것) */
const {chromium}=require('playwright');const file=require('path').resolve(process.argv[2]),out=process.argv[3];let n=0,bad=0;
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
  const F=S.files={};S.log=[];S.failUp=0;S.wait=0;
  const box=b=>({upload(n,f,o){S.log.push('up');return new Promise(r=>setTimeout(()=>{if(S.failUp&&--S.failUp===0)return r({data:null,error:{message:'가짜 실패'}});F[n]={size:f.size,type:f.type,b,url:URL.createObjectURL(f),blob:f};r({data:{path:n},error:null});},S.wait));},
    remove(L){S.log.push('rm');L.forEach(n=>delete F[n]);return Promise.resolve({data:[],error:null});},
    createSignedUrls(L){S.log.push('url'+L.length);return Promise.resolve({data:L.map(n=>F[n]?{path:n,signedUrl:F[n].url,error:null}:{path:n,signedUrl:null,error:'없음'}),error:null});}});
  window.supabase={createClient:()=>({from:q,storage:{from:box},rpc,channel:()=>ch,
    auth:{getSession:()=>Promise.resolve({data:{session:{user:{id:'u1'}}}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}})};
};
(async()=>{const b=await chromium.launch();
 await Promise.all([1280,375].map(async W=>{
  const c=await b.newContext({viewport:{width:W,height:844},isMobile:W<600,hasTouch:W<600});await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await c.addInitScript(()=>{const long=Array.from({length:60},(_,i)=>(i%2?'필연: ':'로한: ')+'지어낸 말 '+i+' <b>태그</b> & "따옴표"').join('\n')+'\n</textarea>끝'+'가'.repeat(300);window.__long=long;const at=new Date().toISOString();
   __S.kv.ideas={data:[{id:'t1',date:'2027-01-02T10:00',title:'가짜 대화 <i>"제목"</i>',body:long,kind:'talk',by:'필연'},{id:'t2',date:'2027-01-01T10:00',title:'가짜 씨앗',body:'짧다',kind:'idea',by:'필연'},{id:'t3',date:'2026-12-30T10:00',title:'내 생각',body:''}],rev:1,at};
   __S.kv.journal={data:[{id:'d1',date:'2026-12-01T10:00',title:'가짜 일기',moods:[],place:'',body:'가짜'.repeat(500)}],rev:1,at};});
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file);await p.waitForTimeout(1500);const T=W+' ';
  await p.evaluate(()=>gotoTab('idea'));
  const card=id=>p.evaluate(id=>{const e=document.querySelector('[data-idea="'+id+'"]');return e&&{h:e.offsetHeight,t:e.innerText,clip:!!e.querySelector('.jnclip'),i:!!e.querySelector('i,b')};},id);
  ok(T+'A0 기록의 하위 탭에 있다',await p.evaluate(()=>/일지[\s\S]*아이디어[\s\S]*아고라[\s\S]*연대기/.test(document.getElementById('v-idea').innerText)));
  const a=await card('t1'),a2=await card('t2'),a3=await card('t3');
  ok(T+'A1 긴 글은 접힌다',a.clip&&a.h<420&&!a2.clip,a.h);ok(T+'A2 누가 쓴 무엇인지',/필연 · 대화/.test(a.t)&&/필연 · 아이디어/.test(a2.t)&&!/필연/.test(a3.t));ok(T+'A3 태그는 글자로',!a.i&&a.t.includes('<i>"제목"</i>'));
  ok(T+'A4 안 넘친다',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(out)await p.screenshot({path:out+'/i'+W+'.png'});
  await p.click('#v-idea [data-chip="talk"]');ok(T+'B1 대화로 거른다',await p.evaluate(()=>document.querySelectorAll('[data-idea]').length===1));await p.click('#v-idea [data-chip="all"]');
  await p.click('[data-idea="t1"]');ok(T+'C1 누르면 전부 읽힌다',await p.evaluate(()=>document.querySelector('.jnread').textContent===__long&&modal.scrollWidth<=modal.clientWidth));
  await p.click('#modal button:has-text("고치기")');ok(T+'D1 원문 그대로',await p.evaluate(()=>id_b.value===__long&&id_t.value==='가짜 대화 <i>"제목"</i>'));if(out)await p.screenshot({path:out+'/e'+W+'.png'});
  await p.fill('#id_t','고친 제목');await p.click('#modal .btn');ok(T+'D2 고쳐도 쓴 이가 남는다',await p.evaluate(()=>{const e=DB.ideas.find(x=>x.id==='t1');return e.title==='고친 제목'&&e.kind==='talk'&&e.by==='필연'&&e.body===__long;}));
  await p.click('#v-idea .btn.sm');await p.click('#modal .btn');ok(T+'E0 비면 저장 안 한다',await p.evaluate(()=>DB.ideas.length===3));await p.fill('#id_t','새 생각');await p.click('#modal .btn');
  ok(T+'E1 내가 적는다',await p.evaluate(()=>{const e=DB.ideas.find(x=>x.title==='새 생각');return DB.ideas.length===4&&e.kind==='idea'&&!e.by&&!!e.id;}));
  await p.click('[data-idea="t2"]');await p.click('#modal button:has-text("고치기")');await p.click('#modal button:has-text("삭제")');ok(T+'E2 지운다',await p.evaluate(()=>DB.ideas.length===3&&!document.querySelector('[data-idea="t2"]')));
  await p.waitForTimeout(1500);ok(T+'F1 서버에 저장된다',await p.evaluate(()=>__S.kv.ideas.data.length===3&&__S.kv.ideas.data.some(x=>x.title==='새 생각')));
  await p.evaluate(()=>gotoTab('journal'));ok(T+'G1 일지에는 안 섞인다',await p.evaluate(()=>document.querySelectorAll('#v-journal .jentry').length===1&&!/대화/.test(document.getElementById('v-journal').innerText)));
  await p.click('[data-editjournal="d1"]');ok(T+'G2 일기는 전처럼 고치는 창',await p.evaluate(()=>!!document.getElementById('j_body')));
  ok(T+'H 오류 없음',!errs.length,errs);await c.close();}));
 await b.close();console.log('t151 '+(n-bad)+'/'+n);process.exit(bad?1:0);})().catch(e=>{console.log('ERR',e.message.slice(0,500));process.exit(1);});
