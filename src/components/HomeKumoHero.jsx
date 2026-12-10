import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

export default function HomeKumoHero({ onOpenVideoModal }) {
  const { openQuoteModal } = useQuote();

  return (
    <section className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[calc(100vh-4rem)] flex items-center bg-[#06101E] text-white overflow-hidden select-none">
      {/* Background High-Res CNC Machining & 6 TMT Carbide Tools Photo */}
      <img
        src="/images/hero-cnc-carbide-lineup.jpg"
        alt="TMT Precision Solid Carbide Cutting Tools & CNC Machining"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-[68%_center] sm:object-center"
      />

      {/* Left-Side Dark Sapphire Readability Scrim (keeps right tools & spindle vivid) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06101E]/95 via-[#06101E]/65 sm:via-[#06101E]/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06101E]/75 to-transparent" />

      {/* Center-Top Floating Handwritten Tagline ("Engineered for Excellence" + Crimson Swoosh) */}
      <div className="pointer-events-none hidden md:flex flex-col items-start absolute top-[10%] lg:top-[12%] left-[51%] xl:left-[50%] -rotate-6 z-20">
        <span className="font-serif italic text-xl lg:text-2xl xl:text-[28px] text-white tracking-wide leading-tight drop-shadow-md">
          Engineered
        </span>
        <span className="font-serif italic text-xl lg:text-2xl xl:text-[28px] text-white tracking-wide leading-tight pl-4 drop-shadow-md">
          for Excellence
        </span>
        <svg
          viewBox="0 0 220 20"
          className="w-40 lg:w-52 h-4 -mt-1 ml-1 overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M2,15 Q105,2 216,9"
            stroke="#DC2626"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 max-w-[1400px] mx-auto w-full px-5 sm:px-10 lg:px-14 py-12 sm:py-16">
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

          {/* Primary Sharp Crimson CTA + Secondary Story / Quote Action */}
          <div className="pt-2 flex flex-col items-start gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-3 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xs shadow-[0_10px_25px_rgba(220,38,38,0.4)] transition-all duration-200 transform hover:-translate-y-0.5 active:scale-95"
              >
                <span>EXPLORE OUR TOOLS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => openQuoteModal({ productName: 'Precision Solid Carbide Tooling' })}
                className="inline-flex items-center justify-center border border-white/35 hover:border-white bg-[#1D4ED8]/30 hover:bg-[#1D4ED8]/60 text-white font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-xs backdrop-blur-xs transition-all cursor-pointer"
              >
                REQUEST QUOTE
              </button>
            </div>

            <button
              onClick={() => (onOpenVideoModal ? onOpenVideoModal() : openQuoteModal({ productName: 'Plant Tour & Story Inquiry' }))}
              className="inline-flex items-center gap-3 text-white hover:text-blue-200 transition-colors cursor-pointer group pt-1"
            >
              <span className="w-9 h-9 rounded-full border border-white/75 group-hover:border-white group-hover:bg-white/10 flex items-center justify-center transition-all">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest">
                WATCH OUR STORY
              </span>
            </button>
          </div>

          {/* Mobile Key Value Pillars */}
          <div className="flex lg:hidden flex-wrap gap-2 pt-3">
            {['Higher Productivity', 'Longer Tool Life', 'Custom Solutions'].map((label) => (
              <span
                key={label}
                className="text-[11px] font-bold uppercase tracking-wider text-white bg-[#0B192C]/80 border border-white/20 px-2.5 py-1 rounded-xs"
              >
                {label}
              </span>
            ))}
          </div>

        </div>
      </div>

      {/* Bottom-Right Engineering Pillars Callout Stack */}
      <div className="hidden lg:flex flex-col items-start gap-1.5 absolute bottom-10 right-8 xl:right-14 z-20 text-left bg-[#06101E]/50 backdrop-blur-[2px] px-4 py-3 rounded-xs border-l-2 border-[#DC2626]">
        <span className="text-xs xl:text-sm font-bold uppercase tracking-wider text-white">
          HIGHER PRODUCTIVITY
        </span>
        <span className="text-xs xl:text-sm font-bold uppercase tracking-wider text-white">
          LONGER TOOL LIFE
        </span>
        <span className="text-xs xl:text-sm font-bold uppercase tracking-wider text-white">
          CUSTOM SOLUTIONS
        </span>
      </div>
    </section>
  );
}
