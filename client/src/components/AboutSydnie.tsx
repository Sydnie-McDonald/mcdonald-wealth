/*
 * AboutSydnie — McDonald Wealth Management
 * Design: Asymmetric layout with headshot on left, story on right
 * Personal journey from DV survivor to financial empowerment advocate
 * Warm, authentic tone with cream/plum color scheme
 */

const HEADSHOT = import.meta.env.BASE_URL + "media/sydnie-and-the-girls.mp4";

export default function AboutSydnie() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Headshot */}
          <div className="flex justify-center lg:justify-start">
            <div
              className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl"
              style={{
                background: "linear-gradient(135deg, oklch(0.72 0.10 355), oklch(0.78 0.10 75))",
                padding: "4px",
              }}
            >
              <video
                src={HEADSHOT}
                poster={import.meta.env.BASE_URL + "media/girls-poster.jpg"}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Sydnie McDonald with her daughters at Railroad Park"
                className="w-full h-auto rounded-2xl block"
              />
            </div>
          </div>

          {/* Right: Story */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8" style={{ background: "oklch(0.72 0.10 355)" }} />
              <span
                className="text-xs tracking-[0.3em] uppercase font-semibold"
                style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
              >
                About Sydnie
              </span>
            </div>

            <h2
              className="mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 3.5vw, 2.5rem)",
                color: "oklch(0.235 0.015 65)",
              }}
            >
              From Struggle to <span style={{ color: "oklch(0.72 0.10 355)" }}>Strength</span>
            </h2>

            <div
              className="space-y-5 text-base leading-relaxed"
              style={{ color: "oklch(0.40 0.015 65)", fontFamily: "'Nunito Sans', sans-serif" }}
            >
              <p>
                My journey to McDonald Wealth Management began in a place of desperation. As a survivor of domestic violence, I found myself trapped by circumstances that extended far beyond the immediate danger — my credit was damaged, my financial situation was precarious, and I felt powerless to change my future.
              </p>

              <p>
                That struggle became my catalyst. I threw myself into learning credit repair and financial wellness, not just to save myself, but because I knew I wasn't alone. Thousands of women in my community faced the same barriers: broken credit, limited access to capital, and a system that seemed designed to keep them down.
              </p>

              <p>
                I transformed my pain into purpose. Every certification I earned, every license I obtained, every skill I mastered — they all became tools to serve my community. My struggle became my strength, and now it's the foundation of McDonald Wealth Management.
              </p>

              <p>
                Today, I'm on a mission to disrupt the cycle of financial exclusion in minority communities. I believe that generational wealth isn't a privilege — it's a right. And I'm committed to helping you claim yours.
              </p>
            </div>

            {/* Credentials/Licenses */}
            <div className="mt-8 pt-8 border-t" style={{ borderColor: "oklch(0.92 0.004 286.32)" }}>
              <p
                className="text-xs uppercase tracking-[0.2em] font-semibold mb-4"
                style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
              >
                Credentials & Licenses
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Licensed Life & Health Agent · AL & TN",
                  "Independent · 8+ Carriers",
                  "Credit Restoration",
                  "Business & Personal Funding",
                ].map((credential) => (
                  <div
                    key={credential}
                    className="flex items-center gap-2"
                    style={{ color: "oklch(0.235 0.015 65)" }}
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: "oklch(0.72 0.10 355)" }}
                    />
                    <span className="text-sm" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
                      {credential}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => {
                const contactSection = document.getElementById("contact");
                contactSection?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-8 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
              style={{
                background: "oklch(0.72 0.10 355)",
                color: "oklch(0.97 0.02 85)",
                fontFamily: "'Nunito Sans', sans-serif",
              }}
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
