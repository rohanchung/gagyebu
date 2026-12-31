/* t137 — v5.69 일지 사진: 고르기 · 붙이기 · 줄여 올리기 · 실패 · 창 닫기 · 빼기 · 삭제 · 크게 보기 (사진은 전부 그 자리에서 그린 가짜) */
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
(async()=>{
 const b=await chromium.launch();
 for(const W of [1280,390]){
  const c=await b.newContext({viewport:{width:W,height:844},isMobile:W<600,hasTouch:W<600});await c.addInitScript(FAKE);const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[],dl=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{dl.push(d.message());d.accept();});
  await p.route('**/*supabase*',r=>r.abort());await p.goto('file://'+file);await p.waitForTimeout(1500);const T=W+' ';
  const pic=(w,h,col)=>p.evaluate(([w,h,col])=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(w/4,h/4,w/2,h/2);return c.toDataURL('image/png').split(',')[1];},[w,h,col]).then(s=>({name:'가짜.png',mimeType:'image/png',buffer:Buffer.from(s,'base64')}));
  const A=await pic(4000,3000,'#6a8caf'),B=await pic(600,900,'#b0785a'),J={name:'깨짐.heic',mimeType:'image/heic',buffer:Buffer.from('not an image')};
  const J0=()=>p.evaluate(()=>JSON.parse(JSON.stringify(DB.journal||[]))), files=()=>p.evaluate(()=>Object.entries(__S.files).map(([k,v])=>[k,v.size,v.type])), idle=()=>p.waitForFunction(()=>!JNP||!JNP.busy);
  await p.evaluate(()=>{DB.journal=[{id:'old',date:'2026-12-01T10:00',title:'가짜 옛 글',moods:[],place:'',body:'가짜'}];gotoTab('journal');journalModal(null);});
  /* 사진만 넣고 저장 */
  await p.setInputFiles('#j_file',[A,B]);await idle();ok(T+'A1 고르면 미리보기 두 장 · 아직 서버에 안 올린다',await p.evaluate(()=>document.querySelectorAll('#j_imgs>div img').length===2&&!__S.log.includes('up')));
  if(out)await p.screenshot({path:out+'/m'+W+'.png'});
  ok(T+'A2 작성 창이 옆으로 안 넘친다',await p.evaluate(()=>modal.scrollWidth<=modal.clientWidth&&document.documentElement.scrollWidth<=innerWidth));
  if(W<600)ok(T+'A3 빼기 단추 44px',await p.evaluate(()=>document.querySelector('.jnpx').getBoundingClientRect().height>=44));
  await p.click('#j_save');await p.waitForFunction(()=>!ov.classList.contains('on'));let L=await J0(),e=L.find(x=>x.id!=='old'),f=await files();
  ok(T+'B1 사진만 있어도 저장 · 자리와 크기만 적는다',e.imgs.length===2&&e.imgs[0].w===1600&&e.imgs[0].h===1200&&e.imgs[1].w===600&&/^u1\/.+\.jpg$/.test(e.imgs[0].p)&&JSON.stringify(e).length<500,e);
  ok(T+'B2 큰 것과 목록용이 JPG 로 올라간다',f.length===4&&f.every(x=>x[2]==='image/jpeg')&&f.filter(x=>/_t\.jpg$/.test(x[0])).length===2,f);
  await p.waitForFunction(()=>[...document.querySelectorAll('.jnp img')].every(i=>i.naturalWidth>0));
  ok(T+'B3 카드에는 목록용 그림',await p.evaluate(()=>{const i=[...document.querySelectorAll('.jnp img')];return i.length===2&&i[0].naturalWidth===480;}));
  const u0=await p.evaluate(()=>{const n=__S.log.filter(x=>/^url/.test(x)).length;renderJournal();return new Promise(r=>setTimeout(()=>r(__S.log.filter(x=>/^url/.test(x)).length-n),80));});ok(T+'B4 다시 그려도 주소를 또 받지 않는다',u0===0,u0);
  if(out)await p.screenshot({path:out+'/c'+W+'.png'});
  /* 크게 보기 */
  await p.click('.jnp button');await p.waitForFunction(()=>{const i=document.querySelector('#jnpv img');return i&&i.naturalWidth===1600;});ok(T+'C1 누르면 크게 · 수정 창은 안 뜬다',await p.evaluate(()=>!ov.classList.contains('on')&&/1 \/ 2/.test(jnpv.textContent)));
  await p.keyboard.press('ArrowRight');ok(T+'C2 화살표로 다음',await p.evaluate(()=>/2 \/ 2/.test(jnpv.textContent)));await p.keyboard.press('Escape');ok(T+'C3 Esc 로 닫힘',await p.evaluate(()=>!document.getElementById('jnpv')));
  /* 수정 — 글만 고쳐도 사진이 남는다 · 작성 창 위에서 Esc */
  await p.click('.jentry[data-editjournal="'+e.id+'"] .mut');await p.fill('#j_title','가짜 제목');await p.click('#j_imgs img');await p.keyboard.press('Escape');
  ok(T+'D1 크게 보기에서 Esc 해도 쓰던 글이 남는다',await p.evaluate(()=>ov.classList.contains('on')&&document.getElementById('j_title').value==='가짜 제목'));
  await p.click('#j_save');e=(await J0()).find(x=>x.id===e.id);ok(T+'D2 글만 고치면 사진 그대로 · 바로 저장',e.title==='가짜 제목'&&e.imgs.length===2&&(await files()).length===4);
  /* 빼기 — 닫으면 그대로, 저장해야 지운다 */
  await p.evaluate(id=>{journalModal(id);jnpOut(0);closeModal();},e.id);ok(T+'E1 빼고 닫으면 안 지운다',(await files()).length===4&&(await J0()).find(x=>x.id===e.id).imgs.length===2);
  await p.evaluate(id=>{journalModal(id);jnpOut(0);saveJournal(id);},e.id);ok(T+'E2 빼고 저장하면 서버에서도 지운다',(await files()).length===2&&(await J0()).find(x=>x.id===e.id).imgs.length===1);
  /* 실패 */
  await p.evaluate(()=>{journalModal(null);__S.failUp=3;});await p.fill('#j_body','가짜 본문');await p.setInputFiles('#j_file',[A,B]);await idle();await p.click('#j_save');await p.waitForFunction(()=>/올리지 못했다/.test(j_imsg.textContent));
  ok(T+'F1 올리기 실패 — 창·글이 남고 기록은 안 생긴다 · 올린 것은 거둔다',await p.evaluate(()=>ov.classList.contains('on')&&j_body.value==='가짜 본문'&&!j_save.disabled&&DB.journal.length===2)&&(await files()).length===2,await files());
  await p.click('#j_save');await p.waitForFunction(()=>!ov.classList.contains('on'));ok(T+'F2 다시 누르면 저장',(await J0()).length===3&&(await files()).length===6);
  /* 올리는 중 닫기 · 두 번 누르기 */
  await p.evaluate(()=>{journalModal(null);__S.wait=150;});await p.setInputFiles('#j_file',B);await idle();await p.evaluate(()=>{saveJournal(null);saveJournal(null);closeModal();});await p.waitForTimeout(600);
  ok(T+'G1 올리는 중 닫으면 저장도 찌꺼기도 없다',(await J0()).length===3&&(await files()).length===6,await files());await p.evaluate(()=>{__S.wait=0;});
  /* 못 여는 파일 · 한도 · 붙이기 */
  await p.evaluate(()=>journalModal(null));await p.setInputFiles('#j_file',[J,B]);await idle();ok(T+'H1 못 여는 형식은 알려 주고 나머지는 넣는다',await p.evaluate(()=>JNP.L.length===1&&/1장은 열 수 없는/.test(j_imsg.textContent)));
  await p.setInputFiles('#j_file',Array(11).fill(B));await idle();ok(T+'H2 10장까지 · 넘친 수를 알려 준다',await p.evaluate(()=>JNP.L.length===10&&/2장은 뺐다/.test(j_imsg.textContent)&&!document.getElementById('j_file')&&modal.scrollWidth<=modal.clientWidth));
  await p.click('#j_save');await p.waitForFunction(()=>!ov.classList.contains('on'));ok(T+'H3 카드는 여섯 장과 +4',await p.evaluate(()=>[...document.querySelectorAll('.jnp')].some(x=>x.children.length===6&&/\+4/.test(x.textContent))&&document.documentElement.scrollWidth<=innerWidth));
  await p.evaluate(()=>{journalModal(null);const d=new DataTransfer(),c=document.createElement('canvas');c.width=c.height=50;return new Promise(r=>c.toBlob(b=>{d.items.add(new File([b],'x.png',{type:'image/png'}));j_body.dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}));r();}));});await p.waitForFunction(()=>JNP.L.length===1);ok(T+'H4 캡처 붙이기',true);
  await p.evaluate(()=>closeModal());
  /* 삭제 */
  const k=(await files()).length;await p.evaluate(id=>delJournal(id),e.id);ok(T+'I1 기록 삭제 — 사진 수를 묻고 함께 지운다',/사진 1장/.test(dl[dl.length-1])&&(await files()).length===k-2);
  await p.evaluate(()=>{DB.journal.push({id:'lost',date:'2026-12-02T10:00',title:'가짜',moods:[],body:'',imgs:[{p:'u1/none.jpg',w:1,h:1}]});renderJournal();});await p.waitForTimeout(80);ok(T+'I2 서버에 없는 사진은 못 불러왔다고 적는다',await p.evaluate(()=>/못 불러왔다/.test(document.querySelector('[data-jnpv="lost:0"] img').alt)));
  ok(T+'Z 오류 없음',!errs.length,errs);await c.close();}
 await b.close();console.log('t137 '+(n-bad)+'/'+n);process.exit(bad?1:0);})().catch(e=>{console.log(String(e).slice(0,600));process.exit(1);});
