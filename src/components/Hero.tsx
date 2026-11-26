import React from 'react';
import { Sparkles, Play, TrendingUp, CheckCircle2, ChevronRight, ExternalLink } from 'lucide-react';
import { BIRTHDAY_THEMES } from '../data/birthdayThemes';

interface HeroProps {
  onOpenEarlyAccess: () => void;
  onScrollToDemo: () => void;
  onScrollToCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenEarlyAccess,
  onScrollToDemo,
  onScrollToCalculator,
}) => {
  const heroCards = [
    {
      theme: BIRTHDAY_THEMES[0],
      tierLabel: '1st Birthday Safari',
      displayTitle: 'Baby Aarav Turns 1',
      priceTag: '₹499 Prepaid 3D',
    },
    {
      theme: BIRTHDAY_THEMES[1],
      tierLabel: 'Princess Garden',
      displayTitle: 'Ananya’s 5th Party',
      priceTag: '₹499 Prepaid 3D',
    },
    {
      theme: BIRTHDAY_THEMES[2],
      tierLabel: 'Neon Rooftop Bash',
      displayTitle: 'Riya’s 25th Milestone',
      priceTag: '₹299 – ₹499 Tier',
    },
    {
      theme: BIRTHDAY_THEMES[3],
      tierLabel: 'Golden Jubilee',
      displayTitle: 'Papa’s 60th Feast',
      priceTag: '₹999 VIP Portal',
    },
  ];

  return (
    <section id="hero" className="relative pt-5 pb-12 sm:pt-12 sm:pb-24 overflow-hidden">
      {/* Background glowing blue effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[900px] h-[340px] bg-gradient-to-br from-blue-600/20 via-cyan-500/10 to-transparent blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-60 h-60 bg-blue-500/10 rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Headline & Big Hook */}
        <div className="text-center max-w-5xl mx-auto space-y-4 sm:space-y-5">
          <p className="text-[11px] sm:text-sm tracking-[0.16em] sm:tracking-[0.2em] uppercase font-bold text-cyan-400 font-cinzel">
            LAUNCH YOUR OWN PROFITABLE DIGITAL BIRTHDAY INVITE BUSINESS
          </p>

          <h1 className="text-[26px] sm:text-5xl lg:text-[50px] font-extrabold tracking-tight text-white leading-[1.22] sm:leading-[1.18] text-balance">
            How to Earn{' '}
            <span className="text-[#FF2E2E] font-black tabular-nums">
              ₹30,000 to ₹1,00,000 Every Month
            </span>{' '}
            — Selling 3D Birthday Invitations With{' '}
            <span className="bg-[#ECFF38] text-slate-950 px-2 py-0.5 rounded-md font-black inline-block">
              24/7 Automated Software
            </span>{' '}
            On Your Phone
          </h1>

          {/* Strong Story Hook Card — Daily Demand Advantage */}
          <div className="max-w-3xl mx-auto p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-blue-950/60 to-slate-900/80 border border-blue-500/35 text-left sm:text-center space-y-2.5 shadow-lg shadow-blue-950/40">
            <p className="text-xs sm:text-base text-slate-200 leading-relaxed">
              Unlike weddings that only happen in certain seasons, <strong className="text-white">millions of birthdays happen EVERY SINGLE DAY across India</strong>—over <strong className="text-cyan-300">3.8 Crore+ birthdays every month</strong> with zero off-season! Parents &amp; friends happily pay <strong className="text-cyan-300 tabular-nums">₹249 – ₹999 prepaid</strong> on WhatsApp for interactive 3D birthday invites, kids cartoon themes, and milestone countdown portals.
            </p>
            <p className="text-xs sm:text-[15px] text-slate-300 leading-relaxed">
              Every single invite gets shared in WhatsApp groups of 50–150 parents &amp; relatives—creating <strong className="text-white">non-stop daily orders and instant UPI payouts</strong> while you work just 1–2 hours from your phone with <strong className="text-amber-300">zero coding, zero design skills, and 2-minute delivery</strong>.
            </p>
          </div>

          {/* 6 Core Deliverables Checklist */}
          <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3 max-w-4xl mx-auto text-left">
            {[
              'Complete Readymade Birthday Invitation Software & Storefront',
              '1,200+ Birthday Templates (1st Bday, Kids Themes, Milestone & 3D Web)',
              '365-Day Autopilot Order & 2-Minute Phone Delivery Setup',
              'Done-For-You Facebook & Instagram Ads Targeting Parents Daily',
              'Collect 100% Prepaid ₹249–₹999 UPI Orders Every Single Day',
              'Premium WhatsApp & Dedicated Technical Launch Support',
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-900/75 border border-blue-950/90 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-[13px] text-slate-200 font-medium leading-snug">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* White-Label Bonus Callout */}
          <div className="max-w-3xl mx-auto p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-blue-950/60 via-slate-900/90 to-blue-950/60 border border-amber-400/40 text-xs sm:text-sm text-amber-200 font-semibold leading-relaxed">
            🎁 Get Complete White-Label Birthday Invite Software With 100% Reselling Rights Worth <span className="text-white font-black tabular-nums">₹49,999/-</span> · <span className="text-cyan-300">⏰ Join Before Seat Gets Filled</span>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-1">
            <button
              id="hero-cta-early-access"
              onClick={onOpenEarlyAccess}
              className="w-full sm:w-auto px-7 py-4 rounded-xl text-sm sm:text-base font-black tracking-wide text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 group whitespace-nowrap min-h-[50px]"
            >
              <span>YES I NEED TO LAUNCH</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-cta-test-demo"
              onClick={onScrollToDemo}
              className="w-full sm:w-auto px-6 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base font-semibold text-white bg-blue-950/40 hover:bg-blue-900/50 border border-blue-500/40 backdrop-blur-sm transition-all cursor-pointer flex items-center justify-center gap-2.5 shadow-md shadow-blue-950/50 whitespace-nowrap min-h-[48px]"
            >
              <Play className="w-4 h-4 text-cyan-400 fill-cyan-400" />
              <span>Preview Live Birthday Demo</span>
            </button>
          </div>
        </div>

        {/* Hero Visual Mockup Grid featuring the 4 Birthday Theme Examples */}
        <div className="mt-10 sm:mt-14 relative max-w-5xl mx-auto">
          <div className="p-2.5 sm:p-4 rounded-2xl sm:rounded-3xl bg-gradient-to-b from-blue-950/50 via-slate-900/70 to-slate-950 border border-blue-500/30 shadow-2xl shadow-blue-950/60 backdrop-blur-md">
            {/* Top browser bar mockup */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 mb-2.5 sm:mb-3 rounded-xl bg-[#020617]/90 border border-blue-950 text-xs text-slate-400">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-red-500/80 shrink-0" />
                <span className="w-2 h-2 rounded-full bg-yellow-500/80 shrink-0" />
                <span className="w-2 h-2 rounded-full bg-cyan-500/80 shrink-0" />
                <a
                  href="#interactive-demo"
                  className="ml-1.5 font-mono text-[10px] sm:text-[11px] text-cyan-300 hover:text-white underline underline-offset-2 flex items-center gap-1 truncate max-w-[185px] sm:max-w-none"
                >
                  <span className="truncate">https://bdayjoy.store/live-demo</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
              <a
                href="#interactive-demo"
                className="flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-cyan-300 hover:text-white bg-blue-500/20 px-2 py-1 rounded-lg border border-blue-500/40 whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3 h-3 text-cyan-400" />
                <span>Interactive Live Demo ↗</span>
              </a>
            </div>

            {/* 4 Birthday Themed Visual Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
              {heroCards.map((card) => (
                <div
                  key={card.theme.id}
                  onClick={onScrollToDemo}
                  className="group relative rounded-xl sm:rounded-2xl overflow-hidden border border-blue-500/30 bg-slate-900 shadow-lg hover:border-cyan-400 transition-all cursor-pointer"
                >
                  <div className="aspect-[9/14] overflow-hidden">
                    <img
                      src={card.theme.image}
                      alt={card.theme.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent flex flex-col justify-end p-2.5 sm:p-3 text-left">
                    <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-cyan-300">
                      {card.tierLabel}
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-white mt-0.5">{card.displayTitle}</p>
                    <p className="text-[10px] text-cyan-300 font-medium tabular-nums">{card.priceTag}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom daily demand math ticker */}
            <div className="mt-3 sm:mt-4 p-3 rounded-xl bg-gradient-to-r from-blue-950/80 via-slate-900/90 to-blue-950/80 border border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs sm:text-sm">
              <div className="flex items-start sm:items-center gap-2 text-cyan-300">
                <TrendingUp className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5 sm:mt-0" />
                <span className="text-slate-200 tabular-nums leading-snug">
                  <strong className="text-cyan-300">Daily Demand Math:</strong> 2–7 Daily Prepaid Orders × ₹499 = ₹30,000 to ₹1,00,000+ / Month
                </span>
              </div>
              <button
                onClick={onScrollToCalculator}
                className="text-cyan-300 font-semibold hover:underline flex items-center gap-1 text-xs cursor-pointer sm:ml-auto whitespace-nowrap"
              >
                <span>Open Daily Earning Calculator</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
