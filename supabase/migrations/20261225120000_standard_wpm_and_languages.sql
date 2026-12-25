-- Run this once, now that the redesigned site is live
-- (Supabase dashboard > SQL Editor > paste > Run). Running it again is harmless.
--
-- 1. The site now uses the standard WPM definition: characters, spaces included,
--    divided by five, per minute. Scores saved before that counted no spaces and
--    came out too low. They are recalculated here from the character counts that
--    were stored with them, so old and new scores can share one leaderboard.
--    What the new site saved since it went live (25 December 2026, 12:58 UTC) is
--    already right and stays as it is.
-- 2. Typing history may now record any of the site's thirteen languages. Until
--    this has run, the site stores languages other than English and Spanish as
--    English, so nothing is lost by waiting.

begin;

-- Marks which formula a row was scored with: null is the old one, 2 the standard one.
alter table public.leaderboard_scores add column if not exists scoring smallint;
alter table public.typing_history add column if not exists scoring smallint;

update public.leaderboard_scores
set wpm = least(350, round(((correct_chars + greatest(words_written - 1, 0)) / 5.0) / (duration_sec / 60.0), 2)), scoring = 2
where scoring is null and duration_sec > 0 and submitted_at < timestamptz '2026-12-25 12:58:00+00';

update public.typing_history
set wpm = least(350, round(((correct_chars + greatest(words_written - 1, 0)) / 5.0) / (duration_sec / 60.0), 2)), scoring = 2
where scoring is null and duration_sec > 0 and completed_at < timestamptz '2026-12-25 12:58:00+00';

update public.leaderboard_scores set scoring = 2 where scoring is null;
update public.typing_history set scoring = 2 where scoring is null;

alter table public.leaderboard_scores alter column scoring set default 2;
alter table public.typing_history alter column scoring set default 2;

alter table public.typing_history drop constraint if exists typing_history_language_check;
alter table public.typing_history add constraint typing_history_language_check
  check (language in ('en', 'es', 'de', 'fr', 'it', 'pt', 'pl', 'tr', 'uk', 'id', 'zh', 'ja', 'ko'));

-- The same function as before; only the list of languages is longer.
create or replace function public.record_typing_history(
  p_difficulty text,
  p_duration_sec integer,
  p_target_duration_sec integer,
  p_wpm numeric,
  p_accuracy numeric,
  p_words_written numeric,
  p_correct_chars integer,
  p_incorrect_chars integer,
  p_total_typed integer,
  p_language text,
  p_is_custom boolean
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    return false;
  end if;

  if p_difficulty not in ('easy', 'medium', 'hard')
    or p_duration_sec <= 0
    or p_target_duration_sec <= 0
    or p_wpm < 0
    or p_wpm > 350
    or p_accuracy < 0
    or p_accuracy > 100
    or p_words_written < 0
    or p_correct_chars < 0
    or p_incorrect_chars < 0
    or p_total_typed < 0
    or p_language not in ('en', 'es', 'de', 'fr', 'it', 'pt', 'pl', 'tr', 'uk', 'id', 'zh', 'ja', 'ko') then
    return false;
  end if;

  insert into public.typing_history (
    user_id, difficulty, duration_sec, target_duration_sec, wpm, accuracy,
    words_written, correct_chars, incorrect_chars, total_typed, language, is_custom
  ) values (
    auth.uid(), p_difficulty, p_duration_sec, p_target_duration_sec, p_wpm, p_accuracy,
    p_words_written, p_correct_chars, p_incorrect_chars, p_total_typed, p_language, coalesce(p_is_custom, false)
  );

  return true;
end;
$$;

revoke all on function public.record_typing_history(text, integer, integer, numeric, numeric, numeric, integer, integer, integer, text, boolean) from public;
grant execute on function public.record_typing_history(text, integer, integer, numeric, numeric, numeric, integer, integer, integer, text, boolean) to authenticated;

commit;
