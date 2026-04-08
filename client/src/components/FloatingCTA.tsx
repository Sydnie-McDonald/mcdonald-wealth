/*
 * FloatingCTA — McDonald Wealth Management
 * Floating button for life insurance quote — always visible
 * Appears after scrolling past hero section
 */

import { useState, useEffect } from "react";
import { Shield } from "lucide-react";

const LIFE_INSURANCE_URL = "https://myintegrity.com/?purl=Sydnie-McDonald";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href={LIFE_INSURANCE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2 px-5 py-3 rounded-full shadow-2xl transition-all duration-300 hover:shadow-3xl hover:-translate-y-1"
      style={{
        background: "oklch(0.72 0.10 355)",
        color: "white",
        textDecoration: "none",
        border: "2px solid oklch(0.78 0.10 75 / 0.4)",
      }}
    >
      <Shield size={18} />
      <span
        className="text-sm font-bold tracking-wide"
        style={{ fontFamily: "'Nunito Sans', sans-serif" }}
      >
        Free Insurance Quote
      </span>
    </a>
  );
}
