import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="w-full bg-[#06101E] py-6 sm:py-10 lg:py-14 px-3 sm:px-6 lg:px-10 font-sans selection:bg-[#1D4ED8] selection:text-white relative">
      
      {/* =========================================================================
          REPLICA CONTAINER: Floating Deep Navy Rounded Card
          ========================================================================= */}
      <div className="max-w-[1440px] mx-auto bg-[#0B192C] border border-blue-400/15 rounded-3xl sm:rounded-[2.5rem] lg:rounded-[3rem] p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-[0_25px_60px_-15px_rgba(6,16,30,0.9)]">

        {/* -------------------------------------------------------------
            TOP SECTION: Brand Column (Left) + 4 Link Columns (Right)
            ------------------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 relative z-10">
          
          {/* Brand Info (Left Side - 4 Columns) */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
              TECHNO MECH
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 font-normal leading-relaxed max-w-sm">
              Techno Mech Toolings is a premier manufacturer specializing in high-precision solid carbide cutting tools, custom blueprints, and reconditioning solutions.
            </p>
          </div>

          {/* 4 Link Columns (Right Side - 8 Columns) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            
            {/* Column 1: Quick link */}
            <div className="space-y-3">
              <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                Quick link
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li>
                  <Link to="/" className="hover:text-[#60A5FA] transition-colors duration-200">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#60A5FA] transition-colors duration-200">
                    About us
                  </Link>
                </li>
                <li>
                  <a href="/#contact" className="hover:text-[#60A5FA] transition-colors duration-200">
                    Contact us
                  </a>
                </li>
                <li>
                  <Link to="/products" className="hover:text-[#60A5FA] transition-colors duration-200">
                    License
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Company */}
            <div className="space-y-3">
              <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                Company
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li>
                  <Link to="/services" className="hover:text-[#60A5FA] transition-colors duration-200">
                    Service
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#60A5FA] transition-colors duration-200">
                    Service details
                  </Link>
                </li>
                <li>
                  <a href="/#facility" className="hover:text-[#60A5FA] transition-colors duration-200">
                    Project
                  </a>
                </li>
                <li>
                  <a href="/#facility" className="hover:text-[#60A5FA] transition-colors duration-200">
                    Project details
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Others */}
            <div className="space-y-3">
              <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                Others
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li>
                  <a href="/#clients" className="hover:text-[#60A5FA] transition-colors duration-200">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="/#clients" className="hover:text-[#60A5FA] transition-colors duration-200">
                    Blog details
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Social */}
            <div className="space-y-3">
              <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                Social
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li>
                  <a 
                    href="https://facebook.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="hover:text-[#60A5FA] transition-colors duration-200"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="hover:text-[#60A5FA] transition-colors duration-200"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="hover:text-[#60A5FA] transition-colors duration-200"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="hover:text-[#60A5FA] transition-colors duration-200"
                  >
                    Twitter
                  </a>
                </li>
              </ul>
            </div>

          </div>

        </div>

        {/* -------------------------------------------------------------
            BOTTOM SECTION: Copyright & Attribution (Exact Match to Image)
            ------------------------------------------------------------- */}
        <div className="mt-12 sm:mt-16 lg:mt-20 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-gray-400 gap-3 relative z-10 border-t border-white/[0.06]">
          <div>
            &copy; 2026 Techno Mech Tooling. All rights reserved.
          </div>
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

      {/* Floating Red Scroll-To-Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] text-white shadow-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 border-2 border-white cursor-pointer"
        aria-label="Back to Top"
      >
        <ArrowUp className="w-5 h-5 stroke-[2.5]" />
      </button>

    </footer>
  );
}
