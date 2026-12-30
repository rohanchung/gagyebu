import { createClient } from 'jsr:@supabase/supabase-js@2';
import { handle } from './core.ts';
/* 폰 건강 값 창구. 서명 열쇠는 Secrets 의 HEALTH_INBOX_SECRET 에만 있다. 본문을 로그에 쓰지 않는다 */
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
Deno.serve(async (req) => {
  try {
    return await handle(req, Deno.env.get('HEALTH_INBOX_SECRET') || '', async (p) => {
      const { error } = await db.rpc('health_put', { p }); if (error) throw new Error(error.code || 'db');
    }, Date.now(), (c, d) => { console.log('hr-count', JSON.stringify(c).slice(0, 8000)); console.log('diag', JSON.stringify(d)); });
  } catch (e) { console.error('health-inbox', (e as Error).message.slice(0, 40)); return new Response('{"ok":false}', { status: 500 }); }
});
