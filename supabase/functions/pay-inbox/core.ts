/* 결제 알림 읽기 — 순수 함수만. 창구(index.ts)와 테스트(tests/t129.js)가 같은 것을 쓴다.
   🔒 인증번호가 든 알림은 어디에도 남기지 않는다(본문을 로그에도 쓰지 않는다)
   🔒 허용 목록 앱만 받는다(목록은 서버 표 pay_apps — 공개 저장소에 적지 않는다). 목록에 없으면 앱 이름만 돌려주고 본문은 버린다 */
const OTP = /인증\s*(번호|코드|문자)|본인\s*(인증|확인)|OTP|일회용|비밀번호|보안\s*코드|verification|passcode/i;
/* 광고 — 진짜 결제를 놓치는 쪽이 더 나쁘다. 금액과 거래 말(승인·입금·결제 완료…)이 함께 있으면 낱말만 보고 버리지 않는다 */
const AD_MARK = /^\s*[\[(<]?\s*광고|\(광고\)/, AD_WORD = /이벤트|쿠폰|혜택받|응모|알림\s*해지|수신\s*거부/, AD_SOFT = /혜택|리워드|캐시백/;
const MONEY = /\d[\d,]*\s*원|(USD|JPY|EUR|GBP|CNY|HKD|TWD|THB|VND|\$|¥|€)\s*\d|\d\s*(USD|JPY|EUR|GBP|CNY|HKD|TWD|THB|VND)/, DEAL = /승인|입금|출금|이체|취소|결제\s*(가\s*)?(완료|되었|됐|했)|\d\s*원\s*(을|이)?\s*결제(?!\s*(하|시|할|금액|마다))/;
const SAVE = /[\d,]+\s*원\s*적립(?!금)/g;
export function isAd(t: string) {
  if (AD_MARK.test(t)) return true;
  /* 「○원 적립」 꼴 = 결제에 딸려 오는 보상 알림. 적립을 뺀 나머지에 금액과 거래 말이 있으면 결제를 함께 알린 것이다 */
  if (/^\s*[\d,]+\s*원\s*적립(?!금)/.test(t)) { const r = t.replace(SAVE, ' '); return !(MONEY.test(r) && DEAL.test(r)); }
  const money = MONEY.test(t);
  return (AD_WORD.test(t) && !(money && DEAL.test(t))) || (AD_SOFT.test(t) && !money);
}
/* 환율·시세 — 소수점이 있는 원 금액은 거래가 아니다 */
export function isQuote(t: string) { return /\d\.\d+\s*원/.test(t) && !DEAL.test(t); }
/* 혜택 안내문(「무이자할부 적용 · 혜택내역 안내」) — 이미 온 승인을 다시 설명하는 글이다. 유의 사항의 「결제 취소 등의 사유로」가 취소로 읽혔다(12/31).
   🔒 유의 사항을 뺀 나머지에 승인 · 취소 · 입출금 말이 있으면 진짜 거래로 보고 남긴다 */
const FINE = /\n\s*[■※▶][^\n]*(꼭\s*확인|유의\s*사항)[\s\S]*$/;
export function isNotice(t: string) { const b = t.replace(/\r/g, '').replace(FINE, ''); return /혜택\s*내역|무이자\s*할부\s*(적용|혜택)/.test(b) && !/승인|취소|환불|입금|출금|이체/.test(b); }
export function isOtp(t: string) { return OTP.test(t); }

const num = (s: string) => Number(s.replace(/,/g, ''));
export function parse(title: string, text: string) {
  const all = (title + '\n' + text).replace(/\r/g, '').replace(FINE, '');
  const out: Record<string, unknown> = { amount: null, currency: 'KRW', kind: null, merchant: null, method: null, inst: null };
  /* 잔액·누적·한도 금액을 먼저 지운다 — 결제 금액으로 잘못 읽는 일을 막는다 */
  const body = all.replace(SAVE, ' ').replace(/(잔액|누적|한도|잔여|이용가능|포인트|적립)[^\d\n]{0,8}[\d,]+\s*원?/g, ' ');
  const won = body.match(/(\d{1,3}(?:,\d{3})+|\d+)\s*원/);
  const fx = body.match(/(USD|JPY|EUR|GBP|CNY|HKD|TWD|THB|VND|US\$|\$|¥|€)\s*([\d,]+(?:\.\d+)?)/) || null;
  if (fx) { out.currency = ({ 'US$': 'USD', '$': 'USD', '¥': 'JPY', '€': 'EUR' } as Record<string, string>)[fx[1]] || fx[1]; out.amount = num(fx[2]); }
  else if (won) out.amount = num(won[1]);
  /* 카드값 납부와 내 계좌 이동은 지출이 아니다(id 177). 본인 이름 이체는 여기서 모른다 — 사람이 고른다 */
  out.kind = /취소|환불/.test(body) ? '취소' : /선결제|카드\s*(결제)?\s*대금|오픈뱅킹\s*[가-힣]*카드/.test(body) ? '납부' : /충전|세이프박스/.test(body) ? '이동' : /입금|받았/.test(body) ? '입금' : /승인|결제|사용/.test(body) ? '승인' : /출금|이체|보냈/.test(body) ? '출금' : null;
  const im = body.match(/(\d{1,2})\s*개월/); if (im) out.inst = Number(im[1]); else if (/일시불/.test(body)) out.inst = 1;
  const me = all.match(/([가-힣A-Za-z]*(?:카드|뱅크|은행|페이|통장)[가-힣A-Za-z]*)\s*(?:\(?\*?(\d{4})\)?)?/); if (me) out.method = me[1] + (me[2] ? ' ' + me[2] : '');
  /* 가맹점 — 아는 낱말을 다 지우고 남는 조각 중 마지막 것 */
  const left = (text.trim() ? body.split('\n').slice(1).join('\n') : body)
    .replace(/무이자\s*할부\s*(적용|혜택)[^\n]*/g, '\n').replace(/\[[^\]]*\]/g, '\n').replace(/(이번\s*달\s*)?이용\s*내역\s*(조회|보기)/g, '\n').replace(/(USD|JPY|EUR|GBP|CNY|HKD|TWD|THB|VND|US\$|\$|¥|€)\s*[\d,.]+/g, '\n').replace(/[\d,]+\s*원/g, '\n')
    .replace(/\d{2,4}[\/.\-]\d{1,2}([\/.\-]\d{1,2})?/g, '\n').replace(/\d{1,2}:\d{2}(:\d{2})?/g, '\n').replace(/\d{1,2}\s*개월|일시불|할부/g, '\n')
    .replace(/[가-힣]\*[가-힣]?님?|[가-힣]{2,4}님/g, '\n').replace(/[가-힣A-Za-z]*(카드|뱅크|은행|통장)[가-힣A-Za-z]*\s*(\(?\*?\d{4}\)?)?/g, '\n')
    .replace(/(해외)?\s*(승인|결제|사용|출금|입금|이체)\s*(취소|완료)?(되었습니다|됐어요|했어요|했습니다|\.)*|취소|환불|잔액|누적/g, '\n')
    .split(/[\n|]+/).map((x) => x.replace(/^[\s\-·,.:/()]+|[\s\-·,.:/(]+$/g, '').replace(/(에서|으로|에게)$/, '').trim()).filter((x) => x.length > 1 && !/^[\d*\s-]+$/.test(x));
  if (left.length) out.merchant = left[left.length - 1].slice(0, 60);
  return out;
}
/* 길이까지 같은 시간에 비교한다 */
export async function sameToken(a: string, b: string) {
  const h = async (s: string) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
  const [x, y] = [await h(a), await h(b)]; let d = 0; for (let i = 0; i < 32; i++) d |= x[i] ^ y[i]; return d === 0;
}
/* 메신저 — 목록에 「카카오톡:보낸 곳」으로 적은 곳만, 카드 승인·취소 모양일 때만 받는다.
   🔒 제목이 글자까지 같아야 한다. 사람이 쓴 말은 모양(승인·취소 + 금액 + 날짜와 시각)에서 걸린다. 버린 것은 기록에 아무것도 남기지 않는다 */
const CHAT = /^\s*(카카오톡|kakaotalk|com\.kakao\.talk)/i;
const bare = (t: string) => t.normalize('NFKC').replace(/\s+/g, '');
export function chatOk(title: string, text: string, apps: string[]) {
  if (!apps.some((a) => a.startsWith('카카오톡:') && a.length > 5 && bare(a.slice(5)) === bare(title))) return false;
  if (isOtp(text) || isAd(text)) return false;
  return /승인|취소/.test(text) && /\d[\d,]*\s*원|(USD|JPY|EUR|GBP|CNY|HKD|TWD|THB|VND|\$|¥|€)\s*\d/.test(text) && /\d{1,2}[\/.\-]\d{1,2}\s+\d{1,2}:\d{2}/.test(text);
}
type Row = Record<string, unknown>;
export async function handle(req: Request, token: string, put: (r: Row) => Promise<string>, apps: string[], now = Date.now()) {
  const j = (s: number, o: unknown) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });
  if (req.method !== 'POST') return j(405, { ok: false });
  if (!token || token.length < 24) return j(503, { ok: false, why: 'no-secret' });
  if (!await sameToken(req.headers.get('x-pay-token') || '', token)) return j(401, { ok: false });
  const raw = await req.text(); if (raw.length > 8000) return j(413, { ok: false });
  const f = new URLSearchParams(raw), g = (k: string) => (f.get(k) || '').trim();
  const app = g('app').slice(0, 120), title = g('title').slice(0, 200), text = g('text').slice(0, 1500);
  if (CHAT.test(app)) { if (!chatOk(title, text, apps)) return j(200, { ok: true, skip: 'chat' }); }   /* 이름도 이유도 남기지 않는다 */
  else if (!apps.includes(app)) { console.log('skip app: ' + app.replace(/[^\w가-힣 .\-]/g, '').slice(0, 40)); return j(200, { ok: true, skip: 'app', app }); }   /* 앱 이름만 — 본문은 남기지 않는다 */
  const all = title + '\n' + text;
  /* 버린 까닭을 남긴다(12/30 — 놓친 결제를 되짚지 못했다). 받는 앱 이름 · 까닭 · 금액과 거래 말이 있었는지만. 문장과 금액은 쓰지 않는다 */
  const drop = (why: string) => { console.log('skip ' + why + ': ' + app + (why === 'otp' ? '' : ' · 금액 ' + (MONEY.test(all) ? '있음' : '없음') + ' · 거래말 ' + (DEAL.test(all) ? '있음' : '없음'))); return j(200, { ok: true, skip: why }); };
  if (isOtp(all)) return drop('otp');
  if (isAd(all)) return drop('ad');
  if (isQuote(all)) return drop('quote');
  if (isNotice(all)) return drop('notice');
  const p = parse(title, text);
  if (p.amount == null && !p.kind) return drop('not-pay');
  const at = Number(g('at')) * (Number(g('at')) < 1e11 ? 1000 : 1);   /* 초·밀리초 둘 다 */
  const when = at > now - 7 * 864e5 && at < now + 6e5 ? at : now;
  const saved = await put({ ...p, app, raw_title: title, raw_text: text, phone_at: new Date(when).toISOString() });
  if (saved === 'dup') console.log('skip dup: ' + app);
  return j(200, { ok: true, saved });
}
