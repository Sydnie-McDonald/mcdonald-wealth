/*
 * StatsSection — McDonald Wealth Management
 * Design: Full-bleed mission background image with overlay
 * Large cream numbers on plum/image background
 * Powerful impact statistics
 */

const MISSION_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663509573661/RCrYNx95fMHLXfbShrnJeB/mission-bg-FDc7LNmMzoCihuczR5RWTn.webp";

const stats = [
  {
    value: "3",
    suffix: " Bureaus",
    label: "Every Credit Audit",
    desc: "Equifax, Experian and TransUnion, line by line",
  },
  {
    value: "8",
    suffix: "+ Carriers",
    label: "Life Insurance Options",
    desc: "Independent agent, licensed in AL & TN",
  },
  {
    value: "100",
    suffix: "%",
    label: "Mailed & Tracked",
    desc: "Every dispute round goes out with tracking and a report back to you",
  },
  {
    value: "1",
    suffix: ":1",
    label: "Financial Solutions Program",
    desc: "Credit, funding and protection in one plan",
  },
];

export default function StatsSection() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${MISSION_BG})` }}
      />
      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "oklch(0.18 0.10 305 / 0.88)" }}
      />

      <div className="relative container mx-auto px-4 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10" style={{ background: "oklch(0.78 0.10 75)" }} />
            <span
              className="text-xs tracking-[0.3em] uppercase font-semibold"
              style={{ color: "oklch(0.78 0.10 75)", fontFamily: "'Nunito Sans', sans-serif" }}
            >
              Our Standard
            </span>
            <div className="h-px w-10" style={{ background: "oklch(0.78 0.10 75)" }} />
          </div>
          <h2
            className="mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              color: "oklch(0.97 0.02 85)",
            }}
          >
            Real Work for Real Families
          </h2>
          <p
            className="max-w-xl mx-auto text-base"
            style={{ color: "oklch(0.80 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
          >
            No hacks and no promises we can't keep. Here is how we work.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center group"
            >
              {/* Large number */}
              <div className="mb-3">
                <span
                  className="font-bold leading-none"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    color: "oklch(0.78 0.10 75)",
                  }}
                >
                  {stat.value}
                </span>
                <span
                  className="font-bold"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)",
                    color: "oklch(0.72 0.10 355)",
                  }}
                >
                  {stat.suffix}
                </span>
              </div>
              {/* Gold rule */}
              <div
                className="h-0.5 w-12 mx-auto mb-3"
                style={{ background: "linear-gradient(90deg, transparent, oklch(0.78 0.10 75), transparent)" }}
              />
              <p
                className="font-bold text-sm mb-1"
                style={{ color: "oklch(0.97 0.02 85)", fontFamily: "'Playfair Display', serif" }}
              >
                {stat.label}
              </p>
              <p
                className="text-xs"
                style={{ color: "oklch(0.65 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
              >
                {stat.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Mission Statement Banner */}
        <div
          className="mt-16 rounded-2xl p-8 text-center"
          style={{
            background: "oklch(0.97 0.02 85 / 0.06)",
            border: "1px solid oklch(0.78 0.10 75 / 0.3)",
          }}
        >
          <p
            className="text-xl italic leading-relaxed max-w-3xl mx-auto"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "oklch(0.92 0.02 85)",
            }}
          >
            "In 2025 the typical white household held more than nine times the wealth of the typical Black household. We exist to change that, one family at a time."
          </p>
          <p
            className="mt-4 text-sm tracking-wider uppercase"
            style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
          >
            — Sydnie McDonald, Founder · Source: Federal Reserve Survey of Consumer Finances, via Pew Research Center
          </p>
        </div>
      </div>
    </section>
  );
}
