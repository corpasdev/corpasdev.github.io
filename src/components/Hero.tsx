import { motion } from "motion/react";
import { useLanguage } from "./LanguageContext";

const socials = [
  { name: "LinkedIn", href: "https://linkedin.com/in/brandoncorpas", icon: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
  { name: "GitHub", href: "https://corpasdev.github.io", icon: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" },
];

function SocialIcon({ name, href, icon }: { name: string; href: string; icon: string }) {
  return (
    <a
      href={href}
      aria-label={name}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="text-navy transition-colors hover:text-primary-text"
    >
      <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
      </svg>
    </a>
  );
}

export default function Hero() {
  const { lang, resume, contactHref } = useLanguage();
  const p = resume.profile[lang];

  return (
    <section className="relative overflow-hidden bg-bg-soft">
      <motion.div
        className="hero-media absolute inset-x-0 bottom-0 z-0 mx-auto hidden h-[640px] max-w-[560px] justify-center px-6 md:flex md:h-[710px] md:max-w-[700px]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
      >
        <img
          src="/brandon-hero-final.png"
          alt={`${resume.name} - ${resume.role[lang]}`}
          className="h-full w-full object-contain object-bottom"
        />
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-end gap-8 px-6 pt-10 md:min-h-[710px] md:grid-cols-12 md:pt-0">
        <motion.div
          className="relative z-10 pb-10 md:col-span-5 md:self-start md:pb-0 md:pt-[150px]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="mb-6 h-[6px] w-[100px] bg-primary" />
          <h1 className="hero-title max-w-[520px] text-[48px] font-bold leading-[56px] tracking-tight text-text">
            {lang === "en" ? "I'm Brandon, a" : "Soy Brandon,"}
            <br />
            {resume.role[lang]}
          </h1>
          <p className="mt-6 max-w-[420px] text-[16px] leading-[26px] text-text-secondary">
            {p.summary}
          </p>
          {/* Mobile: photo below summary, blue button layered on top of the photo */}
          <div className="hero-media-mobile relative mt-2 flex justify-center overflow-hidden md:hidden">
            <img
              src="/brandon-hero-final.png"
              alt={`${resume.name} - ${resume.role[lang]}`}
              className="-mt-24 h-[420px] w-full max-w-[360px] object-contain object-bottom"
            />
            <a
              href="#about"
              aria-label={lang === "en" ? "Scroll to about section" : "Ir a la sección sobre mí"}
              className="absolute bottom-6 left-1/2 z-10 inline-flex h-[84px] w-[84px] -translate-x-1/2 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-colors hover:bg-primary-hover"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
              </svg>
            </a>
          </div>

          {/* Desktop button (mobile uses the layered one above) */}
          <a
            href="#about"
            aria-label={lang === "en" ? "Scroll to about section" : "Ir a la sección sobre mí"}
            className="mt-10 hidden h-[84px] w-[84px] items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-primary-hover md:inline-flex"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
            </svg>
          </a>
        </motion.div>

        <div className="hidden md:col-span-4 md:block md:min-h-[710px]" aria-hidden="true" />

        <motion.aside
          className="relative z-10 pb-12 md:col-span-3 md:self-start md:pb-0 md:pt-[110px]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        >
          <div className="space-y-10">
            <div>
              <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-navy">
                {lang === "en" ? "About me" : "Sobre mí"}
              </p>
              <p className="mt-3 text-[16px] leading-[26px] text-text-secondary">
                {p.frontend}
              </p>
              <a href="#about" className="mt-5 inline-block border-b border-navy pb-1 text-[14px] font-semibold uppercase tracking-[0.06em] text-navy transition-colors hover:text-primary-text">
                {lang === "en" ? "Learn more" : "Saber más"} <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="border-t border-border pt-8">
              <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-navy">
                {lang === "en" ? "My work" : "Mi trabajo"}
              </p>
              <p className="mt-3 text-[16px] leading-[26px] text-text-secondary">
                {p.backend}
              </p>
              <a
                href="/Brandon-Corpas-Gomez-CV.pdf"
                download
                className="mt-5 inline-block border-b border-navy pb-1 text-[14px] font-semibold uppercase tracking-[0.06em] text-navy transition-colors hover:text-primary-text"
              >
                {lang === "en" ? "Download CV" : "Descargar CV"} <span aria-hidden="true">↓</span>
              </a>
            </div>

            <div className="border-t border-border pt-8">
              <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-navy">
                {lang === "en" ? "Follow me" : "Sígueme"}
              </p>
              <div className="mt-4 flex items-center gap-4">
                {socials.map((s) => (
                  <SocialIcon key={s.name} {...s} />
                ))}
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
