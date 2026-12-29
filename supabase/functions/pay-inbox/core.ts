/* 결제 알림 읽기 — 순수 함수만. 창구(index.ts)와 테스트(tests/t129.js)가 같은 것을 쓴다.
   🔒 인증번호가 든 알림은 어디에도 남기지 않는다(본문을 로그에도 쓰지 않는다)
   🔒 허용 목록 앱만 받는다(목록은 서버 표 pay_apps — 공개 저장소에 적지 않는다). 목록에 없으면 앱 이름만 돌려주고 본문은 버린다 */
const OTP = /인증\s*(번호|코드|문자)|본인\s*(인증|확인)|OTP|일회용|비밀번호|보안\s*코드|verification|passcode/i;
const AD = /^\s*[\[(<]?\s*광고|\(광고\)|이벤트|쿠폰|혜택받|응모/;
export function isOtp(t: string) { return OTP.test(t); }

const num = (s: string) => Number(s.replace(/,/g, ''));
export function parse(title: string, text: string) {
  const all = (title + '\n' + text).replace(/\r/g, '');
  const out: Record<string, unknown> = { amount: null, currency: 'KRW', kind: null, merchant: null, method: null, inst: null };
  /* 잔액·누적·한도 금액을 먼저 지운다 — 결제 금액으로 잘못 읽는 일을 막는다 */
  const body = all.replace(/(잔액|누적|한도|잔여|이용가능|포인트|적립)[^\d\n]{0,8}[\d,]+\s*원?/g, ' ');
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
    .replace(/\[[^\]]*\]/g, '\n').replace(/(USD|JPY|EUR|GBP|CNY|HKD|TWD|THB|VND|US\$|\$|¥|€)\s*[\d,.]+/g, '\n').replace(/[\d,]+\s*원/g, '\n')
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
type Row = Record<string, unknown>;
export async function handle(req: Request, token: string, put: (r: Row) => Promise<string>, apps: string[], now = Date.now()) {
  const j = (s: number, o: unknown) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });
  if (req.method !== 'POST') return j(405, { ok: false });
  if (!token || token.length < 24) return j(503, { ok: false, why: 'no-secret' });
  if (!await sameToken(req.headers.get('x-pay-token') || '', token)) return j(401, { ok: false });
  const raw = await req.text(); if (raw.length > 8000) return j(413, { ok: false });
  const f = new URLSearchParams(raw), g = (k: string) => (f.get(k) || '').trim();
  const app = g('app').slice(0, 120), title = g('title').slice(0, 200), text = g('text').slice(0, 1500);
  if (!apps.includes(app)) { console.log('skip app: ' + app.replace(/[^\w가-힣 .\-]/g, '').slice(0, 40)); return j(200, { ok: true, skip: 'app', app }); }   /* 앱 이름만 — 본문은 남기지 않는다 */
  const all = title + '\n' + text;
  if (isOtp(all)) return j(200, { ok: true, skip: 'otp' });
  if (AD.test(all)) return j(200, { ok: true, skip: 'ad' });
  const p = parse(title, text);
  if (p.amount == null && !p.kind) return j(200, { ok: true, skip: 'not-pay' });
  const at = Number(g('at')) * (Number(g('at')) < 1e11 ? 1000 : 1);   /* 초·밀리초 둘 다 */
  const when = at > now - 7 * 864e5 && at < now + 6e5 ? at : now;
  return j(200, { ok: true, saved: await put({ ...p, app, raw_title: title, raw_text: text, phone_at: new Date(when).toISOString() }) });
}
