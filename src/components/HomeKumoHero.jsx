import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

export default function HomeKumoHero() {
  const { openQuoteModal } = useQuote();

  return (
    <div className="relative w-full bg-[#0A1628] text-white overflow-hidden select-none">
      {/* =========================================================================
          PANORAMIC CNC WORKSHOP HERO BANNER (Uncropped Full-Width Showcase)
          ========================================================================= */}
      <div className="w-full bg-white border-b-2 border-[#1D4ED8]">
        <div className="max-w-[1600px] mx-auto">
          <img
            src="/images/hero-machines-banner.jpg"
            alt="Techno Mech Toolings 5-Axis CNC Tool Grinders — WIDMA ECOGRIND VX5 NEO, RX5 NEO, LX5+, and SAACKE"
            className="w-full h-auto block object-contain"
          />
        </div>
      </div>

      {/* =========================================================================
          HERO HEADLINE & CTA BAR (Blue, Red & White Theme)
          ========================================================================= */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-8 lg:py-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-8">
          <div className="max-w-3xl space-y-2">
            <h1 className="font-black text-2xl xs:text-3xl sm:text-4xl lg:text-5xl tracking-tight uppercase text-white leading-[1.05]">
              Precision In Every Tool <span className="text-[#DC2626]">TMT</span>
            </h1>
            <p className="text-xs sm:text-sm text-blue-100/90 max-w-2xl leading-relaxed font-normal">
              Engineered on German SAACKE and WIDMA ECOGRIND VX5 NEO, RX5 NEO &amp; LX5+ 5-axis CNC grinding centers for sub-micron solid carbide drills, end mills, reamers, and custom form tools.
            </p>
          </div>

          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-3 sm:gap-4 shrink-0">
            <Link
              to="/products"
              className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-black text-xs uppercase tracking-[0.15em] px-6 sm:px-8 py-3.5 shadow-[0_10px_25px_rgba(220,38,38,0.4)] transition-all duration-300 transform hover:scale-[1.02] active:scale-95 inline-flex items-center justify-center cursor-pointer rounded-xs text-center"
            >
              <span>SEE DETAILS</span>
            </Link>

            <button
              onClick={() => openQuoteModal({ productName: '5-Axis CNC Solid Carbide Tooling' })}
              className="border border-blue-400/50 hover:border-blue-400 text-white bg-[#1D4ED8]/20 hover:bg-[#1D4ED8]/40 font-bold text-xs uppercase tracking-wider px-5 sm:px-6 py-3.5 transition-all inline-flex items-center justify-center gap-2 cursor-pointer rounded-xs backdrop-blur-xs text-center"
            >
              <span>REQUEST QUOTE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
