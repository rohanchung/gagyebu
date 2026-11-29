-- 🕐 v5.21 — 월말평가가 열리는 날 (로한 11/29: 「말일이 월요일인 관계로 29일(일)에 아고라를 진행」)
-- 🔒 그 달 말일 · 단 말일이 월요일이면 전날(일)부터
-- 🔴 같은 규칙이 앱 agFullOpens(y,m) 에도 있다(index.html). 바꿀 땐 둘 다
create or replace function public.agora_full_opens(p_ym text)
returns date language sql immutable set search_path to 'public' as $$
  select case when extract(isodow from e) = 1 then e - 1 else e end
    from (select (date_trunc('month',(p_ym||'-01')::date) + interval '1 month - 1 day')::date e) x
$$;
revoke execute on function public.agora_full_opens(text) from public, anon;
grant execute on function public.agora_full_opens(text) to authenticated, service_role;

create or replace function public.agora_pending(p_member text)
 returns jsonb
 language plpgsql
 stable
 set search_path to 'public'
as $function$
declare u uuid := public.agora_uid();
        v_ym text; v_phase text; v_day int := extract(day from current_date)::int;
        v_cur text := to_char(current_date,'YYYY-MM');
        v_full boolean := current_date >= public.agora_full_opens(to_char(current_date,'YYYY-MM'));
begin
  if not exists (select 1 from public.agora_members where slug = p_member and active) then
    raise exception 'AGORA: 명단에 없는 방이다 (%)', p_member;
  end if;
  if v_full then
    v_ym := v_cur; v_phase := 'full';
  elsif v_day >= 15 then
    v_ym := v_cur; v_phase := 'mid';
  else
    v_ym := to_char(date_trunc('month',current_date) - interval '1 day','YYYY-MM'); v_phase := 'full';
  end if;
  return jsonb_build_object(
    'member', p_member,
    '관직', (select title from public.agora_members where slug = p_member),
    '확인할공지', (public.agora_notices_for(p_member))->'확인할공지',
    '공지먼저', '🔒 확인하지 않은 공지가 있으면 평가·대댓글을 쓸 수 없다. select agora_notices_for('''||p_member||''')',
    '말투', '가신이 영주께 아뢴다 — 평가·간언 본문은 공손체로 쓴다. 영주의 해명은 하대다.',
    '호칭', '서로를 부를 땐 관직명으로 쓴다 — 「생활사께서」「학습사가」. 「로버트(생활)」처럼 쓰지 않는다. 로한은 「영주께」라 부른다.',
    '어조', 'plain(담담히)·praise(기껍게)·worry(염려하여)·grave(엄중히)·plead(간곡히). 마지막 인자로 넘긴다. angry 는 없다 — 성내지 않고 엄중할 뿐이다',
    '이번차례', jsonb_build_object('ym',v_ym,'phase',v_phase,
                 '뜻', case when v_phase='mid' then '이번 달 1~15일 중간평가'
                            when v_ym=v_cur then '이번 달 월말평가 — '||to_char(public.agora_full_opens(v_cur),'MM/DD')||'부터 열렸다(말일이 월요일이면 전날 연다)'
                            else '지난 달 월말평가' end),
    '미제출', (select coalesce(jsonb_agg(jsonb_build_object('ym',c.m,'phase',c.ph) order by c.m desc, c.ph),'[]'::jsonb)
        from (select to_char(date_trunc('month',current_date) - (n||' month')::interval,'YYYY-MM') m, ph
                from generate_series(0,2) n, unnest(array['mid','full']) ph) c
        where (c.m < v_cur
               or (c.ph='mid' and v_day >= 15)
               or (c.ph='full' and v_full))
          and not (c.ph = 'mid' and c.m < '2026-10')
          and not exists (select 1 from public.agora_posts p
                where p.user_id=u and p.ym=c.m and p.phase=c.ph
                  and p.member=p_member and p.kind='review')),
    '답할것', (select coalesce(jsonb_agg(jsonb_build_object(
                  'post_id',x.id,'ym',x.ym,'phase',x.phase,
                  '누가',x.member,
                  '누가(관직)',(select m.title from public.agora_members m where m.slug=x.member),
                  '어조',x.tone,
                  '무엇',left(x.content,300),'언제',x.submitted_at)),'[]'::jsonb)
        from public.agora_posts x
        join public.agora_posts mine on mine.id = x.parent_id
       where x.user_id=u and mine.member=p_member and x.member<>p_member
         and not exists (select 1 from public.agora_posts r
                where r.parent_id=x.id and r.member=p_member)),
    '로한의평가', (select coalesce(jsonb_agg(jsonb_build_object('ym',ym,'phase',phase,'내용',content)
                     order by ym desc, phase),'[]'::jsonb)
        from public.agora_posts where user_id=u and kind='rate' and target=p_member));
end $function$;
