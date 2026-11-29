import { useState, type ReactNode } from "react";
import "@/pages/academic.css";

type Props = { navigation: ReactNode; label: string; children: ReactNode };

export default function AcademicSite({ navigation, label, children }: Props) {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    try { return window.localStorage.getItem("profile-theme") === "dark"; }
    catch { return false; }
  });
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    try { window.localStorage.setItem("profile-theme", next ? "dark" : "light"); }
    catch { /* The current page still works when browser storage is unavailable. */ }
  }
  return <div className={dark ? "academic-profile dark" : "academic-profile"} id="home">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="academic-header">
      <nav aria-label={label}>
        <div className="masthead-links">{navigation}</div>
        <button type="button" className="theme-toggle" aria-label="Toggle theme" title="Toggle theme" aria-pressed={dark} onClick={toggleTheme}>
          <span aria-hidden="true" />
        </button>
      </nav>
    </header>
    {children}
  </div>;
}
