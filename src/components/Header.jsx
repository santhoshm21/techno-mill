import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Search, 
  ChevronDown, 
  Menu, 
  X, 
  ArrowRight, 
  Wrench, 
  FileText
} from 'lucide-react';
import TMTLogo from './TMTLogo';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { useQuote } from '../context/QuoteContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const searchContainerRef = useRef(null);
  const prodDropdownRef = useRef(null);
  const servDropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { openQuoteModal } = useQuote();

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setIsSearchOpen(false);
    setProductsDropdownOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  // Live search filtering
  useEffect(() => {
    if (searchQuery.trim().length === 0) {
      setSearchResults([]);
      setIsSearchOpen(false);
      return;
    }

    const q = searchQuery.toLowerCase().trim();
    const matches = products.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q)
    );

    setSearchResults(matches);
    setIsSearchOpen(true);
  }, [searchQuery]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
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

  const handleSelectProduct = (productId) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    navigate(`/products/${productId}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-[#0F2859] via-[#1D4ED8] to-[#1E3A8A] border-b-[3px] border-[#DC2626] shadow-md font-sans">
      
      {/* MAIN HEADER BAR (Vibrant Royal Blue with Crimson Accent, White Text & Brand Badge) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-3">
          
          {/* Left: TMT Gladius Logo (strictly single-line, aligned properly on mobile) */}
          <TMTLogo variant="light" className="shrink-0 translate-x-0 sm:-translate-x-4 lg:-translate-x-8 xl:-translate-x-12" />

          {/* Center: Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 text-xs lg:text-sm font-semibold whitespace-nowrap shrink-0">
            {/* Home */}
            <Link
              to="/"
              className={`whitespace-nowrap px-3 py-2 border-b-2 rounded-t-md transition-all cursor-pointer ${
                location.pathname === '/'
                  ? 'border-[#DC2626] bg-white/15 text-white font-bold'
                  : 'border-transparent text-blue-100 hover:text-white hover:bg-white/10'
              }`}
            >
              Home
            </Link>

            {/* About */}
            <Link
              to="/about"
              className={`whitespace-nowrap px-3 py-2 border-b-2 rounded-t-md transition-all cursor-pointer ${
                location.pathname === '/about'
                  ? 'border-[#DC2626] bg-white/15 text-white font-bold'
                  : 'border-transparent text-blue-100 hover:text-white hover:bg-white/10'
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
                className={`whitespace-nowrap flex items-center gap-0.5 px-3 py-2 border-b-2 rounded-t-md transition-all cursor-pointer ${
                  location.pathname.startsWith('/products')
                    ? 'border-[#DC2626] bg-white/15 text-white font-bold'
                    : 'border-transparent text-blue-100 hover:text-white hover:bg-white/10'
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
              className={`whitespace-nowrap px-3 py-2 border-b-2 rounded-t-md transition-all cursor-pointer ${
                location.pathname === '/services'
                  ? 'border-[#DC2626] bg-white/15 text-white font-bold'
                  : 'border-transparent text-blue-100 hover:text-white hover:bg-white/10'
              }`}
            >
              Services
            </Link>

            {/* Contact */}
            <Link
              to="/#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className={`whitespace-nowrap px-3 py-2 border-b-2 rounded-t-md transition-all cursor-pointer ${
                activeSection === 'contact' || (location.pathname === '/' && location.hash === '#contact')
                  ? 'border-[#DC2626] bg-white/15 text-white font-bold'
                  : 'border-transparent text-blue-100 hover:text-white hover:bg-white/10'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right: Search Box + Get a Quote CTA */}
          <div className="flex items-center gap-3">
            {/* Search Input Box */}
            <div ref={searchContainerRef} className="hidden md:block relative w-48 lg:w-56">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => searchQuery.trim() && setIsSearchOpen(true)}
                  className="w-full bg-white border border-white/30 rounded-l-md py-1.5 pl-3 pr-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-white h-9"
                />
                <button
                  type="submit"
                  className="bg-[#0B192C] hover:bg-[#06101E] text-white px-3 h-9 rounded-r-md flex items-center justify-center border border-l-0 border-[#0B192C] transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              </form>

              {/* Search Dropdown */}
              {isSearchOpen && (
                <div className="absolute top-full right-0 mt-1.5 w-80 bg-white border border-gray-200 rounded-md shadow-2xl overflow-hidden z-50 max-h-80 overflow-y-auto">
                  <div className="p-2 bg-gray-50 border-b border-gray-200 text-[11px] font-semibold text-gray-600 flex justify-between">
                    <span>Matches ({searchResults.length})</span>
                    <button onClick={() => setIsSearchOpen(false)} className="text-gray-400 hover:text-gray-600">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                  {searchResults.length === 0 ? (
                    <div className="p-3 text-xs text-gray-500 text-center">No tools found matching query.</div>
                  ) : (
                    searchResults.map(p => (
                      <button
                        key={p.id}
                        onClick={() => handleSelectProduct(p.id)}
                        className="w-full text-left p-2.5 hover:bg-blue-50 border-b border-gray-100 flex items-center justify-between text-xs transition-colors"
                      >
                        <div className="truncate pr-2">
                          <div className="font-semibold text-gray-800 truncate">{p.name}</div>
                          <div className="text-[10px] text-gray-500">{p.categoryName}</div>
                        </div>
                        <span className="text-[10px] font-mono bg-gray-100 px-1 py-0.5 rounded text-gray-700 shrink-0">
                          {p.sku}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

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
        <div className="md:hidden bg-[#0B192C] border-t border-blue-400/20 px-4 py-4 space-y-3">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="flex">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full border border-white/20 rounded-l px-3 py-1.5 text-xs text-gray-800 bg-white"
            />
            <button type="submit" className="bg-[#1D4ED8] px-3 rounded-r text-white">
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Links */}
          <div className="divide-y divide-white/10 text-xs font-semibold text-blue-100">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2.5 ${location.pathname === '/' ? 'text-white font-bold border-l-2 border-[#DC2626] pl-2' : 'hover:text-white'}`}
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2.5 ${location.pathname === '/about' ? 'text-white font-bold border-l-2 border-[#DC2626] pl-2' : 'hover:text-white'}`}
            >
              About
            </Link>
            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2.5 ${location.pathname.startsWith('/products') ? 'text-white font-bold border-l-2 border-[#DC2626] pl-2' : 'hover:text-white'}`}
            >
              Products
            </Link>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2.5 ${location.pathname === '/services' ? 'text-white font-bold border-l-2 border-[#DC2626] pl-2' : 'hover:text-white'}`}
            >
              Services
            </Link>
            <Link
              to="/#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className={`block py-2.5 ${activeSection === 'contact' ? 'text-white font-bold border-l-2 border-[#DC2626] pl-2' : 'hover:text-white'}`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Dedicated "Get a Quote" Action Button */}
          <div className="pt-2">
            <button
              onClick={() => { setMobileMenuOpen(false); openQuoteModal(); }}
              className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs py-2.5 rounded-md shadow-sm flex items-center justify-center gap-2"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

    </header>
  );
}
