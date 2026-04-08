/*
 * Footer — McDonald Wealth Management
 * Design: Dark plum background, cream text, gold accents
 * Includes: Logo, nav links, life insurance link, copyright
 */

import { Shield, ExternalLink, Instagram, Facebook } from "lucide-react";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663509573661/RCrYNx95fMHLXfbShrnJeB/McDonaldConsultingLogo_f4d1c52e.png";
const LIFE_INSURANCE_URL = "https://myintegrity.com/?purl=Sydnie-McDonald";

const navSections = [
  {
    title: "Services",
    links: [
      { label: "Business Capital Readiness", href: "#services" },
      { label: "Life Insurance Quote", href: LIFE_INSURANCE_URL, external: true },
      { label: "Financial Education", href: "#education" },
      { label: "Digital Products", href: "#products" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Sydnie McDonald", href: "#about" },
      { label: "Our Mission", href: "#about" },
      { label: "Client Stories", href: "#testimonials" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    if (href.startsWith("http")) {
      window.open(href, "_blank");
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "oklch(0.13 0.08 305)" }}>
      {/* Top: Life Insurance Banner */}
      <div
        className="py-6 px-4"
        style={{ background: "oklch(0.72 0.10 355 / 0.15)", borderBottom: "1px solid oklch(0.72 0.10 355 / 0.2)" }}
      >
        <div className="container mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Shield size={20} style={{ color: "oklch(0.72 0.10 355)" }} />
            <p
              className="text-sm font-semibold"
              style={{ color: "oklch(0.90 0.02 85)", fontFamily: "'Nunito Sans', sans-serif" }}
            >
              Ready to protect your family? Get a free life insurance quote today.
            </p>
          </div>
          <a
            href={LIFE_INSURANCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2 rounded-full font-semibold text-sm tracking-wider uppercase transition-all duration-200 hover:opacity-90 flex-shrink-0"
            style={{
              background: "oklch(0.72 0.10 355)",
              color: "white",
              fontFamily: "'Nunito Sans', sans-serif",
              textDecoration: "none",
            }}
          >
            Get Quote
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <img
                  src={LOGO_URL}
                  alt="McDonald Wealth Management"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p
                    className="font-bold text-lg leading-none"
                    style={{ color: "oklch(0.97 0.02 85)", fontFamily: "'Playfair Display', serif" }}
                  >
                    McDonald
                  </p>
                  <p
                    className="text-xs tracking-[0.2em] uppercase"
                    style={{ color: "oklch(0.78 0.10 75)", fontFamily: "'Nunito Sans', sans-serif" }}
                  >
                    Wealth Management
                  </p>
                </div>
              </div>
              <p
                className="text-sm leading-relaxed mb-6 max-w-sm"
                style={{ color: "oklch(0.65 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
              >
                A Black woman-owned financial services firm on a mission to change the 
                economic ecosystem of minority communities through education, capital access, 
                and generational wealth building.
              </p>
              {/* Social */}
              <div className="flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "oklch(0.72 0.10 355 / 0.2)" }}
                >
                  <Instagram size={16} style={{ color: "oklch(0.72 0.10 355)" }} />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61582349155429"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "oklch(0.72 0.10 355 / 0.2)" }}
                >
                  <Facebook size={16} style={{ color: "oklch(0.72 0.10 355)" }} />
                </a>
              </div>
            </div>

            {/* Nav Sections */}
            {navSections.map((section) => (
              <div key={section.title}>
                <h4
                  className="font-bold text-sm tracking-wider uppercase mb-5"
                  style={{ color: "oklch(0.78 0.10 75)", fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <button
                        onClick={() => handleNavClick(link.href)}
                        className="flex items-center gap-1.5 text-sm transition-colors duration-200 hover:opacity-100 text-left"
                        style={{
                          color: "oklch(0.60 0.04 85)",
                          fontFamily: "'Nunito Sans', sans-serif",
                        }}
                        onMouseEnter={(e) => {
                          (e.target as HTMLElement).style.color = "oklch(0.90 0.02 85)";
                        }}
                        onMouseLeave={(e) => {
                          (e.target as HTMLElement).style.color = "oklch(0.60 0.04 85)";
                        }}
                      >
                        {link.label}
                        {link.external && <ExternalLink size={11} />}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gold Rule */}
      <div
        className="h-px mx-4"
        style={{ background: "linear-gradient(90deg, transparent, oklch(0.78 0.10 75 / 0.3), transparent)" }}
      />

      {/* Bottom Bar */}
      <div className="py-6 px-4">
        <div className="container mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-xs"
            style={{ color: "oklch(0.45 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
          >
            © {new Date().getFullYear()} McDonald Consulting, LLC dba McDonald Wealth Management. 
            All rights reserved.
          </p>
          <p
            className="text-xs"
            style={{ color: "oklch(0.45 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
          >
            Black Woman Owned · Minority Community Focused · Building Generational Wealth
          </p>
        </div>
      </div>
    </footer>
  );
}
