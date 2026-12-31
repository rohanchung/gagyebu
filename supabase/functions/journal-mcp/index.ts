import { createClient } from 'jsr:@supabase/supabase-js@2';
import { Image } from 'https://deno.land/x/imagescript@1.3.0/mod.ts';
import { handle, shrinker } from './core.ts';
/* 일지 사진 창구. 열쇠는 Secrets 의 JOURNAL_MCP_TOKEN 에만 있다 */
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!), box = db.storage.from('journal');
const shrink = shrinker(Image);
Deno.serve((req) => handle(req, {
  token: Deno.env.get('JOURNAL_MCP_TOKEN') || '', shrink,
  get: (u) => fetch(u, { redirect: 'manual', signal: AbortSignal.timeout(20000) }),
  up: async (p, b) => { const { error } = await box.upload(p, b, { contentType: 'image/jpeg', cacheControl: '31536000', upsert: true }); if (error) throw new Error('storage'); },
  drop: async (L) => { await box.remove(L); },
  db: async (p) => { const { data, error } = await db.rpc('journal_photo_add', { p }); if (error) throw new Error('db ' + (error.code || '')); return data; },
}));
