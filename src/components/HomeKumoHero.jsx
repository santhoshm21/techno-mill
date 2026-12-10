import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Settings,
  Gem,
  ShieldCheck,
  Users,
  Eye,
  PhoneCall
} from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

export default function HomeKumoHero() {
  const { openQuoteModal } = useQuote();

  const features = [
    {
      icon: Settings,
      title: 'COMPLETE TOOL RANGE',
      subtitle: 'Standard & Special Tools',
    },
    {
      icon: Gem,
      title: 'PRECISION MANUFACTURING',
      subtitle: 'Advanced CNC Technology',
    },
    {
      icon: ShieldCheck,
      title: 'ASSURED QUALITY',
      subtitle: 'Inspection & Measurement',
    },
    {
      icon: Users,
      title: 'CUSTOMER FOCUSED',
      subtitle: 'Solutions for Your Needs',
    },
  ];

  return (
    <div className="w-full select-none">
      {/* =======================================================================
          1. FULL-BLEED INDUSTRIAL HERO BANNER (Sapphire Navy + Upright TMT Tools)
         ======================================================================= */}
      <section className="relative w-full min-h-[470px] sm:min-h-[520px] lg:min-h-[560px] bg-[#071426] text-white overflow-hidden flex items-center">
        {/* Background Studio Tool Lineup + 5-Axis Spindle */}
        <img
          src="/images/hero-tmt-bench.jpg"
          alt="TMT Solid Carbide Cutting Tools & 5-Axis CNC Machining Center"
          className="absolute inset-0 w-full h-full object-cover object-[72%_center] sm:object-center"
        />

        {/* Directional Dark Navy Gradient for Crisp Typography Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/95 via-[#071426]/65 sm:via-[#071426]/45 to-[#071426]/35 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071426]/70 to-transparent pointer-events-none" />

        {/* Inner Hero Content */}
        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-5 sm:px-10 lg:px-14 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">

            {/* Left Column: Main Headline + Rule + Description + Crimson CTA */}
            <div className="lg:col-span-6 space-y-4 text-left max-w-xl">
              <div className="space-y-1">
                <p className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-white tracking-tight uppercase leading-none drop-shadow-sm">
                  PRECISION
                </p>
                <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[50px] font-black text-white tracking-tight uppercase leading-[1.03] drop-shadow-md">
                  CARBIDE TOOLS
                </h1>
                <p className="text-sm sm:text-base lg:text-lg font-bold text-blue-100 tracking-wider uppercase pt-1">
                  FOR A BETTER TOMORROW
                </p>
              </div>

              {/* Thin Crimson Accent Divider */}
              <div className="w-12 h-0.5 bg-[#DC2626]" />

              <p className="text-xs sm:text-sm text-gray-200 max-w-md leading-relaxed font-normal drop-shadow-xs">
                Specialist in Tool Design, Application, Manufacturing &amp; Re-Sharpening of Carbide Cutting Tools.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col items-start gap-3">
                <Link
                  to="/products"
                  className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xs shadow-[0_10px_25px_rgba(220,38,38,0.4)] transition-all duration-300 inline-flex items-center gap-2.5 transform hover:-translate-y-0.5"
                >
                  <span>EXPLORE OUR TOOLS</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => openQuoteModal({ productName: 'Precision Solid Carbide Tooling' })}
                  className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-white/90 hover:text-white transition-colors cursor-pointer group pt-0.5"
                >
                  <span className="w-7 h-7 rounded-full border border-white/60 group-hover:border-[#DC2626] group-hover:bg-[#DC2626] flex items-center justify-center transition-colors">
                    <PhoneCall className="w-3.5 h-3.5" />
                  </span>
                  <span>REQUEST TECHNICAL QUOTE</span>
                </button>
              </div>
            </div>

            {/* Right / Center Accent Script + Productivity Callouts */}
            <div className="hidden lg:flex lg:col-span-6 flex-col justify-between items-end min-h-[300px]">
              {/* Top-Center Italic Script Tagline with Crimson Swoop Underline */}
              <div className="self-start ml-8 -mt-4 text-center">
                <p
                  className="text-2xl xl:text-[26px] italic font-medium text-white/95 tracking-wide drop-shadow-md leading-snug"
                  style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}
                >
                  Engineered
                  <br />
                  for Excellence
                </p>
                <svg viewBox="0 0 180 18" className="w-40 h-3.5 -mt-1 mx-auto overflow-visible">
                  <path
                    d="M4,14 Q90,2 176,10"
                    fill="none"
                    stroke="#DC2626"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Bottom-Right Vertical Feature Highlights */}
              <div className="text-right space-y-1 bg-[#071426]/60 backdrop-blur-xs px-4 py-3 rounded-sm border-r-2 border-[#DC2626]">
                <p className="text-xs font-extrabold uppercase tracking-wider text-white">
                  HIGHER
                </p>
                <p className="text-xs font-extrabold uppercase tracking-wider text-white">
                  PRODUCTIVITY
                </p>
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-100">
                  LONGER TOOL LIFE
                </p>
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-200">
                  CUSTOM SOLUTIONS
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =======================================================================
          2. 4-COLUMN WHITE CAPABILITY ICON BAR
         ======================================================================= */}
      <section className="w-full bg-white border-b border-gray-200 shadow-xs">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-4 px-4 sm:px-6 py-5 sm:py-6 hover:bg-blue-50/40 transition-colors"
              >
                <Icon className="w-8 h-8 sm:w-9 sm:h-9 text-[#1E3A8A] stroke-[1.5] shrink-0" />
                <div>
                  <h2 className="text-xs sm:text-[13px] font-black text-[#0B192C] uppercase tracking-tight leading-tight">
                    {feat.title}
                  </h2>
                  <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5 font-medium">
                    {feat.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =======================================================================
          3. WELCOME TO TMT / FACILITY PHOTO / OUR VISION BAND
         ======================================================================= */}
      <section className="w-full bg-white border-b border-gray-200">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">

          {/* Left: Welcome & Company Summary */}
          <div className="lg:col-span-5 px-5 sm:px-10 py-8 sm:py-10 flex flex-col justify-center space-y-2.5 bg-white">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#1D4ED8]">
              WELCOME TO TMT
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B192C] tracking-tight uppercase">
              TECHNO MECH TOOLINGS
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-lg">
              We are a carbide cutting tools manufacturing company based in Chennai, specializing in high-precision solid carbide tools, custom blueprint profiles, and CNC re-sharpening for automotive, aerospace, and precision engineering industries.
            </p>
            <div className="pt-1.5">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DC2626] hover:text-[#1D4ED8] transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Center: Clean TMT Factory Building Photo */}
          <div className="lg:col-span-4 relative min-h-[200px] sm:min-h-[240px] overflow-hidden bg-gray-100">
            <img
              src="/images/company/tmt-factory-building.jpg"
              alt="Techno Mech Toolings Manufacturing Facility, Chennai"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Right: Deep Navy Our Vision Accent Block */}
          <div className="lg:col-span-3 bg-[#0B192C] text-white px-6 sm:px-8 py-8 flex flex-col justify-center space-y-3 border-t-4 lg:border-t-0 lg:border-l-4 border-[#DC2626]">
            <div className="flex items-center gap-2.5">
              <Eye className="w-6 h-6 text-white shrink-0 stroke-[1.75]" />
              <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-white">
                OUR VISION
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed font-normal">
              To be a trusted global partner in precision solid carbide tooling and customized CNC re-sharpening solutions.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
