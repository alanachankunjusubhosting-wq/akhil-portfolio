import { motion } from "framer-motion";
import { MapPin, GraduationCap, Cpu } from "lucide-react";
import { usePortfolio } from "../hooks/usePortfolio";

export default function AboutSection() {
  const { profile, education } = usePortfolio();
  const primaryEdu = education[0];

  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">
            About
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight no-break hero-heading">
            Engineer in the making.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <p className="text-lg sm:text-xl leading-relaxed text-white/75 no-break">
            {profile.bio}
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <InfoCard
              icon={<Cpu size={18} className="text-violet-400" />}
              label="Specialization"
              value={profile.specialization}
            />
            <InfoCard
              icon={<GraduationCap size={18} className="text-fuchsia-400" />}
              label="Education"
              value={primaryEdu?.degree ?? ""}
            />
            <InfoCard
              icon={<MapPin size={18} className="text-orange-400" />}
              label="Location"
              value={profile.location}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="surface p-5 transition-all hover:-translate-y-0.5 hover:border-white/20">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/40">
        {icon}
        {label}
      </div>
      <p className="mt-3 text-sm text-white/80 no-break">{value}</p>
    </div>
  );
}
