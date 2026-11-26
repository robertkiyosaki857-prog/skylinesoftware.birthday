import React from 'react';
import { ArrowRight, Sparkles, Check, X, ShieldAlert, HeartHandshake } from 'lucide-react';

interface TransformationSectionProps {
  onOpenEarlyAccess: () => void;
}

export const TransformationSection: React.FC<TransformationSectionProps> = ({ onOpenEarlyAccess }) => {
  const transformationPairs = [
    {
      before: '“I don&apos;t have a business idea.”',
      after: '“I have a service I can sell.”',
    },
    {
      before: '“I don&apos;t know design.”',
      after: '“I can personalize wedding websites.”',
    },
    {
      before: '“I don&apos;t know coding.”',
      after: '“I can operate the system.”',
    },
    {
      before: '“I don&apos;t have a product.”',
      after: '“I have something couples can buy.”',
    },
  ];

  return (
    <section className="py-24 bg-[#030712] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            The Mindset Shift
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-cinzel">
            THE TRANSFORMATION
          </h2>
          <p className="text-base sm:text-lg text-slate-300 mt-3 leading-relaxed">
            Here is the exact shift that happens when you stop being a consumer and start operating a digital system:
          </p>
        </div>

        {/* 4 Transformation Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto mb-20">
          {transformationPairs.map((item, idx) => (
            <div 
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-slate-900/40 border border-blue-950 hover:border-blue-500/30 transition-all space-y-4"
            >
              {/* Before */}
              <div className="flex items-start gap-3 p-3 rounded-xl bg-red-950/20 border border-red-500/20">
                <span className="w-5 h-5 rounded-full bg-red-500/20 text-red-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  ✕
                </span>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">Before</span>
                  <p className="text-sm font-semibold text-slate-200 mt-0.5">{item.before.replace(/&apos;/g, "'")}</p>
                </div>
              </div>

              {/* After */}
              <div className="flex items-start gap-3 p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/40">
                <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  ✓
                </span>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">After</span>
                  <p className="text-sm font-bold text-cyan-300 mt-0.5">{item.after.replace(/&apos;/g, "'")}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* "DON'T WAIT UNTIL YOU'RE AN EXPERT" & "FIRST ₹3,000" Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
          
          {/* Block 1 */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-950/40 to-black border border-blue-500/30 space-y-4 shadow-lg shadow-blue-950/30">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-cinzel">
              CRUCIAL ADVICE
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white font-cinzel">
              DON&apos;T WAIT UNTIL YOU&apos;RE AN EXPERT
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              This is where most beginners make a mistake. They think: <em>“First I&apos;ll learn everything. Then I&apos;ll start.”</em>
            </p>
            <p className="text-xs sm:text-sm text-rose-400 font-medium">
              And six months later... they&apos;re still watching YouTube videos and taking courses.
            </p>
            <div className="p-4 rounded-xl bg-black/60 border border-blue-950 space-y-2">
              <span className="text-xs font-bold uppercase text-cyan-300">Flip the process:</span>
              <p className="text-xs sm:text-sm font-semibold text-white">
                START WITH THE SYSTEM → Learn how it works → Create your first demo → Show it to people → Improve → Sell → Deliver → Repeat.
              </p>
            </div>
            <p className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              ✨ EXPERIENCE COMES FROM DOING.
            </p>
          </div>

          {/* Block 2 */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-cyan-950/30 to-black border border-cyan-500/30 space-y-4 shadow-lg shadow-cyan-950/30">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-cinzel">
              PRACTICAL REALITY
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white font-cinzel">
              YOUR FIRST ₹2,499 ORDER MATTERS MORE THAN YOUR FIRST ₹1 LAKH
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Forget the giant numbers for a moment.
            </p>
            <div className="p-3.5 rounded-xl bg-black/60 border border-cyan-500/30">
              <span className="text-xs text-slate-400 uppercase block font-semibold">Your singular first objective:</span>
              <p className="text-base sm:text-lg font-black text-cyan-300 mt-0.5 uppercase font-cinzel">
                GET ONE COUPLE TO PAY ADVANCE UPI.
              </p>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Then deliver a luxury 3D website they love. Then get another. In India&apos;s ₹100+ crore 365-day wedding industry, one ₹1,999–₹2,999 order quickly snowballs into ₹50,000–₹2,50,000+ monthly autopilot income.
            </p>
          </div>

        </div>

        {/* "WHAT IF YOU DON'T START?" Card */}
        <div className="max-w-4xl mx-auto p-6 sm:p-10 rounded-3xl bg-slate-900/60 border border-blue-950 space-y-6 mb-20 text-center shadow-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-wider mx-auto">
            <ShieldAlert className="w-3.5 h-3.5" />
            The Inaction Cost
          </div>

          <h3 className="text-2xl sm:text-4xl font-black text-white font-cinzel">
            WHAT IF YOU DON&apos;T START?
          </h3>

          <div className="space-y-2 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            <p>India&apos;s ₹100+ crore wedding market runs non-stop 365 days a year—no inflation or recession stops it.</p>
            <p>Couples have completely stopped using boring paper cards.</p>
            <p>Millions of families are spending lakhs and actively hunting for modern luxury wedding websites.</p>
            <p>They are ready to pay ₹1,999, ₹2,499, and ₹2,999 in advance right now.</p>
          </div>

          <div className="p-5 rounded-2xl bg-blue-500/10 border border-blue-500/30 max-w-xl mx-auto">
            <p className="text-base sm:text-xl font-extrabold text-white">
              The question is: <span className="text-cyan-300">WILL THEY FIND YOU?</span>
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Or will they find someone else who took action?
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            You can keep searching for the &ldquo;perfect business idea.&rdquo; Or you can take something simple. Learn it. Package it. Sell it. Improve it. And build from there.
          </p>
        </div>

        {/* Business in One Simple Sentence */}
        <div className="max-w-3xl mx-auto p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-cyan-950/60 border-2 border-cyan-400 text-center shadow-2xl shadow-blue-500/20 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-cyan-300 font-cinzel">
            YOUR BUSINESS IN ONE SIMPLE SENTENCE:
          </span>
          <h3 className="text-xl sm:text-3xl font-black text-white font-serif italic">
            “I CREATE BEAUTIFUL INTERACTIVE WEDDING WEBSITES FOR COUPLES.”
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
            That&apos;s it. No complicated explanation. No technical jargon. No giant product catalogue. Just a clear, highly valued service.
          </p>

          <div className="pt-4 border-t border-cyan-400/30 text-xs text-cyan-200">
            <strong>AND BEHIND THAT SERVICE?</strong> Your software. Your themes. Your workflow. Your production system. Your business.
          </div>
        </div>

      </div>
    </section>
  );
};
