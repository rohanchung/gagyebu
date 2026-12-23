-- v5.34 앞으로 90일 — 예정(planned) 쓰기 권한과 값 검사 (2027 기획 id 114 · 생활 B-1)
-- {id,title,amt>0,dir:in|out|move, date | every:{day}, from/until:YYYY-MM, acct,to, biz, done:{회차:거래id|'skip'}}
update actors set scopes = scopes || array['planned'] where name = '생활사' and not ('planned' = any(scopes));
do $m$
declare f text := pg_get_functiondef('public.kv_validate(text,jsonb)'::regprocedure);
  a text := 'when k = ''posts'' then';
begin
  if position('k = ''planned''' in f) > 0 then return; end if;
  if position(a in f) = 0 then raise exception 'kv_validate 모양이 다르다'; end if;
  execute replace(f, a, $c$when k = 'planned' and coalesce(btrim(r->>'title'),'') = '' then '예정 title(무엇)이 필요하다'
    when k = 'planned' and (jsonb_typeof(r->'amt') is distinct from 'number' or r->>'amt' like '-%' or r->>'amt' = '0') then '예정 amt 는 0보다 큰 숫자 — 방향은 dir 로'
    when k = 'planned' and coalesce(r->>'dir','') not in ('in','out','move') then '예정 dir 은 in(들어옴)·out(나감)·move(계좌 사이 이동)'
    when k = 'planned' and (r ? 'date') = (r ? 'every') then '예정은 date(한 번) 또는 every:{day}(매달) 중 하나만'
    when k = 'planned' and r ? 'date' and coalesce(r->>'date','') !~ '^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$' then '예정 date 는 YYYY-MM-DD'
    when k = 'planned' and r ? 'every' and coalesce(r->'every'->>'day','') !~ '^([1-9]|[12]\d|3[01])$' then '예정 every 는 {day:1~31} (없는 날은 말일)'
    when k = 'planned' and (coalesce(r->>'from','2000-01') !~ '^\d{4}-(0[1-9]|1[0-2])$' or coalesce(r->>'until','2000-01') !~ '^\d{4}-(0[1-9]|1[0-2])$') then '예정 from·until 은 YYYY-MM'
    when k = 'planned' and r->>'dir' = 'move' and (coalesce(r->>'acct','') = '' or coalesce(r->>'to','') = '') then '이동은 acct(보내는 계좌)와 to(받는 계좌)가 필요하다'
    when k = 'posts' then$c$);
end $m$;
