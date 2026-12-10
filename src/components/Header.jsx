import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ChevronDown, 
  Menu, 
  X, 
  ArrowRight
} from 'lucide-react';
import TMTLogo from './TMTLogo';
import { categories } from '../data/categories';
import { useQuote } from '../context/QuoteContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const prodDropdownRef = useRef(null);
  const servDropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { openQuoteModal } = useQuote();

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event) {
      if (prodDropdownRef.current && !prodDropdownRef.current.contains(event.target)) {
        setProductsDropdownOpen(false);
      }
      if (servDropdownRef.current && !servDropdownRef.current.contains(event.target)) {
        setServicesDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [activeSection, setActiveSection] = useState('home');

  // Track active section on scroll
  useEffect(() => {
    if (location.pathname !== '/') return;

    const sectionIds = ['home', 'about', 'products', 'services', 'projects', 'facility', 'clients', 'careers', 'contact'];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const scrollToSection = (e, sectionId) => {
    if (e && e.preventDefault) e.preventDefault();
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
    setServicesDropdownOpen(false);

    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-[#0F2859] via-[#1D4ED8] to-[#1E3A8A] border-b border-white/10 shadow-md font-sans">
      
      {/* MAIN HEADER BAR (Vibrant Royal Blue with Crimson Accent, White Text & Brand Badge) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-3">
          
          {/* Left: TMT Brand Logo (strictly single-line, aligned cleanly on mobile & tablet) */}
          <TMTLogo variant="light" className="shrink-0" />

          {/* Center: Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 text-xs lg:text-sm font-semibold whitespace-nowrap shrink-0">
            {/* Home */}
            <Link
              to="/"
              className={`whitespace-nowrap px-3 py-2 rounded-md transition-all cursor-pointer ${
                location.pathname === '/'
                  ? 'bg-white/20 text-white font-bold'
                  : 'text-blue-100 hover:text-white hover:bg-white/10'
              }`}
            >
              Home
            </Link>

            {/* About */}
            <Link
              to="/about"
              className={`whitespace-nowrap px-3 py-2 rounded-md transition-all cursor-pointer ${
                location.pathname === '/about'
                  ? 'bg-white/20 text-white font-bold'
                  : 'text-blue-100 hover:text-white hover:bg-white/10'
              }`}
            >
              About
            </Link>

            {/* Products Dropdown */}
            <div 
              ref={prodDropdownRef}
              className="relative"
              onMouseEnter={() => setProductsDropdownOpen(true)}
              onMouseLeave={() => setProductsDropdownOpen(false)}
            >
              <Link
                to="/products"
                className={`whitespace-nowrap flex items-center gap-0.5 px-3 py-2 rounded-md transition-all cursor-pointer ${
                  location.pathname.startsWith('/products')
                    ? 'bg-white/20 text-white font-bold'
                    : 'text-blue-100 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>Products</span>
                <ChevronDown className="w-3.5 h-3.5 ml-0.5" />
              </Link>

              {productsDropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-white border border-gray-200 shadow-xl rounded-b-md py-2 z-50">
                  <div className="px-3 py-1.5 border-b border-gray-100 text-[11px] font-mono text-gray-400 uppercase">
                    Tooling Catalogue
                  </div>
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      to={`/products?category=${c.slug}`}
                      onClick={() => setProductsDropdownOpen(false)}
                      className="px-3 py-2 text-xs text-gray-700 hover:bg-blue-50 hover:text-[#1D4ED8] flex items-center justify-between cursor-pointer"
                    >
                      <span>{c.name}</span>
                      <span className="text-[10px] text-gray-400 font-mono">{c.toolCount}</span>
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 pt-1 mt-1 px-3">
                    <Link
                      to="/products"
                      onClick={() => setProductsDropdownOpen(false)}
                      className="text-xs text-[#1D4ED8] font-semibold hover:underline cursor-pointer"
                    >
                      View All Products &rarr;
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Services */}
            <Link
              to="/services"
              className={`whitespace-nowrap px-3 py-2 rounded-md transition-all cursor-pointer ${
                location.pathname === '/services'
                  ? 'bg-white/20 text-white font-bold'
                  : 'text-blue-100 hover:text-white hover:bg-white/10'
              }`}
            >
              Services
            </Link>

            {/* Contact */}
            <Link
              to="/#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className={`whitespace-nowrap px-3 py-2 rounded-md transition-all cursor-pointer ${
                activeSection === 'contact' || (location.pathname === '/' && location.hash === '#contact')
                  ? 'bg-white/20 text-white font-bold'
                  : 'text-blue-100 hover:text-white hover:bg-white/10'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right: Get a Quote CTA */}
          <div className="flex items-center gap-3">
            {/* Crimson Red "Get a Quote →" Button (Hidden on xs screens to prevent header blowout, available in mobile drawer) */}
            <button
              onClick={() => openQuoteModal()}
              className="hidden sm:flex bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs px-3.5 py-2 rounded-md shadow-sm transition-all items-center gap-1.5 shrink-0 transform active:scale-95"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white hover:bg-white/10 rounded"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* 3. MOBILE MENU DRAWER */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B192C] border-t border-blue-400/20 px-4 py-4 space-y-3 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto">
          {/* Links */}
          <div className="divide-y divide-white/10 text-sm font-semibold text-blue-100">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-3 ${location.pathname === '/' ? 'text-white font-bold border-l-2 border-[#DC2626] pl-2.5' : 'hover:text-white'}`}
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-3 ${location.pathname === '/about' ? 'text-white font-bold border-l-2 border-[#DC2626] pl-2.5' : 'hover:text-white'}`}
            >
              About
            </Link>
            <div className="py-1">
              <div className="flex items-center justify-between">
                <Link
                  to="/products"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex-1 py-2.5 ${location.pathname.startsWith('/products') ? 'text-white font-bold border-l-2 border-[#DC2626] pl-2.5' : 'hover:text-white'}`}
                >
                  Products
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen((prev) => !prev)}
                  className="p-2.5 text-blue-200 hover:text-white rounded-md cursor-pointer"
                  aria-label="Toggle product categories"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileProductsOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>
              {mobileProductsOpen && (
                <div className="pl-3 pb-2 space-y-1 border-l border-blue-400/30 ml-1">
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      to={`/products?category=${c.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-2 px-2 text-xs text-blue-200 hover:text-white rounded hover:bg-white/5"
                    >
                      <span>{c.name}</span>
                      <span className="text-[10px] font-mono text-blue-300/80">{c.toolCount}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-3 ${location.pathname === '/services' ? 'text-white font-bold border-l-2 border-[#DC2626] pl-2.5' : 'hover:text-white'}`}
            >
              Services
            </Link>
            <Link
              to="/#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className={`block py-3 ${activeSection === 'contact' ? 'text-white font-bold border-l-2 border-[#DC2626] pl-2.5' : 'hover:text-white'}`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Dedicated "Get a Quote" Action Button */}
          <div className="pt-2">
            <button
              onClick={() => { setMobileMenuOpen(false); openQuoteModal(); }}
              className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-sm py-3 rounded-lg shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </header>
  );
}
