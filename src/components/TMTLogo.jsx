import React from 'react';
import { Link } from 'react-router-dom';

export default function TMTLogo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light'; // Light text for dark footer

  return (
    <Link to="/" className={`flex items-center gap-2 sm:gap-3 group select-none shrink-0 ${className}`}>
      {/* TMT Gladius Badge */}
      <div className={`relative flex items-center justify-center shrink-0 ${isLight ? 'bg-white px-2 py-0.5 rounded-md shadow-xs' : ''}`}>
        <svg width="54" height="33" className="sm:w-[64px] sm:h-[38px]" viewBox="0 0 110 68" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main TMT letters in vibrant crimson red */}
          <text 
            x="0" 
            y="42" 
            fontFamily="Arial, Helvetica, sans-serif" 
            fontWeight="900" 
            fontSize="46" 
            letterSpacing="-1" 
            fill="#DC2626"
          >
            TMT
          </text>
          
          {/* Gladius script overlay in royal blue */}
          <text 
            x="6" 
            y="60" 
            fontFamily="'Brush Script MT', 'Segoe Script', cursive, sans-serif" 
            fontStyle="italic" 
            fontSize="26" 
            fill="#1D4ED8"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            paintOrder="stroke fill"
          >
            Gladius
          </text>
        </svg>
      </div>

      {/* Vertical Hairline Divider */}
      <div className={`h-7 sm:h-9 w-[1.5px] ${isLight ? 'bg-white/30' : 'bg-gray-300'} shrink-0`}></div>

      {/* Brand Text (Strictly single line) */}
      <div className="flex flex-col justify-center shrink-0">
        <span className={`text-xs sm:text-base font-extrabold tracking-tight leading-tight whitespace-nowrap ${isLight ? 'text-white' : 'text-[#1F2937]'}`}>
          TECHNO MECH TOOLINGS
        </span>
      </div>
    </Link>
  );
}
