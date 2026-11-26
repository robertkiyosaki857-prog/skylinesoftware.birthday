import React, { useState } from 'react';
import { X, Copy, Check, Laptop, ArrowRight } from 'lucide-react';

interface PitchGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEarlyAccess: () => void;
}

export const PitchGeneratorModal: React.FC<PitchGeneratorModalProps> = ({
  isOpen,
  onClose,
  onOpenEarlyAccess,
}) => {
  const [targetAudience, setTargetAudience] = useState<'parent' | 'planner' | 'instagram'>('parent');
  const [yourName, setYourName] = useState('Sankalp');
  const [celebrantName, setCelebrantName] = useState('Aarav’s 1st Birthday');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const getScript = () => {
    if (targetAudience === 'parent') {
      return `Hey! Happy Birthday in advance for ${celebrantName}! 🎂🎉

I put together a quick interactive 3D digital birthday invitation demo for you instead of the usual boring flat WhatsApp card.

Guests can:
• Count down to the party with a live timer ⏳
• Check party schedule, theme dress code & cake cutting time 🎈
• Tap 1-Click Google Maps directions straight to the venue 📍
• Leave birthday wishes & RSVPs right from their phone 💌

Here’s the live demo link to preview it on your phone:
👉 https://bdayjoy.store/demo-preview

I can customize all photos, theme music, and party details in under 15 minutes for just ₹499! Let me know if you’d like one made today. 😊`;
    }

    if (targetAudience === 'planner') {
      return `Hi [Partner Name], hope your weekend birthday bookings are going great!

I run a digital birthday invitation studio providing interactive 3D birthday websites and animated WhatsApp invites for kids' parties, 1st birthdays, and 50th/60th family milestones.

Unlike static JPEG cards, our interactive links give your clients:
1. 3D Theme Showcase (Safari, Princess, Superhero, Neon & Golden Jubilee)
2. 1-Click Google Maps venue navigation for 150+ guests
3. Photo gallery, live countdown & guest birthday wishes wall
4. Instant WhatsApp sharing across family & school parent groups

Since birthday parties happen every single day, I'd love to partner with your bakery / party planning team and offer a 25% referral commission or bulk white-label rate starting at ₹299–₹499!

Here is a 60-second live demo:
👉 https://bdayjoy.store/demo-preview

Can I send across our partner sample pack?
Best regards,
${yourName}`;
    }

    return `Hey! Loved seeing the birthday prep posts for ${celebrantName}! ✨🎂

Are you planning to send digital invites on WhatsApp for the party?

Instead of another basic flat card, we create interactive 3D birthday websites with live countdowns, Google Maps venue pins, photo galleries, and a birthday wishes wall—starting at just ₹299–₹499!

Take a quick 30-second look at this live mobile preview:
👉 https://bdayjoy.store/demo-preview

If you’d like it customized with your photos and birthday song, DM me and I can deliver it to your phone today! 🎈`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getScript());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#030712] border border-blue-500/40 p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col shadow-blue-950/50">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-blue-950">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-cyan-300 flex items-center justify-center">
              <Laptop className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white font-cinzel">
                Birthday Client WhatsApp Pitch Generator
              </h3>
              <p className="text-xs text-slate-400">
                Ready-to-send copy to close ₹299–₹999 daily birthday orders
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-900/60 hover:bg-slate-800 cursor-pointer border border-blue-950"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Inputs */}
        <div className="py-4 space-y-4 overflow-y-auto">
          {/* Audience selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Who are you messaging?
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setTargetAudience('parent')}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  targetAudience === 'parent'
                    ? 'bg-blue-500/20 border border-cyan-400 text-cyan-300'
                    : 'bg-slate-900/60 border border-blue-950 text-slate-400'
                }`}
              >
                Parent / Friend
              </button>
              <button
                type="button"
                onClick={() => setTargetAudience('planner')}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  targetAudience === 'planner'
                    ? 'bg-blue-500/20 border border-cyan-400 text-cyan-300'
                    : 'bg-slate-900/60 border border-blue-950 text-slate-400'
                }`}
              >
                Party Planner / Baker
              </button>
              <button
                type="button"
                onClick={() => setTargetAudience('instagram')}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  targetAudience === 'instagram'
                    ? 'bg-blue-500/20 border border-cyan-400 text-cyan-300'
                    : 'bg-slate-900/60 border border-blue-950 text-slate-400'
                }`}
              >
                Instagram / DM
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Your Name:</label>
              <input
                type="text"
                value={yourName}
                onChange={e => setYourName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900/60 border border-blue-950 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Birthday Occasion / Name:</label>
              <input
                type="text"
                value={celebrantName}
                onChange={e => setCelebrantName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900/60 border border-blue-950 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Generated Script Box */}
          <div className="relative">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                Instant WhatsApp Script:
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-xs font-bold text-cyan-300 hover:text-cyan-200 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Script'}</span>
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-[#020617] border border-blue-950 text-xs text-slate-300 font-sans whitespace-pre-wrap leading-relaxed max-h-56 overflow-y-auto">
              {getScript()}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-blue-950 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            Send this to parents, local bakers, or balloon decorators today!
          </p>
          <button
            onClick={() => {
              onClose();
              onOpenEarlyAccess();
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-lg shadow-blue-500/30 transition-all cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>Get Software Access</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
