import { motion } from "motion/react";
import { useLanguage } from "./LanguageContext";

export default function About() {
  const { lang, resume, contactHref } = useLanguage();
  const p = resume.profile[lang];

  return (
    <section id="about" className="bg-bg">
      <div className="section-block mx-auto max-w-[1200px] px-6 py-[120px]">
        <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-navy">
          <span className="text-primary-text">/</span> {lang === "en" ? "About me" : "Sobre mí"}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <motion.div
            className="md:col-span-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <h2 className="max-w-[520px] text-[36px] font-bold leading-[44px] tracking-tight text-text">
              {lang === "en" ? "I've been developing" : "He desarrollado software"}
              <br />
              {lang === "en" ? "software since 2010" : "desde 2010"}
            </h2>
            <p className="mt-6 max-w-[480px] text-[16px] leading-[26px] text-text-secondary">
              {p.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-text-secondary">
              <a href={contactHref.email} className="text-navy underline decoration-primary underline-offset-4 hover:text-primary-text">
                {resume.contact.email}
              </a>
              <a href={contactHref.phone} className="text-navy underline decoration-primary underline-offset-4 hover:text-primary-text">
                {resume.contact.phone}
              </a>
              <span>{resume.contact.location}</span>
            </div>
            <a
              href="#experience"
              className="mt-8 inline-flex items-center gap-2 border-b border-primary pb-1 text-[16px] font-semibold text-navy transition-colors hover:text-primary-text"
            >
              {lang === "en" ? "More about my experience" : "Más sobre mi experiencia"} <span aria-hidden="true">→</span>
            </a>
          </motion.div>

          <motion.div
            className="md:col-span-6 md:pl-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
          >
            <div className="stats-row flex items-start gap-12">
              <div className="flex items-start gap-3">
                <span className="stats-number text-[52px] font-bold leading-none text-primary-text">3+</span>
                <span className="pt-1 text-[14px] font-bold leading-[18px] text-navy">
                  {lang === "en" ? "Years of" : "Más de 3 años de"}
                  <br />
                  {lang === "en" ? "experience" : "experiencia"}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="stats-number text-[52px] font-bold leading-none text-primary-text">7</span>
                <span className="pt-1 text-[14px] font-bold leading-[18px] text-navy">
                  {lang === "en" ? "Successful" : "Proyectos"}
                  <br />
                  {lang === "en" ? "projects" : "exitosos"}
                </span>
              </div>
            </div>

            <p className="mt-8 max-w-[480px] text-[16px] leading-[26px] text-text-secondary">
              {p.extra}
            </p>
            <p className="mt-4 max-w-[480px] text-[16px] leading-[26px] text-text-secondary">
              {p.data}
            </p>
          </motion.div>
        </div>

        <div className="mt-20 border-t border-border" />
      </div>
    </section>
  );
}
