/**
 * The account library is large, so it is only fetched when there is an account to
 * talk about: a saved login, a login in progress, or someone pressing "Log in".
 */
export type Supabase = (typeof import("../supabaseClient"))["supabase"];

export const getSupabase = (): Promise<Supabase> => import("../supabaseClient").then((m) => m.supabase);

/** True when this browser holds a login, or is returning from the login page. */
export function hasSession(): boolean {
  if (typeof window === "undefined") return false;
  if (/access_token=|[?&]code=|error_description=/.test(window.location.hash + window.location.search)) return true;
  try {
    for (let i = 0; i < localStorage.length; i++) if (/^sb-.+-auth-token/.test(localStorage.key(i) ?? "")) return true;
  } catch { /* storage blocked */ }
  return false;
}

export async function signInWithGoogle(): Promise<string | null> {
  const supabase = await getSupabase();
  const { error } = await supabase.auth.signInWithOAuth({ provider: "google" });
  return error?.message ?? null;
}
