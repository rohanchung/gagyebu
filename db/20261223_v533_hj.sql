-- 📘 v5.33 행정사 뼈대(기획 id 114 · 1판 · 지시서 id 103)
-- 🔒 교재 원문은 여기(DB)에만 있다. 저장소·테스트에는 지어낸 값만
-- 🔒 쓰기는 함수로만: hj_load(학습방 일괄) · hj_log(풀이) · hj_book(책 오답) · hj_report(신고). 표에 직접 쓰는 권한은 아무에게도 없다
create table if not exists public.hj_nodes(
  user_id uuid not null, id text not null, subj text not null, path text[] not null default '{}', kind text,
  title text, body text, source text, siblings text[] not null default '{}', shared boolean not null default false,
  years int[] not null default '{}', freq int not null default 0, updated_at timestamptz not null default now(),
  primary key(user_id,id));
create table if not exists public.hj_items(
  user_id uuid not null, id text not null, node_id text, subj text not null,
  kind text not null check (kind in ('ox','mc','book')), stem text, choices jsonb, answer text, expl text, basis text, trap text,
  src text not null default '기출' check (src in ('기출','책','생성')),
  verify text not null default '미확인' check (verify in ('대조','교차','미확인')),
  year int, qno int, book_unit text, book_no int, freq int not null default 0,
  status text not null default 'ok' check (status in ('ok','hold')), updated_at timestamptz not null default now(),
  primary key(user_id,id));
create unique index if not exists hj_items_book on public.hj_items(user_id,subj,book_unit,book_no) where book_no is not null;
create table if not exists public.hj_cards(
  user_id uuid not null, id text not null, subj text not null, path text[] not null default '{}', title text not null,
  toc jsonb not null default '[]', keywords text[] not null default '{}', defs text, source text, size text, mnemonic text,
  grade text not null default 'B' check (grade in ('A','B')), freq int not null default 0,
  status text not null default 'ok' check (status in ('ok','hold')), updated_at timestamptz not null default now(),
  primary key(user_id,id));
create table if not exists public.hj_attempts(
  id bigint generated always as identity primary key, user_id uuid not null, cid text not null, at timestamptz not null default now(),
  item_id text, card_id text, step int, ok boolean not null, sure boolean not null default false,
  via text not null default 'app' check (via in ('app','book','chat')), note text, ask boolean not null default false,
  check ((item_id is null) <> (card_id is null)), unique(user_id,cid));
create index if not exists hj_attempts_at on public.hj_attempts(user_id,at);
create table if not exists public.hj_reports(
  id bigint generated always as identity primary key, user_id uuid not null, at timestamptz not null default now(),
  item_id text, card_id text, memo text not null, reply text, closed_at timestamptz);

do $$ declare t text; begin
  foreach t in array array['hj_nodes','hj_items','hj_cards','hj_attempts','hj_reports'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to authenticated', t);
    execute format('drop policy if exists own_read on public.%I', t);
    execute format('create policy own_read on public.%I for select to authenticated using (user_id = (select auth.uid()))', t);
  end loop; end $$;

-- 풀이 기록은 한 줄씩 쌓기만 한다
create or replace function public.hj_append_only() returns trigger language plpgsql set search_path to 'public' as $f$
begin raise exception '풀이 기록은 고치거나 지우지 않는다 — 새 줄을 넣는다'; end $f$;
drop trigger if exists hj_attempts_lock on public.hj_attempts;
create trigger hj_attempts_lock before update or delete on public.hj_attempts for each row execute function public.hj_append_only();
-- 문항·카드·노드가 바뀌거나 지워지면 옛 줄을 events 에 남긴다(복구용)
create or replace function public.hj_keep_old() returns trigger language plpgsql security definer set search_path to 'public' as $f$
begin
  if tg_op='UPDATE' and to_jsonb(old)-'updated_at' = to_jsonb(new)-'updated_at' then return null; end if;
  insert into events(user_id,actor,verb,target,op,note,diff) values (old.user_id, kv_actor(), 'hj_load', 'hj:'||tg_table_name||':'||old.id,
    lower(tg_op), nullif(current_setting('app.why',true),''), jsonb_build_object('old',to_jsonb(old)));
  return null; end $f$;
do $$ declare t text; begin foreach t in array array['hj_nodes','hj_items','hj_cards'] loop
  execute format('drop trigger if exists hj_keep on public.%I', t);
  execute format('create trigger hj_keep after update or delete on public.%I for each row execute function public.hj_keep_old()', t);
end loop; end $$;

create or replace function public.hj_uid() returns uuid language plpgsql stable security definer set search_path to 'public' as $f$
declare o uuid := (select user_id from app_state limit 1);
begin
  if auth.uid() is not null and auth.uid() <> o then raise exception 'hj: 본인 계정이 아니다'; end if;
  if auth.uid() is null and session_user in ('authenticator','anon') then raise exception 'hj: 로그인이 필요하다'; end if;
  return o; end $f$;

create or replace function public.hj_subj_ok(s text) returns boolean language sql immutable set search_path to 'public' as $f$
  select s = any(array['민법총칙','행정법','행정학','민법계약','행정절차론','사무관리론','행정사실무법']) $f$;

-- 학습방 일괄 입력: hj_load('학습','items','[{…}]','이유')  · 있는 id 는 준 칸만 바꾼다
create or replace function public.hj_load(p_actor text, p_table text, p_rows jsonb, p_why text) returns jsonb
language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := hj_uid(); x jsonb; full_ jsonb; cur jsonb; t text; cols text; sets text; n int := 0; i int := 0; bad text; rid text;
begin
  if p_actor not in ('학습','제작사') then raise exception 'hj_load: 학습 · 제작사만 넣는다'; end if;
  if p_table not in ('nodes','items','cards') then raise exception 'hj_load: 표는 nodes · items · cards'; end if;
  if jsonb_typeof(p_rows) is distinct from 'array' then raise exception 'hj_load: rows 는 배열이다'; end if;
  if coalesce(p_why,'')='' then raise exception 'hj_load: why 가 필요하다'; end if;
  t := 'hj_'||p_table;
  perform set_config('app.actor',p_actor,true); perform set_config('app.why',p_why,true);
  for x in select * from jsonb_array_elements(p_rows) loop
    i := i+1;
    if jsonb_typeof(x) is distinct from 'object' then raise exception 'hj_load: %번째 줄이 객체가 아니다', i; end if;
    select string_agg(k,', ') into bad from jsonb_object_keys(x) k where k in ('user_id','updated_at')
      or not exists (select 1 from information_schema.columns c where c.table_schema='public' and c.table_name=t and c.column_name=k);
    if bad is not null then raise exception 'hj_load: %번째 줄 — 모르는 칸 «%»', i, bad; end if;
    rid := x->>'id';
    -- 책 번호로 먼저 만들어진 문항이 있으면 그 줄에 합친다(기록이 끊기지 않게)
    if p_table='items' and x->>'book_no' is not null then
      select id into rid from hj_items where user_id=u and subj=x->>'subj' and book_unit=x->>'book_unit' and book_no=(x->>'book_no')::int;
      rid := coalesce(rid, x->>'id'); end if;
    if coalesce(rid,'')='' then raise exception 'hj_load: %번째 줄에 id 가 없다', i; end if;
    x := x || jsonb_build_object('id',rid);
    execute format('select to_jsonb(q) from public.%I q where user_id=$1 and id=$2',t) into cur using u, rid;
    if not hj_subj_ok(coalesce(x->>'subj',cur->>'subj','')) then raise exception 'hj_load: %번째 줄 — 모르는 과목 «%»', i, x->>'subj'; end if;
    select string_agg(quote_ident(k),','), string_agg(format('%1$I=excluded.%1$I',k),',') into cols, sets from jsonb_object_keys(x) k;
    if cur is null then
      execute format('insert into public.%I(user_id,%s) select $1,%s from jsonb_populate_record(null::public.%I,$2)',t,cols,cols,t) using u, x;
    else
      full_ := cur || x;
      select string_agg(format('%1$I=r.%1$I',k),',') into sets from jsonb_object_keys(x) k where k<>'id';
      if sets is not null then
        execute format('update public.%I q set %s, updated_at=now() from jsonb_populate_record(null::public.%I,$2) r where q.user_id=$1 and q.id=$3',t,sets,t) using u, full_, rid;
      end if;
    end if;
    n := n+1;
  end loop;
  return jsonb_build_object('ok',true,'table',p_table,'n',n);
end $f$;

-- 풀이 기록: [{cid,item|card,step,ok,sure,note,ask,at}] · 같은 cid 는 한 번만(다시 보내도 안 겹친다)
create or replace function public.hj_log(p_rows jsonb, p_via text default 'app') returns jsonb
language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := hj_uid(); n int;
begin
  if jsonb_typeof(p_rows) is distinct from 'array' then raise exception 'hj_log: 배열이어야 한다'; end if;
  insert into hj_attempts(user_id,cid,at,item_id,card_id,step,ok,sure,via,note,ask)
  select u, x->>'cid', least(coalesce((x->>'at')::timestamptz,now()),now()), x->>'item', x->>'card', (x->>'step')::int, (x->>'ok')::boolean,
         coalesce((x->>'sure')::boolean,false), p_via, left(x->>'note',4000), coalesce((x->>'ask')::boolean,false)
    from jsonb_array_elements(p_rows) x on conflict (user_id,cid) do nothing;
  get diagnostics n = row_count;
  return jsonb_build_object('ok',true,'n',n);
end $f$;

-- 책 오답: 과목·단원·푼 범위 + 틀린 번호 + 애매한 번호. 번호 문항이 없으면 자리를 만든다
create or replace function public.hj_book(p_subj text, p_unit text, p_from int, p_to int, p_wrong int[] default '{}', p_unsure int[] default '{}',
  p_cid text default null, p_day date default null) returns jsonb
language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := hj_uid(); c text := coalesce(nullif(p_cid,''), md5(random()::text||clock_timestamp()::text)); n int; bad int;
  w timestamptz := case when p_day is null or p_day = kst_today() then now() else (p_day + time '21:00') at time zone 'Asia/Seoul' end;
begin
  if not hj_subj_ok(coalesce(p_subj,'')) then raise exception 'hj_book: 모르는 과목 «%»', p_subj; end if;
  if coalesce(trim(p_unit),'')='' then raise exception 'hj_book: 단원이 필요하다'; end if;
  if p_from is null or p_to is null or p_from<1 or p_to<p_from or p_to-p_from>=300 then raise exception 'hj_book: 번호 범위를 확인하라(% ~ %)', p_from, p_to; end if;
  if p_day > kst_today() then raise exception 'hj_book: 앞날은 적지 않는다'; end if;
  select q into bad from unnest(coalesce(p_wrong,'{}')||coalesce(p_unsure,'{}')) q where q not between p_from and p_to limit 1;
  if bad is not null then raise exception 'hj_book: %번은 푼 범위 밖이다', bad; end if;
  insert into hj_items(user_id,id,subj,kind,src,verify,book_unit,book_no)
  select u, 'b:'||p_subj||':'||trim(p_unit)||':'||g, p_subj,'book','책','대조',trim(p_unit),g from generate_series(p_from,p_to) g
  on conflict do nothing;
  insert into hj_attempts(user_id,cid,at,item_id,ok,sure,via)
  select u, c||':'||i.book_no, w, i.id, not i.book_no = any(coalesce(p_wrong,'{}')), not i.book_no = any(coalesce(p_wrong,'{}')||coalesce(p_unsure,'{}')), 'book'
    from hj_items i where i.user_id=u and i.subj=p_subj and i.book_unit=trim(p_unit) and i.book_no between p_from and p_to
  on conflict (user_id,cid) do nothing;
  get diagnostics n = row_count;
  return jsonb_build_object('ok',true,'n',n,'wrong',coalesce(cardinality(p_wrong),0),'unsure',coalesce(cardinality(p_unsure),0));
end $f$;

create or replace function public.hj_report(p_item text, p_card text, p_memo text) returns jsonb
language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := hj_uid(); r bigint;
begin
  if (p_item is null) = (p_card is null) then raise exception 'hj_report: 문항이나 카드 하나를 고른다'; end if;
  if coalesce(trim(p_memo),'')='' then raise exception 'hj_report: 메모가 필요하다'; end if;
  perform set_config('app.why','신고: '||left(p_memo,200),true);
  if p_item is not null then update hj_items set status='hold',updated_at=now() where user_id=u and id=p_item;
  else update hj_cards set status='hold',updated_at=now() where user_id=u and id=p_card; end if;
  if not found then raise exception 'hj_report: 없는 문항·카드다'; end if;
  insert into hj_reports(user_id,item_id,card_id,memo) values (u,p_item,p_card,left(p_memo,2000)) returning id into r;
  return jsonb_build_object('ok',true,'id',r);
end $f$;

-- 신고 답하고 보류 풀기(학습방)
create or replace function public.hj_report_close(p_actor text, p_id bigint, p_reply text) returns jsonb
language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := hj_uid(); r hj_reports;
begin
  if p_actor not in ('학습','제작사') then raise exception 'hj_report_close: 학습 · 제작사만'; end if;
  if coalesce(p_reply,'')='' then raise exception 'hj_report_close: 답이 필요하다'; end if;
  perform set_config('app.actor',p_actor,true); perform set_config('app.why','신고 처리: '||left(p_reply,200),true);
  update hj_reports set reply=p_reply, closed_at=now() where user_id=u and id=p_id returning * into r;
  if r.id is null then raise exception 'hj_report_close: 없는 신고다'; end if;
  if not exists (select 1 from hj_reports q where q.user_id=u and q.closed_at is null and (q.item_id=r.item_id or q.card_id=r.card_id)) then
    update hj_items set status='ok',updated_at=now() where user_id=u and id=r.item_id;
    update hj_cards set status='ok',updated_at=now() where user_id=u and id=r.card_id; end if;
  return jsonb_build_object('ok',true);
end $f$;

-- 앱이 한 번에 읽는다(REST 는 1,000줄에서 잘린다)
create or replace function public.hj_pull() returns jsonb language sql stable security definer set search_path to 'public' as $f$
  with u as (select hj_uid() id)
  select jsonb_build_object(
    'items',(select coalesce(jsonb_agg(jsonb_strip_nulls(to_jsonb(i)-'user_id'-'updated_at')),'[]') from hj_items i,u where i.user_id=u.id),
    'cards',(select coalesce(jsonb_agg(jsonb_strip_nulls(to_jsonb(c)-'user_id'-'updated_at')),'[]') from hj_cards c,u where c.user_id=u.id),
    'nodes',(select coalesce(jsonb_agg(jsonb_strip_nulls(to_jsonb(n)-'user_id'-'updated_at'-'body')),'[]') from hj_nodes n,u where n.user_id=u.id),
    'log',(select coalesce(jsonb_agg(jsonb_build_array(a.cid,a.at,a.item_id,a.card_id,a.step,a.ok,a.sure,a.via,coalesce(a.note='모르겠음',false)) order by a.at,a.id),'[]') from hj_attempts a,u where a.user_id=u.id),
    'reports',(select coalesce(jsonb_agg(jsonb_strip_nulls(to_jsonb(r)-'user_id') order by r.id),'[]') from hj_reports r,u where r.user_id=u.id)) $f$;

revoke execute on function public.hj_load(text,text,jsonb,text), public.hj_report_close(text,bigint,text) from public, anon, authenticated;
revoke execute on function public.hj_uid(), public.hj_subj_ok(text), public.hj_append_only(), public.hj_keep_old() from public, anon, authenticated;
revoke execute on function public.hj_log(jsonb,text), public.hj_book(text,text,int,int,int[],int[],text,date), public.hj_report(text,text,text), public.hj_pull() from public, anon;
grant execute on function public.hj_log(jsonb,text), public.hj_book(text,text,int,int,int[],int[],text,date), public.hj_report(text,text,text), public.hj_pull() to authenticated;
