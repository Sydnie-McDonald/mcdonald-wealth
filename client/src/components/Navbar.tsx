/*
 * Navbar — McDonald Wealth Management
 * Design: Sticky top nav, transparent on hero → solid plum on scroll
 * Logo: M tree icon + wordmark in Playfair Display
 * Nav items: small caps Nunito Sans
 */

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663509573661/RCrYNx95fMHLXfbShrnJeB/McDonaldConsultingLogo_f4d1c52e.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Life Insurance", href: "#insurance" },
  { label: "DIY Kits", href: "#products" },
  { label: "Results", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[oklch(0.18_0.10_305)] shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("#home")}
            className="flex items-center gap-3 group"
          >
            <img
              src={LOGO_URL}
              alt="McDonald Wealth Management Logo"
              className="w-11 h-11 rounded-full object-cover"
            />
            <div className="flex flex-col leading-tight">
              <span
                className="font-display font-bold text-[oklch(0.97_0.02_85)] text-lg leading-none tracking-wide"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                McDonald
              </span>
              <span
                className="text-[oklch(0.78_0.10_75)] text-xs tracking-[0.2em] uppercase font-body font-semibold"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                Wealth Management
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-[oklch(0.90_0.02_85)] hover:text-[oklch(0.78_0.10_75)] text-sm tracking-[0.12em] uppercase font-body font-semibold transition-colors duration-200"
                style={{ fontFamily: "'Nunito Sans', sans-serif" }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("#contact")}
              className="btn-shimmer ml-4 px-6 py-2.5 bg-[oklch(0.72_0.10_355)] hover:bg-[oklch(0.65_0.12_355)] text-white text-sm tracking-wider uppercase font-semibold rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
              style={{ fontFamily: "'Nunito Sans', sans-serif" }}
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-[oklch(0.97_0.02_85)] p-2"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[oklch(0.18_0.10_305)] border-t border-white/10 px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-[oklch(0.90_0.02_85)] hover:text-[oklch(0.78_0.10_75)] text-sm tracking-[0.15em] uppercase font-semibold text-left transition-colors"
              style={{ fontFamily: "'Nunito Sans', sans-serif" }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            className="mt-2 px-6 py-3 bg-[oklch(0.72_0.10_355)] text-white text-sm tracking-wider uppercase font-semibold rounded-full text-center"
            style={{ fontFamily: "'Nunito Sans', sans-serif" }}
          >
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
}
