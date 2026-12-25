import { useEffect, useRef, useState } from "react";
import { getCachedAvatarUrl, getCachedUsername, setCachedAvatarUrl, setCachedUsername } from "../lib/accountCache";
import { getSupabase, hasSession, signInWithGoogle } from "../lib/session";
import { applyTheme, currentTheme, refreshTheme, THEMES } from "../lib/themes";
import GoatLogo from "./GoatLogo";
import UsernameModal from "./UsernameModal";

interface Link { label: string; href: string; current: boolean }
interface Props { nav: Link[]; languages: Array<{ code: string; name: string; href: string; current: boolean }>; t: Record<string, string>; home: string; account: string }
type Panel = "themes" | "languages" | "menu" | null;

/** A theme drawn as the place it is: its own sky, moon and ridge. */
export function ThemeSwatch({ colors }: { colors: readonly string[] }) {
  const [sky, moon, accent, ink] = colors;
  return (
    <svg viewBox="0 0 128 76" aria-hidden="true"><rect width="128" height="76" fill={sky} /><circle className="t-moon" cx="86" cy="38" r="17" fill={moon} /><path d="M0 60 18 44l12 8 20-19 17 21 12-7 18 13 14-9 17 11v14H0Z" fill={moon} opacity=".34" /><path d="M0 68c22-9 38-2 58-6s36-11 70-3v17H0Z" fill={sky} stroke={accent} strokeWidth="1.6" /><path d="M10 13h34M10 21h22" stroke={ink} strokeWidth="4" strokeLinecap="round" /></svg>
  );
}

const Icon = ({ d }: { d: string }) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;

export default function Header({ nav, languages, t, home, account }: Props) {
  const [panel, setPanel] = useState<Panel>(null), [login, setLogin] = useState(false), [failed, setFailed] = useState(""), [naming, setNaming] = useState(false);
  const [user, setUser] = useState<{ name: string | null; picture: string | null } | null>(null), [theme, setTheme] = useState("");
  const bar = useRef<HTMLElement>(null), card = useRef<HTMLDivElement>(null);

  // The bar turns solid once you scroll, and steps aside while you read on.
  useEffect(() => {
    let last = window.scrollY, frame = 0;
    const run = () => { frame = 0; const y = window.scrollY, el = bar.current; if (!el) return; el.classList.toggle("is-solid", y > 30); if (Math.abs(y - last) > 6) { el.classList.toggle("is-away", y > last && y > 320); last = y; } };
    const onScroll = () => { frame ||= requestAnimationFrame(run); }; run();
    window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    refreshTheme(); setTheme(currentTheme());
    const onTheme = (e: Event) => setTheme((e as CustomEvent<string>).detail), onLogin = () => setLogin(true);
    window.addEventListener("themechange", onTheme); window.addEventListener("goat:login", onLogin);
    return () => { window.removeEventListener("themechange", onTheme); window.removeEventListener("goat:login", onLogin); };
  }, []);

  useEffect(() => {
    if (!hasSession()) { setCachedUsername(null); setCachedAvatarUrl(null); return; }
    setUser({ name: getCachedUsername(), picture: getCachedAvatarUrl() });
    let active = true, off = () => undefined as void;
    void getSupabase().then((supabase) => {
      const clear = () => { setUser(null); setNaming(false); setCachedUsername(null); setCachedAvatarUrl(null); };
      const sync = async () => {
        const { data, error } = await supabase.auth.getUser(); if (!active) return;
        if (error || !data.user) { clear(); return; }
        const info = data.user.user_metadata as Record<string, unknown>, text = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null), picture = text(info.avatar_url) ?? text(info.picture);
        const { data: profile } = await supabase.from("profiles").select("username").eq("user_id", data.user.id).maybeSingle(); if (!active) return;
        const name = text(profile?.username) ?? text(info.username);
        setUser({ name, picture }); setCachedUsername(name); setCachedAvatarUrl(picture); setNaming(!name);
      };
      void sync();
      const { data } = supabase.auth.onAuthStateChange((event) => { if (event === "SIGNED_OUT") clear(); else if (event === "SIGNED_IN" || event === "USER_UPDATED") { void sync(); setLogin(false); } });
      off = () => data.subscription.unsubscribe();
    }).catch(() => undefined);
    return () => { active = false; off(); };
  }, []);

  // Close panels with Escape or a click elsewhere.
  useEffect(() => {
    if (!panel && !login) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { e.preventDefault(); setPanel(null); setLogin(false); } };
    const down = (e: PointerEvent) => { if (panel && !bar.current?.contains(e.target as Node)) setPanel(null); };
    document.addEventListener("keydown", key, true); document.addEventListener("pointerdown", down);
    if (panel === "menu") document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key, true); document.removeEventListener("pointerdown", down); document.body.style.overflow = ""; };
  }, [panel, login]);
  useEffect(() => { if (login) card.current?.querySelector<HTMLElement>(".key")?.focus(); }, [login]);

  const toggle = (p: Panel) => setPanel((now) => (now === p ? null : p));
  return (
    <>
      <header ref={bar} className="top" data-keys={panel ? "" : undefined}>
        <div className="top-row">
          <a href={home} className="logo" aria-label={t.homeAria}><GoatLogo /><span aria-hidden="true">{[..."GOATTYPE"].map((c, i) => <b key={i} style={{ "--i": i } as Record<string, number>}>{c}</b>)}</span></a>
          <nav aria-label={t.primaryNav} className={panel === "menu" ? "is-open" : ""}>{nav.map((l) => <a key={l.href} href={l.href} aria-current={l.current ? "page" : undefined}>{l.label}</a>)}</nav>
          <div className="top-tools">
            <button type="button" className="tool" aria-expanded={panel === "themes"} aria-label={t.themesTitle} onClick={() => toggle("themes")}><Icon d="M20 14.500A8.500 8.500 0 1 1 9.500 4 7 7 0 0 0 20 14.500Z" /><span className="tool-label">{t.theme}</span></button>
            <button type="button" className="tool" aria-expanded={panel === "languages"} aria-label={languages.find((l) => l.current)?.name} onClick={() => toggle("languages")}><Icon d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18ZM12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" /><span className="tool-label">{languages.find((l) => l.current)?.code.toUpperCase()}</span></button>
            {user ? <a className="tool" href={account} title={user.name ?? t.signedIn}>{user.picture ? <img src={user.picture} alt="" referrerPolicy="no-referrer" width="26" height="26" /> : <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 4-6 8-6s8 2 8 6" />}<span className="name">{user.name ?? t.signedIn}</span></a>
              : <button type="button" className="tool" aria-label={t.login} onClick={() => setLogin(true)}><Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 4-6 8-6s8 2 8 6" /><span className="tool-label">{t.login}</span></button>}
            <button type="button" className="tool burger" aria-expanded={panel === "menu"} aria-label={panel === "menu" ? t.closeMenu : t.openMenu} onClick={() => toggle("menu")}><Icon d={panel === "menu" ? "M6 6l12 12M18 6 6 18" : "M3 7h18M3 17h18"} /></button>
          </div>
        </div>
        {panel === "themes" && <div className="drop"><div className="themes">{THEMES.map((th) => <button key={th.id} type="button" className="theme" aria-pressed={th.id === theme} onClick={(e) => applyTheme(th.id, { x: e.clientX || window.innerWidth / 2, y: e.clientY || 80 })}><ThemeSwatch colors={th.swatch} />{th.name}</button>)}</div></div>}
        {panel === "languages" && <div className="drop drop-langs">{languages.map((l) => <a key={l.code} href={l.href} hrefLang={l.code} lang={l.code} aria-current={l.current ? "true" : undefined}>{l.name}</a>)}</div>}
      </header>
      {login && (
        <div className="modal" data-modal role="dialog" aria-modal="true" aria-label={t.welcome} onClick={(e) => { if (e.target === e.currentTarget) setLogin(false); }}>
          <div className="modal-card" ref={card}>
            <button type="button" className="tool modal-close" aria-label={t.close} onClick={() => setLogin(false)}><Icon d="M6 6l12 12M18 6 6 18" /></button>
            <h2 className="display">{t.welcome}</h2><p>{t.googleOptional}</p>
            <button type="button" className="key" onClick={() => { setFailed(""); void signInWithGoogle().then((e) => e && setFailed(e)).catch(() => setFailed(t.couldNotSave)); }}>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M22.560 12.250c0-.780-.070-1.530-.200-2.250H12v4.260h5.920c-.260 1.370-1.040 2.530-2.210 3.310v2.770h3.570c2.080-1.920 3.280-4.740 3.280-8.090z" fill="#4285F4" /><path d="M12 23c2.970 0 5.460-.980 7.280-2.660l-3.570-2.770c-.980.660-2.230 1.060-3.710 1.060-2.860 0-5.290-1.930-6.160-4.530H2.180v2.840C3.990 20.530 7.700 23 12 23z" fill="#34A853" /><path d="M5.840 14.090c-.220-.660-.350-1.360-.350-2.090s.130-1.430.350-2.090V7.070H2.180C1.430 8.550 1 10.220 1 12s.430 3.450 1.180 4.930l3.660-2.840z" fill="#FBBC05" /><path d="M12 5.380c1.620 0 3.060.560 4.210 1.640l3.150-3.150C17.450 2.090 14.970 1 12 1 7.700 1 3.990 3.470 2.180 7.070l3.660 2.840c.870-2.600 3.300-4.530 6.160-4.530z" fill="#EA4335" /></svg>{t.continueGoogle}</button>
            {failed && <p role="alert" style={{ marginTop: 14 }}>{failed}</p>}
          </div>
        </div>
      )}
      {naming && <UsernameModal t={t} onSaved={(name) => { setUser((u) => ({ name, picture: u?.picture ?? null })); setCachedUsername(name); setNaming(false); }} />}
    </>
  );
}
