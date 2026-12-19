import { useLanguage } from "./LanguageContext";

const logos = [
  {
    name: "CooWeb",
    icon: (
      <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="9" cy="9" r="4.5" />
        <circle cx="15" cy="15" r="4.5" />
      </svg>
    ),
  },
  {
    name: "Uniautónoma",
    icon: (
      <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 7h6v10H4zM14 7h6v10h-6zM10 7l4 5-4 5" />
      </svg>
    ),
  },
  {
    name: "SLK Custom",
    icon: (
      <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2l1.8 4.8L18.5 8l-3.8 3.7.9 5.3L12 14.5 8.4 17l.9-5.3L5.5 8l4.7-1.2L12 2z" />
      </svg>
    ),
  },
  {
    name: "Applipage",
    icon: (
      <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 18h16M6 18V9l4 3 2-6 2 6 4-3v9" />
      </svg>
    ),
  },
];

export default function WorkedOn() {
  const { lang } = useLanguage();

  return (
    <section className="bg-bg-section">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-6 py-14 md:flex-row md:items-center">
        <p className="shrink-0 text-[14px] font-bold uppercase tracking-[0.08em] text-navy">
          {lang === "en" ? "Previously worked on" : "Hemos trabajado juntos"}
        </p>
        <div className="flex w-full flex-wrap items-center justify-between gap-8 md:max-w-[760px]">
          {logos.map((logo) => (
            <div key={logo.name} className="flex items-center gap-2 text-navy">
              <span className="text-navy">{logo.icon}</span>
              <span className="text-[17px] font-semibold tracking-tight text-navy">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
