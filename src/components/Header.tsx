import React from 'react';
import { Sparkles, ArrowRight, Laptop } from 'lucide-react';
import { SkylineLogo } from './SkylineLogo';

interface HeaderProps {
  onOpenEarlyAccess: () => void;
  onOpenPitchGenerator: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenEarlyAccess,
  onOpenPitchGenerator,
  onScrollToSection,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full shadow-xl shadow-blue-950/60">
      {/* Top Urgency & Daily Demand Strip */}
      <div className="w-full bg-gradient-to-r from-blue-950 via-blue-900/95 to-blue-950 border-b border-cyan-400/30 py-1.5 px-3 text-center">
        <p className="text-[10px] sm:text-xs font-bold tracking-wide text-slate-100 truncate">
          <span className="text-amber-300">⚠️ ONLY 2 SEATS LEFT</span>
          <span className="mx-1.5 text-cyan-400">·</span>
          <span>365-DAY DAILY BIRTHDAY DEMAND</span>
          <span className="hidden sm:inline mx-1.5 text-cyan-400">·</span>
          <span className="hidden sm:inline text-cyan-300">ORDERS START WITHIN 24 HOURS</span>
        </p>
      </div>

      {/* Main Navigation Bar */}
      <div className="w-full border-b-2 border-blue-500/40 bg-[#020617]/95 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Lockup */}
          <button
            type="button"
            onClick={() => onScrollToSection('hero')}
            className="flex items-center gap-3 cursor-pointer group shrink-0 text-left hover:opacity-95 transition-opacity"
            id="brand-logo-btn"
            aria-label="Skyline Software Home"
          >
            <SkylineLogo />
            <div className="hidden xl:block pl-3 border-l border-blue-900/80 leading-tight">
              <span className="text-[10px] font-bold tracking-wider uppercase text-cyan-300 block">
                PRO AUTOPILOT SYSTEM
              </span>
              <p className="text-[11px] text-slate-400 mt-0.5 whitespace-nowrap">
                24/7 Birthday Invite Business Software
              </p>
            </div>
          </button>

          {/* Desktop Navigation links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-semibold text-slate-200">
            <button
              id="nav-proof-btn"
              onClick={() => onScrollToSection('testimonials')}
              className="hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 text-cyan-300"
            >
              Real Payouts
            </button>
            <button
              id="nav-why-btn"
              onClick={() => onScrollToSection('why-business')}
              className="hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Daily Demand
            </button>
            <button
              id="nav-calculator-btn"
              onClick={() => onScrollToSection('pricing')}
              className="hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Earning Math
            </button>
            <button
              id="nav-features-btn"
              onClick={() => onScrollToSection('features')}
              className="hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              What&apos;s Included
            </button>
            <button
              id="nav-demo-btn"
              onClick={() => onScrollToSection('interactive-demo')}
              className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer text-blue-400 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Live Demo
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              id="header-pitch-script-btn"
              onClick={onOpenPitchGenerator}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-blue-950/60 hover:bg-blue-900/60 text-blue-100 border border-blue-500/40 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <Laptop className="w-3.5 h-3.5 text-cyan-400" />
              <span>Pitch Script</span>
            </button>

            <button
              id="header-early-access-btn"
              onClick={onOpenEarlyAccess}
              className="relative inline-flex items-center gap-1.5 px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl text-xs sm:text-sm font-black tracking-wide text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-500/40 ring-1 ring-cyan-300/40 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>LAUNCH NOW</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
