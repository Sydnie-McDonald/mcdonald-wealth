/*
 * InsuranceSection — McDonald Wealth Management
 * Design: Full-bleed plum section with prominent life insurance CTA
 * Links to: https://myintegrity.com/?purl=Sydnie-McDonald
 */

import { Shield, ArrowRight, Heart, DollarSign, Users } from "lucide-react";

const LIFE_INSURANCE_URL = "https://life.mcdonaldwealth.org";

const benefits = [
  {
    icon: Shield,
    title: "Protect Your Family",
    desc: "Ensure your loved ones are financially secure no matter what happens.",
  },
  {
    icon: DollarSign,
    title: "Build Cash Value",
    desc: "Certain policies build cash value over time — a living benefit you can use.",
  },
  {
    icon: Heart,
    title: "Leave a Legacy",
    desc: "Life insurance is one of the most powerful tools for generational wealth transfer.",
  },
  {
    icon: Users,
    title: "Protect Your Business",
    desc: "Key person insurance and buy-sell agreements protect your business and partners.",
  },
];

export default function InsuranceSection() {
  return (
    <section
      id="insurance"
      className="py-24 relative overflow-hidden"
      style={{ background: "oklch(0.22 0.11 305)" }}
    >
      {/* Decorative background elements */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: "oklch(0.72 0.10 355)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{ background: "oklch(0.78 0.10 75)" }}
      />

      <div className="relative container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            {/* Label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10" style={{ background: "oklch(0.72 0.10 355)" }} />
              <span
                className="text-xs tracking-[0.3em] uppercase font-semibold"
                style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
              >
                Life Insurance
              </span>
            </div>

            <h2
              className="leading-tight mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "oklch(0.97 0.02 85)",
              }}
            >
              Protect Your Legacy.{" "}
              <em style={{ color: "oklch(0.78 0.10 75)" }}>
                Secure Your Family's Future.
              </em>
            </h2>

            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "oklch(0.78 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
            >
              Life insurance isn't just about death — it's about life. It's the cornerstone 
              of generational wealth, providing financial protection 
              and peace of mind for you and your family. We make it simple to find the 
              right coverage at the right price.
            </p>

            {/* Main CTA */}
            <div
              className="p-6 rounded-2xl mb-8"
              style={{
                background: "oklch(0.97 0.02 85 / 0.06)",
                border: "1px solid oklch(0.78 0.10 75 / 0.3)",
              }}
            >
              <p
                className="text-sm font-semibold mb-2"
                style={{ color: "oklch(0.78 0.10 75)", fontFamily: "'Nunito Sans', sans-serif" }}
              >
                Start Your Free Rate Review
              </p>
              <p
                className="text-xs leading-relaxed mb-4"
                style={{ color: "oklch(0.70 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
              >
                Answer a few questions in about two minutes. Sydnie compares 8+ carriers and 
                walks you through your options on a short call.
              </p>
              <a
                href={LIFE_INSURANCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer group inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm tracking-wider uppercase shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-0.5"
                style={{
                  background: "oklch(0.72 0.10 355)",
                  color: "white",
                  fontFamily: "'Nunito Sans', sans-serif",
                  textDecoration: "none",
                }}
              >
                <Shield size={18} />
                Start My Rate Review
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <p
              className="text-xs"
              style={{ color: "oklch(0.55 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
            >
              * You will be redirected to our licensed insurance partner portal. 
              No cost. No obligation. Sydnie McDonald, licensed life & health insurance agent: AL #3001624242 · TN #3004189072 · NPN 20116434. Coverage and price are set by the insurer's underwriting. Not all applicants qualify.
            </p>
          </div>

          {/* Right: Benefits */}
          <div className="grid grid-cols-1 gap-5">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="group flex gap-4 p-5 rounded-xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                  style={{
                    background: "oklch(0.28 0.12 305 / 0.5)",
                    borderColor: "oklch(0.97 0.02 85 / 0.08)",
                  }}
                >
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: "oklch(0.72 0.10 355 / 0.2)" }}
                  >
                    <Icon size={22} style={{ color: "oklch(0.72 0.10 355)" }} />
                  </div>
                  <div>
                    <h3
                      className="font-bold text-base mb-1"
                      style={{ color: "oklch(0.97 0.02 85)", fontFamily: "'Playfair Display', serif" }}
                    >
                      {benefit.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "oklch(0.72 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
                    >
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
