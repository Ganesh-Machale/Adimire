import React from 'react';

const BrandLogo = ({ size = 'md', theme = 'dark', showText = true, className = '' }) => {
  const sizes = {
    sm: { img: 28, text: 'text-sm', subText: 'text-[9px]' },
    md: { img: 36, text: 'text-base', subText: 'text-[10px]' },
    lg: { img: 48, text: 'text-xl', subText: 'text-xs' },
    xl: { img: 64, text: 'text-2xl', subText: 'text-sm' },
  };
  const s = sizes[size] || sizes.md;

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div
        className={`relative shrink-0 rounded-xl overflow-hidden flex items-center justify-center transition-transform hover:scale-105 ${
          theme === 'dark'
            ? 'bg-white p-1 border border-white/20 shadow-sm'
            : 'bg-white p-0.5 border border-slate-200 shadow-sm'
        }`}
        style={{ width: `${s.img}px`, height: `${s.img}px` }}
      >
        <img
          src="/logo-transparent.png"
          alt="Adimire Ent Official Logo"
          className="object-contain w-full h-full"
        />
      </div>

      {showText && (
        <div className="flex items-baseline gap-1 select-none">
          <span
            className={`font-extrabold tracking-tight ${s.text} ${
              theme === 'dark' ? 'text-white' : 'text-[#0A1628]'
            }`}
          >
            ADIMIRE
          </span>
          <span
            className={`font-mono font-semibold tracking-widest uppercase ${s.subText} ${
              theme === 'dark' ? 'text-sky-400' : 'text-[#2563EB]'
            }`}
          >
            ENT
          </span>
          <span
            className={`text-[9px] font-mono leading-none ${
              theme === 'dark' ? 'text-white/40' : 'text-slate-400'
            }`}
          >
            ®
          </span>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
