/*
 * ServicesSection — McDonald Wealth Management
 * Design: Deep plum background, 4 service cards with hover effects
 * Services: Business Capital Readiness, Life Insurance, Financial Education, Digital Products
 * Each card has icon, title, description, and CTA
 */

import { useEffect, useRef } from "react";
import { ArrowRight, TrendingUp, Shield, BookOpen, Package } from "lucide-react";


const services = [
  {
    icon: TrendingUp,
    title: "Credit Restoration",
    tagline: "Fix What's Wrong. Build What's Real.",
    description:
      "We read all three credit reports line by line, dispute what is inaccurate or can't be proven, and build a plan for what's real. Every round is mailed, tracked and reported back to you.",
    packages: [
      { name: "Free 3-Bureau Credit Audit" },
      { name: "Done For You Financial Reset" },
      { name: "Monthly Progress Report" },
    ],
    cta: "Get My Free Credit Audit",
    ctaAction: "audit",
    accent: "oklch(0.78 0.10 75)",
  },
  {
    icon: Shield,
    title: "Life Insurance",
    tagline: "Protect Your Legacy",
    description:
      "One company shows you one price. As an independent agent appointed with 8+ carriers, Sydnie compares your options and sizes coverage to your income and what you owe. The review is free.",
    packages: [],
    cta: "Start My Free Rate Review",
    ctaAction: "insurance",
    accent: "oklch(0.72 0.10 355)",
    featured: true,
  },
  {
    icon: BookOpen,
    title: "Business & Personal Funding",
    tagline: "Get Funding-Ready",
    description:
      "Lenders fund foundations. We set up your file, map the right lender order, and build the payoff plan before the money moves. Approval is never guaranteed, so we prepare for it.",
    packages: [
      { name: "Funding Snapshot (soft pull)" },
      { name: "Fundability Setup" },
      { name: "Lender Sequence + Applications" },
    ],
    cta: "See If I'm Funding-Ready",
    ctaAction: "funding",
    accent: "oklch(0.78 0.10 75)",
  },
  {
    icon: Package,
    title: "Do It Yourself",
    tagline: "DIY Kits & Tools",
    description:
      "Not ready for done-for-you? Start with a kit. The DIY Credit Toolkit gives you software to process and manage your own disputes, plus a resource library to understand your report.",
    packages: [
      { name: "Approval Kit" },
      { name: "Funding-Ready Kit" },
      { name: "DIY Credit Toolkit" },
    ],
    cta: "Shop the Kits",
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
    const links: Record<string, string> = {
      audit: "https://audit.mcdonaldwealth.org",
      insurance: "https://life.mcdonaldwealth.org",
      funding: "https://funding.mcdonaldwealth.org",
      products: "https://stan.store/Sydbuildswealth",
      booking: "https://calendar.app.google/1iptUSuEWMWnQQ9z7",
    };
    if (links[action]) {
      window.open(links[action], "_blank");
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
            Credit, funding and protection in one plan: the 1:1 Financial Solutions Program.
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
            Pick a time that works and we'll map your next step together.
          </p>
          <button
            onClick={() => handleCTA("booking")}
            className="px-8 py-3 rounded-full font-semibold text-sm tracking-wider uppercase transition-all duration-300 hover:scale-105"
            style={{
              background: services[0].accent,
              color: "oklch(0.18 0.10 305)",
              fontFamily: "'Nunito Sans', sans-serif",
            }}
          >
            Book a Call
          </button>
        </div>
      </div>
    </section>
  );
}
