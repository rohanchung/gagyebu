/* t132 — 폰 건강 값 창구. 화면을 쓰지 않는다. 값은 전부 지어낸 것 */
const path=require('path'),{pathToFileURL}=require('url'),C=require('crypto');let n=0,bad=0;const ok=(t,c,d)=>{n++;if(!c){bad++;console.log('  ✗ '+t+'  → '+JSON.stringify(d));}};
(async()=>{const {handle}=await import(pathToFileURL(path.resolve(__dirname,'../supabase/functions/health-inbox/core.ts')).href);
 const K='k'.repeat(32),NOW=Date.parse('2027-01-06T18:00:00+09:00');let S=[],boom=false;const put=async p=>{if(boom)throw new Error('db');S.push(p);};
 const sig=(b,k)=>'sha256='+C.createHmac('sha256',k||K).update(b).digest('hex');
 const send=async(o,h,k)=>{const b=typeof o==='string'?o:JSON.stringify(o),r=await handle(new Request('http://x/',{method:'POST',headers:h||{'x-signature':sig(b)},body:b}),k===undefined?K:k,put,NOW);return {s:r.status,b:await r.json()};};
 const B='com.fake.band',base={timestamp:'2027-01-06T08:59:00Z',source:'health_connect',sequence:1};
 const full={...base,daily_totals:[{date:'2027-01-06',steps:9999}],
  steps:[{count:1200,start_time:'2027-01-06T01:00:00Z',end_time:'2027-01-06T02:00:00Z',uuid:'s1',source:B}],resting_heart_rate:[{bpm:61,time:'2027-01-06T00:00:00Z',uuid:'h1',source:B}],
  sleep:[{session_end_time:'2027-01-05T22:00:00Z',duration_seconds:25200,uuid:'z1',source:B,stages:[{stage:'deep',duration_seconds:7200},{stage:'awake',duration_seconds:1200},{stage:'out_of_bed',duration_seconds:600}]}],
  exercise:[{type:'79',name:'walking',title:'가짜 비밀 제목',start_time:'2027-01-06T03:00:00Z',end_time:'2027-01-06T03:30:00Z',duration_seconds:1800,uuid:'e1',source:B}],
  heart_rate:[{bpm:88,time:'2027-01-06T00:01:00Z',uuid:'x1',source:B}],blood_pressure:[{systolic:1,diastolic:1,time:'2027-01-06T00:01:00Z',uuid:'x2',source:B}],weight:[{kilograms:1,time:'2027-01-06T00:01:00Z',uuid:'x3',source:B}],
  deleted_records:[{type:'steps',uuid:'old1'},{type:'nutrition',uuid:'old2'}]};
 let r=await send(full);const R=k=>S[0].rows.filter(x=>x.kind===k)[0];ok('A1 네 가지만 저장',r.s===200&&S[0].rows.length===4&&['steps','hr','sleep','move'].every(R),S[0]);
 ok('A2 걸음 · 심박',R('steps').v===1200&&R('hr').v===61&&R('hr').x.m==='rest',S[0].rows);ok('A3 잔 시간은 깨어 있던 30분을 뺀다',R('sleep').v===390&&R('sleep').a==='2027-01-05T15:00:00.000Z',R('sleep'));
 ok('A4 운동은 종류와 분만 · 제목은 안 남긴다',R('move').v===30&&R('move').x.n==='walking'&&!JSON.stringify(S).includes('비밀'),R('move'));ok('A5 수면 단계 · 혈압 · 연속 심박은 안 남긴다',!/deep|stage|x1|x2|x3/.test(JSON.stringify(S)),S);
 ok('A6 지운 기록은 받는 종류만',JSON.stringify(S[0].gone)==='["old1"]',S[0].gone);ok('A7 보낸 시각',S[0].at==='2027-01-06T08:59:00.000Z',S[0].at);
 const c=S.length;for(const [k,h,key,want] of [['서명 없음',{},K,401],['틀린 서명',{'x-signature':sig(JSON.stringify(full),'z'.repeat(32))},K,401],['모양이 다른 서명',{'x-signature':'sha256=zz'},K,401],['서버에 열쇠가 없음',{'x-signature':sig(JSON.stringify(full),'a')},'',503]]){r=await send(full,h,key);ok('B1 '+k,r.s===want&&S.length===c,r);}
 r=await handle(new Request('http://x/'),K,put,NOW);ok('B2 보내기만 받는다',r.status===405);r=await send('{깨진');ok('B3 깨진 글은 400',r.s===400,r);r=await send('null');ok('B4 null 도 400',r.s===400,r);
 r=await send({test:true,source:'health_connect',timestamp:base.timestamp});ok('C1 시험 전송은 저장 없이 200',r.s===200&&r.b.test&&S.length===c,r);r=await send({...base,source:'screen_time',screen_time:[]});ok('C2 화면 시간은 아직 안 받는다',r.s===200&&r.b.skip==='source'&&S.length===c,r);
 r=await send(base);ok('C3 빈 전송은 저장하지 않는다',r.s===200&&S.length===c,r);
 r=await send({...base,steps:[{...full.steps[0]},{...full.steps[0],uuid:''},{...full.steps[0],uuid:'q',count:-5},{...full.steps[0],uuid:'q2',start_time:'x'},{...full.steps[0],uuid:'q3',start_time:'2027-03-01T00:00:00Z',end_time:'2027-03-01T01:00:00Z'}],resting_heart_rate:[{...full.resting_heart_rate[0],bpm:0}]});
 ok('D1 이상한 값만 빼고 나머지는 저장',r.s===200&&r.b.saved===1&&r.b.bad===5,r);
 r=await send({...base,steps:[full.steps[0],{...full.steps[0],count:1300}]});ok('D2 한 번에 같은 기록이 둘이면 뒤의 것 하나',S[S.length-1].rows.length===1&&S[S.length-1].rows[0].v===1300,S[S.length-1]);
 let nt=[];const hb={...base,heart_rate:[{bpm:88,time:'2027-01-06T01:01:00Z',uuid:'x1',source:B},{bpm:89,time:'2027-01-06T01:30:00Z',uuid:'x4',source:B},{bpm:90,time:'깨짐'},{bucket_start:'2027-01-06T15:00:00Z',sample_count:5,avg:88,sources:[B]}]},hs=JSON.stringify(hb),n0=S.length;
 await handle(new Request('http://x/',{method:'POST',headers:{'x-signature':sig(hs)},body:hs}),K,put,NOW,c=>nt.push(c));
 ok('D3 심박은 기기 · 한국 시각마다 횟수만 · 저장 없음',JSON.stringify(nt)===JSON.stringify([{[B+' 2027-01-06T10']:2,[B+' 2027-01-07T00']:5}])&&S.length===n0&&!/88|89/.test(JSON.stringify(nt)),nt);
 boom=true;let e=null;try{await send(full);}catch(x){e=x;}ok('E1 저장에 실패하면 던진다(500 → 폰이 다시 보낸다)',!!e);
 /* 진단 — 권한과 건수만, 심박 값은 없다 */
 boom=false;{const G=[],run=async o=>{const h=JSON.stringify(o);await handle(new Request('http://x/',{method:'POST',headers:{'x-signature':sig(h)},body:h}),K,put,NOW,(c,d)=>G.push(d));return G[G.length-1];};
  let g=await run({...full,_diagnostics:{steps:{permission_granted:true,raw_record_count:40,filtered_record_count:2,raw_max_time:'2027-01-06T08:12:34Z',error:null},heart_rate:{permission_granted:false,raw_record_count:0,filtered_record_count:0,error:'가짜 비밀 오류'},sleep:null}});
  ok('G1 권한 · 건수 · 마지막 시각',g.steps==='ok read 40 sent 2 last 2027-01-06T08Z'&&g.heart_rate==='no-permission read 0 sent 0 error'&&g.sleep==='off'&&g.exercise==='off',g);ok('G2 값과 오류 글은 남지 않는다',!/88|비밀/.test(JSON.stringify(g)),g);
  g=await run(full);ok('G3 진단이 없으면 null',g===null,g);g=await run({...full,_diagnostics:'x'});ok('G4 이상한 진단에도 안 깨진다',g===null,g);}
 console.log('t132 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
