/*
 * Home Page — McDonald Wealth Management
 * Design: "Golden Legacy" — Afrocentric Luxury Minimalism
 * Assembles all sections in order with smooth scroll behavior
 */

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import ServicesSection from "@/components/ServicesSection";
import StatsSection from "@/components/StatsSection";
import EducationSection from "@/components/EducationSection";
import InsuranceSection from "@/components/InsuranceSection";
import ProductsSection from "@/components/ProductsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import AboutSydnie from "@/components/AboutSydnie";

export default function Home() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";

    // Hero text animation trigger
    const heroText = document.querySelector("[data-hero-text]") as HTMLElement;
    if (heroText) {
      heroText.style.opacity = "1";
      heroText.style.transform = "translateY(0)";
    }

    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "oklch(0.97 0.02 85)" }}>
      <Navbar />
      <HeroSection />
      <MissionSection />
      <AboutSydnie />
      <ServicesSection />
      <StatsSection />
      <EducationSection />
      <InsuranceSection />
      <ProductsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <FloatingCTA />
    </div>
  );
}
