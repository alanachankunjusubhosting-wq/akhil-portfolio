import { usePortfolio } from "../hooks/usePortfolio";

function Row({
  items,
  direction = "left",
}: {
  items: string[];
  direction?: "left" | "right";
}) {
  const doubled = [...items, ...items];
  return (
    <div className="group relative overflow-hidden py-6">
      <div
        className={`flex w-max gap-12 whitespace-nowrap ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        } group-hover:[animation-play-state:paused] motion-reduce:animate-none`}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white/10 transition-colors hover:text-white/80"
          >
            {item}
            <span
              aria-hidden
              className="ml-12 inline-block h-2 w-2 translate-y-[-0.3em] rounded-full bg-accent-gradient align-middle"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function SkillsMarqueeSection() {
  const { marquee } = usePortfolio();
  const half = Math.ceil(marquee.length / 2);
  const row1 = marquee.slice(0, half);
  const row2 = marquee.slice(half);

  return (
    <section
      aria-label="Technologies"
      className="relative border-y border-border bg-card/30 py-12 sm:py-20"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent z-10" />
      <Row items={row1} direction="left" />
      <Row items={row2.length ? row2 : row1} direction="right" />
    </section>
  );
}
