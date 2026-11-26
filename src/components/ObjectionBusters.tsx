import React, { useState } from 'react';
import { Palette, Code2, Users, CheckCircle2, ArrowRight, Sparkles, HelpCircle } from 'lucide-react';

interface ObjectionBustersProps {
  onOpenPitchGenerator: () => void;
}

export const ObjectionBusters: React.FC<ObjectionBustersProps> = ({ onOpenPitchGenerator }) => {
  const [selectedObjection, setSelectedObjection] = useState<number>(0);

  const objections = [
    {
      id: 'design',
      title: '“BUT I DON&apos;T HAVE DESIGN SKILLS.”',
      icon: Palette,
      badge: 'Zero Canvas Fear',
      tagline: 'That&apos;s exactly who this software was engineered for.',
      body: (
        <div className="space-y-4">
          <p className="text-sm sm:text-base text-gray-300">
            You aren&apos;t being asked to become a professional graphic designer first.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-red-950/30 border border-red-500/20">
              <span className="text-xs font-bold text-red-400 block uppercase">You&apos;re not starting with:</span>
              <p className="text-sm font-semibold text-white mt-0.5">A blank, scary canvas.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30">
              <span className="text-xs font-bold text-emerald-400 block uppercase">You&apos;re starting with:</span>
              <p className="text-sm font-semibold text-white mt-0.5">A proven, pre-built system.</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-300">
            You learn the simple 5-step workflow:
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-cyan-300">
            <span className="px-2.5 py-1 rounded-md bg-blue-950/60 border border-blue-900/60">1. Choose Theme</span>
            <span>→</span>
            <span className="px-2.5 py-1 rounded-md bg-blue-950/60 border border-blue-900/60">2. Enter Information</span>
            <span>→</span>
            <span className="px-2.5 py-1 rounded-md bg-blue-950/60 border border-blue-900/60">3. Customize</span>
            <span>→</span>
            <span className="px-2.5 py-1 rounded-md bg-blue-950/60 border border-blue-900/60">4. Preview</span>
            <span>→</span>
            <span className="px-2.5 py-1 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">5. Deliver</span>
          </div>

          <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30">
            <p className="text-xs sm:text-sm font-bold text-white uppercase tracking-wide font-cinzel">
              YOUR JOB IS NOT TO INVENT THE TECHNOLOGY.
            </p>
            <p className="text-xs font-semibold text-cyan-300 mt-0.5 uppercase font-cinzel">
              YOUR JOB IS TO USE IT.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'coding',
      title: '“BUT I DON&apos;T KNOW CODING.”',
      icon: Code2,
      badge: 'No Programmers Needed',
      tagline: 'Good. Because you&apos;re not trying to become a software engineer.',
      body: (
        <div className="space-y-4">
          <p className="text-sm sm:text-base text-slate-300">
            The software handles 100% of the technical foundation, hosting, database, and responsive 3D styling automatically.
          </p>

          <div className="p-4 rounded-xl bg-[#020617] border border-blue-500/30 text-center">
            <span className="text-xs text-slate-400 uppercase font-semibold">You focus strictly on what creates money:</span>
            <p className="text-sm sm:text-lg font-black text-cyan-300 mt-1 uppercase font-cinzel">
              CUSTOMIZATION + CUSTOMER SERVICE + SALES
            </p>
            <p className="text-xs text-slate-400 mt-1">That&apos;s where your profitable business lives.</p>
          </div>

          <p className="text-xs sm:text-sm text-slate-300">
            No terminal commands. No Git. No debugging CSS bugs. Just clean form fields and click-to-preview simplicity.
          </p>
        </div>
      ),
    },
    {
      id: 'customers',
      title: '“BUT I DON&apos;T HAVE CUSTOMERS.”',
      icon: Users,
      badge: 'Zero Followers Needed',
      tagline: 'You don&apos;t need 10,000 followers. Think smaller and closer.',
      body: (
        <div className="space-y-4">
          <p className="text-sm sm:text-base text-slate-300">
            Your very first paying customer could be right in your phone contacts:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            {[
              'A Friend',
              'A Cousin',
              'A Neighbour',
              'Local Wedding Planner',
              'Wedding Photographer',
              'Event Decorator',
              'Banquet Hall Manager',
              'Bridal Makeup Artist',
              'WhatsApp Referral',
            ].map((source, sIdx) => (
              <div key={sIdx} className="p-2.5 rounded-lg bg-slate-900/60 border border-blue-950 flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="text-slate-200 font-medium truncate">{source}</span>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-gradient-to-r from-blue-950/40 via-black to-slate-900 border border-blue-500/30 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <p className="text-xs sm:text-sm font-bold text-white uppercase font-cinzel">
                START WITH PEOPLE ALREADY AROUND YOU.
              </p>
              <p className="text-xs text-slate-400">Then build your reputation and referrals from there.</p>
            </div>
            <button
              onClick={onOpenPitchGenerator}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-md shadow-blue-500/30 transition-all shrink-0 cursor-pointer"
            >
              Get Vendor Pitch Script
            </button>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="py-24 bg-[#030712] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
            Breaking The Common Doubts
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-cinzel">
            “WHAT IF I DON&apos;T HAVE...”
          </h2>
          <p className="text-base sm:text-lg text-slate-300 mt-3 leading-relaxed">
            The three common mental hurdles beginners have—and why this system was built specifically to solve them:
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 max-w-3xl mx-auto mb-8">
          {objections.map((obj, idx) => {
            const Icon = obj.icon;
            const isSelected = selectedObjection === idx;
            return (
              <button
                key={obj.id}
                onClick={() => setSelectedObjection(idx)}
                className={`flex-1 p-4 rounded-2xl border transition-all flex items-center gap-3 cursor-pointer text-left ${
                  isSelected 
                    ? 'bg-blue-500/20 border-cyan-400 text-white shadow-lg shadow-blue-500/20' 
                    : 'bg-slate-900/40 border-blue-950 text-slate-400 hover:bg-slate-900/70'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isSelected ? 'bg-cyan-400 text-slate-950' : 'bg-blue-950/60 text-slate-300'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 block">
                    {obj.badge}
                  </span>
                  <span className="text-xs sm:text-sm font-bold truncate block mt-0.5">
                    {obj.title.replace(/&apos;/g, "'")}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Objection Deep Card */}
        <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-blue-500/30 shadow-2xl shadow-blue-950/50">
          <div className="mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Direct Truth
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white mt-1 font-cinzel">
              {objections[selectedObjection].tagline.replace(/&apos;/g, "'")}
            </h3>
          </div>

          <div className="pt-4 border-t border-blue-950">
            {objections[selectedObjection].body}
          </div>
        </div>

      </div>
    </section>
  );
};
