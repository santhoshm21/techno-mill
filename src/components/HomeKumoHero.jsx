import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

export default function HomeKumoHero() {
  const { openQuoteModal } = useQuote();

  return (
    <section className="relative w-full min-h-[520px] sm:min-h-[600px] lg:min-h-[calc(100vh-4rem)] flex items-end sm:items-center bg-[#06101E] text-white overflow-hidden select-none">
      {/* Background High-Res CNC Machining & 6 TMT Carbide Tools Photo (Full Brightness) */}
      <img
        src="/images/hero-cnc-carbide-lineup.jpg"
        alt="TMT Precision Solid Carbide Cutting Tools & CNC Machining"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-[72%_center] sm:object-bottom brightness-110"
      />

      {/* Mobile-only bottom readability gradient so text remains sharp over steel tool flutes */}
      <div className="md:hidden pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06101E]/95 via-[#06101E]/60 to-[#06101E]/15" />

      {/* Main Content Container */}
      <div className="relative z-20 max-w-[1400px] mx-auto w-full px-5 sm:px-10 lg:px-14 pt-24 pb-10 sm:py-16">
        <div className="max-w-lg space-y-5 text-left">

          {/* Bold 3-Line Hero Headline */}
          <div className="space-y-1">
            <h1 className="font-black uppercase text-white tracking-tight leading-[1.03] drop-shadow-md">
              <span className="block text-3xl xs:text-4xl sm:text-5xl xl:text-[52px]">
                PRECISION
              </span>
              <span className="block text-3xl xs:text-4xl sm:text-5xl xl:text-[52px]">
                CARBIDE TOOLS
              </span>
              <span className="block text-xl xs:text-2xl sm:text-[26px] xl:text-[30px] font-bold tracking-wide text-blue-50 mt-1">
                FOR A BETTER TOMORROW
              </span>
            </h1>
          </div>

          {/* Signature Crimson Accent Divider Line */}
          <div className="w-10 h-[3px] bg-[#DC2626]" />

          {/* Concise Specialist Subtitle */}
          <p className="text-xs sm:text-sm md:text-[15px] text-gray-200 max-w-sm leading-relaxed font-normal drop-shadow-xs">
            Specialist in Tool Design, Application, Manufacturing &amp; Re-Sharpening of Carbide Cutting Tools.
          </p>

          {/* Primary Sharp Crimson CTA + Quote Action */}
          <div className="pt-2 flex flex-col items-start gap-4">
            <div className="flex flex-col xs:flex-row sm:flex-wrap items-stretch xs:items-center gap-3 w-full sm:w-auto">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-3 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xs shadow-[0_10px_25px_rgba(220,38,38,0.4)] transition-all duration-200 transform hover:-translate-y-0.5 active:scale-95"
              >
                <span>EXPLORE OUR TOOLS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => openQuoteModal({ productName: 'Precision Solid Carbide Tooling' })}
                className="inline-flex items-center justify-center border border-white/40 hover:border-white bg-[#1D4ED8]/40 sm:bg-[#1D4ED8]/30 hover:bg-[#1D4ED8]/60 text-white font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-xs backdrop-blur-xs transition-all cursor-pointer"
              >
                REQUEST QUOTE
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
