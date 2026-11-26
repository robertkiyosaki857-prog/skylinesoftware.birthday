import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyBusinessSection } from './components/WhyBusinessSection';
import { FeaturesGrid } from './components/FeaturesGrid';
import { InteractiveInvitationDemo } from './components/InteractiveInvitationDemo';
import { PricingCalculator } from './components/PricingCalculator';
import { EarlyAccessModal } from './components/EarlyAccessModal';
import { PitchGeneratorModal } from './components/PitchGeneratorModal';
import { Footer } from './components/Footer';
import { ArrowRight, Play } from 'lucide-react';

export default function App() {
  const [isEarlyAccessOpen, setIsEarlyAccessOpen] = useState(false);
  const [isPitchGeneratorOpen, setIsPitchGeneratorOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-[#f8fafc] font-sans relative overflow-x-hidden selection:bg-blue-500/30 selection:text-cyan-200">
      {/* Top Navigation */}
      <Header
        onOpenEarlyAccess={() => setIsEarlyAccessOpen(true)}
        onOpenPitchGenerator={() => setIsPitchGeneratorOpen(true)}
        onScrollToSection={scrollToSection}
      />

      {/* High-Converting Mobile-First Funnel */}
      <main>
        {/* 1. Hook & Phone Automation Headline */}
        <Hero
          onOpenEarlyAccess={() => setIsEarlyAccessOpen(true)}
          onScrollToDemo={() => scrollToSection('interactive-demo')}
          onScrollToCalculator={() => scrollToSection('calculator')}
        />

        {/* 2. Real Money Earned: Student Case Studies */}
        <TestimonialsSection
          onOpenEarlyAccess={() => setIsEarlyAccessOpen(true)}
        />

        {/* 3. Why Daily Birthday Demand Never Stops */}
        <WhyBusinessSection
          onOpenEarlyAccess={() => setIsEarlyAccessOpen(true)}
        />

        {/* 4. Earning Math & ₹299–₹999 Prepaid Model */}
        <PricingCalculator
          onOpenEarlyAccess={() => setIsEarlyAccessOpen(true)}
        />

        {/* 5. What You Get Inside This Package + Bonus Bundle */}
        <FeaturesGrid
          onOpenEarlyAccess={() => setIsEarlyAccessOpen(true)}
        />

        {/* 6. Live Phone Preview of the Digital Birthday Invitation */}
        <InteractiveInvitationDemo />
      </main>

      {/* Closing CTA & Skyline Software Footer */}
      <Footer
        onOpenEarlyAccess={() => setIsEarlyAccessOpen(true)}
        onOpenPitchGenerator={() => setIsPitchGeneratorOpen(true)}
        onScrollToSection={scrollToSection}
      />

      {/* Sticky Bottom Quick Action Bar on Scroll */}
      {showStickyBar && (
        <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-xl p-2 sm:p-3 rounded-2xl bg-[#030712]/95 backdrop-blur-lg border border-blue-500/40 shadow-2xl shadow-blue-950/60 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs truncate min-w-0">
            <span className="font-bold text-amber-300 shrink-0">⚠️ 2 Seats Left</span>
            <span className="text-slate-400 hidden sm:inline">·</span>
            <span className="text-cyan-300 font-semibold truncate hidden sm:inline">
              1,200+ Birthday Templates + Daily Ads
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => scrollToSection('interactive-demo')}
              className="px-2.5 sm:px-3 py-2 rounded-xl text-[11px] sm:text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-blue-950 flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3 h-3 text-cyan-400 fill-cyan-400" />
              <span>Live Demo</span>
            </button>
            <button
              onClick={() => setIsEarlyAccessOpen(true)}
              className="px-3.5 sm:px-4 py-2 rounded-xl text-[11px] sm:text-xs font-black text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-md shadow-blue-500/25 flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>LAUNCH NOW</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      <EarlyAccessModal
        isOpen={isEarlyAccessOpen}
        onClose={() => setIsEarlyAccessOpen(false)}
      />

      <PitchGeneratorModal
        isOpen={isPitchGeneratorOpen}
        onClose={() => setIsPitchGeneratorOpen(false)}
        onOpenEarlyAccess={() => {
          setIsPitchGeneratorOpen(false);
          setIsEarlyAccessOpen(true);
        }}
      />
    </div>
  );
}
