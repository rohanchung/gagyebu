-- 🔴 서버 패치(앱 판 그대로 v5.30) — rb_call: 인자 이름이 틀리면 키가 통째로 null 이 되던 것 (handoff id 80 · 순환기 12/5 신고)
-- 원인: rec_edit 에 patch 대신 rec 를 넣으면 pt = SQL NULL → jsonb_typeof(NULL) <> 'object' 가 NULL 이라 if 가 안 걸린다
--       → rec·d 가 전부 NULL 로 전염 → app_kv.data not-null 제약만이 막았다(제약이 없는 길이었으면 지워졌다)
-- 🔒 고침 ① 동사마다 받는 인자 이름표 — 모르는 이름은 그 자리에서 거절하고 바른 이름을 알려준다(rec → patch)
--         ② rec_edit patch · map_put value · kv_put data 는 「있어야」 한다(비교연산 말고 존재·is null 로 본다)
--         ③ 최후 방어선: 쓰기 직전 결과가 null 이면 거절 — 어느 갈래에서 새든 데이터가 날아가지 않는다
do $do$
declare d text := pg_get_functiondef('public.rb_call(text,text,jsonb)'::regprocedure);
  function_rep text;
begin
  if position('rb_call: 모르는 인자' in d) > 0 then return; end if;

  -- ① 인자 이름표 (key 검사 바로 뒤)
  function_rep := $x$  if k is null then raise exception 'rb_call: args.key 가 필요하다'; end if;
  if p_verb not in ('rec_add','rec_edit','rec_remove','map_put','map_del','kv_put') then
    raise exception 'rb_call: 모르는 동사 «%» (rec_add · rec_edit · rec_remove · map_put · map_del · kv_put)', p_verb; end if;
  if jsonb_typeof(p_args) is distinct from 'object' then raise exception 'rb_call: args 는 객체'; end if;
  select string_agg(x, ', ') into err from jsonb_object_keys(p_args) x
   where x not in ('key','why','path') and x <> all (case p_verb
     when 'rec_add' then array['rec','recs'] when 'rec_edit' then array['id','patch'] when 'rec_remove' then array['id']
     when 'map_put' then array['sub','value'] when 'map_del' then array['sub'] else array['data'] end);
  if err is not null then
    raise exception 'rb_call: 모르는 인자 «%» — % 는 %', err, p_verb, case p_verb
      when 'rec_add' then '{key, rec | recs, why, path}' when 'rec_edit' then '{key, id, patch, why, path} — 고칠 필드는 patch 에 넣는다'
      when 'rec_remove' then '{key, id, why, path}' when 'map_put' then '{key, sub, value, why, path}'
      when 'map_del' then '{key, sub, why, path}' else '{key, data, why}' end; end if;
  err := null;$x$;
  if position($x$  if k is null then raise exception 'rb_call: args.key 가 필요하다'; end if;$x$ in d) = 0 then raise exception 'rb_call 패치: key 검사 줄을 못 찾았다'; end if;
  d := replace(d, $x$  if k is null then raise exception 'rb_call: args.key 가 필요하다'; end if;$x$, function_rep);

  -- rec_add: rec 가 객체가 아니면 거절
  if position($x$if rec is null or jsonb_typeof(rec) = 'null' then raise exception 'rb_call: rec 가 비었다'; end if;$x$ in d) = 0 then raise exception 'rb_call 패치: rec_add 줄을 못 찾았다'; end if;
  d := replace(d, $x$if rec is null or jsonb_typeof(rec) = 'null' then raise exception 'rb_call: rec 가 비었다'; end if;$x$,
    $x$if rec is null or jsonb_typeof(rec) is distinct from 'object' then raise exception 'rb_call: rec(recs 의 각 항목)는 객체여야 한다'; end if;$x$);

  -- rec_edit: id·patch 가 있어야 한다
  if position($x$    rid := p_args->>'id';$x$ in d) = 0 then raise exception 'rb_call 패치: rid 줄을 못 찾았다'; end if;
  d := replace(d, $x$    rid := p_args->>'id';$x$, $x$    rid := p_args->>'id';
    if rid is null or rid = '' then raise exception 'rb_call: % 는 args.id 가 필요하다', p_verb; end if;$x$);
  if position($x$      if jsonb_typeof(pt) <> 'object' then raise exception 'rb_call: patch 는 객체'; end if;$x$ in d) = 0 then raise exception 'rb_call 패치: patch 줄을 못 찾았다'; end if;
  d := replace(d, $x$      if jsonb_typeof(pt) <> 'object' then raise exception 'rb_call: patch 는 객체'; end if;$x$,
    $x$      if pt is null or jsonb_typeof(pt) is distinct from 'object' then raise exception 'rb_call: rec_edit 은 args.patch(고칠 필드만 담은 객체)가 필요하다'; end if;
      if pt = '{}'::jsonb then raise exception 'rb_call: patch 가 비었다 — 고칠 필드를 넣는다'; end if;$x$);

  -- map_put: value 가 있어야 한다(명시한 null 은 그대로 둔다)
  if position($x$    else d := d || jsonb_build_object(sub, p_args->'value'); end if;$x$ in d) = 0 then raise exception 'rb_call 패치: map_put 줄을 못 찾았다'; end if;
  d := replace(d, $x$    else d := d || jsonb_build_object(sub, p_args->'value'); end if;$x$,
    $x$    else
      if not p_args ? 'value' then raise exception 'rb_call: map_put 은 args.value 가 필요하다(지우려면 map_del)'; end if;
      d := d || jsonb_build_object(sub, p_args->'value'); end if;$x$);

  -- kv_put: data 가 있어야 하고 null 이 아니어야 한다
  if position($x$    d := p_args->'data';$x$ in d) = 0 then raise exception 'rb_call 패치: kv_put 줄을 못 찾았다'; end if;
  d := replace(d, $x$    d := p_args->'data';$x$, $x$    if p_args->'data' is null or jsonb_typeof(p_args->'data') = 'null' then raise exception 'rb_call: kv_put 은 args.data 가 필요하다'; end if;
    d := p_args->'data';$x$);

  -- ③ 최후 방어선 — path 를 다시 끼우기 전·후 둘 다
  if position($x$  if pth is not null then d := jsonb_set(root, pth, d, true); end if;$x$ in d) = 0 then raise exception 'rb_call 패치: path 되끼움 줄을 못 찾았다'; end if;
  d := replace(d, $x$  if pth is not null then d := jsonb_set(root, pth, d, true); end if;$x$,
    $x$  if d is null then raise exception 'rb_call: 결과가 null 이다 — 아무것도 쓰지 않았다. 인자를 확인하라'; end if;
  if pth is not null then d := jsonb_set(root, pth, d, true); end if;
  if d is null or jsonb_typeof(d) = 'null' then raise exception 'rb_call: 결과가 null 이다 — 아무것도 쓰지 않았다. 인자를 확인하라'; end if;$x$);

  execute d;
end $do$;
revoke execute on function public.rb_call(text,text,jsonb) from public, anon;
