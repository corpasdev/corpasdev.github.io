import { motion } from "motion/react";
import { useLanguage } from "./LanguageContext";

export default function Education() {
  const { lang, resume } = useLanguage();

  return (
    <section id="education" className="bg-bg">
      <div className="section-block mx-auto max-w-[1200px] px-6 py-[120px]">
        <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-navy">
          <span className="text-primary">/</span> {lang === "en" ? "Education" : "Educación"}
        </p>
        <h2 className="mt-5 text-[36px] font-bold leading-[44px] tracking-tight text-text">
          {lang === "en" ? "Education & certifications" : "Educación y certificaciones"}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 text-[14px] font-bold uppercase tracking-[0.08em] text-primary">
              {lang === "en" ? "Education" : "Educación"}
            </h3>
            <div className="space-y-6">
              {resume.education.map((item) => (
                <motion.article
                  key={item.title.en}
                  className="border-l-2 border-border pl-6"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h4 className="text-[20px] font-bold leading-[24px] text-navy">{item.title[lang]}</h4>
                    <span className="text-[14px] font-semibold text-primary">{item.period}</span>
                  </div>
                  <p className="mt-1 text-[14px] text-text-secondary">{item.place}</p>
                  {item.extra ? (
                    <p className="mt-1 text-[14px] text-text-secondary">{item.extra[lang]}</p>
                  ) : null}
                </motion.article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-[14px] font-bold uppercase tracking-[0.08em] text-primary">
              {lang === "en" ? "Certifications" : "Certificaciones"}
            </h3>
            <div className="space-y-6">
              {resume.certifications.map((cert) => (
                <motion.article
                  key={cert.issuer}
                  className="border border-border bg-bg-section p-6"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
                >
                  <h4 className="text-[20px] font-bold leading-[24px] text-navy">{cert.title[lang]}</h4>
                  <p className="mt-1 text-[14px] font-medium text-text-secondary">{cert.issuer}</p>
                  <p className="mt-2 text-[16px] leading-[26px] text-text-secondary">{cert.detail[lang]}</p>
                </motion.article>
              ))}
              <p className="text-[16px] leading-[26px] text-text-secondary">
                {lang === "en" ? "Recommended by" : "Recomendado por"}: Dr. Amauris Gómez · Tel: 321 447 4324
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
