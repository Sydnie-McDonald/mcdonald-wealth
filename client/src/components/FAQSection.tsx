/*
 * FAQSection — McDonald Wealth Management
 * Design: Accordion-style FAQ with smooth animations
 * Features: Collapsible answers, gold accents, responsive layout
 */

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What's the difference between saving and investing?",
    answer:
      "Saving is putting money to the side in a high-yield savings account (typically 4% return) where your money grows passively through interest. Investing, on the other hand, is active—you're watching the stock market, trading, purchasing property, or leveraging assets to accumulate wealth faster. Investing requires more engagement but offers larger potential returns.",
    category: "Wealth Building",
  },
  {
    question: "What credit score do I need for a business loan?",
    answer:
      "Typically, you need at least a 680 personal credit score, strong income, no negative items on your credit report (late payments, chargeoffs, collections), and at least 2 years in business. However, every lender has different requirements—that's where I come in with a cohesive strategy to help you position yourself for approval.",
    category: "Business Capital",
  },
  {
    question: "Why do I need life insurance if I'm young?",
    answer:
      "That's when it's most affordable. Unfortunately, you can die at any age. Life insurance is preparation for the inevitable. If you don't have coverage, you're running the risk of potentially becoming ineligible if you need it later. Locking in coverage now protects your family and secures your legacy.",
    category: "Life Insurance",
  },
  {
    question: "Can I get life insurance with bad credit?",
    answer:
      "Yes. Life insurance has nothing to do with your credit. Your creditworthiness doesn't affect your ability to qualify for life insurance coverage. We can help you find the right policy regardless of your credit situation.",
    category: "Life Insurance",
  },
  {
    question: "What is financial mindset coaching?",
    answer:
      "Financial mindset coaching evaluates your psychological and emotional attachment to money and works to rewire and empower that relationship. It instills discipline, confidence, and security in your financial management. By shifting your mindset, you create lasting behavioral change that leads to generational wealth.",
    category: "Financial Education",
  },
];

export default function FAQSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-24"
      style={{ background: "oklch(1 0 0)" }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p
            className="text-xs tracking-widest uppercase mb-3"
            style={{ color: "oklch(0.72 0.10 355)" }}
          >
            Common Questions
          </p>
          <h2
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
            style={{ color: "oklch(0.18 0.10 305)", fontFamily: "'Playfair Display', serif" }}
          >
            Frequently Asked Questions
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "oklch(0.40 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
          >
            Get answers to the questions our clients ask most about wealth building, credit, life insurance, and financial mindset.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b transition-all duration-300"
              style={{ borderColor: "oklch(0.92 0.004 286.32)" }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full py-6 px-6 flex items-center justify-between hover:bg-gray-50 transition-colors duration-200 group"
              >
                <div className="flex-1 text-left">
                  <p
                    className="text-xs tracking-widest uppercase mb-2"
                    style={{ color: "oklch(0.72 0.10 355)" }}
                  >
                    {faq.category}
                  </p>
                  <h3
                    className="text-lg font-serif font-bold"
                    style={{ color: "oklch(0.18 0.10 305)", fontFamily: "'Playfair Display', serif" }}
                  >
                    {faq.question}
                  </h3>
                </div>
                <ChevronDown
                  size={24}
                  className="flex-shrink-0 ml-4 transition-transform duration-300"
                  style={{
                    color: "oklch(0.72 0.10 355)",
                    transform: expandedIndex === index ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              </button>

              {/* Answer */}
              {expandedIndex === index && (
                <div
                  className="px-6 pb-6 animate-in fade-in duration-300"
                  style={{ background: "oklch(0.98 0.001 286.375)" }}
                >
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: "oklch(0.40 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
                  >
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p
            className="text-base mb-6"
            style={{ color: "oklch(0.40 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
          >
            Still have questions? Let's talk about your specific situation.
          </p>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3 rounded-full font-semibold text-sm tracking-wider uppercase transition-all duration-300 hover:scale-105"
            style={{
              background: "oklch(0.72 0.10 355)",
              color: "oklch(1 0 0)",
              fontFamily: "'Nunito Sans', sans-serif",
            }}
          >
            Schedule a Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
