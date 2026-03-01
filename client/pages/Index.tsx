import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import HeroSection from "@/components/sections/HeroSection";
import ComparisonSection from "@/components/sections/ComparisonSection";
import ProductCardsSection from "@/components/sections/ProductCardsSection";
import IndustryGridSection from "@/components/sections/IndustryGridSection";
import PricingSection from "@/components/sections/PricingSection";
import TerminalProofSection from "@/components/sections/TerminalProofSection";
import SavingsCalculatorSection from "@/components/sections/SavingsCalculatorSection";
import CTASection from "@/components/sections/CTASection";

export default function Index() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const mouseX = (e.clientX / window.innerWidth) * 100;
      const mouseY = (e.clientY / window.innerHeight) * 100;
      
      containerRef.current.style.setProperty("--mouse-x", `${mouseX}%`);
      containerRef.current.style.setProperty("--mouse-y", `${mouseY}%`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-background text-foreground relative overflow-x-hidden"
    >
      {/* Background gradient overlay */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <HeroSection />
        <ComparisonSection />
        <ProductCardsSection />
        <IndustryGridSection />
        <PricingSection />
        <TerminalProofSection />
        <SavingsCalculatorSection />
        <CTASection />
      </div>
    </div>
  );
}
