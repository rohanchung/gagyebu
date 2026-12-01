-- 📜 v5.30 — 아고라 「옛 정리」(handoff id 77 · 로한 12/1: 「현황판 로버트의 정리는 없애라 · 그런 기록들은 아고라로 넘기든지 하자」)
-- 🔒 새 글 종류 kind='archive' — 평가·대댓글·답·평이 아니다. 차례(미제출·답할것)·잠김 셈에 안 들어간다
--    모양: 가신 글(member<>'rohan') · 제목=summary · 본문=content · 원래 작성일=orig_date · 원래 id=orig_id
-- 🔒 앱 현황판 칸(posts)은 걷고, app_kv posts 행은 지우지 않는다(원본 보관) · 새로 쓰기는 막는다

alter table public.agora_posts add column if not exists orig_date date;
alter table public.agora_posts add column if not exists orig_id text;

alter table public.agora_posts drop constraint if exists agora_posts_kind_check;
alter table public.agora_posts add constraint agora_posts_kind_check
  check (kind = any (array['review','comment','clarify','rate','archive']));

-- 모양 검사: 기존 다섯 갈래는 그대로, archive 한 갈래를 더한다
do $do$
declare d text;
begin
  select pg_get_constraintdef(oid) into d from pg_constraint
   where conrelid='public.agora_posts'::regclass and conname='agora_posts_shape';
  if position('archive' in d) > 0 then return; end if;
  d := regexp_replace(d, '\)\)$', $x$ OR ((kind = 'archive'::text) AND (status = 'ok'::text) AND (member <> 'rohan'::text) AND (target IS NULL) AND (parent_id IS NULL) AND (summary IS NOT NULL) AND (length(TRIM(BOTH FROM summary)) > 0) AND (content IS NOT NULL) AND (length(TRIM(BOTH FROM content)) > 0) AND (orig_date IS NOT NULL))))$x$);
  execute 'alter table public.agora_posts drop constraint agora_posts_shape';
  execute 'alter table public.agora_posts add constraint agora_posts_shape ' || d;
end $do$;

-- 옮기기 — 원래 id 가 이미 있으면 건너뛴다(다시 돌려도 두 번 안 들어간다)
insert into public.agora_posts(user_id, ym, member, kind, status, phase, tone, summary, content, orig_date, orig_id)
select (select user_id from public.agora_posts where user_id is not null limit 1),
       to_char((x->>'date')::date,'YYYY-MM'),
       case when x->>'id' like 'study-%' then 'robert-study' else 'robert-life' end,
       'archive','ok',
       case when extract(day from (x->>'date')::date) <= 15 then 'mid' else 'full' end,
       'plain', x->>'title', x->>'body', (x->>'date')::date, x->>'id'
  from public.app_kv k, jsonb_array_elements(k.data) x
 where k.key='posts'
   and not exists (select 1 from public.agora_posts p where p.kind='archive' and p.orig_id = x->>'id');

-- posts 칸 닫기 — rb_call 로 새로 넣거나 고치지 못하게(원본 행은 남긴다)
do $do$
declare d text := pg_get_functiondef('public.kv_validate(text,jsonb)'::regprocedure);
begin
  if position('posts 칸은 닫혔다' in d) > 0 then return; end if;
  d := replace(d, $x$    else null end $function$$x$, $x$    when k = 'posts' then 'posts 칸은 닫혔다(2026-12-01) — 옛 정리는 아고라 kind=archive 로 옮겼다. 평가는 agora_mid / agora_review 로'
    else null end $function$$x$);
  execute d;
end $do$;
