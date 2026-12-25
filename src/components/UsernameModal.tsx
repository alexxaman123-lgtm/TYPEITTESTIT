import { useState } from "react";
import { getSupabase } from "../lib/session";
import { validateUsername } from "../lib/username";

/** Asks a new member for the name shown on the leaderboard. */
export default function UsernameModal({ t, onSaved }: { t: Record<string, string>; onSaved: (name: string) => void }) {
  const [name, setName] = useState(""), [saving, setSaving] = useState(false), [error, setError] = useState<string | null>(null);
  const save = async (event: Event) => {
    event.preventDefault();
    const checked = validateUsername(name);
    if (checked.error) { setError(checked.error); return; }
    setSaving(true); setError(null);
    try {
      const supabase = await getSupabase(), { data } = await supabase.auth.getUser();
      if (!data.user) { setError(t.signInBeforeUsername); return; }
      const { data: saved, error: failed } = await supabase.rpc("set_username", { requested_username: checked.username });
      if (failed) { setError(failed.code === "23505" || /unique|already taken/i.test(failed.message ?? "") ? t.usernameTaken : failed.code === "42501" ? t.usernamePermissions : failed.message || t.couldNotSave); return; }
      const final = (typeof saved === "string" && saved) || checked.username;
      await supabase.auth.updateUser({ data: { username: final } });
      onSaved(final);
    } catch { setError(t.couldNotSave); } finally { setSaving(false); }
  };
  return (
    <div className="modal" data-modal role="dialog" aria-modal="true" aria-labelledby="username-title">
      <form className="modal-card" onSubmit={save as unknown as (e: unknown) => void}>
        <h2 id="username-title" className="display">{t.chooseUsername}</h2><p>{t.usernameHelp}</p>
        <label htmlFor="username" className="sr-only">{t.username}</label>
        <input id="username" className="field" value={name} onInput={(e) => setName((e.target as HTMLInputElement).value)} maxLength={24} autoFocus autoComplete="nickname" aria-describedby="username-help" placeholder={t.usernamePlaceholder} />
        <p id="username-help" style={{ margin: "12px 0 20px", fontSize: 14 }}>{t.usernameRules}</p>
        {error && <p role="alert" style={{ color: "var(--app-error)" }}>{error}</p>}
        <button type="submit" className="key key-main" disabled={saving}>{saving ? t.saving : t.continue}</button>
      </form>
    </div>
  );
}
