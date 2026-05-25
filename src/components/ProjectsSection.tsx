import { motion } from "framer-motion";
import { usePortfolio } from "../hooks/usePortfolio";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  const { projects } = usePortfolio();
  const sorted = [...projects].sort(
    (a, b) => Number(b.highlight) - Number(a.highlight)
  );

  return (
    <section id="projects" className="relative py-24 sm:py-32">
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
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight hero-heading no-break">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/50">
            A close look at projects where hardware meets software — built for real
            problems, with an emphasis on safety and reliability.
          </p>
        </motion.div>

        <div className="relative mt-14 space-y-10">
          {sorted.map((project, i) => (
            <ProjectCard
              key={`${project.title}-${i}`}
              project={project}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
