import { useLanguage } from "./LanguageContext";

export default function Footer() {
  const { lang, setLang, resume, contactHref } = useLanguage();

  const links = [
    { label: lang === "en" ? "Home" : "Inicio", href: "#" },
    { label: lang === "en" ? "About" : "Sobre mí", href: "#about" },
    { label: lang === "en" ? "Experience" : "Experiencia", href: "#experience" },
    { label: lang === "en" ? "Skills" : "Habilidades", href: "#skills" },
    { label: lang === "en" ? "Education" : "Educación", href: "#education" },
  ];

  return (
    <footer className="w-full border-t border-border bg-bg-soft">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 py-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[24px] font-bold leading-none text-primary">&lt;/&gt;</span>
          <span className="truncate text-[20px] font-semibold tracking-tight text-navy">
            {resume.name}
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[16px] text-text transition-colors hover:text-primary-text"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 border-l border-border pl-6">
          <button
            type="button"
            onClick={() => setLang("en")}
            aria-pressed={lang === "en"}
            className={`text-[14px] font-semibold transition-colors ${
              lang === "en" ? "text-primary-text" : "text-text-secondary hover:text-primary-text"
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
              lang === "es" ? "text-primary-text" : "text-text-secondary hover:text-primary-text"
            }`}
          >
            ES
          </button>
        </div>
      </div>
    </footer>
  );
}
