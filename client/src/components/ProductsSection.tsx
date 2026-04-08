/*
 * ProductsSection — McDonald Wealth Management
 * Design: Cream background, product cards with digital product image
 * Highlights DIY financial tools and digital products
 */

import { useEffect, useRef } from "react";
import { Download, FileText, BarChart2, CheckSquare, ArrowRight } from "lucide-react";

const PRODUCTS_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663509573661/RCrYNx95fMHLXfbShrnJeB/digital-products-hGAhw6eBqREnyPaoQqwQ5n.webp";

const products = [
  {
    icon: FileText,
    title: "Dispute Letter Templates",
    desc: "Professional credit dispute letter templates to challenge inaccurate items on your credit report. Ready to customize and send.",
    tag: "Credit Repair",
  },
  {
    icon: BarChart2,
    title: "Business Funding Tracker",
    desc: "Track your business credit profile, funding applications, and lender relationships in one organized spreadsheet system.",
    tag: "Business Credit",
  },
  {
    icon: CheckSquare,
    title: "Credit Building Checklist",
    desc: "Step-by-step checklist to build your credit from scratch or repair damaged credit — with actionable tasks and timelines.",
    tag: "Credit Building",
  },
  {
    icon: Download,
    title: "Wealth Planner Bundle",
    desc: "Complete financial planning bundle including budget templates, savings trackers, net worth calculator, and goal-setting worksheets.",
    tag: "Wealth Planning",
  },
];

export default function ProductsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".prod-item").forEach((el, i) => {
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
    <section id="products" className="py-24" style={{ background: "oklch(0.95 0.02 85)" }} ref={sectionRef}>
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <div className="prod-item" style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease" }}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={PRODUCTS_IMAGE}
                alt="McDonald Wealth Management Digital Products"
                className="w-full object-cover"
                style={{ height: "480px" }}
              />
              {/* Overlay badge */}
              <div
                className="absolute top-6 left-6 px-4 py-2 rounded-xl"
                style={{
                  background: "oklch(0.28 0.12 305)",
                  border: "1px solid oklch(0.78 0.10 75 / 0.4)",
                }}
              >
                <p
                  className="text-xs tracking-wider uppercase font-semibold"
                  style={{ color: "oklch(0.78 0.10 75)", fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  DIY Wealth Tools
                </p>
                <p
                  className="text-lg font-bold"
                  style={{ color: "oklch(0.97 0.02 85)", fontFamily: "'Playfair Display', serif" }}
                >
                  Digital Products
                </p>
              </div>
            </div>
          </div>

          {/* Right: Products */}
          <div>
            <div className="prod-item flex items-center gap-3 mb-4" style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease 0.1s" }}>
              <div className="h-px w-10" style={{ background: "oklch(0.72 0.10 355)" }} />
              <span className="text-xs tracking-[0.3em] uppercase font-semibold" style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}>
                Digital Products
              </span>
            </div>

            <h2
              className="prod-item leading-tight mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                color: "oklch(0.20 0.08 305)",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s ease 0.2s",
              }}
            >
              Empower Yourself with{" "}
              <em style={{ color: "oklch(0.28 0.12 305)" }}>DIY Tools</em>
            </h2>

            <p
              className="prod-item text-base leading-relaxed mb-8"
              style={{
                fontFamily: "'Nunito Sans', sans-serif",
                color: "oklch(0.45 0.06 305)",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s ease 0.3s",
              }}
            >
              Not ready for a full program? Our digital products give you the tools 
              to start building your financial foundation at your own pace — at an 
              accessible price point.
            </p>

            {/* Product Cards */}
            <div className="space-y-4">
              {products.map((product, i) => {
                const Icon = product.icon;
                return (
                  <div
                    key={product.title}
                    className="prod-item group flex gap-4 p-5 rounded-xl border hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      background: "white",
                      borderColor: "oklch(0.88 0.03 85)",
                      opacity: 0,
                      transform: "translateY(20px)",
                      transition: `opacity 0.7s ease ${0.3 + i * 0.1}s, transform 0.7s ease ${0.3 + i * 0.1}s, box-shadow 0.3s ease`,
                    }}
                  >
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: "oklch(0.28 0.12 305 / 0.08)" }}
                    >
                      <Icon size={18} style={{ color: "oklch(0.28 0.12 305)" }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3
                          className="font-bold text-sm"
                          style={{ color: "oklch(0.20 0.08 305)", fontFamily: "'Playfair Display', serif" }}
                        >
                          {product.title}
                        </h3>
                        <span
                          className="px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0"
                          style={{
                            background: "oklch(0.88 0.06 355 / 0.4)",
                            color: "oklch(0.28 0.12 305)",
                            fontFamily: "'Nunito Sans', sans-serif",
                          }}
                        >
                          {product.tag}
                        </span>
                      </div>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: "oklch(0.50 0.06 305)", fontFamily: "'Nunito Sans', sans-serif" }}
                      >
                        {product.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="prod-item btn-shimmer mt-8 flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wider uppercase shadow-lg transition-all duration-300"
              style={{
                background: "oklch(0.28 0.12 305)",
                color: "oklch(0.97 0.02 85)",
                fontFamily: "'Nunito Sans', sans-serif",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.7s ease 0.7s",
              }}
            >
              Get Access to Products
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
