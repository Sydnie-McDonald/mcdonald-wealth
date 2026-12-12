/*
 * TestimonialsSection — McDonald Wealth Management
 * Design: Cream background, quote cards with gold accents
 * Placeholder testimonials with real-feeling content
 */


const testimonials = [
  {
    img: import.meta.env.BASE_URL + "proof/score-plus-246.jpg",
    alt: "Equifax score report showing 501 rising to 747",
    title: "501 to 747 on Equifax",
    quote: "A +246 point change, with 20 items deleted from this file.",
    role: "Credit Restoration",
  },
  {
    img: import.meta.env.BASE_URL + "proof/scores-784-801-716.jpg",
    alt: "Three-bureau scores of 784, 801 and 716",
    title: "784 · 801 · 716",
    quote: "All three bureaus sitting in Very Good to Excellent after the work.",
    role: "Credit Restoration",
  },
  {
    img: import.meta.env.BASE_URL + "proof/business-line-100k.jpg",
    alt: "Business banking screen showing a $100,000 line of credit",
    title: "$100,000 business line of credit",
    quote: "A funding-ready file, the right lender, and a plan for the money before it moved.",
    role: "Business Funding",
  },
  {
    img: import.meta.env.BASE_URL + "proof/life-quote-268k.jpg",
    alt: "Life insurance quote showing $268,000 of coverage on a 30-year plan",
    title: "$268,000 of coverage, 30 years",
    quote: "A real quote at $57.01. Coverage often costs less than people expect.",
    role: "Life Insurance",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24" style={{ background: "oklch(0.97 0.02 85)" }}>
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10" style={{ background: "oklch(0.72 0.10 355)" }} />
            <span
              className="text-xs tracking-[0.3em] uppercase font-semibold"
              style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
            >
              The Receipts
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
            Real Files. Real Numbers.
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.title}
              className="relative p-5 rounded-2xl border hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              style={{
                background: "white",
                borderColor: "oklch(0.88 0.03 85)",
              }}
            >
              <img
                src={t.img}
                alt={t.alt}
                loading="lazy"
                className="w-full h-44 object-contain rounded-xl mb-5 border bg-white"
                style={{ borderColor: "oklch(0.88 0.03 85)" }}
              />
              <p
                className="font-bold text-base mb-2"
                style={{ color: "oklch(0.20 0.08 305)", fontFamily: "'Playfair Display', serif" }}
              >
                {t.title}
              </p>

              {/* Quote */}
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "oklch(0.40 0.06 305)", fontFamily: "'Nunito Sans', sans-serif" }}
              >
                {t.quote}
              </p>

              {/* Gold rule */}
              <div
                className="h-px mb-6"
                style={{ background: "linear-gradient(90deg, oklch(0.78 0.10 75), transparent)" }}
              />

              <span
                className="text-xs tracking-[0.2em] uppercase font-semibold"
                style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
              >
                {t.role}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p
          className="text-center text-xs mt-8"
          style={{ color: "oklch(0.65 0.04 305)", fontFamily: "'Nunito Sans', sans-serif" }}
        >
          Real screenshots with personal details removed. Every report is different. Results vary and are not guaranteed. Funding and insurance approvals depend on the lender's or insurer's underwriting.
        </p>
      </div>
    </section>
  );
}
