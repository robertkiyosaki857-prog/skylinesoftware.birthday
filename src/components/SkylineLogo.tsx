import React from 'react';

interface SkylineLogoProps {
  size?: 'sm' | 'md';
}

export const SkylineLogo: React.FC<SkylineLogoProps> = ({ size = 'md' }) => {
  const iconClass = size === 'sm' ? 'w-11 h-9' : 'w-12 h-10 sm:w-14 sm:h-11';
  const titleClass =
    size === 'sm'
      ? 'text-xl leading-none font-black tracking-tight text-white'
      : 'text-xl sm:text-[26px] leading-none font-black tracking-tight text-white';
  const subClass =
    size === 'sm'
      ? 'text-[8px] tracking-[0.26em] font-bold text-cyan-300'
      : 'text-[8.5px] sm:text-[10px] tracking-[0.28em] font-bold text-cyan-300';

  return (
    <div className="inline-flex items-center gap-2 sm:gap-2.5 select-none">
      {/* Custom Vector Emblem matching Skyline Software Cloud + Skyscrapers + Swoosh */}
      <svg
        viewBox="0 0 120 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconClass} shrink-0 drop-shadow-[0_0_10px_rgba(56,189,248,0.35)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="skylineCloudGrad" x1="10" y1="10" x2="105" y2="75" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="skylineTowerGrad" x1="30" y1="15" x2="85" y2="75" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>
          <linearGradient id="skylineSwooshGrad" x1="8" y1="78" x2="112" y2="35" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="65%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>

        {/* Cloud Silhouette Arc */}
        <path
          d="M16 57C11 54 10 43 18 39C18 29 27 22 36 24C41 14 55 12 64 19C73 14 87 19 90 30C97 32 100 41 95 47"
          stroke="url(#skylineCloudGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Building 1 (Left) */}
        <path d="M23 64V44L31 40V62L23 64Z" fill="url(#skylineTowerGrad)" />
        <path d="M25 48H29M25 52H29M25 56H29" stroke="#93C5FD" strokeWidth="1.2" strokeLinecap="round" />

        {/* Building 2 (Mid-Left) */}
        <path d="M35 61V31L45 27V58L35 61Z" fill="url(#skylineTowerGrad)" />
        <path
          d="M38 35H43M38 39H43M38 43H43M38 47H43M38 51H43"
          stroke="#BAE6FD"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Building 3 (Tall Center Spire Tower) */}
        <path d="M49 57V21L56 15L58 6L60 16L62 19V53L49 57Z" fill="url(#skylineTowerGrad)" />
        <path
          d="M52 25H59M52 29H59M52 33H59M52 37H59M52 41H59M52 45H59"
          stroke="#E0F2FE"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Building 4 (Right) */}
        <path d="M66 52V33L76 37V49L66 52Z" fill="url(#skylineTowerGrad)" />
        <path d="M69 39H74M69 43H74M69 47H74" stroke="#93C5FD" strokeWidth="1.2" strokeLinecap="round" />

        {/* Dynamic Bottom Orbit Swoosh */}
        <path
          d="M7 68C19 79 58 75 94 49C102 43 108 35 110 27C112 37 104 51 89 61C54 84 14 86 7 68Z"
          fill="url(#skylineSwooshGrad)"
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col">
        <div className="flex items-start">
          <span className={titleClass}>
            Skyl
            <span className="relative inline-block">
              ı
              <span
                className="absolute left-1/2 -translate-x-1/2 -top-[2px] w-[4px] h-[4px] sm:w-[5px] sm:h-[5px] rounded-full bg-cyan-400"
                aria-hidden="true"
              />
            </span>
            ne
          </span>
          <span className="text-[8px] sm:text-[9px] font-bold text-slate-300 ml-0.5 mt-0.5 leading-none">
            ™
          </span>
        </div>

        <div className="flex items-center gap-1.5 mt-1">
          <span className="h-[1.5px] w-3 sm:w-4 bg-cyan-400/75 rounded-full" />
          <span className={subClass}>SOFTWARE</span>
          <span className="h-[1.5px] w-3 sm:w-4 bg-cyan-400/75 rounded-full" />
        </div>
      </div>
    </div>
  );
};
