import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUp,
  ArrowUpRight,
  ChevronRight,
  Crosshair,
  MapPin,
  Wrench,
} from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

const TOOL_SHOWCASE_BITS = [
  {
    src: '/images/hero-cutouts/hero-tool-2.png',
    alt: 'TMT Helical Solid Carbide End Mill',
    className: 'h-32 sm:h-40 -rotate-6 -mr-3 sm:-mr-2 translate-y-2 hover:-translate-y-1',
  },
  {
    src: '/images/hero-cutouts/hero-tool-1.png',
    alt: 'TMT Aerospace Form Cutter & Carbide Drill',
    className: 'h-40 sm:h-48 z-20 translate-y-1 hover:-translate-y-2',
  },
  {
    src: '/images/hero-cutouts/hero-tool-3.png',
    alt: 'TMT TiAlN Coated Multi-Step Drill',
    className: 'h-36 sm:h-44 z-10 rotate-3 -ml-3 sm:-ml-2 translate-y-2 hover:-translate-y-1',
  },
  {
    src: '/images/hero-cutouts/hero-tool-4.png',
    alt: 'TMT 3-Flute Mirror Chrome End Mill',
    className: 'h-32 sm:h-40 rotate-6 -ml-3 sm:-ml-2 translate-y-3 hover:-translate-y-1',
  },
];

const TOOLING_LINKS = [
  { label: 'Solid Carbide Drills', to: '/products?category=drills' },
  { label: 'End Mills', to: '/products?category=end-mills' },
  { label: 'Precision Reamers', to: '/products?category=reamers' },
  { label: 'Burnishing Drills', to: '/products?category=burnishing-drills' },
  { label: 'Special Form Tools', to: '/products?category=special-tools' },
];

const ENGINEERING_LINKS = [
  { label: 'Regrinding & Services', to: '/services', type: 'route' },
  { label: 'Manufacturing Facility', to: '/#facility', type: 'hash' },
  { label: 'About TMT & Founder', to: '/about', type: 'route' },
  { label: 'Our Clients', to: '/#clients', type: 'hash' },
];

export default function Footer() {
  const { openQuoteModal } = useQuote();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#06101E] text-white pt-10 sm:pt-14 pb-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-[#1E3A8A]/40">
      {/* Subtle Blueprint Coordinate Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #60A5FA 1px, transparent 1px), linear-gradient(to bottom, #60A5FA 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Ambient Cobalt Glow Behind Footer Container */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[260px] bg-[#1D4ED8]/20 blur-[110px] rounded-full pointer-events-none" />

      {/* Main Elevated Industrial Footer Card */}
      <div className="max-w-7xl mx-auto bg-[#0B192C] rounded-[24px] sm:rounded-[32px] border border-[#1E3A8A]/80 shadow-2xl relative overflow-hidden">
        {/* Top Crimson & Royal Blue Precision Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#DC2626] via-[#1D4ED8] to-[#DC2626]" />

        {/* Decorative Background Tool Silhouette (Bottom Right Watermark) */}
        <img
          src="/images/hero-cutouts/hero-tool-2.png"
          alt=""
          aria-hidden="true"
          className="hidden lg:block absolute -right-10 -bottom-14 h-72 w-auto object-contain rotate-12 opacity-[0.06] pointer-events-none select-none"
        />

        <div className="p-6 sm:p-10 lg:p-12 relative z-10 space-y-10 sm:space-y-12">
          {/* ===============================================================
              TOP BAND: CNC TOOL BIT SHOWCASE + PRECISION CTA
              =============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Precision Tooling Callout */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-[#1E3A8A]/50 border border-[#1D4ED8]/60 rounded-full px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-blue-100">
                <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-pulse" />
                <span>Solid Carbide Tooling &amp; Regrinding Desk</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Engineered Cutting Bits Built to{' '}
                <span className="text-[#60A5FA]">±0.001 mm</span> Precision.
              </h2>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl">
                From standard solid carbide drills and high-feed end mills to custom CAD blueprint
                step tools and CNC re-sharpening, TMT delivers longer tool life on every spindle.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openQuoteModal({ productName: 'Custom Solid Carbide Tooling RFQ' })}
                  className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 sm:py-3 rounded-lg shadow-md transition-all cursor-pointer"
                >
                  <Wrench className="w-4 h-4" />
                  <span>Request Custom Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 bg-[#1E3A8A]/60 hover:bg-[#1D4ED8] text-white border border-[#1D4ED8]/70 text-xs sm:text-sm font-semibold px-5 py-2.5 sm:py-3 rounded-lg transition-all"
                >
                  <span>Browse All Cutting Tools</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right: Creative Cutting Tool Bit Showcase Stage */}
            <div className="lg:col-span-5">
              <div className="relative bg-gradient-to-b from-[#06101E] via-[#0B192C] to-[#1E3A8A]/40 border border-[#1E3A8A] rounded-2xl pt-6 pb-10 px-4 overflow-hidden shadow-inner">
                {/* Caliper Target Rings + Cobalt Spotlight */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-56 h-56 rounded-full bg-[#1D4ED8]/25 blur-2xl" />
                  <div className="absolute w-48 h-48 rounded-full border border-dashed border-blue-400/20" />
                  <div className="absolute w-64 h-64 rounded-full border border-blue-300/10" />
                </div>

                {/* Top Corner Technical Tag */}
                <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-blue-300/80 mb-2">
                  <span>TMT • 5-Axis CNC</span>
                  <span className="text-[#DC2626] font-bold">PVD / TiAlN</span>
                </div>

                {/* Upright / Fanned Cutting Tool Bits */}
                <div className="relative z-10 flex items-end justify-center pt-2">
                  {TOOL_SHOWCASE_BITS.map((tool, index) => (
                    <img
                      key={index}
                      src={tool.src}
                      alt={tool.alt}
                      className={`w-auto object-contain select-none transition-transform duration-300 drop-shadow-[0_12px_20px_rgba(0,0,0,0.85)] ${tool.className}`}
                    />
                  ))}
                </div>

                {/* Machined Vernier Scale Pedestal Bar */}
                <div className="absolute bottom-0 inset-x-0 bg-[#06101E]/95 border-t border-[#1E3A8A] px-4 py-2 flex items-center justify-between text-[10px] font-mono text-gray-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                    SOLID CARBIDE CUTTERS
                  </span>
                  <span className="text-[#60A5FA]">ISO • DIN • CUSTOM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10" />

          {/* ===============================================================
              MIDDLE GRID: BRAND BLOCK + REAL NAVIGATION COLUMNS
              =============================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Brand Identity & Plant Specs */}
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" className="inline-flex items-center gap-3 group">
                <div className="bg-white rounded-lg p-1.5 shadow-sm group-hover:scale-105 transition-transform">
                  <img
                    src="/images/tmt-brand-logo.png"
                    alt="TECHNO MECH TOOLINGS Logo"
                    className="h-8 w-auto object-contain"
                  />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-extrabold tracking-wide text-white leading-none">
                    TECHNO MECH TOOLINGS
                  </div>
                  <div className="text-[10px] font-mono tracking-widest text-[#DC2626] font-bold uppercase mt-1">
                    PRECISION CARBIDE TOOLS
                  </div>
                </div>
              </Link>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
                Specialist in solid carbide tool design, manufacturing, PVD coating technology,
                and CNC re-sharpening backed by over 32 years of industry expertise.
              </p>

              <div className="space-y-2 pt-1 text-xs text-gray-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#DC2626] shrink-0" />
                  <span>Chennai, Tamil Nadu, India</span>
                </div>
                <div className="flex items-center gap-2">
                  <Crosshair className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  <span>2,000+ Sq.Ft 5-Axis CNC &amp; Optical Metrology Plant</span>
                </div>
              </div>
            </div>

            {/* Navigation Columns */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {/* Column 1: Tooling Catalogue */}
              <div className="space-y-3">
                <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-[#DC2626] rounded-full inline-block" />
                  Tooling Catalogue
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                  {TOOLING_LINKS.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="inline-flex items-center gap-1.5 hover:text-white transition-colors group"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-[#1D4ED8] group-hover:text-[#DC2626] group-hover:translate-x-0.5 transition-all" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: Engineering & Plant */}
              <div className="space-y-3">
                <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-[#1D4ED8] rounded-full inline-block" />
                  Engineering
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                  {ENGINEERING_LINKS.map((item) => (
                    <li key={item.label}>
                      {item.type === 'route' ? (
                        <Link
                          to={item.to}
                          className="inline-flex items-center gap-1.5 hover:text-white transition-colors group"
                        >
                          <ChevronRight className="w-3.5 h-3.5 text-[#1D4ED8] group-hover:text-[#DC2626] group-hover:translate-x-0.5 transition-all" />
                          <span>{item.label}</span>
                        </Link>
                      ) : (
                        <a
                          href={item.to}
                          className="inline-flex items-center gap-1.5 hover:text-white transition-colors group"
                        >
                          <ChevronRight className="w-3.5 h-3.5 text-[#1D4ED8] group-hover:text-[#DC2626] group-hover:translate-x-0.5 transition-all" />
                          <span>{item.label}</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Connect & Support */}
              <div className="space-y-3 col-span-2 sm:col-span-1">
                <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-[#DC2626] rounded-full inline-block" />
                  Support
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                  <li>
                    <button
                      type="button"
                      onClick={() => openQuoteModal()}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors group cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#1D4ED8] group-hover:text-[#DC2626] group-hover:translate-x-0.5 transition-all" />
                      <span>Request Tool Quote</span>
                    </button>
                  </li>
                  <li>
                    <a
                      href="/#contact"
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors group"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#1D4ED8] group-hover:text-[#DC2626] group-hover:translate-x-0.5 transition-all" />
                      <span>Contact Plant Desk</span>
                    </a>
                  </li>
                  <li>
                    <Link
                      to="/careers"
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors group"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#1D4ED8] group-hover:text-[#DC2626] group-hover:translate-x-0.5 transition-all" />
                      <span>Careers at TMT</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors group"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#1D4ED8] group-hover:text-[#DC2626] group-hover:translate-x-0.5 transition-all" />
                      <span>Full Product Specs</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* ===============================================================
              BOTTOM ATTRIBUTION BAR
              =============================================================== */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-gray-400 gap-3">
            <div>&copy; 2026 Techno Mech Toolings. All rights reserved.</div>
            <div className="flex items-center gap-2.5">
              <span>Design by</span>
              <a
                href="https://procomets.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Procomets Solutions"
                className="inline-flex items-center bg-white px-2.5 py-1 rounded-md shadow-xs hover:shadow-md hover:opacity-95 transition-all cursor-pointer"
              >
                <img
                  src="/images/procomets-logo.png"
                  alt="Procomets Solutions"
                  className="h-5 w-auto object-contain"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Crimson Scroll-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className="fixed bottom-5 right-5 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] text-white shadow-lg border border-white/20 flex items-center justify-center transition-all hover:-translate-y-0.5 cursor-pointer"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
