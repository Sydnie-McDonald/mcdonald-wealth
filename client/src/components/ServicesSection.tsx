/*
 * ServicesSection — McDonald Wealth Management
 * Design: Deep plum background, 4 service cards with hover effects
 * Services: Business Capital Readiness, Life Insurance, Financial Education, Digital Products
 * Each card has icon, title, description, and CTA
 */

import { useEffect, useRef } from "react";
import { ArrowRight, TrendingUp, Shield, BookOpen, Package } from "lucide-react";

const LIFE_INSURANCE_URL = "https://myintegrity.com/?purl=Sydnie-McDonald";

const services = [
  {
    icon: TrendingUp,
    title: "Business Capital Readiness",
    tagline: "Access $50K–$150K+ in Funding",
    description:
      "We structure your personal and business credit profile to unlock access to significant capital. From credit repair to funding strategy, we guide you through every step of becoming capital-ready.",
    packages: [
      { name: "Personal Credit Package" },
      { name: "Business Owner Package" },
      { name: "Premium Funding Package" },
    ],
    cta: "Get Capital Ready",
    ctaAction: "contact",
    accent: "oklch(0.78 0.10 75)",
  },
  {
    icon: Shield,
    title: "Life Insurance",
    tagline: "Protect Your Legacy",
    description:
      "Life insurance is the foundation of generational wealth. We connect you with the right coverage to protect your family's financial future. Get a personalized quote in minutes.",
    packages: [],
    cta: "Get Your Free Quote",
    ctaAction: "insurance",
    accent: "oklch(0.72 0.10 355)",
    featured: true,
  },
  {
    icon: BookOpen,
    title: "Financial Education",
    tagline: "Knowledge is Wealth",
    description:
      "Our workshops, courses, and 1-on-1 mentorship programs equip you with the financial literacy and mindset tools needed to build, protect, and grow wealth for generations.",
    packages: [
      { name: "1-Year Mentorship Program" },
      { name: "Group Workshops" },
    ],
    cta: "Start Learning",
    ctaAction: "education",
    accent: "oklch(0.78 0.10 75)",
  },
  {
    icon: Package,
    title: "Digital Products",
    tagline: "DIY Wealth Tools",
    description:
      "Self-guided financial tools including dispute letter templates, funding trackers, budget planners, and credit-building checklists — designed to empower you at your own pace.",
    packages: [
      { name: "Dispute Templates" },
      { name: "Funding Tracker" },
      { name: "Wealth Planner Bundle" },
    ],
    cta: "Shop Products",
    ctaAction: "products",
    accent: "oklch(0.72 0.10 355)",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".service-card").forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = "1";
                (el as HTMLElement).style.transform = "translateY(0)";
              }, i * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleCTA = (action: string) => {
    if (action === "insurance") {
      window.open(LIFE_INSURANCE_URL, "_blank");
    } else if (action === "products") {
      window.open("https://sydniemcdonald.gumroad.com/", "_blank");
    } else if (action === "education") {
      window.open("https://www.skool.com/mcdonald-wealth-family-6293/about", "_blank");
    } else {
      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="py-24"
      style={{ background: "oklch(0.18 0.10 305)" }}
      ref={sectionRef}
    >
      <div className="container">
        {/* Section Header */}
        <div className="mb-16 text-center">

          <h2
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
            style={{ color: "oklch(0.97 0.02 85)", fontFamily: "'Playfair Display', serif" }}
          >
            Our Services
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "oklch(0.80 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
          >
            Everything you need to build, protect, and grow your wealth — all in one place.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="service-card group relative p-8 rounded-2xl transition-all duration-500 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, oklch(0.22 0.08 305) 0%, oklch(0.20 0.06 310) 100%)`,
                  border: `1px solid ${service.accent}30`,
                  opacity: 0,
                  transform: "translateY(20px)",
                }}
              >
                {/* Featured badge */}
                {service.featured && (
                  <div
                    className="absolute -top-3 right-6 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                    style={{
                      background: service.accent,
                      color: "oklch(0.18 0.10 305)",
                    }}
                  >
                    Most Popular
                  </div>
                )}

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: `${service.accent}20` }}
                >
                  <Icon size={24} style={{ color: service.accent }} />
                </div>

                {/* Tagline */}
                <p
                  className="text-xs tracking-widest uppercase mb-2"
                  style={{ color: service.accent }}
                >
                  {service.tagline}
                </p>

                {/* Title */}
                <h3
                  className="text-2xl font-serif font-bold mb-3"
                  style={{ color: "oklch(1 0 0)", fontFamily: "'Playfair Display', serif" }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: "oklch(0.75 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  {service.description}
                </p>

                {/* Packages */}
                {service.packages.length > 0 && (
                  <div className="mb-6 space-y-2">
                    {service.packages.map((pkg) => (
                      <div
                        key={pkg.name}
                        className="flex items-center justify-between py-2 px-3 rounded-lg"
                        style={{ background: "oklch(0.18 0.10 305)" }}
                      >
                        <span
                          className="text-sm"
                          style={{ color: "oklch(0.80 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
                        >
                          {pkg.name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Gold divider */}
                <div
                  className="h-px mb-6"
                  style={{ background: `linear-gradient(90deg, ${service.accent}40, transparent)` }}
                />

                {/* CTA */}
                <button
                  onClick={() => handleCTA(service.ctaAction)}
                  className="group/btn flex items-center gap-2 font-semibold text-sm tracking-wider uppercase transition-all duration-300"
                  style={{ color: service.accent, fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  {service.cta}
                  <ArrowRight
                    size={16}
                    className="group-hover/btn:translate-x-1 transition-transform duration-300"
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* Discovery Call CTA */}
        <div
          className="p-8 rounded-2xl text-center"
          style={{
            background: `linear-gradient(135deg, ${services[0].accent}20 0%, ${services[1].accent}20 100%)`,
            border: `1px solid ${services[0].accent}30`,
          }}
        >
          <h3
            className="text-2xl font-serif font-bold mb-3"
            style={{ color: "oklch(1 0 0)", fontFamily: "'Playfair Display', serif" }}
          >
            Not sure where to start?
          </h3>
          <p
            className="text-sm mb-6"
            style={{ color: "oklch(0.80 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
          >
            Book a free discovery call and we'll help you find the right path to your financial goals.
          </p>
          <button
            onClick={() => handleCTA("contact")}
            className="px-8 py-3 rounded-full font-semibold text-sm tracking-wider uppercase transition-all duration-300 hover:scale-105"
            style={{
              background: services[0].accent,
              color: "oklch(0.18 0.10 305)",
              fontFamily: "'Nunito Sans', sans-serif",
            }}
          >
            Book Free Discovery Call
          </button>
        </div>
      </div>
    </section>
  );
}
