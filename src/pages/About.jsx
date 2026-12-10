import React from 'react';
import {
  Award,
  Cpu,
  RefreshCw,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useQuote } from '../context/QuoteContext';

export default function About({ embedded = false }) {
  useDocumentTitle('About Us | TECHNO MECH TOOLINGS (TMT)', !embedded);
  const { openQuoteModal } = useQuote();

  const facilityHighlights = [
    {
      name: 'SAACKE UW I F',
      role: '5-Axis CNC Grinding Center',
      image: '/images/about/tmt-saacke-about.jpg'
    },
    {
      name: 'Ecogrind LX5+',
      role: '5-Axis Tool & Cutter Grinder',
      image: '/images/about/tmt-ecogrind-lx5.jpg'
    },
    {
      name: 'Profile Projector 300H',
      role: 'Optical Metrology & Inspection',
      image: '/images/about/tmt-optical-metrology-machine.jpg'
    },
    {
      name: 'WIDMA ECOGRIND RX5 NEO',
      role: '5-Axis CNC Tool Grinder',
      image: '/images/about/tmt-ecogrind-rx5-about.jpg'
    }
  ];

  return (
    <div className="bg-[#FFFFFF] font-sans text-[#1F2937]">

      {/* =========================================================================
          1. HERO BANNER: Clean Photographic Header matching Template UI
          ========================================================================= */}
      <section className="relative w-full h-56 sm:h-64 lg:h-72 bg-[#0B192C] flex items-center justify-center overflow-hidden select-none border-b-4 border-[#DC2626]">
        {/* Background Image with Deep Navy Atmospheric Overlay */}
        <img
          src="/images/scroll-stages/stage-5-coated.jpg"
          alt="Techno Mech Toolings Solid Carbide Cutting Tool Craftsmanship"
          className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.65] contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/85 via-[#0B192C]/55 to-[#0B192C]/75 pointer-events-none" />

        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight font-sans drop-shadow-md">
            About us
          </h1>
        </div>
      </section>

      {/* =========================================================================
          2. INTRODUCTION SECTION: Matching Reference Layout
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-12">

        {/* Top Tag & 2-Column Split: Heading on Left, Description on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 sm:mb-16">

          {/* Left Column: Bold Two-Tone Heading */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B192C] tracking-tight leading-tight">
              <span className="text-[#1D4ED8]">Pioneering</span> Precision Solid Carbide Tooling &amp; Re-Sharpening!
            </h2>
          </div>

          {/* Right Column: 2 Paragraph Columns matching template */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
              Techno Mech Toolings (TMT) is a premier Indian manufacturer and re-sharpening specialist of high-performance solid carbide cutting tools, backed by over nineteen years of dedicated experience in the precision engineering industry.
            </p>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
              We empower automotive, aerospace, die-mold, and precision engineering industries with custom-engineered tools that deliver superior cutting speeds, extended tool life, and significant cost savings across mass production lines.
            </p>
          </div>

        </div>

        {/* =========================================================================
            3. THREE VALUE / FEATURE CARDS: Exact Replica of Template Row
            ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 sm:mb-20">

          {/* Card 1: Royal Blue Circular Icon */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex items-center gap-4 group">
            <div className="w-13 h-13 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-[#0B192C] leading-snug">
                19+ Years Experience
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Over nineteen years of precision engineering mastery and tooling innovation.
              </p>
            </div>
          </div>

          {/* Card 2: Deep Navy Circular Icon */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex items-center gap-4 group">
            <div className="w-13 h-13 rounded-full bg-[#0B192C] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-[#0B192C] leading-snug">
                5-Axis CNC Precision
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                German SAACKE &amp; Ecogrind grinders with automated sub-micron wheel dressing.
              </p>
            </div>
          </div>

          {/* Card 3: Crimson Red Circular Icon */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex items-center gap-4 group">
            <div className="w-13 h-13 rounded-full bg-[#DC2626] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-[#0B192C] leading-snug">
                Tool Re-Cycling Savings
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Value-added tool re-cycling, edge micro-honing &amp; PVD thin-film recoating.
              </p>
            </div>
          </div>

        </div>

        {/* =========================================================================
            4. OVERLAPPING MEDIA SHOWCASE: CNC Manufacturing Floor + Tooling Card
            ========================================================================= */}
        <div className="relative pb-10 sm:pb-16 lg:pb-24">

          {/* Large Main Base Image */}
          <div className="w-full lg:w-[84%] rounded-3xl overflow-hidden shadow-xl border border-gray-200 bg-[#0B192C] aspect-[16/9] sm:aspect-[2/1] flex items-center justify-center relative">
            <img
              src="/images/about/about-cnc-showcase.jpg"
              alt="Techno Mech Toolings 5-Axis CNC Grinding Manufacturing Bay"
              className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

          {/* Overlapping Showcase Image Card */}
          <div className="relative lg:absolute lg:right-0 lg:bottom-0 w-full sm:w-[82%] lg:w-[46%] mt-6 lg:mt-0 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white bg-[#0B192C] aspect-[16/10] group">
            <img
              src="/images/hero-slider-endmills.jpg"
              alt="TMT AlTiN Coated Solid Carbide End Mills Precision Array"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>

        </div>

      </section>

      {/* =========================================================================
          5A. FOUNDER SPOTLIGHT: Modern Architectural Editorial Band
          ========================================================================= */}
      <section className="w-full bg-gradient-to-b from-[#F8FAFC] to-white py-14 sm:py-20 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

            {/* Founder Portrait with Architectural Offset Accent */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(11,25,44,0.16)] border border-gray-200 bg-[#0B192C] aspect-[4/3] sm:aspect-square">
                <img
                  src="/images/contact/s-murugan-contact.jpg"
                  alt="Mr. S. Murugan — Founder & Managing Director, Techno Mech Toolings (TMT)"
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                />
                {/* Bottom Experience Tag Overlay */}
                <div className="absolute bottom-4 left-4 bg-[#0B192C]/90 backdrop-blur-md text-white px-4 py-2 rounded-xl border border-white/15 shadow-lg">
                  <div className="text-lg font-black leading-none text-white">32+ Years</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-blue-200 mt-1">
                    Carbide Tooling Excellence
                  </div>
                </div>
              </div>
            </div>

            {/* Founder Editorial Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2.5">
                  <span className="w-8 h-[2.5px] bg-[#DC2626] rounded-full" />
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DC2626]">
                    Founder
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-[#0B192C] tracking-tight leading-tight">
                  Mr. S. Murugan
                </h2>
                <p className="text-sm sm:text-base font-bold text-[#1D4ED8]">
                  Founder &amp; Managing Director
                </p>
              </div>

              <blockquote className="border-l-4 border-[#1D4ED8] pl-4 sm:pl-5 py-1 text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                Mr. S. Murugan brings over 32 years of experience in the Solid Carbide Cutting Tools industry. Specializing in tool design, manufacturing, PVD coating technology, and application engineering, he leads TMT with a strong commitment to quality, innovation, and precision.
              </blockquote>

              {/* Clean 2x2 Expertise Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Tool Design & Engineering',
                  'Precision CNC Manufacturing',
                  'PVD Coating Technology',
                  'Application Engineering'
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 bg-[#F8FAFC] hover:bg-white border border-gray-200 hover:border-[#1D4ED8] rounded-xl px-4 py-3 shadow-2xs transition-colors"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#1D4ED8]/10 text-[#1D4ED8] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#0B192C]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          5B. MANUFACTURING FACILITY INFRASTRUCTURE: Clean Midnight Navy Section
          ========================================================================= */}
      <section className="w-full bg-[#0B192C] text-white py-14 sm:py-20 relative overflow-hidden">
        {/* Subtle Architectural Glow */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full opacity-35"
          style={{
            background: 'radial-gradient(circle, rgba(29,78,216,0.55) 0%, rgba(11,25,44,0) 70%)'
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-8 h-[2.5px] bg-[#DC2626] rounded-full" />
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-300">
                  Chennai Plant
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight text-white">
                Modern Manufacturing &amp; Precision Infrastructure
              </h3>

              <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed font-normal">
                Operating from our dedicated <strong className="text-white font-semibold">2,000+ sq.ft facility in Chennai</strong>, Techno Mech Toolings integrates climate-controlled 5-axis CNC grinding bays, automated diamond wheel dressing, micro-honing finishing zones, and specialized thin-film PVD coatings (AlTiN, TiAlN, DLC) for Tier-1 automotive and precision engineering plants.
              </p>

              {/* Inline Clean Stats Bar */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="text-base sm:text-lg font-black text-white">2,000+</div>
                  <div className="text-[10px] uppercase tracking-wider text-blue-200 mt-0.5">Sq.Ft Plant</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="text-base sm:text-lg font-black text-white">5-Axis</div>
                  <div className="text-[10px] uppercase tracking-wider text-blue-200 mt-0.5">CNC Grinding</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="text-base sm:text-lg font-black text-white">PVD</div>
                  <div className="text-[10px] uppercase tracking-wider text-blue-200 mt-0.5">Nano Coatings</div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => openQuoteModal({ productName: 'Manufacturing Facility Tour & Capability Inquiry' })}
                  className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-lg transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Inquire Facility Capabilities</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Clean Full-Bleed Architectural Plant Showcase */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.45)] border border-white/15 aspect-[16/10] bg-[#132642] group">
                <img
                  src="/images/company/tmt-factory-building.jpg"
                  alt="Techno Mech Toolings Corporate & Manufacturing Plant, Chennai"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06101E]/85 via-[#06101E]/35 to-transparent p-4 sm:p-5">
                  <p className="text-xs sm:text-sm font-bold text-white">
                    Techno Mech Toolings Manufacturing Plant
                  </p>
                  <p className="text-[11px] text-blue-200">
                    Precision Solid Carbide Grinding &amp; Optical Metrology Center
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          6. FACILITY & MACHINERY SHOWCASE SECTION
          ========================================================================= */}
      <section className="bg-white py-16 sm:py-20 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header matching template */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B192C] tracking-tight">
              <span className="text-[#DC2626]">Our</span> Facility
            </h2>

            <p className="text-xs sm:text-sm text-gray-500 mt-3 leading-relaxed font-normal">
              State-of-the-art 5-axis CNC grinding centers, automated diamond wheel dressing, and comprehensive optical metrology testing spread across our dedicated 2,000 sq.ft plant.
            </p>
          </div>

          {/* 4 Cards Grid with Solid Royal Blue Bottom Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilityHighlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col justify-between group"
              >
                {/* Photo Container */}
                <div className="w-full aspect-square bg-white flex items-center justify-center p-4 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Solid Royal Blue Bottom Nameplate */}
                <div className="bg-[#1E3A8A] text-white p-3.5 text-center border-t-2 border-[#DC2626]">
                  <h3 className="font-bold text-sm sm:text-base text-white tracking-tight leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-blue-100 font-medium mt-0.5">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
