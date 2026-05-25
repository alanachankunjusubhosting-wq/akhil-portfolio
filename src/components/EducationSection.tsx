import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";
import { usePortfolio } from "../hooks/usePortfolio";

export default function EducationSection() {
  const { education } = usePortfolio();

  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">
            Education
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight hero-heading no-break">
            Academic Journey
          </h2>
        </motion.div>

        <div className="relative mt-14">
          <div
            aria-hidden
            className="absolute left-3 sm:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-border to-transparent"
          />
          <ul className="space-y-10">
            {education.map((edu, i) => {
              const left = i % 2 === 0;
              return (
                <motion.li
                  key={`${edu.degree}-${i}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12"
                >
                  <div
                    aria-hidden
                    className="absolute left-3 sm:left-1/2 top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-accent-gradient ring-4 ring-bg"
                  />
                  <div
                    className={`pl-10 sm:pl-0 ${
                      left ? "" : "sm:col-start-2"
                    } ${left ? "sm:text-right sm:pr-12" : "sm:text-left sm:pl-12"}`}
                  >
                    <div className="surface p-6">
                      <div
                        className={`flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/40 ${
                          left ? "sm:justify-end" : ""
                        }`}
                      >
                        {i === 0 ? (
                          <GraduationCap size={14} className="text-fuchsia-400" />
                        ) : (
                          <BookOpen size={14} className="text-violet-400" />
                        )}
                        {edu.status}
                      </div>
                      <h3 className="mt-3 text-lg sm:text-xl font-semibold text-white no-break">
                        {edu.degree}
                      </h3>
                      {edu.institution && (
                        <p className="mt-1 text-sm text-white/70 no-break">
                          {edu.institution}
                        </p>
                      )}
                      {edu.period && (
                        <p className="mt-2 text-xs text-white/40">
                          {edu.period}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
