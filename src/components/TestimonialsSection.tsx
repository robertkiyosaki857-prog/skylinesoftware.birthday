import React, { useState } from 'react';
import {
  CheckCircle2,
  Maximize2,
  X,
  ArrowRight,
  Clock,
  XCircle,
} from 'lucide-react';

interface TestimonialsSectionProps {
  onOpenEarlyAccess: () => void;
}

interface ProofItem {
  id: string;
  titlePrefix: string;
  titleRed: string;
  titleMiddle: string;
  titleYellow: string;
  name: string;
  locationOrRole: string;
  subStat: string;
  quote: string;
  englishTakeaway: string;
  image: string;
  bannerImage?: string;
}

const PROOF_ITEMS: ProofItem[] = [
  {
    id: 'sankalp-35k',
    titlePrefix: 'Sankalp has ',
    titleRed: 'generated ₹35,279',
    titleMiddle: ' in ',
    titleYellow: 'just 7 days',
    name: 'Sankalp',
    locationOrRole: '121 Prepaid Payments in 7 Days · ₹5,039.86 Daily Avg (+128.2% Growth)',
    subStat: '₹35,279.00 Collected in 7 Days · Non-Stop Daily Birthday Orders',
    quote:
      'Because birthday parties happen 365 days a year—not just during one holiday season—Sankalp’s automated Birthday Invitation Store collected 121 prepaid payments totaling ₹35,279 in just 7 days (averaging ₹5,039/day with up to ₹8.2k single-day spikes!).',
    englishTakeaway: 'Daily birthday demand brings orders 7 days a week.',
    image: '/assets/aistudio/6739f73cb75b1_66e9a4a9521f7_Untitleddesign_47299b18.jpg',
    bannerImage: '/assets/aistudio/6739f6e3d3c32_Screenshot2024-11-17193244_f97390a7.png',
  },
  {
    id: 'rupa-das-40k',
    titlePrefix: 'Rupa Das ',
    titleRed: 'makes ₹40,000 per month',
    titleMiddle: ' with her ',
    titleYellow: 'online store',
    name: 'Rupa Das',
    locationOrRole: '₹1,17,355.00 Collected in 90 Days · 246 Captured UPI Orders (₹299 & ₹499)',
    subStat: '246 Captured Payments · Consistent ₹40,000/Month From Home',
    quote:
      'Rupa Das had zero coding or graphic design background. Parents happily pay ₹299 and ₹499 upfront via UPI every evening for her 3D birthday invites—helping her collect ₹1,17,355 over 90 days (~₹40,000 every single month) straight from home.',
    englishTakeaway: '₹299 & ₹499 impulse orders build steady ₹40k/mo income.',
    image: '/assets/aistudio/6739f7f2bfba1_66e9a4bd98d70_ih2_b3138558.jpeg',
    bannerImage: '/assets/aistudio/6739f822e73d1_Screenshot2024-11-17193803_5ea1d7a7.png',
  },
  {
    id: 'jatin-daily-deposits',
    titlePrefix: 'Jatin gets ',
    titleRed: 'daily deposit of ₹4,582 – ₹12,277',
    titleMiddle: ' straight ',
    titleYellow: 'into his bank',
    name: 'Jatin',
    locationOrRole: 'Processed Bank Settlements: ₹12,277.98 · ₹8,087.46 · ₹4,582.06 · ₹4,386.78',
    subStat: 'Automated Daily Bank Settlements · Zero Manual Follow-Ups',
    quote:
      'With birthdays happening every single day across India, Jatin never waits weeks for a client invoice. His Razorpay settlement dashboard shows continuous processed payouts of ₹4,582 to ₹12,277 hitting his bank account on autopilot.',
    englishTakeaway: 'Daily bank settlements from year-round birthday demand.',
    image: '/assets/aistudio/66e9a4d051fd7_jj_f88da22e.jpeg',
    bannerImage: '/assets/aistudio/6739f9288baab_Screenshot2024-11-17194222__1__8a4fa138.png',
  },
  {
    id: 'rohit-shetty-day2',
    titlePrefix: 'Rohit Shetty ',
    titleRed: 'made ₹4,233',
    titleMiddle: ' in the ',
    titleYellow: '2nd Day of Launch',
    name: 'Rohit Shetty',
    locationOrRole: '17 Captured ₹249 UPI Payments in 1 Day · Instant 48-Hour Results',
    subStat: '₹4,233.00 Collected Today · 17 Captured Payments · ₹0 Refunds',
    quote:
      'On just Day 2 of launching his birthday invitation store, Rohit Shetty collected 17 back-to-back ₹249 UPI payments (₹4,233 in a single day!) as parents rushed to buy ready-made birthday invites for upcoming weekend celebrations.',
    englishTakeaway: '17 orders on Day 2 — ₹249/₹499 birthday invites sell fast.',
    image: '/assets/aistudio/67051a28ac2ec_Untitleddesign_7361bd10.png',
    bannerImage: '/assets/aistudio/6739fb0c369ba_Screenshot2024-11-17195029_432ef5f8.png',
  },
];

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  onOpenEarlyAccess,
}) => {
  const [zoomedItem, setZoomedItem] = useState<ProofItem | null>(null);

  return (
    <section
      id="testimonials"
      className="py-12 sm:py-20 bg-gradient-to-b from-[#030712] via-[#050b1a] to-[#030712] border-y border-blue-950 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center space-y-3 sm:space-y-4 mb-10 sm:mb-12">
          <p className="text-[11px] sm:text-sm tracking-[0.2em] font-bold text-cyan-400 uppercase font-cinzel">
            REAL CASE STUDIES · DAILY BIRTHDAY DEMAND RESULTS
          </p>

          <h2 className="text-2xl sm:text-5xl font-black text-white tracking-tight font-cinzel text-balance leading-tight">
            🔥 OUR STUDENTS &amp; PARTNERS RESULTS 🔥
          </h2>

          <p className="text-sm sm:text-xl text-cyan-300 font-semibold">
            We Help Till Your Birthday Invite Store Generates Daily Sales
          </p>
        </div>

        {/* 4 Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
          {PROOF_ITEMS.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl bg-slate-900/75 border border-blue-500/30 hover:border-cyan-400/60 transition-all overflow-hidden shadow-2xl shadow-blue-950/40 flex flex-col"
            >
              {/* Bold White Card Header with Red Earnings & Yellow Highlight */}
              <div className="bg-white px-4 py-4 sm:px-7 sm:py-6 border-b border-slate-200">
                <h3 className="text-lg sm:text-2xl lg:text-[26px] font-black text-slate-950 leading-[1.3] tracking-tight">
                  <span>{item.titlePrefix}</span>
                  <span className="text-[#FF0000] tabular-nums">{item.titleRed}</span>
                  <span>{item.titleMiddle}</span>
                  <span className="bg-[#ECFF38] text-slate-950 px-1.5 py-0.5 box-decoration-clone">
                    {item.titleYellow}
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-semibold mt-1.5 sm:mt-2">
                  {item.locationOrRole}
                </p>
              </div>

              {/* Full Uncropped Case Study Photo + Razorpay Screenshot */}
              <div
                onClick={() => setZoomedItem(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setZoomedItem(item);
                  }
                }}
                aria-label={`Zoom full screenshot proof for ${item.name}`}
                className="relative bg-gradient-to-b from-[#04091a] to-[#020617] cursor-pointer group border-b border-blue-950 flex flex-col items-center justify-center p-3 sm:p-5 gap-3"
              >
                <img
                  src={item.image}
                  alt={`${item.titlePrefix}${item.titleRed}${item.titleMiddle}${item.titleYellow}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[580px] object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                />

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/90 border border-blue-500/30 text-[11px] font-semibold text-cyan-300 group-hover:text-white group-hover:border-cyan-400 transition-colors">
                  <Maximize2 className="w-3 h-3" />
                  <span>Tap Screenshot for Full Screen Zoom</span>
                </span>
              </div>

              {/* Student Story Footer */}
              <div className="p-4 sm:p-6 space-y-3 bg-slate-950/90">
                <div className="flex items-start sm:items-center gap-2 text-xs text-cyan-300 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5 sm:mt-0" />
                  <span>{item.subStat}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{item.quote}</p>

                <div className="pt-3 border-t border-blue-950/80 flex items-center justify-between gap-3 text-xs">
                  <span className="text-amber-300 font-semibold">{item.englishTakeaway}</span>
                  <button
                    type="button"
                    onClick={() => setZoomedItem(item)}
                    className="text-slate-300 hover:text-white underline underline-offset-2 shrink-0 cursor-pointer"
                  >
                    Inspect Proof
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* What Happens 30 Days From Now? Choice Box */}
        <div className="mt-10 sm:mt-14 max-w-5xl mx-auto p-5 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900 via-[#040a18] to-blue-950/50 border border-blue-500/40 shadow-2xl space-y-6 sm:space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Clock className="w-4 h-4" />
              <span>The Choice Has To Be Made Soon</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-black text-white font-cinzel">
              What Happens 30 Days From Now?
            </h3>
            <p className="text-sm sm:text-base text-slate-300">
              What will the next 30 days look like for you? Will you……
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {/* Option A */}
            <div className="p-4 sm:p-6 rounded-2xl bg-red-950/20 border border-red-500/30 space-y-2">
              <div className="flex items-center gap-2 text-red-400 font-bold text-sm uppercase">
                <XCircle className="w-5 h-5 shrink-0" />
                <span>Option A: Do Nothing</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Keep scrolling social media watching others share their daily Razorpay payouts while millions of birthdays are celebrated every single day without you earning a single rupee?
              </p>
            </div>

            {/* Option B */}
            <div className="p-4 sm:p-6 rounded-2xl bg-blue-950/40 border border-cyan-400/50 space-y-2">
              <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm uppercase">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Option B: Launch On Autopilot</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Launch your own Autopilot 3D Birthday Invitation Software Business today and start collecting daily ₹249–₹999 prepaid UPI payments—building ₹30,000 to ₹1,00,000/month in steady income?
              </p>
            </div>
          </div>

          <div className="text-center space-y-3 pt-1">
            <p className="text-xs sm:text-sm text-slate-300">
              The choice is yours. Contact our support executive to launch your store today.
            </p>
            <button
              onClick={onOpenEarlyAccess}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm sm:text-base font-black text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-xl shadow-blue-500/30 transition-all inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>YES I NEED TO LAUNCH</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Resolution Screenshot Modal */}
      {zoomedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setZoomedItem(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-[#030712] border border-blue-500/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white px-4 py-3 sm:px-5 sm:py-4 flex items-center justify-between gap-3 border-b border-slate-200">
              <h4 className="text-sm sm:text-lg font-black text-slate-950 leading-snug">
                <span>{zoomedItem.titlePrefix}</span>
                <span className="text-[#FF0000] tabular-nums">{zoomedItem.titleRed}</span>
                <span>{zoomedItem.titleMiddle}</span>
                <span className="bg-[#ECFF38] text-slate-950 px-1.5 py-0.5">
                  {zoomedItem.titleYellow}
                </span>
              </h4>
              <button
                onClick={() => setZoomedItem(null)}
                aria-label="Close screenshot preview"
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-auto bg-black flex flex-col items-center justify-center p-3 sm:p-4 gap-3">
              <img
                src={zoomedItem.image}
                alt={`${zoomedItem.name} full proof screenshot`}
                referrerPolicy="no-referrer"
                className="max-w-full h-auto rounded-lg object-contain"
              />
            </div>
            <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-t border-blue-950 bg-slate-950/90 text-xs sm:text-sm text-slate-300">
              {zoomedItem.quote}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
