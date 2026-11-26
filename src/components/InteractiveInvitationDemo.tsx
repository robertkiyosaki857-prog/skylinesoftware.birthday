import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Cake, MapPin, Music, Volume2, VolumeX, 
  Send, Smartphone, Monitor, CheckCircle2, ChevronRight, Share2, 
  Navigation, Image as ImageIcon, MessageSquareHeart,
  ExternalLink, Globe
} from 'lucide-react';
import { BIRTHDAY_THEMES } from '../data/birthdayThemes';
import { BirthdayTheme } from '../types';
import confetti from 'canvas-confetti';

export const InteractiveInvitationDemo: React.FC = () => {
  const [selectedThemeId, setSelectedThemeId] = useState<string>(BIRTHDAY_THEMES[0].id);
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('mobile');
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'events' | 'story' | 'gallery' | 'blessings'>('events');
  
  // Interactive Birthday Wishes State
  const [guestName, setGuestName] = useState('');
  const [guestMessage, setGuestMessage] = useState('');
  const [wishes, setWishes] = useState([
    { id: 1, name: 'Pooja & Vikram Sharma', message: 'Happy Birthday! Cannot wait for the magic show and cake cutting this Saturday!', time: '10 mins ago' },
    { id: 2, name: 'Nani & Nana', message: 'Sending endless blessings, hugs, and sweet surprises for the big celebration!', time: '1 hour ago' },
    { id: 3, name: 'Riya & School Friends', message: 'Counting down the hours! Bringing the biggest balloons and party energy!', time: '3 hours ago' },
  ]);

  // Countdown timer calculation
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 14, minutes: 22, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { ...prev, days: Math.max(0, prev.days - 1), hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentTheme: BirthdayTheme = BIRTHDAY_THEMES.find(t => t.id === selectedThemeId) || BIRTHDAY_THEMES[0];

  const handleSendWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestMessage.trim()) return;

    setWishes(prev => [
      {
        id: Date.now(),
        name: guestName.trim(),
        message: guestMessage.trim(),
        time: 'Just now',
      },
      ...prev,
    ]);

    setGuestName('');
    setGuestMessage('');

    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#3b82f6', '#06b6d4', '#60a5fa', '#ffffff'],
      });
    } catch {
      // Fallback safe
    }
  };

  return (
    <section id="interactive-demo" className="py-12 sm:py-20 bg-[#030712] relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <p className="text-[11px] sm:text-sm tracking-[0.2em] font-bold text-cyan-400 uppercase font-cinzel mb-2">
            INTERACTIVE CLIENT EXPERIENCE PREVIEW
          </p>
          
          <h2 className="text-2xl sm:text-5xl font-black text-white tracking-tight font-cinzel text-balance">
            TEST THE ACTUAL 3D BIRTHDAY WEBSITE
          </h2>
          
          <p className="text-sm sm:text-lg text-slate-300 mt-3 sm:mt-4 leading-relaxed">
            Instead of sending another boring flat WhatsApp JPEG card...{' '}
            <strong className="text-cyan-300 font-semibold">your customer gets an interactive 3D birthday party portal.</strong>
          </p>

          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Switch themes below, test the live countdown, explore party timings, and post a birthday wish just like real guests do!
          </p>
        </div>

        {/* Theme Picker Switcher Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-8">
          {BIRTHDAY_THEMES.map(theme => (
            <button
              key={theme.id}
              onClick={() => setSelectedThemeId(theme.id)}
              className={`px-3 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                selectedThemeId === theme.id
                  ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30 scale-105'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-blue-950 hover:border-blue-500/40'
              }`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.accentColor }} />
              <span>{theme.name}</span>
              <span className="text-[10px] opacity-85 hidden md:inline">({theme.badge})</span>
            </button>
          ))}
        </div>

        {/* View Mode Toggle & Live Preview Link */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-6 sm:mb-8">
          <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-900/60 p-1 rounded-xl border border-blue-950">
            <span className="text-[11px] sm:text-xs text-slate-400 px-2 font-medium hidden sm:inline">Device:</span>
            <button
              onClick={() => setViewMode('mobile')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'mobile'
                  ? 'bg-blue-500/20 text-cyan-300 border border-blue-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile Phone</span>
            </button>
            <button
              onClick={() => setViewMode('desktop')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'desktop'
                  ? 'bg-blue-500/20 text-cyan-300 border border-blue-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop View</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              try {
                confetti({ particleCount: 55, spread: 70, origin: { y: 0.6 }, colors: ['#3b82f6', '#06b6d4', '#fbbf24', '#ffffff'] });
              } catch {}
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-md shadow-blue-500/25 flex items-center gap-1.5 transition-all cursor-pointer group max-w-full"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-200 shrink-0" />
            <span className="truncate">Trigger Celebration Confetti ({currentTheme.badge})</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>

        {/* The Interactive Birthday Website Stage */}
        <div className="flex justify-center">
          
          <div 
            className={`transition-all duration-500 w-full ${
              viewMode === 'mobile' 
                ? 'max-w-[355px] sm:max-w-[390px] rounded-[38px] sm:rounded-[42px] border-[6px] sm:border-[8px] border-slate-800 shadow-2xl p-1 bg-black ring-1 ring-blue-500/30' 
                : 'max-w-4xl rounded-3xl border border-blue-500/30 shadow-2xl bg-black/90 p-3 sm:p-6'
            }`}
          >
            
            {/* Phone Notch/Speaker Header if Mobile */}
            {viewMode === 'mobile' && (
              <div className="h-6 w-full flex items-center justify-between px-6 pt-1 text-[10px] text-slate-400">
                <span>9:41</span>
                <div className="w-20 h-4 bg-slate-900 rounded-full mx-auto -mt-1" />
                <div className="flex items-center gap-1">
                  <span>5G</span>
                  <span>100%</span>
                </div>
              </div>
            )}

            {/* Birthday Website Container */}
            <div className={`overflow-hidden rounded-[32px] bg-gradient-to-b from-[#060c1c] via-[#030712] to-[#060c1c] text-white border border-blue-950 relative ${
              viewMode === 'mobile' ? 'min-h-[640px]' : 'min-h-[580px]'
            }`}>
              
              {/* Music BGM Floating Banner */}
              <div className="p-2.5 bg-black/70 backdrop-blur-md border-b border-blue-950 flex items-center justify-between px-4 text-xs">
                <div className="flex items-center gap-2 text-cyan-300 truncate">
                  <Music className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
                  <span className="truncate font-medium">{currentTheme.musicTitle || 'Birthday Celebration BGM'}</span>
                </div>
                <button 
                  onClick={() => setIsPlayingMusic(!isPlayingMusic)}
                  className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer ml-2"
                  title="Toggle Music"
                >
                  {isPlayingMusic ? <Volume2 className="w-3.5 h-3.5 text-cyan-300" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
                </button>
              </div>

              {/* Hero Banner with Birthday Theme Image */}
              <div className="relative h-72 sm:h-80 overflow-hidden group">
                <img 
                  src={currentTheme.image} 
                  alt={currentTheme.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/45 to-transparent flex flex-col justify-end p-5 text-center">
                  <span className="text-[11px] tracking-[0.25em] uppercase font-bold text-cyan-300 font-cinzel">
                    YOU ARE INVITED TO CELEBRATE
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-cinzel">
                    {currentTheme.celebrantName}
                  </h3>
                  <p className="text-xs text-blue-200/90 font-serif italic mt-0.5">
                    {currentTheme.partyDate} • {currentTheme.venueCity}
                  </p>
                </div>
              </div>

              {/* Live Countdown Section */}
              <div className="px-4 py-4 bg-blue-950/20 border-y border-blue-950 text-center">
                <p className="text-[10px] tracking-widest uppercase font-semibold text-slate-400 mb-2">
                  COUNTDOWN TO THE BIRTHDAY BASH
                </p>
                <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto tabular-nums">
                  <div className="p-2 rounded-xl bg-[#020617]/90 border border-blue-500/30 shadow-sm">
                    <span className="text-base sm:text-lg font-black text-cyan-300">{timeLeft.days}</span>
                    <span className="block text-[9px] text-slate-400 uppercase">Days</span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#020617]/90 border border-blue-500/30 shadow-sm">
                    <span className="text-base sm:text-lg font-black text-cyan-300">{timeLeft.hours}</span>
                    <span className="block text-[9px] text-slate-400 uppercase">Hours</span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#020617]/90 border border-blue-500/30 shadow-sm">
                    <span className="text-base sm:text-lg font-black text-cyan-300">{timeLeft.minutes}</span>
                    <span className="block text-[9px] text-slate-400 uppercase">Mins</span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#020617]/90 border border-blue-500/30 shadow-sm">
                    <span className="text-base sm:text-lg font-black text-cyan-300">{timeLeft.seconds}</span>
                    <span className="block text-[9px] text-slate-400 uppercase">Secs</span>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs Inside Invite */}
              <div className="flex border-b border-blue-950 text-xs">
                <button
                  onClick={() => setActiveTab('events')}
                  className={`flex-1 py-2.5 font-semibold text-center transition-colors cursor-pointer ${
                    activeTab === 'events' ? 'text-cyan-300 border-b-2 border-cyan-400 bg-blue-950/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Schedule
                </button>
                <button
                  onClick={() => setActiveTab('story')}
                  className={`flex-1 py-2.5 font-semibold text-center transition-colors cursor-pointer ${
                    activeTab === 'story' ? 'text-cyan-300 border-b-2 border-cyan-400 bg-blue-950/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Milestones
                </button>
                <button
                  onClick={() => setActiveTab('gallery')}
                  className={`flex-1 py-2.5 font-semibold text-center transition-colors cursor-pointer ${
                    activeTab === 'gallery' ? 'text-cyan-300 border-b-2 border-cyan-400 bg-blue-950/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Gallery
                </button>
                <button
                  onClick={() => setActiveTab('blessings')}
                  className={`flex-1 py-2.5 font-semibold text-center transition-colors cursor-pointer ${
                    activeTab === 'blessings' ? 'text-cyan-300 border-b-2 border-cyan-400 bg-blue-950/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Wishes ({wishes.length})
                </button>
              </div>

              {/* Active Tab Content */}
              <div className="p-4 sm:p-5">
                
                {/* TAB 1: Party Schedule */}
                {activeTab === 'events' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">Party Timeline</span>
                      <span className="text-[10px] text-slate-400">{currentTheme.events.length} Highlights</span>
                    </div>

                    {currentTheme.events.map((evt, idx) => (
                      <div 
                        key={idx}
                        className="p-3 rounded-xl bg-blue-950/20 border border-blue-950 hover:border-blue-500/40 transition-all flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3 text-cyan-400" />
                            <h4 className="text-xs sm:text-sm font-bold text-white">{evt.name}</h4>
                          </div>
                          <p className="text-[11px] text-blue-200/90 font-medium">
                            {evt.date} • {evt.time}
                          </p>
                          <p className="text-[10px] text-slate-400 flex items-center gap-1">
                            <MapPin className="w-2.5 h-2.5 text-cyan-400" />
                            <span>{evt.location}</span>
                          </p>
                        </div>
                        <span className="text-[10px] font-semibold text-blue-300 whitespace-nowrap">
                          {idx === 0 ? 'Welcome' : idx === currentTheme.events.length - 1 ? 'Finale' : 'Highlight'}
                        </span>
                      </div>
                    ))}

                    {/* Google Maps Venue Action Card */}
                    <div className="mt-4 p-3.5 rounded-xl bg-gradient-to-r from-blue-950/60 via-slate-900/90 to-blue-950/60 border border-blue-500/30 flex items-center justify-between gap-2">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1">
                          <Navigation className="w-3 h-3" />
                          Google Maps Venue
                        </span>
                        <p className="text-xs font-bold text-white">{currentTheme.venueName}</p>
                        <p className="text-[10px] text-slate-400">{currentTheme.venueCity}</p>
                      </div>
                      <a 
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(currentTheme.venueName + ' ' + currentTheme.venueCity)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all flex items-center gap-1 cursor-pointer shrink-0 shadow-md shadow-blue-600/30"
                      >
                        <span>Directions</span>
                        <ChevronRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                )}

                {/* TAB 2: Milestones & Story */}
                {activeTab === 'story' && (
                  <div className="space-y-4 text-center py-2">
                    <Cake className="w-8 h-8 text-cyan-400 mx-auto" />
                    <h4 className="text-sm sm:text-base font-bold text-white font-cinzel">
                      {currentTheme.milestoneHeadline}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed max-w-sm mx-auto">
                      &ldquo;{currentTheme.storyText}&rdquo;
                    </p>
                    <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-500/20 text-[11px] text-cyan-200">
                      ✨ Customizable milestone story &amp; theme colors in 2 minutes from your phone!
                    </div>
                  </div>
                )}

                {/* TAB 3: Photo Gallery */}
                {activeTab === 'gallery' && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-300 text-center">
                      Guests can scroll through birthday memories &amp; photo teasers:
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="aspect-[4/5] rounded-xl overflow-hidden border border-blue-950 shadow-md">
                        <img 
                          src={currentTheme.image} 
                          alt={currentTheme.celebrantName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <div className="aspect-[4/5] rounded-xl overflow-hidden border border-blue-950 bg-slate-900 flex flex-col items-center justify-center p-3 text-center">
                        <ImageIcon className="w-8 h-8 text-cyan-400 mb-2 opacity-80" />
                        <span className="text-xs font-semibold text-white">Memory Album</span>
                        <span className="text-[10px] text-slate-400 mt-1">12+ Birthday Photos &amp; Video Reel</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: Birthday Wishes */}
                {activeTab === 'blessings' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1">
                        <MessageSquareHeart className="w-3.5 h-3.5" />
                        Birthday Wishes Wall
                      </span>
                      <span className="text-[10px] text-cyan-400 font-semibold">Live Interactive Feed</span>
                    </div>

                    {/* Interactive Form */}
                    <form onSubmit={handleSendWish} className="p-3 rounded-xl bg-blue-950/20 border border-blue-500/30 space-y-2">
                      <input 
                        type="text"
                        placeholder="Your Name (e.g. Uncle Raj / Meera)"
                        value={guestName}
                        onChange={e => setGuestName(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-blue-900/60 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                        required
                      />
                      <textarea 
                        rows={2}
                        placeholder="Write your birthday wish or RSVP note..."
                        value={guestMessage}
                        onChange={e => setGuestMessage(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-blue-900/60 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
                        required
                      />
                      <button
                        type="submit"
                        className="w-full py-2 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-blue-600/30"
                      >
                        <Send className="w-3 h-3" />
                        <span>Send Birthday Wish</span>
                      </button>
                    </form>

                    {/* Wishes List */}
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {wishes.map(item => (
                        <div key={item.id} className="p-2.5 rounded-lg bg-[#020617]/80 border border-blue-950/60 space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-bold text-cyan-300">{item.name}</span>
                            <span className="text-[9px] text-slate-500">{item.time}</span>
                          </div>
                          <p className="text-[11px] text-slate-300 leading-snug">{item.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom Share & RSVP floating footer bar */}
              <div className="p-3 bg-black/80 backdrop-blur-md border-t border-blue-950 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>RSVP Active for 150+ Guests</span>
                </div>
                <button 
                  onClick={() => {
                    try {
                      confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 }, colors: ['#3b82f6', '#06b6d4'] });
                    } catch {}
                  }}
                  className="px-3 py-1 rounded-lg text-xs font-semibold bg-blue-950/60 hover:bg-blue-900/60 text-white border border-blue-500/30 flex items-center gap-1 cursor-pointer"
                >
                  <Share2 className="w-3 h-3 text-cyan-300" />
                  <span>Share Party Invite</span>
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
