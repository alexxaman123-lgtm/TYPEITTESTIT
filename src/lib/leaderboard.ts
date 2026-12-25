import { SUPABASE_PUBLIC_KEY, SUPABASE_URL } from "./supabaseConfig";
import type { Difficulty } from "../data/packs/types";

export interface LeaderboardScore {
  user_id: string;
  username: string;
  difficulty: Difficulty;
  duration_sec: number;
  wpm: number;
  accuracy: number;
  words_written: number;
  correct_chars: number;
  incorrect_chars: number;
  total_typed: number;
  submitted_at: string;
}

export interface LeaderboardResultInput {
  difficulty: Difficulty;
  durationSec: number;
  wpm: number;
  accuracy: number;
  wordsWritten: number;
  correctChars: number;
  incorrectChars: number;
  totalTyped: number;
}

type LeaderboardScoreRow = {
  user_id: string;
  difficulty: Difficulty | string;
  duration_sec: number | string;
  wpm: number | string;
  accuracy: number | string;
  words_written: number | string;
  correct_chars: number | string;
  incorrect_chars: number | string;
  total_typed: number | string;
  submitted_at: string;
};

type ProfileRow = {
  user_id: string;
  username: string | null;
};

const VALID_DIFFICULTIES = new Set<Difficulty>(["easy", "medium", "hard"]);
const VALID_DURATIONS = new Set([60, 120, 180, 300]);

/** Offers a ranked score to the leaderboard. The database keeps it only if it beats the player's best. */
export async function submitScore(result: LeaderboardResultInput): Promise<boolean> {
  if (!VALID_DIFFICULTIES.has(result.difficulty) || !VALID_DURATIONS.has(result.durationSec) || !(result.wpm >= 0) || !(result.accuracy >= 95 && result.accuracy <= 100)) return false;
  const { supabase } = await import("../supabaseClient");
  const { data, error } = await supabase.rpc("submit_leaderboard_score", {
    p_difficulty: result.difficulty,
    p_duration_sec: result.durationSec,
    p_wpm: result.wpm,
    p_accuracy: result.accuracy,
    p_words_written: result.wordsWritten,
    p_correct_chars: result.correctChars,
    p_incorrect_chars: result.incorrectChars,
    p_total_typed: result.totalTyped,
  });
  if (error) { console.error("Could not save leaderboard score:", error.message); return false; }
  return data === true;
}

/** Everyone's scores, read straight from the public table. */
export async function fetchLeaderboard(): Promise<LeaderboardScore[]> {
  const read = async <T>(query: string): Promise<T[]> => {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${query}`, { headers: { apikey: SUPABASE_PUBLIC_KEY } });
    if (!response.ok) throw new Error(`Leaderboard: ${response.status}`);
    return (await response.json()) as T[];
  };
  const rows = await read<LeaderboardScoreRow>("leaderboard_scores?select=user_id,difficulty,duration_sec,wpm,accuracy,words_written,correct_chars,incorrect_chars,total_typed,submitted_at&order=wpm.desc&limit=1000");
  if (!rows.length) return [];
  const profiles = await read<ProfileRow>(`profiles?select=user_id,username&user_id=in.(${[...new Set(rows.map((r) => r.user_id))].join(",")})`);
  const names = new Map(profiles.map((p) => [p.user_id, p.username?.trim() ?? ""]));
  return rows.filter((r) => names.get(r.user_id)).map((r) => ({
    user_id: r.user_id, username: names.get(r.user_id)!, difficulty: r.difficulty as Difficulty, duration_sec: Number(r.duration_sec), wpm: Number(r.wpm), accuracy: Number(r.accuracy),
    words_written: Number(r.words_written), correct_chars: Number(r.correct_chars), incorrect_chars: Number(r.incorrect_chars), total_typed: Number(r.total_typed), submitted_at: r.submitted_at,
  }));
}
