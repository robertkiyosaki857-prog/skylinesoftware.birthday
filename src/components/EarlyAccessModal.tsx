import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, ArrowRight, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EarlyAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EarlyAccessModal: React.FC<EarlyAccessModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    monthlyGoal: '₹50,000 / month',
    planSelection: 'Full License & Theme Suite',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#06b6d4', '#38bdf8', '#ffffff'],
      });
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-xl rounded-3xl bg-[#030712] border border-blue-500/40 p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col shadow-blue-950/50">
        
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-900/60 hover:bg-slate-800 cursor-pointer transition-colors z-10 border border-blue-950"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div className="overflow-y-auto pr-1">
            
            {/* Modal Title */}
            <div className="space-y-2 mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                ⚠️ Only 2 Seats Left · Daily Birthday Ads Live
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white font-cinzel">
                YES I NEED TO LAUNCH
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Reserve your Complete Readymade 3D Birthday Invitation Software Business with 1,200+ birthday templates &amp; Done-For-You Daily Meta Ads setup.
              </p>
            </div>

            {/* Quick 5-Pillar Manifest */}
            <div className="p-3.5 rounded-2xl bg-[#020617] border border-blue-950 space-y-1 text-xs text-slate-300 mb-6">
              <p className="font-bold text-cyan-300">24-Hour Launch Blueprint:</p>
              <div className="grid grid-cols-5 gap-1 text-[11px] text-center font-bold text-white pt-1">
                <div className="p-1 rounded bg-slate-900 border border-blue-950">SOFTWARE</div>
                <div className="p-1 rounded bg-slate-900 border border-blue-950">STORE</div>
                <div className="p-1 rounded bg-slate-900 border border-blue-950">1200+ BDAY</div>
                <div className="p-1 rounded bg-slate-900 border border-blue-950">DAILY ADS</div>
                <div className="p-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">UPI SALES</div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Full Name <span className="text-cyan-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sankalp Verma"
                  value={formData.fullName}
                  onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/60 border border-blue-950 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    WhatsApp Number <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/60 border border-blue-950 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Email Address <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@email.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/60 border border-blue-950 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Your City
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mumbai, Delhi, Bengaluru"
                    value={formData.city}
                    onChange={e => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/60 border border-blue-950 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Monthly Target
                  </label>
                  <select
                    value={formData.monthlyGoal}
                    onChange={e => setFormData({ ...formData, monthlyGoal: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/60 border border-blue-950 text-sm text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="₹30,000 / month">₹30,000 / month (2 Orders/Day)</option>
                    <option value="₹50,000 / month">₹50,000 / month (3–4 Orders/Day)</option>
                    <option value="₹1,00,000+ / month">₹1,00,000+ / month (6–7 Orders/Day)</option>
                  </select>
                </div>
              </div>

              {/* Inclusions */}
              <div className="p-3.5 rounded-xl bg-slate-900/40 border border-blue-950 text-xs text-slate-300 space-y-1.5">
                <span className="font-bold text-white block">Included Today Only:</span>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Complete White-Label Birthday Software + 100% Reselling Rights (₹49,999 Value)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>1,200+ Birthday Templates (1st Bday, Kids Themes, Milestone &amp; 3D Web)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Done-For-You Daily Facebook &amp; Instagram Ads + 1-on-1 Launch Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Lifetime FREE Updates + Unlimited Downloads (₹18,000 Bonus)</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl text-sm font-black text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-xl shadow-blue-500/25 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>YES I NEED TO LAUNCH MY STORE</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1.5">
                <Lock className="w-3 h-3 text-cyan-400" />
                <span>Instant access credentials sent via WhatsApp &amp; Email</span>
              </p>
            </form>

          </div>
        ) : (
          <div className="text-center py-8 space-y-6">
            <div className="w-16 h-16 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                APPLICATION APPROVED &amp; ACTIVATED
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white font-cinzel">
                Welcome, {formData.fullName || 'Partner'}!
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                Your Early Access reservation for the <strong className="text-cyan-300">3D Birthday Invitation Business Software</strong> has been confirmed.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#020617] border border-blue-500/30 text-xs text-slate-300 space-y-2 max-w-md mx-auto text-left">
              <p className="font-bold text-cyan-300">Next Action Steps:</p>
              <p>1. Check your WhatsApp ({formData.phone}) for your operator demo access link.</p>
              <p>2. Open a birthday theme, customize the name &amp; venue in 2 minutes, and share it with a parent or friend.</p>
              <p>3. Launch your daily ads and collect your first ₹299–₹499 prepaid UPI orders today!</p>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-lg shadow-blue-500/30 transition-all cursor-pointer"
            >
              Return to Website &amp; Test Live Demo
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
