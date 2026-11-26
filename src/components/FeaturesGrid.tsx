import React from 'react';
import {
  CheckCircle2,
  Laptop,
  Megaphone,
  Headphones,
  ArrowRight,
  Gift,
} from 'lucide-react';

interface FeaturesGridProps {
  onOpenEarlyAccess: () => void;
}

export const FeaturesGrid: React.FC<FeaturesGridProps> = ({ onOpenEarlyAccess }) => {
  const packagesInside = [
    {
      num: '01',
      badge: 'SOFTWARE + 1,200+ TEMPLATES',
      icon: Laptop,
      image: '/assets/aistudio/6777e90f5b122_Artificial-Intelligence-5__1__42eab7e9.jpg',
      imageAlt: 'Automated 3D Birthday Invitation Software & Storefront',
      title: '1) Complete Autopilot Software, Store & 1,200+ Birthday Templates',
      items: [
        'High-Converting Branded Birthday Storefront & Custom Domain Support',
        'Automated Order & Instant 2-Minute Customization From Phone',
        'FREE 1,200+ Templates (1st Birthday, Superhero, Princess, Jungle Safari, Sweet 16, 50th/60th Milestone)',
        '100% Commercial Reselling Rights — 1 Template Can Be Sold 1,000s of Times Daily',
      ],
    },
    {
      num: '02',
      badge: 'DONE-FOR-YOU DAILY ADS ENGINE',
      icon: Megaphone,
      image: '/assets/aistudio/6777e98d69d66_Advertising.jpeg__1__c0035d02.webp',
      imageAlt: 'Done-For-You Facebook & Instagram Advertising Setup for Daily Birthday Orders',
      title: '2) Done-For-You Facebook & Instagram Ads Launch',
      items: [
        'Proven High-Converting Birthday Video & Reel Ad Creatives Ready',
        'Done-For-You Meta Ad Account & Instagram Storefront Setup',
        'Laser-Targeted Ads Reaching Parents & Party Planners Every Single Day',
        'Same-Day Ads Live — Start Getting 100% Advance Prepaid Orders Within 24–48 Hours',
      ],
    },
    {
      num: '03',
      badge: 'HANDS-ON SUPPORT CELL',
      icon: Headphones,
      image: '/assets/aistudio/6777ea05dc066_Blog_customercare_1500x884-1_acc6089b.jpg',
      imageAlt: 'Dedicated Customer Care and 1-on-1 Launch Support Team',
      title: '3) Dedicated Support Cell & 1-on-1 Launch Support',
      items: [
        'Premium WhatsApp & Dedicated Technical Support Team',
        'We Help Till Your Birthday Invite Store Generates Daily Sales',
        'Zero Coding, Zero Graphic Design & Zero Tech Staff Required',
        'Manage Client Orders & Daily UPI Payouts Effortlessly From Your Phone',
      ],
    },
  ];

  return (
    <section id="features" className="py-12 sm:py-20 bg-[#030712] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[11px] sm:text-sm tracking-[0.2em] font-bold text-cyan-400 uppercase font-cinzel">
            EVERYTHING DONE-FOR-YOU TO LAUNCH IN 24 HOURS
          </p>
          <h2 className="text-2xl sm:text-5xl font-black text-white tracking-tight font-cinzel mt-2 text-balance">
            WHAT YOU GET INSIDE THIS PACKAGE
          </h2>
        </div>

        {/* 3 Visual Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {packagesInside.map((pkg, idx) => {
            const Icon = pkg.icon;
            return (
              <div
                key={idx}
                className="rounded-3xl bg-slate-900/65 border border-blue-500/35 hover:border-cyan-400/60 transition-all overflow-hidden flex flex-col shadow-xl shadow-blue-950/30"
              >
                {/* Respectively Mapped Visual Banner */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950 border-b border-blue-950">
                  <img
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950/90 border border-cyan-400/40 text-[10px] font-bold tracking-wider uppercase text-cyan-300">
                      {pkg.badge}
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-blue-600/90 border border-cyan-300/40 flex items-center justify-center text-white font-black text-xs font-cinzel">
                      {pkg.num}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                      {pkg.title}
                    </h3>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-blue-950/80">
                    {pkg.items.map((line, lIdx) => (
                      <div key={lIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ultimate Bonus Bundle Box */}
        <div className="p-5 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-blue-950/60 border border-cyan-400/40 flex flex-col lg:flex-row items-center justify-between gap-5 shadow-2xl shadow-blue-950/40">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Gift className="w-4 h-4 shrink-0" />
              <span>🎁 Get FREE Bonus Worth ₹18,000/- + White-Label Rights Worth ₹49,999/-</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white font-cinzel text-balance">
              THE ULTIMATE 3D BIRTHDAY INVITE SOFTWARE + 1,200+ TEMPLATE BUNDLE
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Includes Custom Storefront &amp; Software Setup · Daily Facebook &amp; Instagram Ads Management · Hands-On 1-on-1 Launch Support · Lifetime FREE Template Updates &amp; Unlimited Downloads.
            </p>
          </div>

          <button
            onClick={onOpenEarlyAccess}
            className="w-full lg:w-auto px-7 py-4 rounded-xl text-sm sm:text-base font-black text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>YES I NEED TO LAUNCH</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
