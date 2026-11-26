import React from 'react';
import { Laptop, Globe, Users, CreditCard, ArrowRight, RefreshCw, Box, Truck, Building2, Printer } from 'lucide-react';

interface BusinessModelFlowProps {
  onOpenEarlyAccess: () => void;
}

export const BusinessModelFlow: React.FC<BusinessModelFlowProps> = ({ onOpenEarlyAccess }) => {
  return (
    <section className="py-20 bg-[#030712] border-y border-blue-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Statement Banner */}
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-14">
          <span className="text-xs sm:text-sm uppercase tracking-[0.2em] font-bold text-cyan-400 font-cinzel">
            Works 24/7 On Complete Autopilot
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight font-cinzel">
            THIS READY-MADE SOFTWARE WORKS FOR YOU 24/7.
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-cyan-300 font-serif italic">
            THIS IS YOUR DIGITAL PRODUCTION ENGINE.
          </p>
          <p className="text-base text-slate-300 max-w-2xl mx-auto">
            Couples have stopped using boring paper cards. Use this autopilot system to deliver modern luxury wedding websites and collect ₹1,999–₹2,999 per order.
          </p>
        </div>

        {/* The Business Model Loop Card */}
        <div className="max-w-4xl mx-auto p-6 sm:p-10 rounded-3xl bg-slate-900/60 border border-blue-500/30 backdrop-blur-md shadow-2xl shadow-blue-950/50 relative">
          
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Think about it:</span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1">That&apos;s the entire business model:</h3>
          </div>

          {/* Loop Diagram */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 relative">
            
            {/* Step 1 */}
            <div className="p-5 rounded-2xl bg-[#020617] border border-blue-900/60 text-center relative group hover:border-cyan-400 transition-all">
              <div className="w-12 h-12 mx-auto rounded-xl bg-blue-500/20 text-cyan-400 flex items-center justify-center mb-3">
                <Laptop className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">Step 1</span>
              <h4 className="text-base sm:text-lg font-bold text-white mt-1">Autopilot Software</h4>
              <p className="text-xs text-slate-400 mt-1">Your ready 3D engine</p>
            </div>

            {/* Step 2 */}
            <div className="p-5 rounded-2xl bg-[#020617] border border-blue-900/60 text-center relative group hover:border-cyan-400 transition-all">
              <div className="w-12 h-12 mx-auto rounded-xl bg-blue-500/20 text-cyan-400 flex items-center justify-center mb-3">
                <Globe className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">Step 2</span>
              <h4 className="text-base sm:text-lg font-bold text-white mt-1">Wedding Website</h4>
              <p className="text-xs text-slate-400 mt-1">Personalized in minutes</p>
            </div>

            {/* Step 3 */}
            <div className="p-5 rounded-2xl bg-[#020617] border border-blue-900/60 text-center relative group hover:border-cyan-400 transition-all">
              <div className="w-12 h-12 mx-auto rounded-xl bg-blue-500/20 text-cyan-400 flex items-center justify-center mb-3">
                <Users className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">Step 3</span>
              <h4 className="text-base sm:text-lg font-bold text-white mt-1">Couple</h4>
              <p className="text-xs text-slate-400 mt-1">Shares across 500+ guests</p>
            </div>

            {/* Step 4 */}
            <div className="p-5 rounded-2xl bg-[#020617] border border-cyan-500/40 text-center relative group hover:border-cyan-300 transition-all shadow-lg shadow-cyan-500/10">
              <div className="w-12 h-12 mx-auto rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center mb-3">
                <CreditCard className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">Step 4</span>
              <h4 className="text-base sm:text-lg font-bold text-white mt-1">Advance Payment</h4>
              <p className="text-xs text-cyan-300 font-semibold mt-1 tabular-nums">₹1,999 – ₹2,999 in bank</p>
            </div>

          </div>

          {/* Repeat Reinforcement Banner */}
          <div className="mt-8 p-4 rounded-xl bg-blue-500/10 border border-blue-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm sm:text-base">
              <RefreshCw className="w-5 h-5 text-cyan-400 animate-spin-slow shrink-0" />
              <span>Again: Software → Wedding Website → Couple → Advance UPI Payment</span>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-200 border border-cyan-500/30 whitespace-nowrap">
              Runs 365 Days · 24/7 Autopilot
            </span>
          </div>

        </div>

        {/* The Laptop-Only Advantage Grid */}
        <div className="mt-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-xl sm:text-3xl font-extrabold text-white font-cinzel">
              YOUR BUSINESS CAN LIVE INSIDE YOUR LAPTOP
            </h3>
            <p className="text-sm sm:text-base text-slate-300 mt-2">
              Compare this to traditional invitation printing businesses that require lakhs in upfront machinery:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 max-w-5xl mx-auto">
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-blue-950 text-center flex flex-col items-center justify-center">
              <Printer className="w-6 h-6 text-rose-400 mb-2" />
              <p className="text-xs text-slate-400">No printing machine</p>
              <span className="text-xs font-bold text-cyan-400 mt-1">₹0 Machine Cost</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-blue-950 text-center flex flex-col items-center justify-center">
              <Box className="w-6 h-6 text-rose-400 mb-2" />
              <p className="text-xs text-slate-400">No inventory</p>
              <span className="text-xs font-bold text-cyan-400 mt-1">Zero Stock Waste</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-blue-950 text-center flex flex-col items-center justify-center">
              <Building2 className="w-6 h-6 text-rose-400 mb-2" />
              <p className="text-xs text-slate-400">No warehouse</p>
              <span className="text-xs font-bold text-cyan-400 mt-1">Zero Rent</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-blue-950 text-center flex flex-col items-center justify-center">
              <Truck className="w-6 h-6 text-rose-400 mb-2" />
              <p className="text-xs text-slate-400">No courier delays</p>
              <span className="text-xs font-bold text-cyan-400 mt-1">Instant Link Share</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-blue-950 text-center flex flex-col items-center justify-center">
              <Box className="w-6 h-6 text-rose-400 mb-2" />
              <p className="text-xs text-slate-400">No physical stock</p>
              <span className="text-xs font-bold text-cyan-400 mt-1">100% Digital Asset</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-blue-950 text-center flex flex-col items-center justify-center">
              <Laptop className="w-6 h-6 text-cyan-400 mb-2" />
              <p className="text-xs text-slate-400">No office required</p>
              <span className="text-xs font-bold text-cyan-300 mt-1">Work from Anywhere</span>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm sm:text-base text-slate-300">
              You&apos;re creating a digital service that can be delivered through a{' '}
              <strong className="text-cyan-300 font-semibold">single interactive link</strong> on WhatsApp.
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              And the software becomes your unstoppable production engine.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
