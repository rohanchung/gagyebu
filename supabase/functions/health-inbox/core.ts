/* 폰 건강 값 창구(내과 207 · 외과 206) — Life Dashboard 앱이 보낸 것 중 네 가지만 줄인다: 걸음 · 수면 · 안정 심박 · 운동
   🔒 서명(X-Signature)이 맞아야 읽는다. 열쇠는 Secrets 에만 있다
   🔒 본문을 로그에 쓰지 않는다. 안 받기로 한 값(혈압 · 연속 심박 · 수면 단계 …)은 저장하지 않고 버린다 */
export type Row = { uuid: string; kind: string; source: string; a: string; b: string; v: number; x: Record<string, unknown> | null };
type Rec = Record<string, unknown>;
const enc = new TextEncoder();
export async function signOk(body: Uint8Array, given: string, secret: string) {
  const m = /^sha256=([0-9a-f]{64})$/i.exec(given.trim()); if (!m) return false;
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  return crypto.subtle.verify('HMAC', key, Uint8Array.from(m[1].match(/../g)!.map((h) => parseInt(h, 16))), body);
}
const AWAKE = ['awake', 'out_of_bed', 'awake_in_bed'];
export function shrink(p: Rec, now = Date.now()) {
  const rows = new Map<string, Row>(); let bad = 0;
  const list = (k: string) => (Array.isArray(p[k]) ? p[k] as Rec[] : []);
  const add = (r: Rec, kind: string, a: number, b: number, v: number, lo: number, hi: number, x: Record<string, unknown> | null = null) => {
    const uuid = String(r.uuid || ''), source = String(r.source || '');
    if (!uuid || uuid.length > 200 || !source || source.length > 120 || !(b >= a) || b - a > 864e5 || b > now + 864e5 || a < now - 400 * 864e5 || !(v >= lo && v <= hi)) { bad++; return; }
    rows.set(uuid, { uuid, kind, source, a: new Date(a).toISOString(), b: new Date(b).toISOString(), v, x });
  };
  const T = (v: unknown) => Date.parse(String(v)), N = (v: unknown) => (typeof v === 'number' ? v : NaN);
  for (const r of list('steps')) add(r, 'steps', T(r.start_time), T(r.end_time), N(r.count), 0, 100000);
  for (const r of list('resting_heart_rate')) add(r, 'hr', T(r.time), T(r.time), N(r.bpm), 25, 220, { m: 'rest' });
  for (const r of list('sleep')) {   /* 잔 시간 = 전체 − 깨어 있던 단계. 단계 자체는 남기지 않는다 */
    const b = T(r.session_end_time), d = N(r.duration_seconds), st = Array.isArray(r.stages) ? r.stages as Rec[] : [];
    const up = st.filter((s) => AWAKE.includes(String(s.stage))).reduce((s, q) => s + (N(q.duration_seconds) || 0), 0);
    add(r, 'sleep', b - d * 1000, b, Math.round((d - up) / 60), 1, 1440);
  }
  for (const r of list('exercise')) add(r, 'move', T(r.start_time), T(r.end_time), Math.round(N(r.duration_seconds) / 60), 0, 1440, { n: String(r.name || r.type || '').slice(0, 40) });
  const gone = list('deleted_records').filter((d) => ['steps', 'sleep', 'resting_heart_rate', 'exercise'].includes(String(d.type)) && d.uuid).map((d) => String(d.uuid)).slice(0, 5000);
  return { rows: [...rows.values()], gone, bad };
}
/* 낮 심박이 오는지만 본다(내과 209) — 기기 · 날짜 · 시(한국)마다 몇 번인지. 심박 숫자는 세지도 남기지도 않는다 */
export function hrCount(p: Rec) {
  const o: Record<string, number> = {};
  for (const r of (Array.isArray(p.heart_rate) ? p.heart_rate as Rec[] : [])) {
    const t = Date.parse(String(r.time || r.bucket_start)); if (!(t > 0)) continue;
    const src = String(r.source || (Array.isArray(r.sources) ? r.sources.join('+') : '') || '?').slice(0, 60), k = src + ' ' + new Date(t + 324e5).toISOString().slice(0, 13);
    o[k] = (o[k] || 0) + (typeof r.sample_count === 'number' ? r.sample_count : 1);
  }
  return o;
}
/* 왜 안 오는지 — 앱이 같이 보내는 진단에서 권한 · 건수 · 마지막 시각(시까지)만. 줄이 없으면 앱에서 그 항목이 꺼져 있는 것이다. 값은 남기지 않는다 */
export function diag(p: Rec) {
  const d = p._diagnostics as Record<string, Rec> | undefined; if (!d || typeof d !== 'object') return null;
  const o: Record<string, string> = {};
  for (const k of ['steps', 'heart_rate', 'resting_heart_rate', 'sleep', 'exercise']) {
    const q = d[k]; if (!q || typeof q !== 'object') { o[k] = 'off'; continue; }
    const n = (v: unknown) => (typeof v === 'number' ? v : 0), t = String(q.raw_max_time || '');
    o[k] = (q.permission_granted === true ? 'ok' : 'no-permission') + ' read ' + n(q.raw_record_count) + ' sent ' + n(q.filtered_record_count) + (/^\d{4}-\d\d-\d\dT\d\d/.test(t) ? ' last ' + t.slice(0, 13) + 'Z' : '') + (q.error ? ' error' : '');
  }
  return o;
}
export async function handle(req: Request, secret: string, put: (p: { at: string; rows: Row[]; gone: string[] }) => Promise<unknown>, now = Date.now(), note: (c: Record<string, number>, d: Record<string, string> | null) => void = () => {}) {
  const j = (s: number, o: unknown) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });
  if (req.method !== 'POST') return j(405, { ok: false });
  if (!secret || secret.length < 24) return j(503, { ok: false, why: 'no-secret' });
  if (Number(req.headers.get('content-length') || 0) > 12e6) return j(413, { ok: false });
  const body = new Uint8Array(await req.arrayBuffer()); if (body.length > 12e6) return j(413, { ok: false });
  if (!await signOk(body, req.headers.get('x-signature') || '', secret)) return j(401, { ok: false });
  let p: Rec; try { p = JSON.parse(new TextDecoder().decode(body)); } catch { return j(400, { ok: false }); }
  if (!p || typeof p !== 'object') return j(400, { ok: false });
  if (p.test === true) return j(200, { ok: true, test: true });
  if (p.source !== 'health_connect') return j(200, { ok: true, skip: 'source' });
  note(hrCount(p), diag(p));
  const at = Date.parse(String(p.timestamp)), s = shrink(p, now);
  if (s.rows.length || s.gone.length) await put({ at: new Date(at < now + 6e5 ? at : now).toISOString(), rows: s.rows, gone: s.gone });
  return j(200, { ok: true, saved: s.rows.length, gone: s.gone.length, bad: s.bad });
}
