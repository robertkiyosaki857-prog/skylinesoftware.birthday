import React from 'react';
import { Layers, Sparkles, Instagram, Share2, Video, Award, ArrowRight, RefreshCw, CheckCircle2 } from 'lucide-react';

interface PortfolioRoadmapProps {
  onOpenEarlyAccess: () => void;
}

export const PortfolioRoadmap: React.FC<PortfolioRoadmapProps> = ({ onOpenEarlyAccess }) => {
  const projects = [
    { num: '#1', couple: 'Rohan & Priya', style: 'Royal Rajwada', charge: '₹1,999', note: 'Your first paid confidence booster' },
    { num: '#2', couple: 'Karthik & Sneha', style: 'Kasavu Temple', charge: '₹2,499', note: 'Created in under 30 minutes' },
    { num: '#3', couple: 'Vikram & Aisha', style: 'Modern Pastel', charge: '₹2,499', note: 'Shared with 450+ WhatsApp guests' },
    { num: '#4', couple: 'Arjun & Meera', style: 'Grand Ballroom', charge: '₹2,999', note: 'Referred by Wedding #2' },
    { num: '#5', couple: 'Sameer & Tanvi', style: 'Luxury Destination', charge: '₹2,999', note: 'Secured wedding planner partnership' },
  ];

  return (
    <section className="py-24 bg-[#030712] border-y border-blue-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            The Compounding Portfolio Effect
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-cinzel">
            ONE CUSTOMER CAN BECOME A PORTFOLIO
          </h2>
          <p className="text-base sm:text-lg text-slate-300 mt-4 leading-relaxed">
            You&apos;re not buying another random SaaS subscription you forget about next week.{' '}
            <strong className="text-white font-semibold">You&apos;re buying a high-margin service production engine.</strong>
          </p>
        </div>

        {/* 5 Weddings Step Progression */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-6">
            <span className="text-xs uppercase tracking-wider font-bold text-cyan-400">
              Imagine Your First 5 Client Deliverables:
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {projects.map((proj, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-2xl bg-slate-900/40 border border-blue-950 hover:border-cyan-400/50 hover:bg-slate-900/70 transition-all flex flex-col justify-between text-center relative group"
              >
                <div>
                  <span className="w-8 h-8 rounded-full bg-blue-500/20 text-cyan-300 font-bold text-xs flex items-center justify-center mx-auto mb-2 border border-blue-500/30">
                    {proj.num}
                  </span>
                  <h4 className="text-sm font-bold text-white">{proj.couple}</h4>
                  <p className="text-[11px] text-cyan-300/90 mt-0.5">{proj.style}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-blue-950">
                  <span className="text-xs font-black text-cyan-400 block">{proj.charge}</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{proj.note}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Portfolio Unlock Callout */}
          <div className="mt-8 p-6 rounded-3xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-cyan-950/40 border border-blue-500/40 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl shadow-blue-950/40">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                The Milestone Transition
              </span>
              <p className="text-lg sm:text-xl font-bold text-white">
                Now you don&apos;t just have experience. <span className="text-cyan-300 font-cinzel">YOU HAVE A PORTFOLIO.</span>
              </p>
              <p className="text-xs text-slate-300">
                You no longer say: <em>“I&apos;m thinking about starting a business.”</em> You say:{' '}
                <strong className="text-white font-semibold underline decoration-cyan-400 underline-offset-4">
                  “I RUN A WEDDING WEBSITE SERVICE.”
                </strong>
              </p>
            </div>

            <button
              onClick={onOpenEarlyAccess}
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-lg shadow-blue-500/30 transition-all shrink-0 cursor-pointer"
            >
              Build Your Portfolio
            </button>
          </div>
        </div>

        {/* Leverage Tactics Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-white font-cinzel">
              WHAT YOU DO WITH THOSE 5 PROJECTS:
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#020617] border border-blue-950 text-center">
              <Instagram className="w-6 h-6 text-pink-400 mx-auto mb-2" />
              <p className="text-xs font-bold text-white">Instagram Reels</p>
              <p className="text-[11px] text-slate-400 mt-1">Screen record the 3D invite with trending audio</p>
            </div>

            <div className="p-4 rounded-xl bg-[#020617] border border-blue-950 text-center">
              <Share2 className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
              <p className="text-xs font-bold text-white">WhatsApp Demos</p>
              <p className="text-[11px] text-slate-400 mt-1">Send sample live links directly to engaged couples</p>
            </div>

            <div className="p-4 rounded-xl bg-[#020617] border border-blue-950 text-center">
              <Video className="w-6 h-6 text-blue-400 mx-auto mb-2" />
              <p className="text-xs font-bold text-white">Before &amp; After</p>
              <p className="text-[11px] text-slate-400 mt-1">Show flat boring PDF vs interactive 3D portal</p>
            </div>

            <div className="p-4 rounded-xl bg-[#020617] border border-blue-950 text-center">
              <Award className="w-6 h-6 text-sky-400 mx-auto mb-2" />
              <p className="text-xs font-bold text-white">Vendor Partnerships</p>
              <p className="text-[11px] text-slate-400 mt-1">Offer 10% commission to local wedding planners</p>
            </div>
          </div>
        </div>

        {/* Speed, Simplicity, Repeatability Box */}
        <div className="mt-16 max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-blue-950 text-center space-y-4 shadow-xl">
          <p className="text-xs uppercase font-bold tracking-[0.2em] text-cyan-400 font-cinzel">
            AND THIS IS WHY WE BUILT THE SOFTWARE THIS WAY
          </p>
          <h3 className="text-xl sm:text-3xl font-extrabold text-white">
            Because beginners don&apos;t need more complexity.
          </h3>
          <div className="flex flex-wrap justify-center gap-4 py-2 text-sm sm:text-base font-black text-cyan-300 font-cinzel">
            <span className="px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/30">SPEED</span>
            <span className="px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/30">SIMPLICITY</span>
            <span className="px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/30">REPEATABILITY</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            You shouldn&apos;t have to reinvent the wheel for every wedding. Create your workflow once, then repeat the process:
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold text-slate-300">
            <span className="text-cyan-300">New couple</span> • 
            <span className="text-cyan-300">New details</span> • 
            <span className="text-cyan-300">New photos</span> • 
            <span className="text-cyan-300">New date</span> • 
            <span className="text-cyan-300">New venue</span> • 
            <span className="text-cyan-400 font-bold">New invitation</span>
          </div>
          <p className="text-sm font-bold text-white uppercase tracking-wider mt-2">
            SAME SYSTEM. SAME BUSINESS.
          </p>
        </div>

      </div>
    </section>
  );
};
