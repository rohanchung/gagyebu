/* t129 — 폰 결제 알림 창구(id 176). 화면을 쓰지 않는다. 문장·가게·금액은 전부 지어낸 것 */
const path=require('path'),{pathToFileURL}=require('url');let n=0,bad=0;const ok=(t,c,d)=>{n++;if(!c){bad++;console.log('  ✗ '+t+'  → '+JSON.stringify(d));}};
(async()=>{const {parse,handle}=await import(pathToFileURL(path.resolve(__dirname,'../supabase/functions/pay-inbox/core.ts')).href);
 const APPS=['com.fake.card'],T='t'.repeat(32),NOW=Date.parse('2027-01-06T18:00:00+09:00');let S=[];const put=async r=>{S.push(r);return String(S.length);};
 const send=async(o,h)=>{const r=await handle(new Request('http://x/',{method:'POST',headers:h||{'x-pay-token':T},body:new URLSearchParams(o)}),T,put,APPS,NOW);return {s:r.status,b:await r.json()};};
 const P=[['승인','가짜카드','가짜카드(1234) 승인\n홍*동\n12,300원 일시불\n01/06 12:30\n가짜식당\n누적 987,654원',{kind:'승인',amount:12300,merchant:'가짜식당',inst:1}],
  ['취소','가짜카드','가짜카드(1234) 승인취소 12,300원 01/06 12:40 가짜식당',{kind:'취소',amount:12300,merchant:'가짜식당'}],
  ['할부','가짜카드','[가짜카드] 승인 360,000원 3개월 01/06 13:00 가짜전자',{kind:'승인',amount:360000,inst:3,merchant:'가짜전자'}],
  ['해외','가짜카드','가짜카드 해외승인 USD 12.50 01/06 FAKE STORE',{kind:'승인',amount:12.5,currency:'USD',merchant:'FAKE STORE'}],
  ['입금','가짜뱅크','입금 50,000원\n가짜회사\n잔액 1,234,567원',{kind:'입금',amount:50000,merchant:'가짜회사'}],
  ['출금','가짜뱅크','출금 7,000원 | 가짜편의점 | 잔액 1,000원',{kind:'출금',amount:7000,merchant:'가짜편의점'}],
  ['잔액이 먼저','가짜뱅크','잔액 1,000,000원 출금 8,000원 가짜마트',{kind:'출금',amount:8000,merchant:'가짜마트'}],
  ['카드값 납부','가짜뱅크','출금 90,000원 가짜카드결제대금',{kind:'납부',amount:90000}],['선결제','가짜뱅크','출금 30,000원 가짜카드선결제',{kind:'납부',amount:30000}],['충전','가짜페이','가짜페이 10,000원 충전 완료',{kind:'이동',amount:10000}],
  ['단추 글자','가짜톡카드','가짜톡1234승인 홍*동\n12,300원 일시불\n01/06 12:30 가짜식당\n누적987,654원\n이번달 이용내역 조회',{kind:'승인',amount:12300,merchant:'가짜식당',inst:1}],['말투','가짜페이','가짜카페에서 4,500원 결제했어요',{kind:'승인',amount:4500,merchant:'가짜카페'}]];
 for(const [k,a,b,w] of P){const r=parse(a,b);ok('A '+k,Object.keys(w).every(x=>r[x]===w[x]),r);}
 const base={app:APPS[0],title:'가짜카드',text:P[0][2],at:String(NOW/1000)};let r=await send(base);ok('B1 저장',r.s===200&&r.b.saved==='1'&&S[0].phone_at==='2027-01-06T09:00:00.000Z',[r,S]);
 for(const x of ['인증번호 [123456] 가짜카드 12,300원 결제','가짜은행 OTP 482913','본인확인 코드 1234 입니다 5,000원 승인','[가짜] 인증 코드: 9911']){r=await send({...base,text:x});ok('B2 인증번호는 저장하지 않는다 · 답에도 본문이 없다',S.length===1&&r.b.skip==='otp'&&!/\d{4}/.test(JSON.stringify(r.b)),r);}
 r=await send({...base,title:'가짜은행 인증번호',text:'123456'});ok('B3 제목에만 있어도 막는다',S.length===1&&r.b.skip==='otp',r);
 r=await send({...base,app:'com.fake.chat',text:'가짜 비밀 이야기 9,000원 결제'});ok('B4 목록에 없는 앱은 버린다',S.length===1&&r.b.skip==='app',r);
 r=await send({...base,text:'(광고) 가짜 할인 5,000원'});ok('B5 광고는 버린다',S.length===1&&r.b.skip==='ad',r);r=await send({...base,text:'앱이 새로워졌습니다'});ok('B6 결제가 아니면 버린다',S.length===1&&r.b.skip==='not-pay',r);
 /* 광고 — 금액 없는 「결제」 광고는 버리고, 거래 말과 금액이 함께 있으면 광고 낱말이 섞여도 남긴다 */
 {const k=S.length;for(const [a,b] of [['내일 가짜 결제 보상이 끝나요','가짜 캐시백을 확인하세요 * 알림 해지 : 가짜메뉴 > 결제하고 가짜 선물 받기 > 알림 해지'],['가짜 혜택','결제하면 가짜 리워드를 드려요'],['가짜 이벤트','5,000원 이상 결제하면 쿠폰'],['(광고) 가짜','12,300원 승인']]){r=await send({...base,title:a,text:b});ok('B7 광고는 버린다 · '+a,S.length===k&&r.b.skip==='ad',r);}
  for(const [b,w] of [['가짜카드 승인 12,300원 가짜식당 캐시백 100원',12300],['가짜카드 승인 9,000원 01/06 가짜쿠폰가게',9000],['입금 700원 가짜캐시백',700],['결제완료 4,500원 가짜카페 이벤트 응모 가능',4500]]){r=await send({...base,text:b});const g=S.pop();ok('B8 진짜 거래는 남긴다 · '+b,r.b.saved&&g&&g.amount===w&&S.length===k,[r,g]);}
  r=await send({...base,text:'가짜카드 승인 가짜식당'});ok('B9 금액을 못 읽어도 광고 표시가 없으면 남긴다',!!r.b.saved,r);S.length=k;}
 {const k=S.length;r=await send({...base,title:'33원 적립',text:'가짜페이 결제 혜택'});ok('B10 적립 알림은 결제가 아니다',S.length===k&&r.b.skip==='ad',r);r=await send({...base,title:'4,400원 결제',text:'가짜페이 · 가짜은행 · 가짜간식 · 포인트 30원 사용'});const g=S.pop();ok('B11 통장 연결 페이 결제는 받는다',g&&g.amount===4400&&g.kind==='승인'&&g.merchant==='가짜간식',g);S.length=k;}
 /* 12/30 — 버린 까닭은 남기고 문장은 남기지 않는다 */
 {const k=S.length,lg=[],L0=console.log;console.log=(...x)=>lg.push(x.join(' '));const R=[];
  for(const [a,b] of [['가짜 엔 812.34원','어제보다 1.23원 내렸어요.'],['가짜 소식','가짜 쿠폰을 받으세요'],['가짜 안내','앱이 새로워졌습니다'],['가짜 인증','인증번호 445566'],['가짜 특가','5,555원 결제하면 가짜 쿠폰']])R.push((await send({...base,title:a,text:b})).b.skip);
  const k2=S.length;for(const [a,b] of [['가짜페이','가짜커피에서 4,300원 결제 · 이벤트 응모 가능'],['43원 적립','가짜커피 4,300원 결제완료']])await send({...base,title:a,text:b});
  const d=await handle(new Request('http://x/',{method:'POST',headers:{'x-pay-token':T},body:new URLSearchParams(base)}),T,async()=>'dup',APPS,NOW);console.log=L0;
  ok('F1 까닭대로 버린다',R.join()==='quote,ad,not-pay,otp,ad'&&k2===k,R);ok('F2 결제 문장은 광고 말이 섞여도 남고 금액은 적립이 아니라 결제',S.length===k+2&&S.slice(k).every(x=>x.amount===4300&&x.kind==='승인'),S.slice(k));
  ok('F3 버린 까닭이 기록에 남는다',lg.length===6&&/^skip quote: /.test(lg[0])&&/^skip dup: /.test(lg[5])&&/금액 있음 · 거래말 없음/.test(lg[4]),lg);ok('F4 기록에 문장 · 금액 · 인증번호가 없다',!/812|445566|5,555|쿠폰|새로워|내렸/.test(lg.join()),lg);S.length=k;}
 /* 12/31 — 혜택 안내문의 유의 사항이 취소로 읽혔다 */
 {const k=S.length,N='무이자할부 적용! 받은 혜택을 확인해 보세요.\r\n\r\n■ 혜택내용\r\n- 이용처: 가짜약방\r\n- 결제금액: 45,600원\r\n- 무이자할부: 3개월\r\n\r\n■ 꼭 확인하세요\r\n• 결제 취소 등의 사유로 혜택이 달라질 수 있습니다.';
  r=await send({...base,title:'[가짜카드] 무이자할부 혜택내역 안내',text:N});ok('G1 혜택 안내문은 버린다',S.length===k&&r.b.skip==='notice',r);
  for(const [b,kd] of [['가짜카드 승인취소 45,600원 01/06 12:40 가짜약방\n무이자할부 적용 취소','취소'],['가짜카드 승인 45,600원 3개월 01/06 12:40 가짜약방\n무이자할부 적용\n■ 꼭 확인하세요\n결제 취소 시 달라집니다','승인']]){r=await send({...base,text:b});const g=S.pop();ok('G2 진짜 거래는 남는다 · '+kd,S.length===k&&g&&g.kind===kd&&g.amount===45600&&g.merchant==='가짜약방',g);}r=await send({...base,text:'결제 내역을 꼭 확인하세요\n가짜카드 승인 7,700원 01/06 12:40 가짜약방'});const g3=S.pop();ok('G3 확인하라는 말 뒤의 결제는 자르지 않는다',g3&&g3.amount===7700&&g3.kind==='승인',g3);S.length=k;}
 r=await send(base,{'x-pay-token':'wrong'});ok('C1 토큰이 틀리면 401',r.s===401&&S.length===1,r);r=await send(base,{});ok('C2 토큰이 없으면 401',r.s===401,r);
 const e=await handle(new Request('http://x/',{method:'POST',headers:{'x-pay-token':''},body:'app=x'}),'',put,APPS);ok('C3 서버에 토큰이 없으면 아무것도 안 받는다',e.status===503&&S.length===1,e.status);
 const q=await handle(new Request('http://x/'),T,put,APPS);ok('C4 보내기만 받는다',q.status===405,q.status);
 r=await send({...base,text:'가짜카드 승인 1,000원 가짜 & 가게 100%'});ok('D1 특수문자도 그대로',S[1].raw_text.includes('가짜 & 가게 100%'),S[1]);
 r=await send({...base,at:'0'});ok('D2 폰 시각이 이상하면 받은 시각',S[2].phone_at==='2027-01-06T09:00:00.000Z',S[2]);
 /* 메신저 — 지어낸 카드사 「가짜톡카드」만 */
 APPS.push('카카오톡:가짜톡카드');const n0=S.length,logs=[],L=console.log;console.log=(...x)=>logs.push(x.join(' '));const K='가짜톡1234승인 홍*동\n12,300원 일시불\n01/06 12:30 가짜식당\n누적987,654원',C=[];
 for(const [k,a,b] of [['친구','김가짜','어제 01/06 12:30 밥값 12,300원 승인?'],['단톡','가짜톡카드 모임',K],['단톡 이름 뒤에 덧붙임','가짜톡카드2',K],['다른 회사 알림톡','가짜택배',K],['다른 카드','가짜카드',K],['같은 제목 · 말','가짜톡카드','오늘 뭐 먹어'],['같은 제목 · 금액만','가짜톡카드','12,300원 보내 줘'],['같은 제목 · 승인만','가짜톡카드','12,300원 승인됐대'],['같은 제목 · 명세서','가짜톡카드','01/25 10:00 결제 예정 금액 300,000원'],['같은 제목 · 광고','가짜톡카드','(광고) '+K],['같은 제목 · 인증번호','가짜톡카드','인증번호 1234 '+K],['빈 제목','',K]])
  for(const app of ['카카오톡','com.kakao.talk','KakaoTalk']){r=await send({...base,app,title:a,text:b});C.push([k,S.length===n0&&r.b.skip==='chat'&&JSON.stringify(Object.keys(r.b))==='["ok","skip"]',r]);}
 const quiet=!logs.length;r=await send({...base,app:'카카오톡',title:'가짜톡카드',text:K});const g=S[n0];r=await send({...base,app:'카카오톡',title:'가짜톡카드',text:K.replace('승인','승인취소')});const x=S[n0+1];APPS.pop();r=await send({...base,app:'카카오톡',title:'가짜톡카드',text:K});console.log=L;
 C.forEach(c=>ok('E1 버린다 · '+c[0],c[1],c[2]));ok('E2 버린 메신저는 기록도 없다',quiet,logs);
 ok('E3 승인 알림톡',g&&g.kind==='승인'&&g.amount===12300&&g.merchant==='가짜식당'&&g.inst===1,g);ok('E4 취소 알림톡',x&&x.kind==='취소'&&x.amount===12300,x);ok('E5 목록에서 빼면 바로 안 받는다',S.length===n0+2&&r.b.skip==='chat',r);
 console.log('t129 '+(n-bad)+'/'+n);process.exit(bad?1:0);})();
