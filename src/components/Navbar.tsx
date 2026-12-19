import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";

export default function Navbar() {
  const { lang, setLang, resume } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const links = [
    { label: lang === "en" ? "Home" : "Inicio", href: "#" },
    { label: lang === "en" ? "About" : "Sobre mí", href: "#about" },
    { label: lang === "en" ? "Experience" : "Experiencia", href: "#experience" },
    { label: lang === "en" ? "Skills" : "Habilidades", href: "#skills" },
    { label: lang === "en" ? "Education" : "Educación", href: "#education" },
  ];

  const languageSelector = (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`text-[14px] font-semibold transition-colors ${
          lang === "en" ? "text-primary" : "text-text-secondary hover:text-primary"
        }`}
      >
        EN
      </button>
      <span className="text-text-secondary">/</span>
      <button
        type="button"
        onClick={() => setLang("es")}
        aria-pressed={lang === "es"}
        className={`text-[14px] font-semibold transition-colors ${
          lang === "es" ? "text-primary" : "text-text-secondary hover:text-primary"
        }`}
      >
        ES
      </button>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-bg-soft/95 backdrop-blur">
        <nav className="mx-auto grid h-20 max-w-[1200px] grid-cols-[1fr_auto] items-center px-6 lg:grid-cols-[1fr_auto_1fr]">
          <a href="#" className="flex items-center gap-2">
            <span className="text-[24px] font-bold leading-none text-primary">&lt;/&gt;</span>
            {/* Mobile: only "Brandon Corpas". Desktop: full name. */}
            <span className="whitespace-nowrap text-[20px] font-semibold tracking-tight text-navy sm:text-[24px] lg:hidden">
              Brandon Corpas
            </span>
            <span className="hidden whitespace-nowrap text-[24px] font-semibold tracking-tight text-navy lg:inline">
              {resume.name}
            </span>
          </a>

          {/* Centered menu on full screen */}
          <div className="hidden items-center justify-center gap-8 lg:flex">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-1 py-2 text-[16px] text-text transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Language selector on the right (full screen) */}
          <div className="hidden justify-end border-l border-border pl-6 lg:flex">{languageSelector}</div>

          {/* Hamburger button (mobile / tablet) */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-navy transition-colors hover:border-primary hover:text-primary lg:hidden"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Full-screen menu (mobile / tablet) */}
      {menuOpen ? (
        <div className="fixed inset-0 z-[60] flex flex-col bg-bg-soft lg:hidden">
          <div className="flex h-20 shrink-0 items-center justify-between border-b border-border px-6">
            <span className="flex items-center gap-2">
              <span className="text-[24px] font-bold leading-none text-primary">&lt;/&gt;</span>
              <span className="whitespace-nowrap text-[20px] font-semibold tracking-tight text-navy sm:text-[24px]">
                Brandon Corpas
              </span>
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Cerrar menú"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-navy transition-colors hover:border-primary hover:text-primary"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-1 flex-col items-center justify-center gap-2 px-6 py-4">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="w-full max-w-[320px] border-b border-border py-4 text-center text-[24px] font-semibold tracking-tight text-navy transition-colors hover:text-primary last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 justify-center border-t border-border py-8">
            {languageSelector}
          </div>
        </div>
      ) : null}
    </>
  );
}
