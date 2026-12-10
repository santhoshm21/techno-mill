import React from 'react';
import { Link } from 'react-router-dom';

export default function TMTLogo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light'; // Light text for dark footer

  return (
    <Link to="/" className={`flex items-center gap-1.5 sm:gap-3 group select-none shrink-0 max-w-full ${className}`}>
      {/* TMT Brand Logo Badge */}
      <div className={`relative flex items-center justify-center shrink-0 ${isLight ? 'bg-white px-1.5 py-1 sm:px-2.5 sm:py-1.5 rounded-md shadow-xs' : ''}`}>
        <img
          src="/images/tmt-brand-logo.png"
          alt="TMT Logo"
          className="h-4 sm:h-6 w-auto object-contain block"
        />
      </div>

      {/* Vertical Hairline Divider */}
      <div className={`h-5 sm:h-9 w-[1.5px] ${isLight ? 'bg-white/30' : 'bg-gray-300'} shrink-0`}></div>

      {/* Brand Text (Strictly single line) */}
      <div className="flex flex-col justify-center shrink-0">
        <span className={`text-[11px] xs:text-xs sm:text-base font-extrabold tracking-tight leading-tight whitespace-nowrap ${isLight ? 'text-white' : 'text-[#1F2937]'}`}>
          TECHNO MECH TOOLINGS
        </span>
      </div>
    </Link>
  );
}
