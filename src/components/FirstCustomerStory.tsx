import React, { useState } from 'react';
import { MessageSquare, XCircle, CheckCircle2, Clock, Smartphone, Sparkles, ArrowRight, Layers, FileX, Laptop } from 'lucide-react';

interface FirstCustomerStoryProps {
  onScrollToDemo: () => void;
}

export const FirstCustomerStory: React.FC<FirstCustomerStoryProps> = ({ onScrollToDemo }) => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { label: 'Couple Names', value: 'Rohan & Simran', icon: '💑' },
    { label: 'Wedding Date', value: 'December 18, 2026', icon: '📅' },
    { label: 'Venue & City', value: 'Taj Lake Palace, Udaipur', icon: '📍' },
    { label: 'Key Events', value: 'Haldi, Mehendi, Sangeet, Wedding', icon: '🎉' },
    { label: 'Couple Photos', value: 'High-Res Engagement Portraits', icon: '📸' },
    { label: 'Chosen Theme', value: 'Royal Crimson Heritage Palace', icon: '✨' },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-b from-[#030712] via-slate-950 to-[#030712] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
            The Realistic Scenario
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-cinzel">
            IMAGINE YOUR FIRST CUSTOMER
          </h2>
          <div className="mt-4 p-4 rounded-2xl bg-blue-950/40 border border-blue-500/30 max-w-lg mx-auto shadow-lg shadow-blue-950/40">
            <p className="text-sm sm:text-base text-slate-300">
              A couple messages you on WhatsApp or Instagram:
            </p>
            <p className="text-lg sm:text-xl font-bold text-cyan-300 italic mt-1 font-serif">
              “Hi, we are getting married. Can you create an invitation for us?”
            </p>
          </div>
        </div>

        {/* Side by Side Comparison: The Old Way vs The 3D Software Way */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Left Column: What You DON'T Do */}
          <div className="rounded-3xl p-6 sm:p-8 bg-red-950/20 border border-red-500/30 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-red-500/20">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-red-400">The Hard, Painful Way</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">What you DON&apos;T do:</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-red-400" />
                </div>
              </div>

              <div className="space-y-4 text-slate-300">
                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-black/40 border border-red-500/20">
                  <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">You don&apos;t say:</p>
                    <p className="text-sm text-red-300 italic mt-0.5">“Give me 7 days, I need to design it.”</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-black/40 border border-red-500/20">
                  <FileX className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">You don&apos;t open Photoshop.</p>
                    <p className="text-xs text-slate-400 mt-0.5">No complex layers, pen tools, exporting fonts or crashing software.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-black/40 border border-red-500/20">
                  <Clock className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">You don&apos;t start searching YouTube for tutorials.</p>
                    <p className="text-xs text-slate-400 mt-0.5">No watching 40-minute tutorials trying to figure out graphic design theory.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-black/40 border border-red-500/20">
                  <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">You don&apos;t call a developer.</p>
                    <p className="text-xs text-slate-400 mt-0.5">No paying ₹10,000+ to freelance coders to build custom code from scratch.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-red-500/20 text-xs text-red-300/80">
              ❌ Result: Days lost, massive frustration, low profit margins, and stress.
            </div>
          </div>

          {/* Right Column: What You DO (The 3D Software Way) */}
          <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-blue-950/40 via-slate-900 to-blue-950/30 border border-blue-500/40 shadow-2xl shadow-blue-950/50 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-blue-500/30">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">The 3D Software Way</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">What you DO:</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-cyan-400" />
                </div>
              </div>

              {/* Step by step interactive sequence */}
              <div className="space-y-2.5">
                <div className="p-3.5 rounded-xl bg-blue-950/50 border border-blue-500/40 flex items-center gap-3">
                  <Laptop className="w-5 h-5 text-cyan-400 shrink-0" />
                  <p className="text-sm font-bold text-white">1. You open your software.</p>
                </div>

                <div className="p-4 rounded-xl bg-[#020617]/80 border border-blue-950 space-y-2">
                  <p className="text-xs uppercase tracking-wider font-semibold text-cyan-300">
                    2. Enter the couple&apos;s details in simple fields:
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {steps.map((step, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setActiveStep(idx)}
                        className={`p-2 rounded-lg border transition-all cursor-pointer flex items-center gap-2 ${
                          activeStep === idx 
                            ? 'bg-blue-600/30 border-cyan-400 text-white shadow-sm' 
                            : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                        }`}
                      >
                        <span>{step.icon}</span>
                        <span className="truncate font-medium">{step.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-2.5 rounded-lg bg-blue-950/40 border border-blue-900/50 text-xs text-cyan-200">
                    <span className="font-semibold text-slate-400">{steps[activeStep].label}:</span> {steps[activeStep].value}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#020617]/70 border border-blue-950/60 flex items-center gap-3">
                  <Layers className="w-5 h-5 text-cyan-400 shrink-0" />
                  <p className="text-sm font-semibold text-slate-200">3. Choose their preferred theme &amp; customize.</p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#020617]/70 border border-blue-950/60 flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-cyan-400 shrink-0" />
                  <p className="text-sm font-semibold text-slate-200">4. Preview their wedding website.</p>
                </div>
              </div>

              {/* Ready Punchline */}
              <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-blue-600/25 via-cyan-500/20 to-blue-600/25 border border-cyan-400/50 text-center shadow-lg shadow-blue-950/50">
                <p className="text-xl sm:text-2xl font-black text-cyan-300 tracking-wider font-cinzel">
                  ✨ THEIR WEDDING WEBSITE IS READY.
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Deliver via link. Couple shares with 500+ guests. You collect ₹1,999, ₹2,499, or ₹2,999 advance UPI.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-blue-500/30 flex items-center justify-between">
              <span className="text-xs font-semibold text-blue-300">That is what makes this different.</span>
              <button 
                onClick={onScrollToDemo}
                className="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-cyan-300 transition-colors cursor-pointer"
              >
                <span>See the live preview</span>
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

