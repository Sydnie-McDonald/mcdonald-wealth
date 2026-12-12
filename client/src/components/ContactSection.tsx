/*
 * ContactSection — McDonald Wealth Management
 * Design: Deep plum background, contact form + quick links
 * Features: Sign-up form, life insurance link, social links
 */

import { useState } from "react";
import { Send, Shield, Phone, Mail, Instagram, Facebook, ExternalLink, Youtube, Twitch, Music2, Users } from "lucide-react";
import { toast } from "sonner";

const LIFE_INSURANCE_URL = "https://life.mcdonaldwealth.org";

const services = [
  "Credit Restoration",
  "Business & Personal Funding",
  "Life Insurance Rate Review",
  "DIY Kits",
  "1:1 Financial Solutions Program",
  "Other",
];

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/sydbuildswealth", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/share/14vZQ2vY7oB/", Icon: Facebook },
  { label: "TikTok", href: "https://www.tiktok.com/@sydbuildswealth", Icon: Music2 },
  { label: "YouTube", href: "https://www.youtube.com/@Sydbuildswealth", Icon: Youtube },
  { label: "Twitch", href: "https://www.twitch.tv/sydbuildswealth", Icon: Twitch },
  { label: "Skool community", href: "https://www.skool.com/mcdonald-wealth-family-6293/about", Icon: Users },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const startLinks: Record<string, string> = {
    "Credit Restoration": "https://audit.mcdonaldwealth.org",
    "Business & Personal Funding": "https://funding.mcdonaldwealth.org",
    "Life Insurance Rate Review": "https://life.mcdonaldwealth.org",
    "DIY Kits": "https://stan.store/Sydbuildswealth",
    "1:1 Financial Solutions Program": "https://calendar.app.google/1iptUSuEWMWnQQ9z7",
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.service) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "not given"}`,
      `Interested in: ${form.service}`,
      "",
      form.message,
    ].join("\n");
    window.location.href = `mailto:info@mcdonaldwealth.org?subject=${encodeURIComponent(
      "Website message: " + form.service
    )}&body=${encodeURIComponent(body)}`;
    setSubmitting(false);
    const next = startLinks[form.service];
    toast.success("Your email app is opening with your message.", {
      description: next
        ? "Want to start right now? Tap the button to go straight to the first step."
        : "Press send there and Sydnie will reply.",
      action: next ? { label: "Start now", onClick: () => window.open(next, "_blank") } : undefined,
    });
  };

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
      style={{ background: "oklch(0.18 0.10 305)" }}
    >
      {/* Decorative elements */}
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-10 blur-3xl"
        style={{ background: "oklch(0.72 0.10 355)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{ background: "oklch(0.78 0.10 75)" }}
      />

      <div className="relative container mx-auto px-4 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10" style={{ background: "oklch(0.72 0.10 355)" }} />
            <span
              className="text-xs tracking-[0.3em] uppercase font-semibold"
              style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
            >
              Get In Touch
            </span>
            <div className="h-px w-10" style={{ background: "oklch(0.72 0.10 355)" }} />
          </div>
          <h2
            className="mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "oklch(0.97 0.02 85)",
            }}
          >
            Start Your Wealth Journey Today
          </h2>
          <p
            className="max-w-2xl mx-auto text-base"
            style={{ color: "oklch(0.75 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
          >
            Ready to take control of your financial future? Reach out and let's build 
            your legacy together.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left: Quick Actions */}
          <div className="space-y-6">
            {/* Life Insurance Quick Link */}
            <a
              href={LIFE_INSURANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 block"
              style={{
                background: "oklch(0.72 0.10 355)",
                borderColor: "oklch(0.72 0.10 355)",
                textDecoration: "none",
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(255,255,255,0.2)" }}
              >
                <Shield size={22} style={{ color: "white" }} />
              </div>
              <div className="flex-1">
                <p
                  className="font-bold text-sm text-white mb-0.5"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Life Insurance Rate Review
                </p>
                <p
                  className="text-xs text-white/80"
                  style={{ fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  Free review · No obligation
                </p>
              </div>
              <ExternalLink size={16} style={{ color: "rgba(255,255,255,0.7)" }} />
            </a>

            {/* Contact Info */}
            <div
              className="p-6 rounded-2xl border space-y-4"
              style={{
                background: "oklch(0.22 0.11 305 / 0.6)",
                borderColor: "oklch(0.97 0.02 85 / 0.08)",
              }}
            >
              <h3
                className="font-bold text-base mb-4"
                style={{ color: "oklch(0.97 0.02 85)", fontFamily: "'Playfair Display', serif" }}
              >
                Contact Information
              </h3>
              <div className="flex items-center gap-3">
                <Mail size={16} style={{ color: "oklch(0.72 0.10 355)" }} />
                <span
                  className="text-sm"
                  style={{ color: "oklch(0.80 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  info@mcdonaldwealth.org
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} style={{ color: "oklch(0.72 0.10 355)" }} />
                <span
                  className="text-sm"
                  style={{ color: "oklch(0.80 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  (626) 670-4137
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div
              className="p-6 rounded-2xl border"
              style={{
                background: "oklch(0.22 0.11 305 / 0.6)",
                borderColor: "oklch(0.97 0.02 85 / 0.08)",
              }}
            >
              <h3
                className="font-bold text-base mb-4"
                style={{ color: "oklch(0.97 0.02 85)", fontFamily: "'Playfair Display', serif" }}
              >
                Follow Our Journey
              </h3>
              <div className="flex flex-wrap gap-3">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                    style={{ background: "oklch(0.72 0.10 355 / 0.2)" }}
                  >
                    <Icon size={18} style={{ color: "oklch(0.72 0.10 355)" }} />
                  </a>
                ))}
              </div>
              <p
                className="text-xs mt-3"
                style={{ color: "oklch(0.60 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
              >
                @sydbuildswealth · business page @wealthbymc
              </p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div
            className="lg:col-span-2 p-8 rounded-2xl border"
            style={{
              background: "oklch(0.22 0.11 305 / 0.6)",
              borderColor: "oklch(0.97 0.02 85 / 0.08)",
            }}
          >
            <h3
              className="text-xl font-bold mb-6"
              style={{ color: "oklch(0.97 0.02 85)", fontFamily: "'Playfair Display', serif" }}
            >
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    className="block text-xs tracking-wider uppercase font-semibold mb-2"
                    style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{
                      background: "oklch(0.97 0.02 85 / 0.08)",
                      border: "1px solid oklch(0.97 0.02 85 / 0.15)",
                      color: "oklch(0.97 0.02 85)",
                      fontFamily: "'Nunito Sans', sans-serif",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "oklch(0.72 0.10 355)";
                      e.target.style.background = "oklch(0.97 0.02 85 / 0.12)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "oklch(0.97 0.02 85 / 0.15)";
                      e.target.style.background = "oklch(0.97 0.02 85 / 0.08)";
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs tracking-wider uppercase font-semibold mb-2"
                    style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{
                      background: "oklch(0.97 0.02 85 / 0.08)",
                      border: "1px solid oklch(0.97 0.02 85 / 0.15)",
                      color: "oklch(0.97 0.02 85)",
                      fontFamily: "'Nunito Sans', sans-serif",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "oklch(0.72 0.10 355)";
                      e.target.style.background = "oklch(0.97 0.02 85 / 0.12)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "oklch(0.97 0.02 85 / 0.15)";
                      e.target.style.background = "oklch(0.97 0.02 85 / 0.08)";
                    }}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    className="block text-xs tracking-wider uppercase font-semibold mb-2"
                    style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="(555) 000-0000"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{
                      background: "oklch(0.97 0.02 85 / 0.08)",
                      border: "1px solid oklch(0.97 0.02 85 / 0.15)",
                      color: "oklch(0.97 0.02 85)",
                      fontFamily: "'Nunito Sans', sans-serif",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "oklch(0.72 0.10 355)";
                      e.target.style.background = "oklch(0.97 0.02 85 / 0.12)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "oklch(0.97 0.02 85 / 0.15)";
                      e.target.style.background = "oklch(0.97 0.02 85 / 0.08)";
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs tracking-wider uppercase font-semibold mb-2"
                    style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
                  >
                    I'm Interested In *
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{
                      background: "oklch(0.22 0.11 305)",
                      border: "1px solid oklch(0.97 0.02 85 / 0.15)",
                      color: form.service ? "oklch(0.97 0.02 85)" : "oklch(0.55 0.04 85)",
                      fontFamily: "'Nunito Sans', sans-serif",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "oklch(0.72 0.10 355)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "oklch(0.97 0.02 85 / 0.15)";
                    }}
                  >
                    <option value="" disabled>Select a service...</option>
                    {services.map((s) => (
                      <option key={s} value={s} style={{ background: "oklch(0.22 0.11 305)", color: "oklch(0.97 0.02 85)" }}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  className="block text-xs tracking-wider uppercase font-semibold mb-2"
                  style={{ color: "oklch(0.72 0.10 355)", fontFamily: "'Nunito Sans', sans-serif" }}
                >
                  Tell Us About Your Goals
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share your current financial situation and what you're hoping to achieve..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-none"
                  style={{
                    background: "oklch(0.97 0.02 85 / 0.08)",
                    border: "1px solid oklch(0.97 0.02 85 / 0.15)",
                    color: "oklch(0.97 0.02 85)",
                    fontFamily: "'Nunito Sans', sans-serif",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "oklch(0.72 0.10 355)";
                    e.target.style.background = "oklch(0.97 0.02 85 / 0.12)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "oklch(0.97 0.02 85 / 0.15)";
                    e.target.style.background = "oklch(0.97 0.02 85 / 0.08)";
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-shimmer w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70"
                style={{
                  background: "oklch(0.72 0.10 355)",
                  color: "white",
                  fontFamily: "'Nunito Sans', sans-serif",
                }}
              >
                {submitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message & Start My Journey
                  </>
                )}
              </button>

              <p
                className="text-xs text-center"
                style={{ color: "oklch(0.55 0.04 85)", fontFamily: "'Nunito Sans', sans-serif" }}
              >
                This opens your email app so your message comes straight to Sydnie. BEWARE OF IMPERSONATORS. I WILL NEVER TEXT YOU ASKING FOR MONEY.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
