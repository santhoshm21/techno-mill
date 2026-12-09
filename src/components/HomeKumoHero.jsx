import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

export default function HomeKumoHero() {
  const { openQuoteModal } = useQuote();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 'precision-tooling',
      eyebrow: 'Your Precision Tooling Partner',
      line1: 'We Deliver Precision',
      line2: 'Carbide Tooling',
      description:
        'Sub-micron solid carbide cutters, form tools, and drills engineered on 5-axis CNC grinding centers for peak productivity and longer tool life.',
      image: '/images/hero-cutouts/hero-tool-1.png',
      link: '/products',
      quoteSubject: 'Solid Carbide Cutting Tools',
    },
    {
      id: 'end-mills',
      eyebrow: '5-Axis Helical Geometry',
      line1: 'High-Feed Solid',
      line2: 'Carbide End Mills',
      description:
        'Variable-pitch flute geometry eliminates chatter and delivers mirror-grade surface finishes across automotive and aerospace alloys.',
      image: '/images/hero-cutouts/hero-tool-2.png',
      link: '/products?category=carbide-end-mills',
      quoteSubject: 'Solid Carbide End Mills',
    },
    {
      id: 'step-drills',
      eyebrow: 'Single-Pass Bore Finishing',
      line1: 'Sub-Micron Multi-Step',
      line2: 'Carbide Step Drills',
      description:
        'Through-coolant AlTiN and copper-coated step chamfer drills combining drilling and countersinking in one rigid cycle.',
      image: '/images/hero-cutouts/hero-tool-3.png',
      link: '/products?category=carbide-drills',
      quoteSubject: 'Solid Carbide Step Drills',
    },
    {
      id: 'regrinding',
      eyebrow: 'Restore OEM Accuracy',
      line1: 'CNC Refluting &',
      line2: 'Tool Regrinding',
      description:
        'Precision edge micro-honing, flute restoration, and PVD thin-film recoating cutting your production tooling costs by up to 60%.',
      image: '/images/hero-cutouts/hero-tool-4.png',
      link: '/services',
      quoteSubject: 'CNC Tool Regrinding & Refluting',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full bg-[#FFFFFF] overflow-hidden border-b border-gray-200 select-none">
      {/* Desktop Diagonal Royal Blue Right Wedge */}
      <div
        className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-[54%] lg:w-[50%] bg-gradient-to-br from-[#1D4ED8] via-[#1E40AF] to-[#0F2859]"
        style={{ clipPath: 'polygon(36% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />

      {/* Mobile Bottom Diagonal Royal Blue Accent */}
      <div
        className="pointer-events-none md:hidden absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-br from-[#1D4ED8] via-[#1E40AF] to-[#0F2859]"
        style={{ clipPath: 'polygon(0 28%, 100% 0, 100% 100%, 0% 100%)' }}
      />

      {/* Main Split Container */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16 w-full py-10 sm:py-14 lg:py-16 min-h-[500px] sm:min-h-[540px] lg:min-h-[580px] flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center w-full">

          {/* Left Column: Accent Line + Heavy 2-Line Title + Description + Pill CTA + Arrow Buttons */}
          <div className="md:col-span-6 lg:col-span-6 space-y-4 sm:space-y-5 text-left">
            <p className="text-sm sm:text-base font-semibold italic text-[#1D4ED8] tracking-wide">
              {slide.eyebrow}
            </p>

            <h1 className="font-black text-3xl xs:text-4xl sm:text-5xl lg:text-[54px] tracking-tight text-[#0B192C] leading-[1.08]">
              <span className="block">{slide.line1}</span>
              <span className="block">{slide.line2}</span>
            </h1>

            <p className="text-xs sm:text-sm text-gray-500 max-w-md leading-relaxed font-normal">
              {slide.description}
            </p>

            {/* Crimson Pill Read More Button + Quote Trigger */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to={slide.link}
                className="inline-flex items-center justify-center bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs sm:text-sm px-8 py-3 rounded-full shadow-[0_10px_24px_rgba(220,38,38,0.32)] transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95"
              >
                Read More
              </Link>

              <button
                onClick={() => openQuoteModal({ productName: slide.quoteSubject })}
                className="text-xs sm:text-sm font-bold text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 cursor-pointer transition-colors"
              >
                Request Quote
              </button>
            </div>

            {/* Bottom-Left Circular Prev / Next Arrow Buttons */}
            <div className="pt-4 sm:pt-6 flex items-center gap-3">
              <button
                onClick={handlePrev}
                aria-label="Previous slide"
                className="w-10 h-10 rounded-full bg-[#1D4ED8] hover:bg-[#DC2626] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next slide"
                className="w-10 h-10 rounded-full bg-[#1D4ED8] hover:bg-[#DC2626] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Floating Transparent TMT Cutting Tool Cutout Overlapping Diagonal Split */}
          <div className="md:col-span-6 lg:col-span-6 flex items-center justify-center md:justify-center">
            <div className="relative flex items-center justify-center min-h-[260px] sm:min-h-[360px] lg:min-h-[460px] w-full">
              <img
                key={slide.id}
                src={slide.image}
                alt={`${slide.line1} ${slide.line2} — TMT`}
                className="w-auto max-w-full max-h-[300px] sm:max-h-[400px] lg:max-h-[470px] object-contain drop-shadow-[0_22px_30px_rgba(6,16,30,0.42)] transition-all duration-500 hover:scale-[1.03]"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
