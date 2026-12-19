import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useLanguage } from "./LanguageContext";

export default function Skills() {
  const { lang, resume } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const pauseTimer = useRef<number | null>(null);

  const pauseBriefly = () => {
    setPaused(true);
    if (pauseTimer.current) window.clearTimeout(pauseTimer.current);
    pauseTimer.current = window.setTimeout(() => setPaused(false), 4000);
  };

  const scroll = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = 320; // card (260) + gap (24) approx, with some room
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;

    // If at the end and going forward, loop to start. If at start and going back, loop to end.
    if (dir > 0 && el.scrollLeft >= maxScroll - 10) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (dir < 0 && el.scrollLeft <= 10) {
      el.scrollTo({ left: maxScroll, behavior: "smooth" });
      return;
    }
    el.scrollBy({ left: dir * cardWidth, behavior: "smooth" });
  };

  const handleArrow = (dir: number) => {
    pauseBriefly();
    scroll(dir);
  };

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      scroll(1);
    }, 3000);
    return () => window.clearInterval(id);
  }, [paused, resume.skills.length]);

  return (
    <section id="skills" className="bg-bg">
      <div className="section-block mx-auto max-w-[1200px] px-6 py-[120px]">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-navy">
              <span className="text-primary-text">/</span> {lang === "en" ? "My skills" : "Mis habilidades"}
            </p>
            <h2 className="mt-5 max-w-[620px] text-[36px] font-bold leading-[44px] tracking-tight text-text">
              {lang === "en" ? "My extensive list of skills" : "Mi amplia lista de habilidades"}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              aria-label={lang === "en" ? "Previous skills" : "Habilidades anteriores"}
              onClick={() => handleArrow(-1)}
              className="inline-flex h-[48px] w-[48px] items-center justify-center rounded-full border border-border bg-bg-highlight text-navy transition-colors hover:border-primary hover:text-primary"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="m15 19-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              aria-label={lang === "en" ? "Next skills" : "Siguientes habilidades"}
              onClick={() => handleArrow(1)}
              className="inline-flex h-[48px] w-[48px] items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-primary-hover"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="m9 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <motion.div
          ref={trackRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          className="mt-12 flex gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          {resume.skills.map((skill) => (
            <article
              key={skill.title.en}
              className="min-w-[260px] max-w-[260px] border border-border bg-bg-soft p-7 transition-shadow hover:shadow-sm"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-bg-highlight text-primary">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d={skill.icon} />
                </svg>
              </div>
              <h3 className="mt-6 text-[24px] font-bold leading-[28px] text-navy">{skill.title[lang]}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <li key={item} className="rounded-full bg-bg-section px-3 py-1 text-[14px] text-text-secondary">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
