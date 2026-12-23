-- 🧯 v5.32 연말 안전판(기획 id 114 · 0판) — 생활 A-1 · 외과 A1·A2 · 내과 4 · 사주 1·30
-- ① 예산을 rb_call 로 바꿔도 지난달을 옛 값으로 굳힌다
--    🔒 트리거로 하지 않는다 — 앱(kv_save)은 budgetsM 을 스스로 굳혀 같이 보낸다. 트리거가 먼저 쓰면 rev 가 어긋나 로한 저장이 충돌한다
--    🔒 2026-09 이후만. 2020~2025 이력에 지금 예산이 박히면 거짓이다
create or replace function public.kv_bud_freeze(p_uid uuid, p_actor text) returns int
language plpgsql security definer set search_path to 'public' as $f$
declare base jsonb; cur jsonb; add_ jsonb; n int; w text := current_setting('app.why', true);
begin
  select data into base from app_kv where user_id = p_uid and key = 'budgets';
  if base is null or jsonb_typeof(base) <> 'object' then return 0; end if;
  select data into cur from app_kv where user_id = p_uid and key = 'budgetsM' for update;
  cur := coalesce(cur, '{}'::jsonb);
  select jsonb_object_agg(to_char(m,'YYYY-MM'), base), count(*) into add_, n
    from generate_series(timestamp '2026-09-01', date_trunc('month', now() at time zone 'Asia/Seoul') - interval '1 month', interval '1 month') m
   where not cur ? to_char(m,'YYYY-MM');
  if coalesce(n,0) = 0 then return 0; end if;
  perform set_config('app.why', '기준 예산 변경 — 지난 '||n||'개월을 옛 값으로 고정', true);
  insert into app_kv(user_id, key, data, rev, updated_at, updated_by) values (p_uid, 'budgetsM', cur || add_, 1, now(), p_actor)
  on conflict (user_id, key) do update set data = excluded.data, rev = app_kv.rev + 1, updated_at = now(), updated_by = excluded.updated_by;
  perform set_config('app.why', coalesce(w,''), true);
  return n;
end $f$;
revoke execute on function public.kv_bud_freeze(uuid,text) from public, anon, authenticated;

do $do$
declare d text := pg_get_functiondef('public.rb_call(text,text,jsonb)'::regprocedure);
  a text := $x$  insert into app_kv(user_id, key, data, rev, updated_at, updated_by) values (uid, k, d, 1, now(), p_actor)$x$;
begin
  if position('kv_bud_freeze' in d) > 0 then return; end if;
  if position(a in d) = 0 then raise exception 'rb_call 패치: 쓰기 줄을 못 찾았다'; end if;
  execute replace(d, a, $x$  if k = 'budgets' then perform kv_bud_freeze(uid, p_actor); end if;  -- v5.32 지난달을 옛 값으로
$x$ || a);
end $do$;
revoke execute on function public.rb_call(text,text,jsonb) from public, anon, authenticated;

-- ② 권한 · 이름 — 순환기 는 옛 이름으로 남긴다(지난 이력 · 아직 옛 이름으로 부르는 방)
update public.actors set scopes = scopes || array['budgetsM','budgetNote'] where name = '생활사' and not 'budgetsM' = any(scopes);
insert into public.actors(name, note, scopes, active)
select v.* from (values ('내과','건강·EMR — 내과부장(옛 이름 순환기)', array['health/*','healthPeople'], true),
                        ('외과','어깨·운동·피부·치과 등 — 외과부장', array['health/rest','healthPeople'], true)) v(n,o,s,a)
 where not exists (select 1 from public.actors x where x.name = v.n);
-- 아고라 slug 는 그대로(지난 평가가 slug 로 묶여 있다)
update public.agora_members set title='내과부장', name='내과', domain='내과 전반' where slug='cardio';
update public.agora_members set title='외과부장', name='외과', domain='내과를 제외한 전부' where slug='rehab';
update public.agora_members set title='점술부장' where slug='robert-saju';
update public.agora_members set domain='행정사' where slug='robert-study';

-- ③ 사주 주간 예측 잠금
alter table public.saju_forecasts drop constraint if exists saju_forecasts_period_type_check;
alter table public.saju_forecasts add constraint saju_forecasts_period_type_check
  check (period_type = any (array['daeun','year','month','week','day']));
-- 주간은 월요일 시작 7일
alter table public.saju_forecasts drop constraint if exists saju_forecasts_week_shape;
alter table public.saju_forecasts add constraint saju_forecasts_week_shape
  check (period_type <> 'week' or (extract(isodow from target_start) = 1 and target_end = target_start + 6));
-- 🔴 잠근 날을 UTC 로 셌다 — 월요일 아침 9시 전에 잠그면 일요일로 읽혀 「사전」이 됐다. 한국 날짜로 센다(지난 행 중 바뀌는 것 0건 확인)
do $do$
declare d text := pg_get_functiondef('public.saju_stamp()'::regprocedure);
begin
  if position('Asia/Seoul' in d) > 0 then return; end if;
  if position('new.locked_at::date' in d) = 0 then raise exception 'saju_stamp 패치: 줄을 못 찾았다'; end if;
  execute replace(d, 'new.locked_at::date', $x$(new.locked_at at time zone 'Asia/Seoul')::date$x$);
end $do$;
