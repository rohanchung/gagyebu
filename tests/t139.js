/* t139 — 일지 사진 창구(ChatGPT 도구). 화면을 쓰지 않는다. 그림·글·열쇠는 전부 지어낸 것
   그림 줄이기까지 보려면: IMAGESCRIPT=<imagescript 폴더> node tests/t139.js */
const path=require('path'),{pathToFileURL}=require('url');let n=0,bad=0;const ok=(t,c,d)=>{n++;if(!c){bad++;console.log('  ✗ '+t+(d!==undefined?'  → '+JSON.stringify(d):''));}};
(async()=>{const {handle,TOOL,hostOk,turnOf,shrinker}=await import(pathToFileURL(path.resolve(__dirname,'../supabase/functions/journal-mcp/core.ts')).href);
 const K='k'.repeat(40),NOW=Date.parse('2027-01-06T18:00:00+09:00'),PNG=new Uint8Array([0x89,0x50,0x4e,0x47,1,2,3]),logs=[];console.error=(...a)=>logs.push(a.join(' '));
 let J,F,net,fail;const reset=()=>{J=[{id:'old',title:'가짜 옛 글',body:'그대로',imgs:[{p:'u/mine.jpg',w:1,h:1}]}];F={};net=[];fail={};};reset();
 const src={'https://files.oaiusercontent.com/a?sig=secret':()=>new Response(PNG)};
 const D={token:K,get:async u=>{net.push(u);return src[u]?src[u]():new Response('',{status:403});},shrink:async()=>{if(fail.shrink)throw new Error('x');return {big:new Uint8Array(9),sm:new Uint8Array(3),w:1600,h:1200};},
  up:async(p,b)=>{if(fail.up&&/_t/.test(p))throw new Error('storage');F[p]=b.length;},drop:async L=>{L.forEach(p=>delete F[p]);},
  db:async p=>{let e=J.find(x=>x.id===p.id);if(!e&&!p.make)return {err:'그 id 의 일지가 없다'};const L=(e&&e.imgs)||[],q='u/'+p.name;if(L.some(x=>x.p===q))return {dup:true,n:L.length};if(L.length>=10)return {err:'이미 10장'};if(p.check)return {owner:'u',n:L.length};if(fail.db)throw new Error('db 1');
   if(!e){e={id:p.id,title:p.title,body:p.body,date:p.date,kind:p.kind};J.push(e);}e.imgs=[...L,{p:q,w:p.w,h:p.h}];return {ok:true,n:e.imgs.length};}};
 const send=async(m,o={})=>{const r=await handle(new Request('https://x/journal-mcp/'+(o.k??K)+'/mcp',{method:o.m||'POST',body:o.m?undefined:typeof m==='string'?m:JSON.stringify(m)}),{...D,...o.d},NOW),t=await r.text();return {s:r.status,b:t?JSON.parse(t):null,t};};
 const call=async(a,o)=>{const r=await send({jsonrpc:'2.0',id:7,method:'tools/call',params:{name:'journal_photo',arguments:a}},o);return {...r.b.result,s:r.s,t:r.t};};
 const pic=u=>({download_url:u||'https://files.oaiusercontent.com/a?sig=secret',file_id:'file_x'}),say=r=>r.isError&&r.content[0].text;
 /* 문 */
 for(const [t,o,w] of [['틀린 열쇠',{k:'z'.repeat(40)},404],['열쇠 없음',{k:''},404],['서버에 열쇠가 없음',{d:{token:''}},503],['짧은 열쇠',{k:'a',d:{token:'a'}},503],['보기 요청',{m:'GET'},405]]){const r=await send({jsonrpc:'2.0',id:1,method:'tools/list'},o);ok('A '+t,r.s===w&&!/journal_photo/.test(r.t),r);}
 let r=await send('{깨진');ok('A 깨진 글',r.s===400,r);r=await send('null');ok('A null',r.s===400,r);
 /* 약속(MCP) */
 r=await send({jsonrpc:'2.0',id:1,method:'initialize',params:{protocolVersion:'2025-11-25'}});ok('B1 인사',r.b.result.protocolVersion==='2025-11-25'&&!!r.b.result.capabilities.tools,r);
 r=await send({jsonrpc:'2.0',method:'notifications/initialized'});ok('B2 알림은 빈 202',r.s===202&&r.t==='',r);
 r=await send({jsonrpc:'2.0',id:2,method:'tools/list'});const P=TOOL.inputSchema.properties.photo;ok('B3 도구는 하나 · 파일 칸 규격',r.b.result.tools.length===1&&r.b.result.tools[0]._meta['openai/fileParams'][0]==='photo'&&Object.keys(P.properties).sort().join()==='download_url,file_id,file_name,mime_type'&&P.required.join()==='download_url,file_id',r);
 r=await send({jsonrpc:'2.0',id:3,method:'resources/list'});ok('B4 모르는 것은 -32601',r.b.error.code===-32601,r);
 /* 넣기 */
 const N={photo:pic(),title:'가짜 회고',body:'가짜 본문',date:'2026-12-31',kind:'review',why:'가짜 이유'};
 r=await call(N);const e=J[1];ok('C1 새 일지와 사진',r.structuredContent.status==='saved'&&J.length===2&&e.title==='가짜 회고'&&e.date==='2026-12-31T12:00'&&e.kind==='review'&&e.imgs.length===1&&Object.keys(F).length===2&&r.structuredContent.journal_id===e.id,[r,J]);
 ok('C2 답에 그림 주소·열쇠가 없다',!/oaiuser|secret|kkkk|u\/ai/.test(r.t),r.t);
 r=await call(N);ok('C3 같은 것을 다시 불러도 한 번',r.structuredContent.status==='already'&&J.length===2&&J[1].imgs.length===1,r);
 r=await call({photo:pic(),journal_id:'old',why:'가짜'});ok('C4 있는 일지에 더한다 · 글과 앞 사진 그대로',r.structuredContent.photos===2&&J[0].body==='그대로'&&J[0].imgs[0].p==='u/mine.jpg',J[0]);
 r=await call({photo:pic(),journal_id:'old',why:'가짜',body:'바꿔'});ok('C5 있는 일지의 글은 못 바꾼다',/글은 바꾸지 않/.test(say(r))&&J[0].body==='그대로',r);
 r=await call({photo:pic(),title:'날짜 없음',why:'가짜'});ok('C6 날짜를 비우면 한국 시각',J[2].date==='2027-01-06T18:00',J[2]);
 const c6=J.length;await call({photo:pic(),title:'날짜 없음',why:'가짜'});ok('C7 날짜 없이 다시 불러도 한 번',J.length===c6);
 /* 거절 */
 const k0=JSON.stringify([J,F]);
 for(const [t,a,w] of [['없는 일지',{photo:pic(),journal_id:'zz',why:'가'},/id/],['그림 없음',{title:'가',why:'가'},/그림이 오지/],['그림이 글자',{photo:'https://files.oaiusercontent.com/a',title:'가',why:'가'},/그림이 오지/],['이유 없음',{photo:pic(),title:'가'},/why/],['글 없음',{photo:pic(),why:'가'},/title/],['틀린 날짜',{photo:pic(),title:'가',why:'가',date:'2026-13-01'},/date/],['틀린 종류',{photo:pic(),title:'가',why:'가',kind:'x'},/kind/],['끝난 주소',{photo:pic('https://files.oaiusercontent.com/gone'),title:'가',why:'가'},/받지 못/]]){r=await call(a);ok('D '+t,w.test(say(r)||'')&&JSON.stringify([J,F])===k0,r);}
 net=[];for(const u of ['http://files.oaiusercontent.com/a','https://169.254.169.254/x','https://evil.example/oaiusercontent.com','https://oaiusercontent.com.evil.example/a','https://a@files.oaiusercontent.com/a','https://localhost/a','file:///etc/passwd'])ok('E 다른 주소는 가지도 않는다 '+u,!hostOk(u)&&/주소가 아니다/.test(say(await call({photo:pic(u),title:'가',why:'가'}))));ok('E 나간 요청 0',net.length===0,net);
 src['https://chatgpt.com/r']=()=>new Response(null,{status:302,headers:{location:'https://evil.example/a'}});r=await call({photo:pic('https://chatgpt.com/r'),title:'가',why:'가'});ok('E 옮겨 가는 주소도 다시 본다',/주소가 아니다/.test(say(r))&&!net.some(u=>/evil/.test(u)),net);
 src['https://chatgpt.com/r2']=()=>new Response(null,{status:302,headers:{location:'https://files.oaiusercontent.com/a?sig=secret'}});r=await call({photo:pic('https://chatgpt.com/r2'),title:'옮김',why:'가'});ok('E 맞는 곳으로 옮기면 받는다',r.structuredContent?.status==='saved',r);
 src['https://openai.com/gif']=()=>new Response('GIF89a....');ok('E 다른 형식',/PNG 나 JPG/.test(say(await call({photo:pic('https://openai.com/gif'),title:'가',why:'가'}))));
 src['https://openai.com/huge']=()=>new Response(new ReadableStream({pull(c){c.enqueue(new Uint8Array(4e6));}}));ok('E 20MB 에서 멈춘다',/20MB/.test(say(await call({photo:pic('https://openai.com/huge'),title:'가',why:'가'}))));
 /* 중간에 끊김 */
 for(const f of ['shrink','up','db']){reset();fail[f]=1;r=await call(N);ok('F '+f+' 실패 — 일지도 사진도 안 남는다',!!say(r)&&J.length===1&&!Object.keys(F).length,[r,F]);fail={};r=await call(N);ok('F '+f+' 뒤 다시 부르면 들어간다',r.structuredContent?.status==='saved',r);}
 reset();J[0].imgs=Array.from({length:10},(_,i)=>({p:'u/'+i}));r=await call({photo:pic(),journal_id:'old',why:'가'});ok('G 열한 장째는 거절',/10장/.test(say(r))&&!Object.keys(F).length,r);
 reset();r=await Promise.all([call(N),call(N)]);ok('G 동시에 두 번 — 한 장이고 파일이 남는다',J.length===2&&J[1].imgs.length===1&&Object.keys(F).length===2,[J,F]);
 ok('H 로그에 주소·열쇠·글이 없다',!/secret|kkkk|가짜|sig=/.test(logs.join('\n')),logs);
 if(process.env.IMAGESCRIPT){const {Image}=require(process.env.IMAGESCRIPT),sh=shrinker(Image);
  const m=new Image(3000,2000).fill(0x3366aaff);m.composite(new Image(1500,1000).fill(0xff0000ff),0,0);let t=Date.now(),o=await sh(await m.encode()),d=await Image.decode(o.big),s=await Image.decode(o.sm);console.log('  3000×2000 '+(Date.now()-t)+'ms · 큰 것 '+(o.big.length>>10)+'KB');
  ok('I1 1600 과 480 JPG',o.w===1600&&o.h===1067&&d.width===1600&&s.width===480&&o.big[0]===0xff&&o.big[1]===0xd8,[o.w,o.h,s.width]);
  const red=(q,x,y)=>{const c=Image.colorToRGBA(q.getPixelAt(x,y));return c[0]>180&&c[2]<90;};ok('I2 왼쪽 위가 빨강 그대로',red(d,50,50)&&!red(d,1500,1000));
  o=await sh(await new Image(200,100).fill(0x00000000).encode());d=await Image.decode(o.big);ok('I3 투명은 흰색 · 작은 것은 키우지 않는다',o.w===200&&Image.colorToRGBA(d.getPixelAt(50,50))[0]>240);
  const j=await m.encodeJPEG(80),ex=v=>{const a=Buffer.from('ffe100224578696600004d4d002a00000008000101120003000000010000000000000000','hex');a.writeUInt16BE(v,28);return new Uint8Array(Buffer.concat([Buffer.from([0xff,0xd8]),a,Buffer.from(j).subarray(2)]));};
  ok('I4 방향 표시 읽기',[1,3,6,8].every(v=>turnOf(ex(v))===v)&&turnOf(j)===1,[1,3,6,8].map(v=>turnOf(ex(v))));
  for(const [v,x,y,X,Y] of [[6,1017,50,50,50],[8,50,1550,50,50],[3,1550,1017,50,50]]){o=await sh(ex(v));d=await Image.decode(o.big);ok('I5 방향 '+v+' 바로 세운다',red(d,x,y)&&!red(d,X,Y)&&(v===3?o.w===1600:o.h===1600),[o.w,o.h]);ok('I6 방향 정보는 안 남는다',Buffer.from(o.big).indexOf('Exif')<0);}
  t=Date.now();o=await sh(await new Image(1536,1024).fill((x,y)=>Image.rgbaToColor((x*7)%255,(y*5)%255,(x*y)%255,255)).encode());console.log('  1536×1024 복잡한 그림 만들기+줄이기 '+(Date.now()-t)+'ms');
  let boom='';try{await sh(new Uint8Array([0x89,0x50,0x4e,0x47,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0x7f,0xff,0,0,0x7f,0xff,0,0]));}catch(e){boom=e.message;}ok('I7 부풀린 크기는 풀기 전에 거절',boom==='big',boom);}
 console.log('t139 '+(n-bad)+'/'+n);process.exit(bad?1:0);})().catch(e=>{console.log(e);process.exit(1);});
