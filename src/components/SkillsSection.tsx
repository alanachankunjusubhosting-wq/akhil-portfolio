import { motion } from "framer-motion";
import { Cpu, Code2, Wrench } from "lucide-react";
import type { ComponentType } from "react";
import { usePortfolio } from "../hooks/usePortfolio";

const CATEGORY_ICONS: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  Electronics: Cpu,
  Programming: Code2,
  Tools: Wrench,
};

export default function SkillsSection() {
  const { skills } = usePortfolio();

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/40">
              Skills
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight hero-heading no-break">
              Tools & Capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/50">
            A blend of hardware, embedded, and software fundamentals — built through
            steady practice and hands-on prototyping.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {skills.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.category] ?? Cpu;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative surface p-7 transition-all hover:-translate-y-1 hover:border-white/20"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-px left-6 right-6 h-px bg-accent-gradient opacity-0 transition-opacity group-hover:opacity-100"
                />
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-bg/60">
                  <Icon size={20} className="text-white/80" />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">
                  {group.category}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-bg/60 px-3 py-1.5 text-xs text-white/75 transition-colors hover:border-white/20 hover:text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
