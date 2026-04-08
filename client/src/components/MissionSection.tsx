/*
 * MissionSection — McDonald Wealth Management
 * Design: Cream background, asymmetric layout with mission statement and values
 * Left: Large italic quote in Playfair Display
 * Right: Mission image with community photo
 */

import { useEffect, useRef } from "react";

const COMMUNITY_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663509573661/RCrYNx95fMHLXfbShrnJeB/community-wealth-46JHQuU8SVCYB8AddgP8BE.webp";

const values = [
  {
    icon: "💜",
    title: "Community First",
    desc: "Every decision we make centers the economic liberation of minority communities.",
  },
  {
    icon: "📚",
    title: "Education as Power",
    desc: "We believe financial literacy is the foundation of lasting generational wealth.",
  },
  {
    icon: "🌱",
    title: "Mindset Shifts",
    desc: "True wealth begins with how you think. We guide the transformation from the inside out.",
  },
  {
    icon: "🏆",
    title: "Legacy Building",
    desc: "Our goal is to help you create wealth that outlives you — for your children and their children.",
  },
];

export default function MissionSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal-item").forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = "1";
                (el as HTMLElement).style.transform = "translateY(0)";
              }, i * 150);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 bg-[oklch(0.97_0.02_85)]" ref={sectionRef}>
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        {/* Section label */}
        <div className="reveal-item flex items-center gap-3 mb-4" style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease" }}>
          <div className="h-px w-10" style={{ background: "oklch(0.72 0.10 355)" }} />
          <span className="text-xs tracking-[0.3em] uppercase font-semibold" style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}>
            Our Mission
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Mission Statement */}
          <div>
            <h2
              className="reveal-item leading-tight mb-8"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "oklch(0.20 0.08 305)",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s ease 0.1s",
              }}
            >
              Changing the{" "}
              <em style={{ color: "oklch(0.28 0.12 305)" }}>Economic Ecosystem</em>{" "}
              of Minority Communities
            </h2>

            {/* Gold rule */}
            <div className="reveal-item h-0.5 w-24 mb-8" style={{ background: "linear-gradient(90deg, oklch(0.78 0.10 75), transparent)", opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease 0.2s" }} />

            <blockquote
              className="reveal-item text-xl italic leading-relaxed mb-8 pl-6 border-l-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "oklch(0.35 0.10 305)",
                borderColor: "oklch(0.72 0.10 355)",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s ease 0.3s",
              }}
            >
              "We don't just manage wealth — we build it from the ground up, 
              one family, one community, one generation at a time."
            </blockquote>

            <p
              className="reveal-item text-base leading-relaxed mb-6"
              style={{
                fontFamily: "'Nunito Sans', sans-serif",
                color: "oklch(0.45 0.06 305)",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s ease 0.4s",
              }}
            >
              McDonald Wealth Management was founded by Sydnie McDonald with a singular 
              vision: to disrupt the cycle of financial exclusion in minority communities. 
              Through education, strategic planning, and access to capital, we empower 
              individuals and families to build the financial foundation their legacy deserves.
            </p>

            <p
              className="reveal-item text-base leading-relaxed"
              style={{
                fontFamily: "'Nunito Sans', sans-serif",
                color: "oklch(0.45 0.06 305)",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s ease 0.5s",
              }}
            >
              Our approach combines financial strategy with mindset coaching — because 
              lasting wealth is built from the inside out. We serve aspiring entrepreneurs, 
              small business owners, and families ready to invest in their transformation.
            </p>
          </div>

          {/* Right: Image + Values */}
          <div className="space-y-8">
            {/* Community Image */}
            <div
              className="reveal-item relative rounded-2xl overflow-hidden shadow-xl"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease 0.2s" }}
            >
              <img
                src={COMMUNITY_IMAGE}
                alt="Financial education workshop in the community"
                className="w-full h-72 object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, oklch(0.28 0.12 305 / 0.4), transparent)" }}
              />
              <div className="absolute bottom-4 left-4 right-4">
                <p
                  className="text-white text-sm font-semibold tracking-wide"
                  style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  Financial Literacy 101 — Community Workshop
                </p>
              </div>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((val, i) => (
                <div
                  key={val.title}
                  className="reveal-item p-4 rounded-xl border hover:shadow-md transition-shadow duration-300"
                  style={{
                    background: "white",
                    borderColor: "oklch(0.88 0.03 85)",
                    opacity: 0,
                    transform: "translateY(20px)",
                    transition: `all 0.7s ease ${0.3 + i * 0.1}s`,
                  }}
                >
                  <span className="text-2xl mb-2 block">{val.icon}</span>
                  <h3
                    className="font-bold text-sm mb-1"
                    style={{ color: "oklch(0.28 0.12 305)", fontFamily: "'Playfair Display', serif" }}
                  >
                    {val.title}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "oklch(0.50 0.06 305)", fontFamily: "'Nunito Sans', sans-serif" }}
                  >
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
