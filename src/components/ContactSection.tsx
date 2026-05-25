import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Mail, Phone, MapPin, Send } from "lucide-react";
import { usePortfolio } from "../hooks/usePortfolio";
import SocialLinks from "./SocialLinks";

export default function ContactSection() {
  const { profile, contact } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">
            Contact
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight hero-heading no-break">
            Let's build something.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/60">
            Open to internships, collaborations, and project discussions in IoT,
            embedded systems, and software development.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-14 mx-auto max-w-3xl"
        >
          <div className="surface relative overflow-hidden p-7 sm:p-10">
            <div
              aria-hidden
              className="absolute -top-px left-10 right-10 h-px bg-accent-gradient"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field
                icon={<Mail size={16} className="text-fuchsia-400" />}
                label="Email"
                value={contact.email}
                action={
                  <button
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/60 px-3 py-1.5 text-xs text-white/70 transition-colors hover:text-white hover:border-white/20"
                  >
                    {copied ? (
                      <>
                        <Check size={12} /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} /> Copy
                      </>
                    )}
                  </button>
                }
              />
              <Field
                icon={<Phone size={16} className="text-violet-400" />}
                label="Phone"
                value={contact.phone}
              />
              <Field
                icon={<MapPin size={16} className="text-orange-400" />}
                label="Location"
                value={profile.location}
              />
              <Field
                icon={<Send size={16} className="text-emerald-400" />}
                label="Availability"
                value="Open to opportunities"
              />
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-5 border-t border-border pt-7">
              <SocialLinks />
              <a
                href={`mailto:${contact.email}`}
                className="btn btn-primary"
              >
                <Mail size={16} /> Send a message
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  icon,
  label,
  value,
  action,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-bg/40 p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/40">
          {icon}
          {label}
        </div>
        {action}
      </div>
      <p className="mt-3 text-base text-white/85 no-break break-all">{value}</p>
    </div>
  );
}
