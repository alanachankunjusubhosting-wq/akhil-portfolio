import { motion } from "framer-motion";
import { ArrowDown, Cpu, Sparkles } from "lucide-react";
import { usePortfolio } from "../hooks/usePortfolio";
import SocialLinks from "./SocialLinks";

export default function HeroSection() {
  const { profile } = usePortfolio();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20"
      aria-label="Hero"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs sm:text-sm tracking-wider text-white/70"
          >
            <Sparkles size={14} className="text-fuchsia-400" />
            <span className="uppercase">{profile.specialization}</span>
          </motion.div>

          <h1 className="hero-heading mt-6 font-display font-extrabold leading-[0.95] tracking-tight text-[2.75rem] sm:text-7xl lg:text-[6.5rem] xl:text-[7.25rem]">
            {profile.heroHeading}
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg text-white/70">
            {profile.role}
          </p>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-white/50">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
            <SocialLinks className="ml-2" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="absolute inset-0 rounded-[2rem] bg-accent-gradient opacity-30 blur-3xl" />
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-full w-full overflow-hidden rounded-[2rem] border border-border bg-card"
            >
              {profile.portrait ? (
                <img
                  src={profile.portrait}
                  alt={`${profile.name} portrait`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#171717] to-[#0c0c0c] p-8 text-center">
                  <div className="grid h-28 w-28 place-items-center rounded-full bg-accent-gradient text-3xl font-bold text-white">
                    {profile.shortName?.[0] ?? "A"}
                  </div>
                  <p className="text-xl font-semibold text-white">
                    {profile.name}
                  </p>
                  <p className="text-sm text-white/50">{profile.location}</p>
                  <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-white/60">
                    <Cpu size={14} className="text-violet-400" />
                    Embedded · IoT · Software
                  </div>
                </div>
              )}
            </motion.div>
            <div className="absolute -bottom-4 -right-4 hidden sm:flex items-center gap-2 rounded-2xl border border-border bg-card/90 px-4 py-3 backdrop-blur">
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-white/70">
                Open to collaborations
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 inline-flex flex-col items-center gap-1 text-xs uppercase tracking-[0.3em] text-white/40 hover:text-white"
      >
        Scroll
        <ArrowDown size={14} />
      </motion.a>
    </section>
  );
}
