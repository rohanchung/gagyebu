-- 🃏 v5.23 — 사주 · 타로 (로한 11/29: 「토정비결 옆에 타로 · 수연이가 기록할 수 있게」)
-- 🔒 새 칸 saju/tarot (레코드 배열) — 앱 KV_KIDS.saju 와 같이(index.html)
-- 🔒 수연 = 이 칸 하나만 쓴다(사주 원국·풀이는 못 건드린다)
-- 🔴 순서: 앱 배포(v5.23) → 로한 모든 기기 새로고침 → 수연 첫 기록. 옛 판 탭이 새 행을 지운다(memory: kv-kids-old-tab)

create or replace function public.kv_kids(p text)
 returns text[] language sql immutable set search_path to 'public' as $function$
  select case p
    when 'study' then array['words','sents','units','drills','errors','pomos','tests','strategy']
    when 'health' then array['labValues','metrics','weights']
    when 'insurance' then array['covers','policies']
    when 'saju' then array['readings','tarot']
    when 'life' then array['timeline','bucket','creed','seen']
    else null end $function$;

-- kv_validate: 타로 꼴 검사를 else 앞에 끼운다(기존 규칙은 그대로)
do $do$
declare d text := pg_get_functiondef('public.kv_validate(text,jsonb)'::regprocedure);
begin
  if position('saju/tarot' in d) > 0 then return; end if;
  d := replace(d, $x$    else null end $function$$x$, $x$    when k = 'saju/tarot' and coalesce(r->>'date','') !~ '^\d{4}-\d{2}-\d{2}$' then '타로 date 는 YYYY-MM-DD'
    when k = 'saju/tarot' and coalesce(btrim(r->>'q'),'') = '' then '타로 q(질문)가 필요하다'
    when k = 'saju/tarot' and (jsonb_typeof(r->'cards') is distinct from 'array' or jsonb_array_length(r->'cards') = 0) then '타로 cards 는 카드 1장 이상의 배열 — [{name, no, rev, pos, mean}]'
    when k = 'saju/tarot' and exists (select 1 from jsonb_array_elements(r->'cards') c
         where jsonb_typeof(c) <> 'object' or coalesce(btrim(c->>'name'),'') = ''
            or (c ? 'rev' and jsonb_typeof(c->'rev') <> 'boolean')) then '타로 카드마다 name 이 필요하고 rev 는 true(역방향)/false(정방향)'
    when k = 'saju/tarot' and r ? 'judge' and jsonb_typeof(r->'judge') <> 'object' then '타로 judge 는 {good, risk, advice}'
    when k = 'saju/tarot' and r ? 'check' and jsonb_typeof(r->'check') <> 'object' then '타로 check 는 {due, result, hit, at}'
    when k = 'saju/tarot' and r->'check' ? 'hit' and jsonb_typeof(r->'check'->'hit') <> 'null' and not (r->'check'->>'hit' in ('hit','part','miss')) then '타로 check.hit 는 hit(적중)·part(반쯤)·miss(빗나감)·null'
    else null end $function$$x$);
  execute d;
end $do$;

update public.actors set scopes = array['saju/tarot'], note = '타로 기록(saju/tarot) — 2026-11-29 로한 요청' where name = '수연';
