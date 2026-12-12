/*
 * HeroSection — McDonald Wealth Management
 * Design: Full-bleed dark purple background, asymmetric split layout
 * Left: Large Playfair Display headline + CTA buttons
 * Right: Hero portrait image with decorative gold frame
 * Animated text reveal on load
 */

import { useEffect, useRef } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663509573661/RCrYNx95fMHLXfbShrnJeB/BlueSuitHeadshotAI_30db3838.JPG";

export default function HeroSection() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (textRef.current) {
        textRef.current.style.opacity = "1";
        textRef.current.style.transform = "translateY(0)";
      }
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const scrollToServices = () => {
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    window.open("https://audit.mcdonaldwealth.org", "_blank");
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[oklch(0.18_0.10_305)] overflow-hidden flex items-center"
    >
      {/* Background texture overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, oklch(0.72 0.10 355 / 0.3) 0%, transparent 50%), 
                           radial-gradient(circle at 80% 20%, oklch(0.78 0.10 75 / 0.2) 0%, transparent 40%)`,
        }}
      />

      {/* Decorative gold lines */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div
          className="absolute top-1/4 left-0 w-64 h-px opacity-30"
          style={{ background: "linear-gradient(90deg, transparent, oklch(0.78 0.10 75), transparent)" }}
        />
        <div
          className="absolute bottom-1/3 right-0 w-48 h-px opacity-20"
          style={{ background: "linear-gradient(90deg, transparent, oklch(0.78 0.10 75), transparent)" }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 max-w-7xl pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <div
            ref={textRef}
            className="order-2 lg:order-1"
            style={{
              opacity: 0,
              transform: "translateY(40px)",
              transition: "opacity 0.9s ease, transform 0.9s ease",
            }}
          >
            {/* Eyebrow label */}
            <div className="flex items-center gap-3 mb-6">
              <div
                className="h-px w-12"
                style={{ background: "oklch(0.72 0.10 355)" }}
              />
              <span
                className="text-[oklch(0.72_0.10_355)] text-xs tracking-[0.3em] uppercase font-semibold"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                Black Woman Owned · Financial Services
              </span>
            </div>

            {/* Main Headline */}
            <h1
              className="text-[oklch(0.97_0.02_85)] leading-[1.1] mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
                fontWeight: 700,
              }}
            >
              Building{" "}
              <em
                className="not-italic"
                style={{ color: "oklch(0.78 0.10 75)" }}
              >
                Generational
              </em>
              <br />
              Wealth for Our{" "}
              <span style={{ color: "oklch(0.72 0.10 355)" }}>Community</span>
            </h1>

            {/* Subheadline */}
            <p
              className="text-[oklch(0.80_0.04_85)] text-lg leading-relaxed mb-10 max-w-xl"
              style={{ fontFamily: "'Nunito Sans', sans-serif" }}
            >
              McDonald Wealth Management is on a mission to change the economic ecosystem 
              of minority communities — through financial education, mindset shifts, 
              and strategic wealth-building tools designed for long-term legacy.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button
                onClick={scrollToContact}
                className="btn-shimmer group flex items-center gap-2 px-8 py-4 font-semibold text-sm tracking-wider uppercase rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
                style={{
                  background: "oklch(0.72 0.10 355)",
                  color: "white",
                  fontFamily: "'Nunito Sans', sans-serif",
                }}
              >
                Get My Free Credit Audit
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={scrollToServices}
                className="group flex items-center gap-2 px-8 py-4 font-semibold text-sm tracking-wider uppercase rounded-full border-2 transition-all duration-300"
                style={{
                  borderColor: "oklch(0.78 0.10 75)",
                  color: "oklch(0.78 0.10 75)",
                  fontFamily: "'Nunito Sans', sans-serif",
                  background: "transparent",
                }}
              >
                Explore Services
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-8">
              {[
                { value: "3", label: "Bureaus in Every Audit" },
                { value: "8+", label: "Life Insurance Carriers" },
                { value: "AL & TN", label: "Licensed Life Agent" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span
                    className="text-3xl font-bold leading-none mb-1"
                    style={{
                      color: "oklch(0.78 0.10 75)",
                      fontFamily: "'Playfair Display', serif",
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-xs tracking-wider uppercase"
                    style={{
                      color: "oklch(0.65 0.04 85)",
                      fontFamily: "'Nunito Sans', sans-serif",
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative gold border frame */}
              <div
                className="absolute -inset-3 rounded-2xl opacity-40"
                style={{
                  background: "linear-gradient(135deg, oklch(0.78 0.10 75), transparent, oklch(0.72 0.10 355))",
                }}
              />
              {/* Rose accent square */}
              <div
                className="absolute -bottom-4 -right-4 w-32 h-32 rounded-xl opacity-30"
                style={{ background: "oklch(0.72 0.10 355)" }}
              />
              {/* Gold accent square */}
              <div
                className="absolute -top-4 -left-4 w-20 h-20 rounded-xl opacity-20"
                style={{ background: "oklch(0.78 0.10 75)" }}
              />
              {/* Main image */}
              <img
                src={HERO_IMAGE}
                alt="Sydnie McDonald — Founder of McDonald Wealth Management"
                className="relative rounded-2xl object-cover shadow-2xl"
                style={{
                  width: "clamp(300px, 45vw, 520px)",
                  height: "clamp(360px, 55vw, 620px)",
                  objectPosition: "top center",
                }}
              />
              {/* Floating badge */}
              <div
                className="absolute -bottom-6 left-8 px-5 py-3 rounded-xl shadow-xl"
                style={{
                  background: "oklch(0.97 0.02 85)",
                  border: "1px solid oklch(0.78 0.10 75 / 0.3)",
                }}
              >
                <p
                  className="text-xs tracking-wider uppercase font-semibold mb-0.5"
                  style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  Founder · Licensed Life Agent
                </p>
                <p
                  className="font-bold text-sm"
                  style={{ color: "oklch(0.28 0.12 305)", fontFamily: "'Playfair Display', serif" }}
                >
                  Sydnie McDonald
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
      >
        <span
          className="text-xs tracking-[0.2em] uppercase"
          style={{ color: "oklch(0.78 0.10 75)", fontFamily: "'Nunito Sans', sans-serif" }}
        >
          Scroll
        </span>
        <ChevronDown
          size={20}
          className="animate-bounce"
          style={{ color: "oklch(0.78 0.10 75)" }}
        />
      </button>

      {/* Bottom diagonal clip */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 bg-[oklch(0.97_0.02_85)]"
        style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }}
      />
    </section>
  );
}
