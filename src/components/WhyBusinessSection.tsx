import React from 'react';
import { CheckCircle2, ArrowRight, CalendarDays, Repeat, Zap, Share2 } from 'lucide-react';

interface WhyBusinessSectionProps {
  onOpenEarlyAccess: () => void;
}

export const WhyBusinessSection: React.FC<WhyBusinessSectionProps> = ({
  onOpenEarlyAccess,
}) => {
  const dailyDemandReasons = [
    {
      icon: CalendarDays,
      stat: '365 Days / Year',
      title: 'Zero Off-Season — Daily Demand',
      desc: 'Weddings only peak 4–5 months a year. Birthdays happen EVERY single day—3.8+ Crore celebrations every month across India, from Monday to Sunday.',
    },
    {
      icon: Zap,
      stat: '₹249 – ₹999 Impulse Buy',
      title: 'Instant Same-Day Decisions',
      desc: 'Parents plan birthday parties 3–10 days before the event and instantly pay ₹299, ₹499, or ₹999 upfront on UPI without long negotiations.',
    },
    {
      icon: Repeat,
      stat: 'Multiple Orders / Family',
      title: 'Built-In Repeat Customers',
      desc: 'One family celebrates kids’ birthdays, 1st birthday milestones, parents’ 50th/60th birthdays, and friends’ surprise parties all year long.',
    },
    {
      icon: Share2,
      stat: '50–150 Guests / Invite',
      title: 'Free Viral WhatsApp Referrals',
      desc: 'Every birthday invite link you sell gets shared across school parent groups and family WhatsApp chats—bringing free organic inquiries daily.',
    },
  ];

  const visualBenefits = [
    {
      title: '✅ Daily withdrawal',
      subtitle: 'Instant direct bank settlements of ₹2,000–₹12,000+ via UPI & Razorpay every day.',
      image: '/assets/aistudio/6704cd53d4e6e_images_d6b8472b.jpg',
      alt: 'Daily withdrawal directly to your bank account',
    },
    {
      title: '✅ 24 Hour Automation',
      subtitle: 'Your birthday storefront, ads & 3D invite customization run 24/7 on autopilot.',
      image: '/assets/aistudio/6704ce8507d96_download_dde40511.jpg',
      alt: '24 Hour Automation digital system',
    },
    {
      title: '✅ Monthly ₹30k–₹1L Income',
      subtitle: 'Predictable ₹30,000 to ₹1,00,000+/month powered by non-stop daily birthday demand.',
      image: '/assets/aistudio/6704d63edc06c_960x0_ddc1046a.webp',
      alt: 'Monthly income growth chart',
    },
    {
      title: '✅ Generate 2nd Source $$$',
      subtitle: 'Build steady side income in just 1–2 hours/day alongside your job, college, or home.',
      image: '/assets/aistudio/6704d216291c2_download1_0ea88e0e.jpg',
      alt: 'Generate 2nd Source of income toward financial freedom',
    },
  ];

  const operationalPerks = [
    '100% Advance Prepaid UPI Orders (No COD Headaches)',
    'Instant 2-Minute Digital Delivery From Your Phone',
    'Zero Inventory, Zero Printing & Zero Courier Delays',
    '1 Birthday Template Can Be Sold 1,000s of Times Daily',
  ];

  return (
    <section id="why-business" className="py-12 sm:py-20 bg-[#030712] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-5 sm:p-10 rounded-3xl bg-gradient-to-br from-blue-950/40 via-slate-900/90 to-slate-950 border border-blue-500/35 space-y-8 shadow-2xl shadow-blue-950/30">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-amber-300 block">
              🔥 Why Daily Birthday Demand Beats Every Seasonal Business
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white font-cinzel text-balance">
              WHY DAILY BIRTHDAY DEMAND NEVER STOPS
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Every day in India, over <strong className="text-white">12+ Lakh birthdays</strong> are celebrated—1st birthdays, kids superhero &amp; princess parties, sweet 16s, 25th bashes, and 50th/60th family milestones. Charge <strong className="text-cyan-300">₹299 – ₹999 prepaid</strong> per birthday package and deliver in 2 minutes straight from your phone.
            </p>
          </div>

          {/* 4 Daily Demand Engine Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {dailyDemandReasons.map((reason, idx) => {
              const Icon = reason.icon;
              return (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-2xl bg-[#020617]/90 border border-blue-500/30 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-cyan-400" />
                      </div>
                      <span className="text-[11px] font-bold text-cyan-300 tabular-nums">
                        {reason.stat}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-white leading-snug">
                      {reason.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {reason.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4 Visual Money & Freedom Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {visualBenefits.map((item, idx) => (
              <div
                key={idx}
                className="group rounded-2xl overflow-hidden bg-[#020617] border border-blue-500/35 hover:border-cyan-400/70 shadow-xl shadow-blue-950/30 transition-all flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-950 border-b border-blue-950">
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                  <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {operationalPerks.map((benefit, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-[#020617]/90 border border-blue-950 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-[13px] font-medium text-slate-200 leading-snug">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <div className="text-center pt-1">
            <button
              onClick={onOpenEarlyAccess}
              className="w-full sm:w-auto px-7 py-4 rounded-xl text-sm sm:text-base font-black text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-500/30 transition-all inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>YES I NEED TO LAUNCH</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
