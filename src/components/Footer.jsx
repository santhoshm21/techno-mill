import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', to: '/', type: 'route' },
  { label: 'About us', to: '/about', type: 'route' },
  { label: 'Products', to: '/products', type: 'route' },
  { label: 'Contact us', to: '/#contact', type: 'hash' },
];

const TOOLING_LINKS = [
  { label: 'Drills', to: '/products?category=drills' },
  { label: 'End Mills', to: '/products?category=end-mills' },
  { label: 'Reamers', to: '/products?category=reamers' },
  { label: 'Special Tools', to: '/products?category=special-tools' },
];

const COMPANY_LINKS = [
  { label: 'Services', to: '/services', type: 'route' },
  { label: 'Facility', to: '/#facility', type: 'hash' },
  { label: 'Clients', to: '/#clients', type: 'hash' },
  { label: 'Careers', to: '/careers', type: 'route' },
];

const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Twitter', href: 'https://twitter.com' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#06101E] text-white pt-12 sm:pt-20 pb-14 sm:pb-6 relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand Intro Left + 4 Clean Navigation Columns Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 sm:pb-16">
          {/* Left Column: Brand Title + Concise Description */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <span className="bg-white rounded-md p-1 shadow-xs">
                <img
                  src="/images/tmt-brand-logo.png"
                  alt="TMT Logo"
                  className="h-6 w-auto object-contain"
                />
              </span>
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white uppercase">
                TECHNO MECH
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-xs">
              Techno Mech Toolings is a premier manufacturer specializing in high-precision solid
              carbide cutting tools, custom blueprints, and reconditioning solutions.
            </p>
          </div>

          {/* Right Columns: 4 Equal Vertical Link Lists */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Quick link */}
            <div className="space-y-3.5">
              <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                Quick link
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
                {QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    {item.type === 'route' ? (
                      <Link
                        to={item.to}
                        className="hover:text-[#60A5FA] transition-colors duration-200"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.to}
                        className="hover:text-[#60A5FA] transition-colors duration-200"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tooling */}
            <div className="space-y-3.5">
              <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                Tooling
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
                {TOOLING_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="hover:text-[#60A5FA] transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-3.5">
              <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    {item.type === 'route' ? (
                      <Link
                        to={item.to}
                        className="hover:text-[#60A5FA] transition-colors duration-200"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.to}
                        className="hover:text-[#60A5FA] transition-colors duration-200"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div className="space-y-3.5">
              <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                Social
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#60A5FA] transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Copyright & Attribution Strip */}
        <div className="pt-6 pb-4 sm:pb-6 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-gray-400 gap-3">
          <div>&copy; 2026 Techno Mech Toolings. All rights reserved.</div>
          <a
            href="https://procomets.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Design by Procomets - Visit procomets.com"
            className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Design by <span className="text-white font-semibold hover:text-[#60A5FA] transition-colors">Procomets</span>
          </a>
        </div>

        {/* Bottom Giant Edge-to-Edge Gradient Wordmark (Matching Reference Visual) */}
        <div className="pt-2 sm:pt-4 select-none pointer-events-none" aria-hidden="true">
          <svg
            viewBox="0 0 1200 175"
            className="w-full h-auto block overflow-visible"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="tmtFooterWordmarkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0B192C" />
                <stop offset="28%" stopColor="#1D4ED8" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="72%" stopColor="#DC2626" />
                <stop offset="100%" stopColor="#0B192C" />
              </linearGradient>

              <radialGradient id="tmtFooterVignette" cx="50%" cy="35%" r="54%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="55%" stopColor="#ffffff" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.16" />
              </radialGradient>

              <mask id="tmtFooterMask">
                <rect width="1200" height="175" fill="url(#tmtFooterVignette)" />
              </mask>
            </defs>

            <text
              x="600"
              y="148"
              textAnchor="middle"
              fill="url(#tmtFooterWordmarkGrad)"
              mask="url(#tmtFooterMask)"
              fontFamily="Inter, system-ui, -apple-system, sans-serif"
              fontWeight="900"
              fontSize="158"
              letterSpacing="-2"
            >
              TECHNO MECH
            </text>
          </svg>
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
