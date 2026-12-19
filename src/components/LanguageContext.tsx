import { createContext, useContext, useState, type ReactNode } from "react";
import { resume } from "../data/resume";

export type Lang = "en" | "es";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  resume: typeof resume;
  contactHref: {
    email: string;
    phone: string;
    linkedin: string;
    portfolio: string;
  };
};

const contactHref = {
  email: "mailto:corpasdev@gmail.com",
  phone: "tel:+573008924331",
  linkedin: "https://linkedin.com/in/brandoncorpas",
  portfolio: "https://corpasdev.github.io",
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LanguageContext.Provider value={{ lang, setLang, resume, contactHref }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
