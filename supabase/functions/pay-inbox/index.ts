import { createClient } from 'jsr:@supabase/supabase-js@2';
import { handle } from './core.ts';
/* 폰 결제 알림 창구(id 176). 토큰은 Secrets 의 PAY_INBOX_TOKEN 에만 있다. 본문을 로그에 쓰지 않는다 */
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
Deno.serve(async (req) => {
  try {
    const { data: a, error: e } = await db.from('pay_apps').select('app').eq('on', true); if (e) throw new Error(e.code || 'db');
    return await handle(req, Deno.env.get('PAY_INBOX_TOKEN') || '', async (r) => {
      const { data, error } = await db.rpc('pay_put', { r }); if (error) throw new Error(error.code || 'db'); return data as string;
    }, (a || []).map((x) => x.app as string));
  } catch (e) { console.error('pay-inbox', (e as Error).message.slice(0, 40)); return new Response('{"ok":false}', { status: 500 }); }
});
