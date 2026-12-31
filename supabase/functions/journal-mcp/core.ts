/* 일지 사진 창구(id 296) — ChatGPT(수연)가 도구 journal_photo 를 부르면 그림의 임시 주소가 함께 온다. 서버가 받아 줄여서 비공개 보관함에 넣고 일지에 단다.
   🔒 할 수 있는 일은 「사진 한 장 더하기」뿐이다. 읽기·고치기·지우기 도구는 두지 않는다
   🔒 주소 속 열쇠가 맞아야 한다. 열쇠·그림 주소·글은 로그와 답에 쓰지 않는다
   🔒 그림은 ChatGPT 파일 주소에서만 받는다(다른 주소를 넘겨 서버를 심부름시키지 못하게) */
export type Deps = {
  token: string;
  get: (url: string) => Promise<Response>;
  shrink: (b: Uint8Array) => Promise<{ big: Uint8Array; sm: Uint8Array; w: number; h: number }>;
  up: (path: string, b: Uint8Array) => Promise<void>;
  drop: (paths: string[]) => Promise<void>;
  db: (p: Record<string, unknown>) => Promise<Record<string, any>>;
};
const MAX = 20 * 1024 * 1024, HOSTS = ['oaiusercontent.com', 'openai.com', 'chatgpt.com'];
const FILE = { type: 'object', properties: { download_url: { type: 'string' }, file_id: { type: 'string' }, mime_type: { type: 'string' }, file_name: { type: 'string' } }, required: ['download_url', 'file_id'], additionalProperties: false };
export const TOOL = {
  name: 'journal_photo', title: '일지에 사진 넣기',
  description: '로한북 일지에 사진 한 장을 넣는다. 로한이 넣어 달라고 한 그림에만 쓴다. 이미 있는 일지에 넣으려면 journal_id 를, 새 일지를 만들려면 title 과 body 를 준다. 두 장째부터는 앞에서 돌려받은 journal_id 를 준다. 한 일지에 10장까지.',
  inputSchema: { type: 'object', additionalProperties: false, required: ['photo', 'why'], properties: {
    photo: { ...FILE, description: '넣을 그림(PNG · JPG)' },
    journal_id: { type: 'string', description: '이미 있는 일지의 id. 없으면 새 일지를 만든다' },
    title: { type: 'string', description: '새 일지의 한 줄 제목' }, body: { type: 'string', description: '새 일지의 글' },
    date: { type: 'string', description: '새 일지의 날짜 YYYY-MM-DD 또는 YYYY-MM-DDTHH:MM. 비우면 지금' },
    kind: { type: 'string', enum: ['diary', 'meet', 'review'], description: '일기 · 만남 · 회고' },
    why: { type: 'string', description: '왜 넣는지 한 줄(이력에 남는다)' } } },
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  _meta: { 'openai/fileParams': ['photo'] },
};
class Say extends Error {}
const hex = async (...a: (string | Uint8Array)[]) => {
  const e = new TextEncoder(), P = a.map((x) => typeof x === 'string' ? e.encode(x + '\0') : x), b = new Uint8Array(P.reduce((n, x) => n + x.length, 0));
  let o = 0; for (const x of P) { b.set(x, o); o += x.length; }
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map((x) => x.toString(16).padStart(2, '0')).join('');
};
const same = async (a: string, b: string) => { const x = await hex(a), y = await hex(b); let d = 0; for (let i = 0; i < x.length; i++) d |= x.charCodeAt(i) ^ y.charCodeAt(i); return d === 0; };
export function hostOk(u: string) {
  try { const x = new URL(u); return x.protocol === 'https:' && !x.port && !x.username && HOSTS.some((h) => x.hostname === h || x.hostname.endsWith('.' + h)); } catch { return false; }
}
async function fetchPhoto(url: string, get: Deps['get']) {
  let r: Response | null = null;
  for (let i = 0; i < 4; i++) {
    if (!hostOk(url)) { let h = '?'; try { h = new URL(url).hostname; } catch { /* 주소 아님 */ } console.error('journal-mcp host', h.slice(0, 80)); throw new Say('그림 주소가 ChatGPT 파일 주소가 아니다. 제작방에 알려라'); }
    r = await get(url);
    const to = r.status >= 300 && r.status < 400 ? r.headers.get('location') : null;
    if (!to) break;
    url = new URL(to, url).href; r = null;
  }
  if (!r || !r.ok || !r.body) throw new Say('그림을 받지 못했다. 주소가 끝났을 수 있으니 그림을 다시 붙여 불러라');
  const L: Uint8Array[] = []; let n = 0; const rd = r.body.getReader();
  for (;;) { const { done, value } = await rd.read(); if (done) break; n += value.length; if (n > MAX) { await rd.cancel(); throw new Say('그림이 20MB 를 넘는다'); } L.push(value); }
  const b = new Uint8Array(n); let o = 0; for (const x of L) { b.set(x, o); o += x.length; }
  const png = b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47, jpg = b[0] === 0xff && b[1] === 0xd8;
  if (!png && !jpg) throw new Say('PNG 나 JPG 만 넣을 수 있다');
  return b;
}
const str = (x: unknown, n: number) => typeof x === 'string' ? x.trim().slice(0, n) : '';
async function photo(a: Record<string, any>, d: Deps, now: number) {
  const url = a.photo && typeof a.photo === 'object' ? a.photo.download_url : null, why = str(a.why, 200);
  if (typeof url !== 'string') throw new Say('그림이 오지 않았다. photo 에 그림 파일을 붙여라');
  if (!why) throw new Say('why(왜 넣는지)가 필요하다');
  const jid = str(a.journal_id, 60), title = str(a.title, 200), body = typeof a.body === 'string' ? a.body.slice(0, 20000) : '', kind = a.kind || 'diary';
  if (!['diary', 'meet', 'review'].includes(kind)) throw new Say('kind 는 diary · meet · review');
  let date = str(a.date, 16) || new Date(now + 9 * 3600e3).toISOString().slice(0, 16);
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) date += 'T12:00';
  if (!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d$/.test(date)) throw new Say('date 는 YYYY-MM-DD 또는 YYYY-MM-DDTHH:MM');
  if (!jid && !title && !body.trim()) throw new Say('새 일지에는 title 이나 body 가 필요하다');
  if (jid && (title || body.trim())) throw new Say('있는 일지에는 사진만 넣는다. 글은 바꾸지 않으니 title 과 body 를 빼고 불러라');
  const raw = await fetchPhoto(url, d.get);
  /* 같은 그림을 같은 곳에 다시 부르면 이름이 같다 → 두 번 들어가지 않는다 */
  const id = jid || 'jp' + (await hex(title, a.date ? date : '', raw)).slice(0, 12), name = 'ai' + (await hex(id, raw)).slice(0, 24) + '.jpg';
  const row = { id, make: !jid, name, title, body, date, kind, why };
  const c = await d.db({ ...row, check: true });
  if (c.err) throw new Say(c.err);
  if (c.dup) return { journal_id: id, photos: c.n, status: 'already' };
  let s; try { s = await d.shrink(raw); } catch (e) { throw new Say((e as Error).message === 'big' ? '그림이 너무 크다. 긴 변을 4000 아래로 줄여라' : '그림을 열 수 없다. 깨졌거나 다른 형식이다'); }
  const P = [`${c.owner}/${name}`, `${c.owner}/${name.replace('.jpg', '_t.jpg')}`];
  try {
    await d.up(P[0], s.big); await d.up(P[1], s.sm);
    const r = await d.db({ ...row, w: s.w, h: s.h });
    if (r.err) throw new Say(r.err);
    return { journal_id: id, photos: r.n, status: r.dup ? 'already' : 'saved' };
  } catch (e) {
    /* 일지에 이미 달린 것이면(동시에 두 번 부름) 지우지 않는다 */
    const k = await d.db({ ...row, check: true }).catch(() => null);
    if (k && !k.dup) await d.drop(P).catch(() => {});
    throw e;
  }
}
const j = (s: number, b: unknown) => new Response(b === null ? null : JSON.stringify(b), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
export async function handle(req: Request, d: Deps, now = Date.now()) {
  if (d.token.length < 32) return j(503, { ok: false });
  const seg = new URL(req.url).pathname.split('/').filter(Boolean), i = seg.indexOf('journal-mcp');
  if (!(await same(seg[i + 1] || '', d.token))) return j(404, { ok: false });
  if (req.method !== 'POST') return j(405, { ok: false });
  let m: any; try { m = await req.json(); } catch { return j(400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'parse' } }); }
  if (!m || typeof m !== 'object' || Array.isArray(m) || typeof m.method !== 'string') return j(400, { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'invalid' } });
  if (m.id === undefined) return j(202, null);
  const ok = (result: unknown) => j(200, { jsonrpc: '2.0', id: m.id, result }), no = (code: number, message: string) => j(200, { jsonrpc: '2.0', id: m.id, error: { code, message } });
  if (m.method === 'initialize') {
    const v = m.params?.protocolVersion; return ok({ protocolVersion: ['2025-03-26', '2025-06-18', '2025-11-25'].includes(v) ? v : '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'rohanbook-journal', title: '로한북 일지 사진', version: '1.0.0' } });
  }
  if (m.method === 'ping') return ok({});
  if (m.method === 'tools/list') return ok({ tools: [TOOL] });
  if (m.method !== 'tools/call') return no(-32601, 'method');
  if (m.params?.name !== TOOL.name) return no(-32602, 'tool');
  try {
    const r = await photo(m.params.arguments || {}, d, now);
    return ok({ structuredContent: r, content: [{ type: 'text', text: r.status === 'saved' ? `일지에 사진을 넣었다. journal_id ${r.journal_id} · 이 일지의 사진 ${r.photos}장` : `이미 들어 있는 사진이다. journal_id ${r.journal_id} · 사진 ${r.photos}장` }] });
  } catch (e) {
    const s = e instanceof Say; if (!s) console.error('journal-mcp', String((e as Error).message).replace(/https?:\S+/g, '').slice(0, 60));
    return ok({ isError: true, content: [{ type: 'text', text: '넣지 못했다. ' + (s ? (e as Error).message : '서버 쪽 문제다. 아무것도 저장되지 않았을 수 있으니 같은 내용으로 한 번 더 불러라') }] });
  }
}
/* 사진 방향(EXIF) — 다시 그리면 방향 표시가 사라지므로 미리 돌린다. 1 · 3 · 6 · 8 만 */
export function turnOf(b: Uint8Array) {
  if (b[0] !== 0xff || b[1] !== 0xd8) return 1;
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let o = 2;
  while (o + 4 < b.length && b[o] === 0xff) {
    const t = b[o + 1], n = v.getUint16(o + 2); if (t === 0xda) break;
    if (t === 0xe1 && o + 18 < b.length && v.getUint32(o + 4) === 0x45786966) {
      const s = o + 10, le = v.getUint16(s) === 0x4949, q = s + v.getUint32(s + 4, le); if (q + 2 > b.length) return 1;
      const c = v.getUint16(q, le); for (let k = 0; k < c && q + 14 + k * 12 <= b.length; k++) if (v.getUint16(q + 2 + k * 12, le) === 0x112) return v.getUint16(q + 10 + k * 12, le);
      return 1;
    }
    o += 2 + n;
  }
  return 1;
}
/* 라이브러리의 rotate 는 90·270 이 어긋나서 직접 옮긴다 */
function turn(Image: any, m: any, t: number) {
  if (t !== 3 && t !== 6 && t !== 8) return m;
  const W = m.width, H = m.height, o = new Image(t === 3 ? W : H, t === 3 ? H : W), a = m.bitmap, z = o.bitmap, A = new Uint32Array(a.buffer, a.byteOffset, W * H), Z = new Uint32Array(z.buffer, z.byteOffset, W * H);
  for (let y = 0, k = 0; y < H; y++) for (let x = 0; x < W; x++, k++) Z[t === 3 ? W * H - 1 - k : t === 6 ? x * H + H - 1 - y : (W - 1 - x) * H + y] = A[k];
  return o;
}
/* 앱과 같은 규격 — 긴 변 1600 · 목록용 480 · JPG. 투명한 곳은 흰색 */
export function shrinker(Image: any) {
  return async (b: Uint8Array) => {
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength); if (b[0] === 0x89 && v.getUint32(16) * v.getUint32(20) > 16e6) throw new Error('big');
    let m = await Image.decode(b); if (m.width * m.height > 16e6) throw new Error('big');
    const fit = (x: any, n: number) => { const k = Math.min(1, n / Math.max(x.width, x.height)); return k < 1 ? x.clone().resize(Math.max(1, Math.round(x.width * k)), Math.max(1, Math.round(x.height * k))) : x; };
    m = fit(m, 1600);
    m = turn(Image, m, turnOf(b));
    const w = new Image(m.width, m.height).fill(0xffffffff).composite(m, 0, 0);
    return { big: await w.encodeJPEG(82), sm: await fit(w, 480).encodeJPEG(78), w: w.width, h: w.height };
  };
}
