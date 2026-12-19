import { motion } from "motion/react";
import { useLanguage } from "./LanguageContext";

export default function Experience() {
  const { lang, resume } = useLanguage();

  return (
    <section id="experience" className="bg-bg-section">
      <div className="section-block mx-auto max-w-[1200px] px-6 py-[120px]">
        <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-navy">
          <span className="text-primary-text">/</span> {lang === "en" ? "Experience" : "Experiencia"}
        </p>
        <h2 className="mt-5 max-w-[620px] text-[36px] font-bold leading-[44px] tracking-tight text-text">
          {lang === "en" ? "Work experience" : "Experiencia laboral"}
        </h2>

        <div className="mt-12 space-y-8">
          {resume.experience.map((job, index) => (
            <motion.article
              key={`${job.company}-${job.role}`}
              className="border border-border bg-bg-soft p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-[24px] font-bold leading-[28px] text-navy">{job.role}</h3>
                <span className="text-[14px] font-semibold text-primary-text">{job.period}</span>
              </div>
              <p className="mt-1 text-[16px] font-medium text-text-secondary">
                {job.company}
                {job.duration ? ` · ${job.duration}` : ""}
              </p>
              <div className="mt-5 space-y-3">
                {job.description[lang].map((paragraph) => (
                  <p key={paragraph} className="text-[16px] leading-[26px] text-text-secondary">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
