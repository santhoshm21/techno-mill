import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Crosshair,
  Layers,
  RefreshCw,
  Phone,
  Mail,
  Wrench
} from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

export default function HomeKumoHero() {
  const { openQuoteModal } = useQuote();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 'solid-carbide',
      title: 'SOLID CARBIDE',
      description:
        'Sub-micron precision end mills, twist drills, and reamers ground on 5-axis CNC machines for peak chip evacuation and extended tool life.',
      image: '/images/products/highres-endmill-bullnose-hd.jpg',
      link: '/products',
      quoteSubject: 'Solid Carbide End Mills & Drills',
    },
    {
      id: 'step-drills',
      title: 'STEP DRILLING',
      description:
        'Multi-diameter subland step drills and through-coolant geometries engineered to finish chamfered precision bores in a single pass.',
      image: '/images/services/tmt-service-stepdrill.jpg',
      link: '/products?category=carbide-drills',
      quoteSubject: 'Precision Solid Carbide Step Drills',
    },
    {
      id: 'form-tools',
      title: 'CUSTOM FORM',
      description:
        'Bespoke contour cutters and high-temperature aerospace alloys tooling precision-ground directly from client workpiece blueprints.',
      image: '/images/services/tmt-service-cutter-drill.jpg',
      link: '/projects',
      quoteSubject: 'Custom Blueprint Form Tooling',
    },
    {
      id: 'regrinding',
      title: 'REGRINDING',
      description:
        'OEM geometry restoration, precision edge micro-honing, and PVD recoating delivering up to 60% savings on tooling costs.',
      image: '/images/services/tmt-service-endmill.jpg',
      link: '/services',
      quoteSubject: '5-Axis CNC Tool Regrinding Service',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full bg-[#FFFFFF] overflow-hidden border-b border-gray-100 select-none">
      {/* Subtle Light Studio Radial Depth */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(219,234,254,0.65) 0%, rgba(255,255,255,0) 70%)',
        }}
      />

      {/* LEFT EDGE: Minimalist Vertical Slide Pagination Dots */}
      <div className="hidden sm:flex flex-col items-center gap-3.5 absolute left-5 lg:left-8 top-1/2 -translate-y-1/2 z-20">
        {slides.map((s, idx) => {
          const active = idx === currentSlide;
          return (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Show ${s.title}`}
              className="p-1 cursor-pointer focus:outline-none"
            >
              {active ? (
                <span className="w-4 h-4 rounded-full border border-[#1D4ED8] flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8]" />
                </span>
              ) : (
                <span className="block w-1.5 h-1.5 rounded-full bg-gray-400 hover:bg-[#1D4ED8] transition-colors" />
              )}
            </button>
          );
        })}
      </div>

      {/* MAIN MINIMALIST SPLIT HERO */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-14 lg:px-20 w-full py-10 sm:py-14 lg:py-16 min-h-[480px] sm:min-h-[560px] lg:min-h-[600px] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center w-full">

          {/* LEFT COLUMN: Heavy Title + Description + Pill CTA + 3 Feature Pillars */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left z-10">
            <div className="space-y-3 sm:space-y-4">
              <h1 className="font-black text-4xl xs:text-5xl sm:text-6xl xl:text-[64px] tracking-tight text-[#0B192C] uppercase leading-[1.02]">
                {slide.title}
                <span className="text-[#DC2626]">.</span>
              </h1>

              <p className="text-xs sm:text-sm md:text-[15px] text-gray-500 max-w-md leading-relaxed font-normal">
                {slide.description}
              </p>
            </div>

            {/* Rounded Pill CTA Button + Subtle Quote Link */}
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Link
                to={slide.link}
                className="inline-flex items-center gap-4 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm px-8 py-3.5 rounded-full shadow-[0_12px_26px_rgba(29,78,216,0.32)] transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95"
              >
                <span>Discover</span>
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </Link>

              <button
                onClick={() => openQuoteModal({ productName: slide.quoteSubject })}
                className="text-xs sm:text-sm font-bold text-[#DC2626] hover:text-[#B91C1C] underline underline-offset-4 cursor-pointer transition-colors"
              >
                Request Quote
              </button>
            </div>

            {/* BOTTOM-LEFT: 3 Minimalist Line-Icon Feature Pillars */}
            <div className="pt-6 sm:pt-10 grid grid-cols-1 xs:grid-cols-3 gap-5 sm:gap-6 max-w-xl">
              <div className="flex items-start gap-3">
                <Crosshair className="w-7 h-7 sm:w-8 sm:h-8 text-[#1D4ED8] stroke-[1.5] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#0B192C] leading-snug">
                    Precision
                  </h3>
                  <p className="text-[11px] text-gray-500 leading-snug mt-0.5">
                    0.2µm carbide 5-axis CNC tolerance
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Layers className="w-7 h-7 sm:w-8 sm:h-8 text-[#1D4ED8] stroke-[1.5] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#0B192C] leading-snug">
                    Coatings
                  </h3>
                  <p className="text-[11px] text-gray-500 leading-snug mt-0.5">
                    TiAlN, AlTiN &amp; DLC heat shield
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <RefreshCw className="w-7 h-7 sm:w-8 sm:h-8 text-[#DC2626] stroke-[1.5] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#0B192C] leading-snug">
                    Care &amp; Regrind
                  </h3>
                  <p className="text-[11px] text-gray-500 leading-snug mt-0.5">
                    Up to 60% tool life cost savings
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile Slide Indicators */}
            <div className="flex sm:hidden items-center gap-2.5 pt-2">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Select slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentSlide ? 'w-6 bg-[#1D4ED8]' : 'w-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Prominent Isolated Cutting Tool Visual */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full flex items-center justify-center lg:justify-end min-h-[260px] sm:min-h-[360px] lg:min-h-[460px]">
              <img
                key={slide.id}
                src={slide.image}
                alt={`${slide.title} — Techno Mech Toolings`}
                className="w-auto max-w-full max-h-[300px] sm:max-h-[400px] lg:max-h-[490px] object-contain mix-blend-multiply transition-all duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM-RIGHT EDGE: Minimalist Circular Quick-Action Icons */}
      <div className="hidden lg:flex flex-col items-center gap-3 absolute right-6 bottom-8 z-20">
        <a
          href="/#contact"
          aria-label="Contact Phone Desk"
          className="w-7 h-7 rounded-full bg-[#0B192C] hover:bg-[#1D4ED8] text-white flex items-center justify-center transition-colors shadow-xs"
        >
          <Phone className="w-3.5 h-3.5" />
        </a>
        <button
          onClick={() => openQuoteModal({ productName: slide.quoteSubject })}
          aria-label="Request Tooling Quote"
          className="w-7 h-7 rounded-full bg-[#0B192C] hover:bg-[#DC2626] text-white flex items-center justify-center transition-colors shadow-xs cursor-pointer"
        >
          <Mail className="w-3.5 h-3.5" />
        </button>
        <Link
          to="/products"
          aria-label="Browse All Tools"
          className="w-7 h-7 rounded-full bg-[#0B192C] hover:bg-[#1D4ED8] text-white flex items-center justify-center transition-colors shadow-xs"
        >
          <Wrench className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
