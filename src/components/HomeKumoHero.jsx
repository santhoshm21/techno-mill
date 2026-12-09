import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

export default function HomeKumoHero() {
  const { openQuoteModal } = useQuote();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 'precision-tooling',
      tag: '5-Axis Precision',
      line1: 'Precision Tooling',
      line2: 'with Accuracy &',
      line3: 'Reliability',
      description:
        'Custom solid carbide form cutters, drills, and end mills engineered on German SAACKE and WIDMA CNC grinding centers for consistent micron tolerance.',
      image: '/images/hero-cutouts/hero-tool-1.png',
      link: '/products',
      quoteSubject: 'Solid Carbide Cutting Tools',
    },
    {
      id: 'end-mills',
      tag: 'Variable Pitch Flutes',
      line1: 'High-Feed Solid',
      line2: 'Carbide End Mills',
      line3: '& Cutters',
      description:
        'Vibration-damping helical geometry built for aggressive metal removal, smooth chip evacuation, and mirror surface finishes.',
      image: '/images/hero-cutouts/hero-tool-2.png',
      link: '/products?category=carbide-end-mills',
      quoteSubject: 'Solid Carbide End Mills',
    },
    {
      id: 'step-drills',
      tag: 'Single-Pass Bore',
      line1: 'Sub-Micron',
      line2: 'Multi-Step',
      line3: 'Carbide Drills',
      description:
        'Through-coolant copper and AlTiN coated step drills combining multiple bore diameters and chamfers into one rigid cycle.',
      image: '/images/hero-cutouts/hero-tool-3.png',
      link: '/products?category=carbide-drills',
      quoteSubject: 'Solid Carbide Step Drills',
    },
    {
      id: 'regrinding',
      tag: 'OEM Geometry',
      line1: '5-Axis CNC',
      line2: 'Tool Regrinding',
      line3: '& Coating',
      description:
        'Precision flute restoration, controlled edge micro-honing, and thin-film PVD recoating delivering up to 60% tooling cost savings.',
      image: '/images/hero-cutouts/hero-tool-4.png',
      link: '/services',
      quoteSubject: '5-Axis CNC Tool Regrinding & Coating',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full min-h-[calc(100vh-4rem)] flex flex-col justify-center bg-[#0F2859] text-white select-none">
      {/* Inner Background Wrapper with Clean Overflow Clipping */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Subtle High-Res CNC Tooling Background Photo Layered Inside Royal Blue */}
        <img
          src="/images/scroll-stages/stage-4-geometry.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-35 mix-blend-luminosity"
        />

        {/* Rich Royal Blue Translucent Wash Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1D4ED8]/80 via-[#1E3A8A]/75 to-[#0B192C]/88" />

        {/* Studio Ambient Glow Behind Cutting Tool (Right) */}
        <div
          className="absolute -top-20 right-0 w-[620px] h-[620px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(96,165,250,0.45) 0%, rgba(29,78,216,0) 70%)',
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1320px] mx-auto w-full px-5 sm:px-10 lg:px-16 pt-10 sm:pt-14 lg:pt-16 pb-24 sm:pb-28 lg:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left Column: Small Crimson Badge + Bold 3-Line Display Heading + Description + Dark Pill CTA */}
          <div className="md:col-span-6 lg:col-span-6 space-y-4 sm:space-y-5 text-left">
            <span className="inline-flex items-center gap-2 bg-[#DC2626] text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm">
              {slide.tag}
            </span>

            <h1 className="font-black text-3xl xs:text-4xl sm:text-5xl lg:text-[54px] tracking-tight text-white leading-[1.08] drop-shadow-xs">
              <span className="block">{slide.line1}</span>
              <span className="block">{slide.line2}</span>
              <span className="block text-blue-100">{slide.line3}</span>
            </h1>

            <p className="text-xs sm:text-sm text-blue-100/90 max-w-md leading-relaxed font-normal">
              {slide.description}
            </p>

            {/* Primary Rounded Dark Pill CTA + Secondary Quote Trigger */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to={slide.link}
                className="inline-flex items-center gap-2 bg-[#0B192C] hover:bg-[#DC2626] text-white font-bold text-xs sm:text-sm px-8 py-3.5 rounded-full shadow-[0_12px_28px_rgba(6,16,30,0.45)] transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95"
              >
                <span>Explore Tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => openQuoteModal({ productName: slide.quoteSubject })}
                className="inline-flex items-center justify-center border border-white/40 hover:border-white bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-full backdrop-blur-xs transition-all cursor-pointer"
              >
                Get a Quote
              </button>
            </div>

            {/* Clean Slide Selector Dots */}
            <div className="pt-3 flex items-center gap-2">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Select ${s.tag}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentSlide
                      ? 'w-7 bg-[#DC2626]'
                      : 'w-2 bg-white/35 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Prominent Transparent TMT Cutting Tool Visual Rising Behind White Arch */}
          <div className="md:col-span-6 lg:col-span-6 flex items-end justify-center relative">
            <div className="relative flex items-center justify-center w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] -mb-14 sm:-mb-20 lg:-mb-24">
              <img
                key={slide.id}
                src={slide.image}
                alt={`${slide.line1} ${slide.line2} ${slide.line3} — TMT`}
                className="w-auto max-w-full max-h-[340px] sm:max-h-[450px] lg:max-h-[540px] xl:max-h-[580px] object-contain drop-shadow-[0_24px_34px_rgba(6,16,30,0.55)] transition-all duration-500 hover:scale-[1.03]"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Bottom White Sweeping Arch Foreground Curve (Seamlessly overlaps bottom edge to eliminate subpixel lines) */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-0.5 z-20 leading-none">
        <svg
          viewBox="0 0 1440 88"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-16 lg:h-[76px] block"
        >
          <path
            d="M0,84 Q720,0 1440,84 L1440,90 L0,90 Z"
            fill="#FFFFFF"
          />
        </svg>
        <div className="h-[2px] w-full bg-white -mt-px" />
      </div>
    </section>
  );
}
