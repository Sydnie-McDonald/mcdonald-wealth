/*
 * TestimonialsSection — McDonald Wealth Management
 * Design: Cream background, quote cards with gold accents
 * Placeholder testimonials with real-feeling content
 */

import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Working with McDonald Wealth Management completely changed how I think about money. In 8 months, my credit score went from 580 to 720 and I secured $75,000 in business funding. This is life-changing.",
    name: "Marcus T.",
    role: "Small Business Owner",
    initials: "MT",
  },
  {
    quote:
      "Sydnie doesn't just give you information — she gives you a transformation. The financial mindset coaching alone was worth every penny. I finally feel in control of my financial future.",
    name: "Jasmine R.",
    role: "Entrepreneur & Mother of 3",
    initials: "JR",
  },
  {
    quote:
      "I came in with damaged credit and no idea how to start a business. McDonald Wealth Management gave me a clear roadmap. Now I have an LLC, business credit, and I'm on my way to my first $50K in funding.",
    name: "DeShawn M.",
    role: "Aspiring Business Owner",
    initials: "DM",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24" style={{ background: "oklch(0.97 0.02 85)" }}>
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10" style={{ background: "oklch(0.72 0.10 355)" }} />
            <span
              className="text-xs tracking-[0.3em] uppercase font-semibold"
              style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
            >
              Client Stories
            </span>
            <div className="h-px w-10" style={{ background: "oklch(0.72 0.10 355)" }} />
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "oklch(0.20 0.08 305)",
            }}
          >
            Transformations That Speak
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="relative p-8 rounded-2xl border hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              style={{
                background: "white",
                borderColor: "oklch(0.88 0.03 85)",
              }}
            >
              {/* Quote icon */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-6"
                style={{ background: "oklch(0.28 0.12 305 / 0.08)" }}
              >
                <Quote size={18} style={{ color: "oklch(0.28 0.12 305)" }} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, si) => (
                  <span key={si} style={{ color: "oklch(0.78 0.10 75)" }}>★</span>
                ))}
              </div>

              {/* Quote */}
              <p
                className="text-sm leading-relaxed mb-6 italic"
                style={{ color: "oklch(0.40 0.06 305)", fontFamily: "'Playfair Display', serif" }}
              >
                "{t.quote}"
              </p>

              {/* Gold rule */}
              <div
                className="h-px mb-6"
                style={{ background: "linear-gradient(90deg, oklch(0.78 0.10 75), transparent)" }}
              />

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{
                    background: "oklch(0.28 0.12 305)",
                    color: "oklch(0.97 0.02 85)",
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <p
                    className="font-bold text-sm"
                    style={{ color: "oklch(0.20 0.08 305)", fontFamily: "'Playfair Display', serif" }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.55 0.06 305)", fontFamily: "'Nunito Sans', sans-serif" }}
                  >
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p
          className="text-center text-xs mt-8"
          style={{ color: "oklch(0.65 0.04 305)", fontFamily: "'Nunito Sans', sans-serif" }}
        >
          * Client stories are representative of typical results. Individual outcomes may vary.
        </p>
      </div>
    </section>
  );
}
