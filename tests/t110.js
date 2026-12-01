/* t110 — 📋 목록 암기 (v5.22 · 학습사 id 8 · 로한 11/29 「100개씩 쭉, 뜻은 가리고 누르면 열리고 다음 걸 누르면 앞의 건 다시 가려지고」)
   🔒 L1 드릴 탭에 진입 단추 · 분류 칩 아홉 · L2 처음엔 뜻이 다 가려져 있다 · L3 한 줄만 열린다 · 다시 누르면 닫힌다 · 다시 그리지 않는다
      L4 열어도 카운터·저장 0 · L5 ✗ → r2m retestOn 내일 · 저장 · L6 접속사 = 단어장+사전(겹침 하나) · 조사 역할 · 문형 접속
      L7 100개씩 · 다음 100 · L8 DB 전체 · ✓ 이번 회에서 빠짐(v5.25) · L9 틀린 순 · 가나순 · L10 360·1024 넘침 0 · 줄 48px · 글자 20/16 · 패드 두 열
      L11 닫았다 다시 열면 분류·페이지 그대로 · L12 보는 시간 → 데일리 로그 학습 칸(v5.24) · L13 분류를 다 ✓ 하면 처음부터(v5.26) · L14 연관성순(v5.29) · Z 에러 0
   🔒 단어는 지어낸 값이다(실데이터 아님) */
const {chromium}=require('playwright');const path=require('path');
const file=process.argv[2]||path.join(__dirname,'..','index.html');
let pass=0,fail=0;const bad=[];
const ok=(n,c,x)=>{if(c)pass++;else{fail++;bad.push(n+(x!==undefined?'  → '+x:''));}};
const FAKE=()=>{
  const S={kv:{},saves:0}; window.__S=S; const at=new Date().toISOString();
  const words=[];
  for(let i=0;i<230;i++)words.push({id:'v'+i,kana:'ためす'+i,kanji:i%3?'試'+i:'',ko:'시험하다'+i,pos:'verb',m:i===7?{r2m:{seen:3,miss:5,streak:0}}:(i===8?{r2m:{seen:2,miss:2,streak:0}}:(i<20?{r2m:{seen:1,miss:0,streak:1}}:undefined))});
  words.push({id:'vg',kana:'おぼえた',kanji:'覚えた',ko:'졸업한 동사',pos:'verb',m:{r2m:{seen:4,miss:1,streak:2,okDates:['2026-11-01','2026-11-03']}}});
  words.push({id:'c1',kana:'それで',ko:'그래서',pos:'conj'},{id:'c2',kana:'しかし',ko:'그러나',pos:'conj'});
  words.push({id:'a1',kana:'たかい',kanji:'高い',ko:'높다',pos:'adj-i'});
  words.forEach(w=>{if(!w.m)delete w.m;});
  const rest={v:1,gref:{items:{'それで':{cat:'conj',ko:'그래서(사전)',role:'이유'},'けれども@conj':{cat:'conj',ko:'하지만',role:'역접'},
    'が':{cat:'particle',ko:'이/가',role:'주어 표시'},'を':{cat:'particle',ko:'을/를',role:'목적어'},'もう':{cat:'adv',ko:'벌써'}}},
    patterns:[{id:'p1',f:'〜たところだ',m:'막 〜했다',conn:'た형+ところ',grp:'a',miss:1,seen:2},{id:'p2',f:'〜ばかりだ',m:'〜하기만 한다',conn:'た형+ばかり',grp:'a'}]};
  const seed={transactions:[],budgets:{},goals:[],routines:[],checks:{},timelog:{},meals:{},accounts:[],cards:[],schemaVersion:9,actTzFixed:1};
  Object.keys(seed).forEach(k=>S.kv[k]={data:seed[k],rev:1,at});
  S.kv['study/words']={data:words,rev:1,at}; S.kv['study/drills']={data:[],rev:1,at}; S.kv['study/rest']={data:rest,rev:1,at}; S.kv.pref={data:{},rev:1,at};
  function q(name){const st={inKeys:null};const o={select(){return o},eq(){return o},order(){return o},limit(){return o},is(){return o},lte(){return o},gte(){return o},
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
  window.supabase={createClient:()=>({from:q,rpc,channel:()=>ch,functions:{invoke:()=>Promise.resolve({})},
    auth:{getSession:()=>Promise.resolve({data:{session:{user:{id:'u1'}}}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})}})};
};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||(require('fs').existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined)});
 try{
  const ctx=await b.newContext({viewport:{width:390,height:844}});
  await ctx.addInitScript(FAKE);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await p.route('**/*supabase*',r=>r.abort());
  await p.goto('file://'+file);await p.waitForTimeout(2500);
  await p.evaluate(()=>{try{localStorage.removeItem('stList');}catch(e){}gotoTab('study');setStTab('word');});await p.waitForTimeout(400);
  const L1=await p.evaluate(()=>{const g=document.querySelector('#v-study .stlgo button');if(g)g.click();
    return {go:!!g,chips:[...document.querySelectorAll('#v-study .stlchips button')].map(e=>e.textContent),rows:document.querySelectorAll('#v-study .stlr').length};});
  ok('L1 진입 단추 · 칩 아홉 · 첫 화면 동사 100줄',L1.go&&L1.chips.length===9&&/^동사231/.test(L1.chips[0])&&L1.rows===100,JSON.stringify(L1));
  const L2=await p.evaluate(()=>{const ko=[...document.querySelectorAll('#v-study .stlko')];return {n:ko.length,hidden:ko.filter(e=>getComputedStyle(e).visibility==='hidden').length};});
  ok('L2 처음엔 뜻이 다 가려져 있다',L2.n===100&&L2.hidden===100,JSON.stringify(L2));
  const L3=await p.evaluate(async()=>{const w=document.querySelector('#v-study .stll');w.__m=1;const r=[...w.querySelectorAll('.stlr')];const s0=window.__S.saves;
    const seen0=JSON.stringify(stWords().map(x=>x.m||null));
    const vis=e=>getComputedStyle(e.querySelector('.stlko')).visibility==='visible';
    r[2].querySelector('.stlj').click(); const a={open:w.querySelectorAll('.stlr.open').length,v2:vis(r[2])};
    r[5].querySelector('.stlm').click(); const b2={open:w.querySelectorAll('.stlr.open').length,v2:vis(r[2]),v5:vis(r[5])};
    r[5].click(); const c={open:w.querySelectorAll('.stlr.open').length};
    await new Promise(z=>setTimeout(z,400));
    return {a,b2,c,same:document.querySelector('#v-study .stll')===w&&w.__m===1,saves:window.__S.saves-s0,ct:JSON.stringify(stWords().map(x=>x.m||null))===seen0};});
  ok('L3 한 줄만 열린다 · 다른 줄 → 앞 줄 가려짐 · 다시 누르면 닫힘 · 다시 그리지 않는다',L3.a.open===1&&L3.a.v2&&L3.b2.open===1&&!L3.b2.v2&&L3.b2.v5&&L3.c.open===0&&L3.same,JSON.stringify(L3));
  ok('L4 열어도 카운터 그대로 · 저장 0',L3.ct&&L3.saves===0,JSON.stringify(L3));
  const L9=await p.evaluate(()=>[...document.querySelectorAll('#v-study .stlr')].slice(0,3).map(e=>e.dataset.id).join());
  ok('L9 틀린 순 — 많이 틀린 것 먼저',/^v7,v8,/.test(L9),L9);
  const L5=await p.evaluate(async()=>{const r=document.querySelector('#v-study .stlr[data-id="v7"]');r.click();r.querySelector('[data-lng]').click();
    await new Promise(z=>setTimeout(z,300));const w=stWordById('v7');
    return {re:stCt(w,'r2m').retestOn,want:addDays(todayStr(),1),seen:stCt(w,'r2m').seen,ng:r.classList.contains('ng'),em:r.querySelector('.stlmk em').textContent,open:r.classList.contains('open')};});
  ok('L5 ✗ → 내일 카드에 다시(r2m retestOn) · seen 그대로 · 줄은 열린 채',L5.re===L5.want&&L5.seen===3&&L5.ng&&/내일/.test(L5.em)&&L5.open,JSON.stringify(L5));
  /* L8 — 📋 v5.25 언제나 DB 전체(졸업 단어도) · ✓ = 이번 회에서 제자리로 빠짐 · 다시 열면 돌아온다 · ✓ 는 저장 0 */
  const L8=await p.evaluate(async()=>{await new Promise(z=>setTimeout(z,2500)); const a=!!document.querySelector('#v-study .stlr[data-id="vg"]'), tog=/아는 단어 빼기/.test(document.querySelector('#v-study .stl').textContent);
    const w=document.querySelector('#v-study .stll'), s0=window.__S.saves, r=w.querySelector('.stlr[data-id="v8"]'); r.click(); r.querySelector('[data-lok]').click();
    await new Promise(z=>setTimeout(z,300));
    const gone=!document.querySelector('#v-study .stlr[data-id="v8"]'), same=document.querySelector('#v-study .stll')===w, hid=document.querySelector('#v-study .stlhid').textContent, saves=window.__S.saves-s0;
    stListCat('verb'); const still=!document.querySelector('#v-study .stlr[data-id="v8"]'), chip=[...document.querySelectorAll('#v-study .stlchips button')][0].textContent;
    stListClose(); stListOpen(); const kept=!document.querySelector('#v-study .stlr[data-id="v8"]'), hid2=document.querySelector('#v-study .stlhid').textContent;
    document.querySelector('#v-study .stlhid button').click();   /* ↺ 초기화(confirm 은 테스트가 수락) */
    const back=!!document.querySelector('#v-study .stlr[data-id="v8"]'), chip2=[...document.querySelectorAll('#v-study .stlchips button')][0].textContent, hid3=document.querySelector('#v-study .stlhid').textContent;
    return {a,tog,gone,same,hid,saves,still,chip,kept,hid2,back,chip2,hid3};});
  ok('L8 DB 전체(빼기 옵션 없음) · ✓ → 제자리에서 빠짐 · 저장 0 · 분류 바꿔도·다시 열어도 빠진 채 · ↺ 초기화로 돌아옴',L8.a&&!L8.tog&&L8.gone&&L8.same&&/✓ 1 \/ 231/.test(L8.hid)&&L8.saves===0&&L8.still&&/^동사230/.test(L8.chip)&&L8.kept&&/✓ 1/.test(L8.hid2)&&L8.back&&/^동사231/.test(L8.chip2)&&!L8.hid3,JSON.stringify(L8));
  const L7=await p.evaluate(()=>{stListPage(1);const r=document.querySelectorAll('#v-study .stlr');const t=document.querySelector('#v-study .stlpg span').textContent;
    const first=r[0].querySelector('.stlj i').textContent;stListPage(1);const n3=document.querySelectorAll('#v-study .stlr').length;stListPage(-2);return {n:r.length,t,first,n3};});
  ok('L7 100개씩 — 101~200 · 마지막 31',L7.n===100&&/^101~200 \/ 231/.test(L7.t)&&L7.first==='101'&&L7.n3===31,JSON.stringify(L7));
  const L6=await p.evaluate(()=>{const get=()=>[...document.querySelectorAll('#v-study .stlr')].map(e=>e.querySelector('.stlj b').textContent+'='+e.querySelector('.stlko').textContent+(e.querySelector('.stlex')?'|'+e.querySelector('.stlex').textContent:''));
    stListCat('conj');const c=get();stListCat('particle');const pa=get();const pmk=document.querySelectorAll('#v-study [data-lng]').length, pok=document.querySelectorAll('#v-study [data-lok]').length;stListCat('pat');const pt=get();
return {c,pa,pt,pmk,pok};});
  ok('L6 접속사 = 단어장 둘 + 사전(けれども) · それで 하나',L6.c.length===3&&L6.c.filter(x=>/^それで/.test(x)).length===1&&L6.c.some(x=>/^けれども=하지만/.test(x)),JSON.stringify(L6.c));
  ok('L6b 조사 — 열면 역할 · ✓ 만(✗ 는 단어만)',L6.pa.length===2&&L6.pa.some(x=>x==='が=이/가|주어 표시')&&L6.pmk===0&&L6.pok===2,JSON.stringify(L6));
  ok('L6c 문형 — 뜻 m · 접속',L6.pt.some(x=>x==='〜たところだ=막 〜했다|접속 · た형+ところ'),JSON.stringify(L6.pt));
  const L9b=await p.evaluate(()=>{stListCat('verb');stListSet('sort','kana');const r=[...document.querySelectorAll('#v-study .stlr')].slice(0,2).map(e=>e.dataset.id).join();stListSet('sort','miss');return r;});
  ok('L9b 가나순',L9b==='vg,v0',L9b);
  /* 크기 */
  for(const [w,h] of [[360,780],[1024,768]]){
    await p.setViewportSize({width:w,height:h});await p.evaluate(()=>{stListSet('all',true);});await p.waitForTimeout(200);
    const m=await p.evaluate(()=>{const r=[...document.querySelectorAll('#v-study .stlr')];const cs=e=>parseFloat(getComputedStyle(e).fontSize);
      const small=[...document.querySelectorAll('#v-study .stl *')].filter(e=>e.offsetParent&&e.childElementCount===0&&e.textContent.trim()&&cs(e)<10.5).length;
      const xs=new Set(r.slice(0,4).map(e=>Math.round(e.getBoundingClientRect().left)));
      return {over:document.documentElement.scrollWidth-window.innerWidth,h:Math.min(...r.map(e=>e.offsetHeight)),jp:cs(r[0].querySelector('.stlj b')),kj:Math.min(...[...document.querySelectorAll('#v-study .stlj small')].map(cs).concat([99])),ko:cs(r[0].querySelector('.stlko')),cols:xs.size,small,
        vis:getComputedStyle(r[3].querySelector('.stlko')).visibility};});
    ok('L10 '+w+' 옆 넘침 0 · 줄 48px↑ · 일본어 20 · 한자 20 · 뜻 16 · 10.5px 미만 0 · 전부 열기',m.over<=0&&m.h>=48&&m.jp>=20&&m.kj>=20&&m.ko>=16&&!m.small&&m.vis==='visible'&&(w<900?m.cols===1:m.cols===2),JSON.stringify(m));
    await p.evaluate(()=>stListSet('all',false));
  }
  const L11=await p.evaluate(()=>{stListCat('pat');stListClose();const back=!document.querySelector('#v-study .stl')&&!!document.querySelector('#v-study .stlgo');stListOpen();
    return {back,on:(document.querySelector('#v-study .stlchips button.on')||{}).textContent||''};});
  ok('L11 닫으면 드릴 화면 · 다시 열면 분류 그대로',L11.back&&/^문형/.test(L11.on),JSON.stringify(L11));
  /* L12 — 📋 v5.24 보는 시간도 학습 시간 · 3분 무신호는 끊는다 · 1분 미만은 안 남긴다 */
  const L12=await p.evaluate(()=>{const now=Date.now(), d=new Date(now-6*60000), ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    const has=()=>(tlDay(ds)||[]).filter(x=>/📋 목록 암기/.test(String(x.title||''))&&x.tag==='study').length;
    const b0=has();
    ST_LT={at:now-20000,last:now-10000}; const short=stLFlush();             /* 30초 — 안 남긴다 */
    ST_LT={at:now-6*60000,last:now-5*60000}; stLBeat();                       /* 5분 무신호 → 앞 구간(2분)을 끊고 새로 시작 */
    const cut=has()>b0, fresh=ST_LT&&ST_LT.at>=now;
    ST_LT.at=now-4*60000; stListClose();                                      /* 닫기 → 남긴다 */
    return {short,cut,fresh,after:has(),lt:ST_LT,mins:stStudyMins(ds)};});
  ok('L12 목록 보는 시간 → 데일리 로그 「📋 목록 암기」 학습 칸 · 3분 무신호 끊기 · 1분 미만 안 남김 · 닫으면 남김',L12.short===0&&L12.cut&&L12.fresh&&L12.after>=1&&L12.lt===null&&L12.mins>0,JSON.stringify(L12));
  /* L13 — 📋 v5.26 분류를 다 ✓ 하면 그 분류만 처음부터 · 다른 분류 진도는 그대로 */
  const L13=await p.evaluate(()=>{stListOpen();stListCat('verb');document.querySelector('#v-study .stlr [data-lok]').click();
    stListCat('particle');const n0=document.querySelectorAll('#v-study .stlr').length;
    document.querySelector('#v-study .stlr [data-lok]').click();const n1=document.querySelectorAll('#v-study .stlr').length;
    document.querySelector('#v-study .stlr [data-lok]').click();const n2=document.querySelectorAll('#v-study .stlr').length, hid=document.querySelector('#v-study .stlhid').textContent;
    const pd=stLDone().particle, vd=Object.keys(stLDone().verb||{}).length; stLDonePut('verb',null);
    return {n0,n1,n2,hid,pd:pd||null,vd};});
  ok('L13 조사 2개 다 ✓ → 조사만 처음부터(2줄 · 진도 비움) · 동사 진도는 그대로',L13.n0===2&&L13.n1===1&&L13.n2===2&&!L13.hid&&L13.pd===null&&L13.vd===1,JSON.stringify(L13));
  /* L14 — 📋 v5.29 연관성순(로한 12/1 「빌리다 빌려주다 사다 팔다 가다 오다」) — 짝 표 → 같은 첫 한자 → 그 밖 · 같은 소리는 한자로 가른다 · 분류별 표 */
  const L14=await p.evaluate(()=>{
    const it=(jp,sub,i)=>({jp,sub,o:i,id:'x'+i});
    const v=stLRelSort([it('かす','貸す',0),it('うる','売る',1),it('ぬぐ','',2),it('かう','飼う',3),it('かりる','借りる',4),it('かう','買う',5),it('くる','来る',6),it('いく','行く',7),
      it('ためす','試す',8),it('ためし','試し',9),it('ぽつん','',10),it('よる','',11)],'verb').map(x=>x.sub||x.jp).join(',');
    const lb=stLRelSort([it('かう','買う',0),it('かす','貸す',1)],'verb').map(x=>x.rl).join(',');
    const n=stLRelSort([it('よる','夜',0),it('いがい','以外',1),it('あさ','朝',2)],'noun').map(x=>x.rl).join(',');
    stListOpen();stListCat('conj');stListSet('sort','rel');
    const ll=document.querySelector('#v-study .stll'), seq=[...ll.children].map(e=>e.classList.contains('stlg')?'#'+e.textContent:e.querySelector('.stlj b').textContent).join(',');
    const on=(document.querySelector('#v-study .stlsort button.on')||{}).textContent;
    /* 순접 무리(それで 하나)를 ✓ → 이름 줄도 같이 빠진다 */
    [...ll.querySelectorAll('.stlr')].find(r=>r.querySelector('.stlj b').textContent==='それで').querySelector('[data-lok]').click();
    const seq2=[...document.querySelector('#v-study .stll').children].map(e=>e.classList.contains('stlg')?'#'+e.textContent:e.querySelector('.stlj b').textContent).join(',');
    const pref=JSON.parse(localStorage.getItem('stList')||'{}').sort;
    localStorage.removeItem('stListDone');stListSet('sort','miss');stListClose();
    return {v,lb,n,seq,on,seq2,pref};});
  ok('L14 연관성순 — 빌리기·사고팔기·가고오기 짝 · 飼う 는 사고팔기 아님 · 같은 한자 「試」 · 그 밖',
    L14.v==='借りる,貸す,買う,売る,行く,来る,よる,ぬぐ,飼う,試し,試す,ぽつん',L14.v);
  ok('L14b 이름 줄 · 분류별 표(夜→하루 · 以外→짝말) · 단추 「연관성순」 · 기억 · 빈 묶음은 이름 줄도 지운다',
    L14.lb==='빌리고 돌려주기,사고팔기'&&L14.n==='하루,하루,짝말'&&L14.on==='연관성순'&&L14.pref==='rel'
    &&L14.seq==='#역접(하지만),しかし,けれども,#순접(그래서),それで'&&L14.seq2==='#역접(하지만),しかし,けれども',JSON.stringify(L14));
  ok('Z 에러 없음',errs.length===0,errs.join(' | '));
  await ctx.close();
 }catch(e){fail++;bad.push('예외 '+e.message);}finally{await b.close();}
 console.log('t110 '+pass+'/'+(pass+fail)+(bad.length?'\n  ✗ '+bad.join('\n  ✗ '):''));process.exit(fail?1:0);
})();
