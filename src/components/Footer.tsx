import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { SkylineLogo } from './SkylineLogo';

interface FooterProps {
  onOpenEarlyAccess: () => void;
  onOpenPitchGenerator: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenEarlyAccess,
  onOpenPitchGenerator,
  onScrollToSection,
}) => {
  return (
    <footer className="bg-[#020617] border-t border-blue-950 text-white relative overflow-hidden">
      {/* Top Closing Call to Action */}
      <div className="py-12 sm:py-16 border-b border-blue-950 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 sm:space-y-5 relative">
          <p className="text-[11px] sm:text-sm tracking-[0.2em] font-bold text-amber-300 uppercase font-cinzel">
            ⏰ JOIN BEFORE SEAT GETS FILLED · 365-DAY DAILY BIRTHDAY DEMAND
          </p>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-cinzel text-balance leading-tight">
            Get Complete Readymade 3D Birthday Invitation Software That Generates{' '}
            <span className="text-[#FF2E2E] tabular-nums">₹30,000 – ₹1,00,000+ / Month</span>{' '}
            <span className="bg-[#ECFF38] text-slate-950 px-2 py-0.5 rounded inline-block">
              on Autopilot
            </span>
          </h2>

          <p className="text-sm sm:text-lg text-cyan-300 font-bold max-w-3xl mx-auto">
            Lifetime FREE Birthday Template Updates &amp; Software Access + Unlimited Downloads
          </p>

          <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Includes complete White-Label Birthday Software worth ₹49,999/-, 1,200+ kids &amp; milestone templates, Done-For-You Daily Meta Ads setup, and Free Bonus worth ₹18,000/- — same-day setup, orders start within 24 hours.
          </p>

          {/* Big CTA */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={onOpenEarlyAccess}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm sm:text-base font-black text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-xl shadow-blue-500/30 transition-all hover:scale-[1.03] cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap min-h-[50px]"
            >
              <span>YES I NEED TO LAUNCH</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={onOpenPitchGenerator}
              className="w-full sm:w-auto px-6 py-3.5 sm:py-4 rounded-xl text-xs sm:text-sm font-semibold text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-900 border border-blue-950 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap min-h-[48px]"
            >
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span>Copy Client Pitch Script</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Brand & Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 pb-24 sm:pb-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
            <SkylineLogo size="sm" />
            <p className="text-xs text-slate-400 sm:pl-3 sm:border-l sm:border-blue-950">
              100% Prepaid ₹299–₹999 Orders · Runs 24/7 on Your Phone
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs text-slate-400">
            <button onClick={() => onScrollToSection('testimonials')} className="hover:text-cyan-300 cursor-pointer">
              Real Payouts
            </button>
            <button onClick={() => onScrollToSection('why-business')} className="hover:text-cyan-300 cursor-pointer">
              Daily Demand
            </button>
            <button onClick={() => onScrollToSection('pricing')} className="hover:text-cyan-300 cursor-pointer">
              Earning Math
            </button>
            <button onClick={() => onScrollToSection('features')} className="hover:text-cyan-300 cursor-pointer">
              What&apos;s Included
            </button>
            <button onClick={() => onScrollToSection('interactive-demo')} className="hover:text-cyan-300 cursor-pointer">
              Live Demo
            </button>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-blue-950 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Skyline™ Software · Automated Birthday Invite Business System. All rights reserved.</p>
          <span className="text-cyan-400 font-semibold">Zero Off-Season · 100% Upfront Daily Collections</span>
        </div>
      </div>
    </footer>
  );
};
