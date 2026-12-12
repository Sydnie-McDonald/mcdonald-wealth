/*
 * EducationSection — McDonald Wealth Management
 * Design: Cream background, educational offerings with icons
 * Highlights financial mindset, workshops, mentorship
 */

import { useEffect, useRef } from "react";
import { Brain, Users, Calendar, Star } from "lucide-react";

const offerings = [
  {
    icon: Brain,
    title: "Financial Mindset Coaching",
    desc: "Shift your relationship with money from scarcity to abundance. Our mindset coaching addresses the psychological barriers that keep communities from building wealth.",
    badge: "Foundation",
  },
  {
    icon: Users,
    title: "Community Workshops",
    desc: "Live and virtual workshops covering credit building, budgeting, saving, and business funding. Designed for real people with real financial challenges.",
    badge: "Community",
  },
  {
    icon: Calendar,
    title: "1:1 Financial Solutions Program",
    desc: "Our flagship program: credit, funding and protection in one plan, with a monthly check-in and direct access to Sydnie.",
    badge: "Premium",
  },
  {
    icon: Star,
    title: "1-on-1 Strategy Sessions",
    desc: "Personalized financial strategy sessions with Sydnie McDonald. Get a custom roadmap for your credit, business capital, and wealth-building goals.",
    badge: "VIP",
  },
];

const topics = [
  "Credit Repair & Rebuilding",
  "Business Credit Establishment",
  "Funding Readiness Strategy",
  "Budgeting & Cash Flow",
  "Saving & Emergency Funds",
  "Generational Wealth Planning",
  "Financial Mindset & Habits",
  "Business Structure & Taxes",
];

export default function EducationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".edu-item").forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = "1";
                (el as HTMLElement).style.transform = "translateY(0)";
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="education" className="py-24 bg-[oklch(0.97_0.02_85)]" ref={sectionRef}>
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4 edu-item" style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease" }}>
              <div className="h-px w-10" style={{ background: "oklch(0.72 0.10 355)" }} />
              <span className="text-xs tracking-[0.3em] uppercase font-semibold" style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}>
                Financial Education
              </span>
            </div>
            <h2
              className="edu-item leading-tight"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "oklch(0.20 0.08 305)",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s ease 0.1s",
              }}
            >
              Knowledge is the{" "}
              <em style={{ color: "oklch(0.28 0.12 305)" }}>
                Foundation
              </em>{" "}
              of Wealth
            </h2>
          </div>
          <div>
            <p
              className="edu-item text-base leading-relaxed mb-6"
              style={{
                fontFamily: "'Nunito Sans', sans-serif",
                color: "oklch(0.45 0.06 305)",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s ease 0.2s",
              }}
            >
              We believe financial education is the most powerful tool for community transformation. 
              Our programs meet you where you are — whether you're just starting your financial 
              journey or ready to scale your business to the next level.
            </p>
            <button
              onClick={() => window.open("https://calendar.app.google/1iptUSuEWMWnQQ9z7", "_blank")}
              className="edu-item btn-shimmer px-6 py-3 rounded-full font-semibold text-sm tracking-wider uppercase shadow-md transition-all duration-300"
              style={{
                background: "oklch(0.28 0.12 305)",
                color: "oklch(0.97 0.02 85)",
                fontFamily: "'Nunito Sans', sans-serif",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s ease 0.3s",
              }}
            >
              Explore Programs
            </button>
            <a
              href="https://www.skool.com/mcdonald-wealth-family-6293/about"
              target="_blank"
              rel="noopener noreferrer"
              className="edu-item inline-block mt-3 sm:mt-0 sm:ml-3 px-6 py-3 rounded-full font-semibold text-sm tracking-wider uppercase border-2 transition-all duration-300"
              style={{
                borderColor: "oklch(0.28 0.12 305)",
                color: "oklch(0.28 0.12 305)",
                fontFamily: "'Nunito Sans', sans-serif",
                textDecoration: "none",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s ease 0.35s",
              }}
            >
              Join the Community
            </a>
          </div>
        </div>

        {/* Offerings Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {offerings.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="edu-item group flex gap-5 p-6 rounded-2xl border hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "white",
                  borderColor: "oklch(0.88 0.03 85)",
                  opacity: 0,
                  transform: "translateY(20px)",
                  transition: `opacity 0.7s ease ${0.2 + i * 0.1}s, transform 0.7s ease ${0.2 + i * 0.1}s, box-shadow 0.3s ease`,
                }}
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "oklch(0.88 0.06 355 / 0.3)" }}
                >
                  <Icon size={22} style={{ color: "oklch(0.28 0.12 305)" }} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3
                      className="font-bold text-base"
                      style={{ color: "oklch(0.20 0.08 305)", fontFamily: "'Playfair Display', serif" }}
                    >
                      {item.title}
                    </h3>
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-semibold"
                      style={{
                        background: "oklch(0.28 0.12 305)",
                        color: "oklch(0.97 0.02 85)",
                        fontFamily: "'Nunito Sans', sans-serif",
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "oklch(0.50 0.06 305)", fontFamily: "'Nunito Sans', sans-serif" }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Topics We Cover */}
        <div
          className="edu-item rounded-2xl p-8"
          style={{
            background: "oklch(0.28 0.12 305)",
            opacity: 0,
            transform: "translateY(20px)",
            transition: "all 0.7s ease 0.6s",
          }}
        >
          <h3
            className="text-xl font-bold mb-6 text-center"
            style={{ color: "oklch(0.97 0.02 85)", fontFamily: "'Playfair Display', serif" }}
          >
            Topics We Cover
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {topics.map((topic) => (
              <div
                key={topic}
                className="flex items-center gap-2 py-2 px-3 rounded-lg"
                style={{ background: "oklch(0.97 0.02 85 / 0.08)" }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: "oklch(0.78 0.10 75)" }}
                />
                <span
                  className="text-xs"
                  style={{ color: "oklch(0.85 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  {topic}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
