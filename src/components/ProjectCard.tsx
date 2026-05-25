import { motion } from "framer-motion";
import { Cpu, Calendar, UserCircle2, ArrowUpRight } from "lucide-react";
import type { Project } from "../types/portfolio";

interface Props {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: Props) {
  const stickyTop = 96 + index * 24;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="sticky"
      style={{ top: `${stickyTop}px` }}
    >
      <div className="surface overflow-hidden">
        <div className="relative grid grid-cols-1 lg:grid-cols-12">
          <div className="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[28rem] overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#0e0e0e]">
            {project.gallery.length > 0 ? (
              <Gallery images={project.gallery} alt={project.title} />
            ) : (
              <Placeholder title={project.title} />
            )}
            {project.highlight && (
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-gradient" />
                Featured
              </div>
            )}
          </div>

          <div className="relative lg:col-span-5 p-7 sm:p-10 flex flex-col">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/40">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={12} /> {project.year}
              </span>
              <span className="h-3 w-px bg-border" />
              <span className="inline-flex items-center gap-1.5">
                <UserCircle2 size={12} /> {project.role}
              </span>
            </div>

            <h3 className="mt-5 font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight hero-heading no-break">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-white/60 no-break">
              {project.subtitle}
            </p>

            <p className="mt-6 text-sm sm:text-base leading-relaxed text-white/75 no-break">
              {project.description}
            </p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <li
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/60 px-3 py-1.5 text-xs text-white/75"
                >
                  <Cpu size={12} className="text-fuchsia-400" />
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-white/40">
                View case study <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.25),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(249,115,22,0.2),transparent_55%)]" />
      <div className="relative z-10 text-center">
        <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-2xl bg-accent-gradient text-white">
          <Cpu size={32} />
        </div>
        <p className="font-display text-2xl sm:text-3xl font-bold hero-heading">
          {title}
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/40">
          Hardware × Software
        </p>
      </div>
    </div>
  );
}

function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [main, ...rest] = images;
  return (
    <div className="absolute inset-0 grid grid-cols-3 gap-1 p-1">
      <div className="col-span-3 row-span-1 overflow-hidden rounded-md">
        <img src={main} alt={alt} className="h-full w-full object-cover" />
      </div>
      {rest.slice(0, 3).map((src, i) => (
        <div key={src + i} className="overflow-hidden rounded-md">
          <img
            src={src}
            alt={`${alt} ${i + 2}`}
            className="h-full w-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}
