import React, { useState } from 'react';
import { Check, TrendingUp } from 'lucide-react';
import { PRICING_PACKAGES } from '../data/birthdayThemes';

interface PricingCalculatorProps {
  onOpenEarlyAccess: () => void;
}

export const PricingCalculator: React.FC<PricingCalculatorProps> = ({ onOpenEarlyAccess }) => {
  const [ordersPerMonth, setOrdersPerMonth] = useState<number>(120);
  const [avgPrice, setAvgPrice] = useState<number>(499);

  const monthlyRevenue = ordersPerMonth * avgPrice;
  const annualRevenue = monthlyRevenue * 12;
  const dailyOrders = (ordersPerMonth / 30).toFixed(1);

  return (
    <section id="pricing" className="py-12 sm:py-20 bg-[#030712] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Market & Daily Demand Banner */}
        <div className="max-w-4xl mx-auto text-center space-y-3 mb-10 sm:mb-12">
          <p className="text-[11px] sm:text-sm tracking-[0.18em] font-bold text-cyan-400 uppercase font-cinzel">
            WHY BIRTHDAY DEMAND IN INDIA IS DAILY &amp; UNSTOPPABLE
          </p>
          <h2 className="text-2xl sm:text-5xl font-black text-white tracking-tight font-cinzel text-balance">
            3.8 CRORE+ BIRTHDAYS EVERY MONTH · 12+ LAKH PARTIES DAILY
          </h2>
          <p className="text-sm sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Every single day across India, parents and friends look for 1st Birthday invitations, Kids Cartoon/Princess themes, Sweet 16 videos, and 50th/60th Milestone websites. Families happily pay <strong className="text-white tabular-nums">₹249 to ₹999+</strong> (with <strong className="text-cyan-300 tabular-nums">₹499 prepaid</strong> as the fastest impulse-buy sweet spot) in advance via UPI—with zero printing cost and zero shipping hassle.
          </p>
        </div>

        {/* Interactive Revenue Calculator Section */}
        <div id="calculator" className="mb-12 sm:mb-16 p-4 sm:p-10 rounded-3xl bg-gradient-to-br from-blue-950/40 via-slate-900 to-slate-950 border border-blue-500/40 shadow-2xl shadow-blue-950/50 relative">
          
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center justify-center gap-1.5 mb-2">
              <TrendingUp className="w-4 h-4" />
              Monthly Daily-Demand Earning Simulator
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-cinzel">
              DO THE ₹30,000 – ₹1,00,000 MATH
            </h3>
            <p className="text-sm text-slate-300 mt-1.5">
              Pick a daily order target below or slide to calculate your monthly take-home profit:
            </p>
          </div>

          {/* Quick 3-Tier Earning Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div 
              onClick={() => { setOrdersPerMonth(60); setAvgPrice(499); }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer text-center ${
                ordersPerMonth === 60 && avgPrice === 499
                  ? 'bg-blue-600/25 border-cyan-400 shadow-lg' 
                  : 'bg-black/50 border-blue-950 hover:border-blue-900'
              }`}
            >
              <span className="text-xs text-slate-400 block font-medium">Just 2 Orders / Day</span>
              <p className="text-lg font-bold text-white mt-1 tabular-nums">60 Orders @ ₹499</p>
              <p className="text-2xl font-black text-cyan-300 mt-1 tabular-nums">= ₹29,940 / mo</p>
            </div>

            <div 
              onClick={() => { setOrdersPerMonth(120); setAvgPrice(499); }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer text-center ${
                ordersPerMonth === 120 && avgPrice === 499
                  ? 'bg-blue-600/25 border-cyan-400 shadow-lg' 
                  : 'bg-black/50 border-blue-950 hover:border-blue-900'
              }`}
            >
              <span className="text-xs text-cyan-300 block font-medium">4 Orders / Day (Autopilot)</span>
              <p className="text-lg font-bold text-white mt-1 tabular-nums">120 Orders @ ₹499</p>
              <p className="text-2xl font-black text-cyan-300 mt-1 tabular-nums">= ₹59,880 / mo</p>
            </div>

            <div 
              onClick={() => { setOrdersPerMonth(200); setAvgPrice(499); }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer text-center ${
                ordersPerMonth === 200 && avgPrice === 499
                  ? 'bg-blue-600/25 border-cyan-400 shadow-lg' 
                  : 'bg-black/50 border-blue-950 hover:border-blue-900'
              }`}
            >
              <span className="text-xs text-blue-300 block font-medium">~6.6 Orders / Day</span>
              <p className="text-lg font-bold text-white mt-1 tabular-nums">200 Orders @ ₹499</p>
              <p className="text-2xl font-black text-cyan-300 mt-1 tabular-nums">= ₹99,800 / mo</p>
            </div>
          </div>

          {/* Interactive Sliders */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-black/60 p-6 sm:p-8 rounded-2xl border border-blue-950">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-slate-300">Birthday Invites Sold / Month:</span>
                  <span className="text-cyan-300 font-bold text-lg tabular-nums">
                    {ordersPerMonth} orders ({dailyOrders}/day)
                  </span>
                </div>
                <input 
                  type="range"
                  min={30}
                  max={250}
                  step={10}
                  value={ordersPerMonth}
                  onChange={(e) => setOrdersPerMonth(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-slate-400 tabular-nums">
                  <span>30 (1/day)</span>
                  <span>60 (2/day)</span>
                  <span>120 (4/day)</span>
                  <span>200 (6.6/day)</span>
                  <span>250 (8.3/day)</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-slate-300">Prepaid Invite Package Price:</span>
                  <span className="text-cyan-300 font-bold text-lg tabular-nums">₹{avgPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  {[249, 299, 499, 999].map((priceOption) => (
                    <button
                      key={priceOption}
                      type="button"
                      onClick={() => setAvgPrice(priceOption)}
                      className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold tabular-nums transition-all cursor-pointer border ${
                        avgPrice === priceOption
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-cyan-400 shadow-md'
                          : 'bg-slate-900 text-slate-300 border-blue-950 hover:border-blue-500/40'
                      }`}
                    >
                      ₹{priceOption.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Simulated Earnings Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-950/60 via-slate-900 to-black border border-blue-500/40 text-center space-y-3">
              <span className="text-xs uppercase tracking-wider font-bold text-cyan-400">
                Your 100% Upfront Monthly Earnings
              </span>
              <div className="text-3xl sm:text-5xl font-black text-white flex items-center justify-center gap-1 tabular-nums">
                <span>₹{monthlyRevenue.toLocaleString('en-IN')}</span>
                <span className="text-sm font-normal text-slate-400">/ month</span>
              </div>
              <p className="text-xs text-cyan-300 font-medium tabular-nums">
                Annual Run-Rate: ₹{annualRevenue.toLocaleString('en-IN')} / year
              </p>
              <p className="text-[11px] text-slate-400 max-w-sm mx-auto leading-relaxed pt-2 border-t border-blue-950 tabular-nums">
                At 2 minutes per phone setup, {ordersPerMonth} birthday invites takes only ~{Math.max(1, Math.round((ordersPerMonth * 2) / 60))} hours total all month—all from your smartphone.
              </p>
            </div>
          </div>
        </div>

        {/* The 3 Prepaid Client Packages */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-cinzel">
              YOUR PREPAID SERVICE PACKAGES (COLLECT 100% UPFRONT)
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Every rupee paid by parents, friends &amp; party planners lands straight in your bank account before delivery:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PRICING_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all relative ${
                  pkg.highlight
                    ? 'bg-gradient-to-b from-blue-950/50 via-slate-900 to-blue-950/40 border-2 border-cyan-400 shadow-2xl shadow-blue-500/20'
                    : 'bg-slate-900/40 border border-blue-950 hover:border-blue-500/30'
                }`}
              >
                {pkg.popularBadge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white text-xs font-bold uppercase tracking-wider shadow-md whitespace-nowrap">
                    {pkg.popularBadge}
                  </div>
                )}

                <div>
                  <div className="mb-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-cinzel">
                      PREPAID PACKAGE
                    </span>
                    <h4 className="text-xl font-extrabold text-white mt-1 font-cinzel">
                      {pkg.name}
                    </h4>
                    <div className="mt-2.5 flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-black text-white tabular-nums">{pkg.price}</span>
                      <span className="text-xs text-slate-400 font-medium">/ 100% upfront</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-2">{pkg.tagline}</p>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-blue-950 text-xs sm:text-sm text-slate-300">
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-blue-950 space-y-3">
                  <div className="text-[11px] text-slate-400">
                    <strong className="text-slate-200">Ideal for:</strong> {pkg.idealFor}
                  </div>
                  <button
                    onClick={onOpenEarlyAccess}
                    className={`w-full py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      pkg.highlight
                        ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white hover:from-blue-500 hover:to-cyan-400 shadow-md shadow-blue-500/30'
                        : 'bg-white/10 hover:bg-white/15 text-white border border-white/10'
                    }`}
                  >
                    Start Selling This Today
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
