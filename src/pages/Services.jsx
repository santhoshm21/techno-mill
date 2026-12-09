import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Check, 
  Phone, 
  Mail, 
  ArrowRight, 
  RotateCw, 
  ChevronRight 
} from 'lucide-react';
import { services } from '../data/services';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useQuote } from '../context/QuoteContext';

export default function Services({ embedded = false }) {
  useDocumentTitle('Services | Re-Sharpening, Re-Fluting & Coating | TECHNO MECH TOOLINGS', !embedded);
  const { openQuoteModal } = useQuote();

  return (
    <div className="bg-[#FFFFFF] font-['Inter',_sans-serif] text-[#1F2937] pb-16">
      
      {/* 1. COMPACT, CLEAN HEADER */}
      <section className="bg-[#F8FAFC] border-b border-[#E5E7EB] py-8 font-['Inter',_sans-serif]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-['Inter',_sans-serif]">

          {!embedded && (
            <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3 font-medium font-['Inter',_sans-serif]">
              <Link to="/" className="hover:text-[#1D4ED8] transition-colors font-['Inter',_sans-serif]">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-[#0B192C] font-semibold font-['Inter',_sans-serif]">Services</span>
            </div>
          )}

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 font-['Inter',_sans-serif]">
            <div className="font-['Inter',_sans-serif]">
              {/* Services Header */}
              <h1 className="text-2xl sm:text-3xl font-black text-[#0B192C] tracking-tight font-['Inter',_sans-serif]">
                Services
              </h1>

              {/* Subhead with the 3 exact core offerings */}
              <p className="mt-2 text-xs sm:text-sm text-gray-600 max-w-2xl font-medium leading-relaxed font-['Inter',_sans-serif]">
                Precision CNC re-sharpening, OD re-fluting, and thin-film PVD recoating for solid carbide cutting tools.
              </p>
            </div>

            {/* Quick Action Button */}
            <button
              onClick={() => openQuoteModal({ productName: 'Tool Re-sharpening & Recoating Batch' })}
              className="bg-[#1E3A8A] hover:bg-[#0B192C] text-white font-bold text-xs px-4 py-2.5 rounded-md shadow-xs transition-all flex items-center gap-2 self-start md:self-auto shrink-0 font-['Inter',_sans-serif] cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5 text-[#F87171]" />
              <span className="font-['Inter',_sans-serif]">Inquire Regrinding Batch</span>
            </button>
          </div>

        </div>
      </section>

      {/* 2. THE 3 AUTHENTIC SERVICES (Simple, Neat, Professional 3-Column Layout) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 font-['Inter',_sans-serif]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-['Inter',_sans-serif]">
          {services.map((item) => (
            <div 
              key={item.id}
              className="bg-white border border-[#E5E7EB] hover:border-[#2563EB] rounded-lg overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group font-['Inter',_sans-serif]"
            >
              
              {/* Top Header Strip */}
              <div className="bg-[#EFF6FF] px-4 py-2.5 border-b border-blue-100 flex items-center font-['Inter',_sans-serif]">
                <span className="text-xs font-bold text-[#1E3A8A] font-['Inter',_sans-serif] uppercase tracking-wide">
                  {item.serviceTag}
                </span>
              </div>

              {/* Genuine Brochure Tool Photo Frame */}
              <div className="p-4 bg-white border-b border-gray-100 font-['Inter',_sans-serif]">
                <div className={`grid ${item.images.length > 1 ? 'grid-cols-2 gap-2' : 'grid-cols-1'} items-center font-['Inter',_sans-serif]`}>
                  {item.images.map((img, imgIdx) => (
                    <div 
                      key={imgIdx}
                      className="h-36 bg-[#FAFBFD] border border-gray-200/80 rounded p-2 flex flex-col items-center justify-between relative group/img hover:border-blue-300 transition-colors font-['Inter',_sans-serif]"
                    >
                      <div className="flex-1 w-full min-h-0 flex items-center justify-center overflow-hidden">
                        <img 
                          src={img.src} 
                          alt={img.label} 
                          className="max-h-full max-w-full object-contain filter drop-shadow-xs group-hover/img:scale-105 transition-transform"
                        />
                      </div>
                      <img
                        src="/images/tmt-brand-logo.png"
                        alt="TMT Logo"
                        className="h-3 w-auto object-contain mt-1 shrink-0 pointer-events-none"
                      />
                      <span className="text-[9px] font-['Inter',_sans-serif] text-gray-400 mt-0.5 truncate max-w-full text-center px-1 font-medium shrink-0">
                        {img.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3 font-['Inter',_sans-serif]">
                <div className="space-y-2 font-['Inter',_sans-serif]">
                  <h2 className="text-base font-bold text-[#0B192C] group-hover:text-[#1D4ED8] transition-colors leading-snug font-['Inter',_sans-serif]">
                    {item.title}
                  </h2>
                  <p className="text-xs text-gray-600 leading-relaxed font-['Inter',_sans-serif]">
                    {item.summary}
                  </p>

                  {/* Concise Capabilities List */}
                  <ul className="pt-2 border-t border-gray-100 space-y-1.5 text-xs text-gray-700 font-['Inter',_sans-serif]">
                    {item.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-1.5 font-['Inter',_sans-serif]">
                        <Check className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0 mt-0.5" />
                        <span className="text-[11px] leading-tight text-gray-700 font-['Inter',_sans-serif]">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <div className="pt-2 border-t border-gray-100 font-['Inter',_sans-serif]">
                  <button
                    onClick={() => openQuoteModal({ productName: `${item.title} (${item.serviceTag})` })}
                    className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs py-2 rounded shadow-2xs transition-all flex items-center justify-center gap-1.5 font-['Inter',_sans-serif] cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span className="font-['Inter',_sans-serif]">Inquire Re-sharpening</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 3. COMPACT 4-STEP RECONDITIONING STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 font-['Inter',_sans-serif]">
        <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg p-4 sm:p-5 font-['Inter',_sans-serif]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 font-['Inter',_sans-serif]">
            
            <div className="shrink-0 font-['Inter',_sans-serif]">
              <span className="text-xs font-bold text-black uppercase tracking-wider block font-['Inter',_sans-serif]">
                Standard Reconditioning Flow
              </span>
              <h3 className="text-base font-extrabold text-black mt-0.5 font-['Inter',_sans-serif]">
                4-Stage CNC Tool Restoration
              </h3>
            </div>

            {/* 4 Linear Step Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1 max-w-3xl font-['Inter',_sans-serif]">
              <div className="bg-white px-3 py-2 rounded border border-gray-200 font-['Inter',_sans-serif]">
                <span className="text-black font-bold block text-xs tracking-wide font-['Inter',_sans-serif]">01. INSPECTION</span>
                <span className="text-black text-xs mt-0.5 block font-['Inter',_sans-serif]">Wear land &amp; crack check</span>
              </div>
              <div className="bg-white px-3 py-2 rounded border border-gray-200 font-['Inter',_sans-serif]">
                <span className="text-black font-bold block text-xs tracking-wide font-['Inter',_sans-serif]">02. 5-AXIS REGRIND</span>
                <span className="text-black text-xs mt-0.5 block font-['Inter',_sans-serif]">Diamond wheel sharpening</span>
              </div>
              <div className="bg-white px-3 py-2 rounded border border-gray-200 font-['Inter',_sans-serif]">
                <span className="text-black font-bold block text-xs tracking-wide font-['Inter',_sans-serif]">03. PVD COATING</span>
                <span className="text-black text-xs mt-0.5 block font-['Inter',_sans-serif]">AlTiN / TiAlN thin film</span>
              </div>
              <div className="bg-white px-3 py-2 rounded border border-gray-200 font-['Inter',_sans-serif]">
                <span className="text-black font-bold block text-xs tracking-wide font-['Inter',_sans-serif]">04. METROLOGY</span>
                <span className="text-black text-xs mt-0.5 block font-['Inter',_sans-serif]">Optical profile verify</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. SIMPLE, NEAT INQUIRY CALLOUT STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 font-['Inter',_sans-serif]">
        <div className="bg-[#0B192C] text-white rounded-lg p-5 sm:p-6 border border-[#1E3A8A] flex flex-col sm:flex-row items-center justify-between gap-4 font-['Inter',_sans-serif]">
          <div className="space-y-1 text-center sm:text-left font-['Inter',_sans-serif]">
            <h4 className="text-base font-bold text-white font-['Inter',_sans-serif]">
              Send Worn Tool Batches for Sample Regrinding Trial
            </h4>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-blue-100 font-['Inter',_sans-serif]">
              <a href="tel:+914424760000" className="flex items-center gap-1.5 hover:text-[#60A5FA] transition-colors font-['Inter',_sans-serif]">
                <Phone className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span className="font-['Inter',_sans-serif]">+91 44 2476 0000</span>
              </a>
              <span className="text-blue-400 hidden sm:inline">&bull;</span>
              <a href="mailto:info@technomechtoolings.com" className="flex items-center gap-1.5 hover:text-[#60A5FA] transition-colors font-['Inter',_sans-serif]">
                <Mail className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span className="font-['Inter',_sans-serif]">info@technomechtoolings.com</span>
              </a>
            </div>
          </div>

          <button
            onClick={() => openQuoteModal({ productName: 'Sample Tool Regrinding Trial' })}
            className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs px-5 py-2.5 rounded shadow-sm transition-all flex items-center gap-1.5 shrink-0 font-['Inter',_sans-serif] cursor-pointer"
          >
            <span className="font-['Inter',_sans-serif]">Request Trial Evaluation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

    </div>
  );
}
