-- 아고라 날짜를 한국 시간으로 (2026-12-29 적용)
-- 서버 시간대가 UTC 라 current_date 로는 한국 09시 전에 월말 차례가 안 열렸다.
do $m$ declare f record; n int:=0; begin
 for f in select oid from pg_proc where pronamespace='public'::regnamespace
   and proname in ('agora_ack','agora_guard','agora_notice','agora_notices_for','agora_pending') and prosrc ~* 'current_date' loop
  execute regexp_replace(pg_get_functiondef(f.oid),'current_date','public.kst_today()','gi'); n:=n+1; end loop;
 if n<>5 then raise exception '다섯이 아니다 %',n; end if; end $m$;
-- 같은 날 agora_facts 에 「루틴달력」을 더했다(마이그레이션 agora_facts_routine_calendar).
-- 예정 = 루틴의 요일·기간을 달력으로 센 것(오늘까지). 옛 칸은 그대로다.
