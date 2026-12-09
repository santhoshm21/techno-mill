import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  Cpu, 
  Compass, 
  ShieldCheck, 
  Users, 
  CheckCircle2, 
  Award, 
  ArrowRight, 
  FileText, 
  Search, 
  Sliders, 
  Zap, 
  Layers,
  ChevronRight
} from 'lucide-react';
import { facilityData } from '../data/facility';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useQuote } from '../context/QuoteContext';

export default function Facility({ embedded = false }) {
  useDocumentTitle('Infrastructure & Manufacturing Facility | TECHNO MECH TOOLINGS', !embedded);
  const { openQuoteModal } = useQuote();

  return (
    <div className={`bg-[#FFFFFF] font-sans text-[#1F2937] ${embedded ? 'pb-8 sm:pb-10' : 'pb-16'}`}>
      
      {/* 1. TOP HEADER BANNER */}
      <div className={`bg-[#0B192C] text-white ${embedded ? 'py-8 sm:py-10' : 'py-12 sm:py-14'} px-4 sm:px-6 lg:px-8 border-b-4 border-[#DC2626] relative overflow-hidden`}>
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 industrial-grid-dark opacity-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              {/* Signature red tag with 3 blue dots */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest uppercase bg-[#DC2626] text-white px-2.5 py-0.5 rounded-sm">
                  {facilityData.header}
                </span>
                <span className="text-[#60A5FA] text-sm tracking-wider font-bold">● ● ●</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase">
                Manufacturing Facility
              </h1>
              <p className="text-sm text-blue-100/80 mt-2 max-w-2xl font-medium">
                {facilityData.tagline} • Spread over 2000 SFT area with fully automatic CNC grinding machinery &amp; comprehensive quality metrology.
              </p>
            </div>

            {/* Quick Stats Pill Strip */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 sm:flex sm:items-center w-full sm:w-auto">
              {facilityData.stats.map((st, idx) => (
                <div key={idx} className="bg-[#132642] border border-[#1E3A8A] p-2.5 sm:p-3 rounded text-center min-w-0 sm:min-w-[120px]">
                  <div className="text-base sm:text-lg font-black text-white font-mono leading-tight">
                    {st.value}
                  </div>
                  <div className="text-[10px] uppercase font-bold text-[#93C5FD] mt-0.5 tracking-wider">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. INFRASTRUCTURE CAPABILITIES OVERVIEW (Split Block) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Left Column: Royal Blue Accent Block with 5 Core Highlights */}
            <div className="lg:col-span-5 bg-[#1D4ED8] p-5 sm:p-10 flex flex-col justify-between text-white relative">
              {/* Corner Fold Ribbon Motif */}
              <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden pointer-events-none">
                <div className="bg-[#1E40AF] w-16 h-16 transform rotate-45 translate-x-8 -translate-y-8"></div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-blue-100">
                    Capabilities Snapshot
                  </span>
                  <span className="text-xs font-bold text-white">● ● ●</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight uppercase mb-4">
                  Fully Integrated Tooling Facility
                </h2>
                <p className="text-xs sm:text-sm text-blue-100 leading-relaxed mb-6 font-medium">
                  State-of-the-art infrastructure dedicated to solid carbide cutting tools, micro-drills, high-efficiency milling cutters, and custom special form tools.
                </p>

                {/* 5 Real Bullet Points */}
                <div className="space-y-3">
                  {facilityData.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-white p-3 rounded shadow-sm border border-blue-900/10">
                      <div className="w-6 h-6 rounded-full bg-[#DC2626] text-white flex items-center justify-center shrink-0 text-xs font-black mt-0.5">
                        ✓
                      </div>
                      <div>
                        <div className="text-xs font-black text-[#0B192C] tracking-tight">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-gray-600 mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/20 flex items-center justify-between text-xs font-bold">
                <span>Member of Tools Association</span>
                <span className="font-mono">TMT INFRASTRUCTURE</span>
              </div>
            </div>

            {/* Right Column: Key Machinery Feature Showcase */}
            <div className="lg:col-span-7 p-5 sm:p-10 bg-[#F8FAFC] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-gray-200 mb-6">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] font-mono flex items-center gap-1.5">
                      <span>Primary Machinery Setup</span>
                      <span className="text-[#DC2626]">● ● ●</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-[#0B192C] mt-1 uppercase">
                      Manufacturing Machinery
                    </h3>
                  </div>

                  <button
                    onClick={() => openQuoteModal({ productName: 'Manufacturing Facility Capacity Inquiry' })}
                    className="hidden sm:inline-flex items-center gap-1.5 bg-[#1E3A8A] hover:bg-[#0B192C] text-white text-xs font-bold px-4 py-2 rounded transition-colors cursor-pointer"
                  >
                    <span>Inquire Capacity</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {facilityData.machines.map((mach) => (
                    <div 
                      key={mach.id}
                      className="bg-white border-2 border-gray-200 hover:border-[#2563EB] rounded-lg p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group relative"
                    >
                      {/* Red top corner tab */}
                      <div className="absolute -top-2 -left-2 bg-[#DC2626] text-white text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded shadow">
                        {mach.category}
                      </div>

                      <div>
                        {/* Real Cropped Machine Photo Frame */}
                        <div className="aspect-[4/3] bg-white border border-gray-200 rounded p-2 flex items-center justify-center overflow-hidden mb-4 mt-2">
                          <img 
                            src={mach.image} 
                            alt={mach.name} 
                            loading="lazy"
                            decoding="async"
                            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" 
                          />
                        </div>

                        {/* Machine Name */}
                        <h4 className="font-black text-sm text-[#0B192C] group-hover:text-[#1D4ED8] transition-colors leading-tight mb-2">
                          {mach.name}
                        </h4>

                        <p className="text-xs text-gray-600 leading-relaxed mb-3">
                          {mach.description}
                        </p>

                        {!embedded && (
                          <div className="space-y-1.5 border-t border-gray-100 pt-3">
                            {mach.specs.slice(0, 2).map((sp, i) => (
                              <div key={i} className="text-[11px] text-gray-600 flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0"></span>
                                <span className="truncate">{sp}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                        {!embedded && mach.badge && (
                          <span className="text-[10px] font-mono font-bold bg-blue-50 text-[#1D4ED8] px-2 py-0.5 rounded border border-blue-200">
                            {mach.badge}
                          </span>
                        )}
                        <button
                          onClick={() => openQuoteModal({ productName: `Machine Technical Trial: ${mach.name}` })}
                          className={`text-xs font-bold text-[#0B192C] hover:text-[#DC2626] flex items-center gap-1 cursor-pointer ${embedded ? 'ml-auto' : ''}`}
                        >
                          <span>Details</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. QUALITY INSPECTION INSTRUMENTS SECTION (Hidden on Home Page) */}
      {!embedded && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-3 border-b-2 border-gray-200 mb-8 gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1D4ED8]">
                Non-Destructive &amp; Optical Metrology
              </span>
              <span className="text-[#DC2626] text-sm tracking-wider font-bold">● ● ●</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B192C] uppercase tracking-tight">
              Quality Inspection Instruments
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-xl">
              100% precision inspection instruments ensuring sub-micron concentricity, relief angles, and surface finish.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-gray-600 bg-blue-50 px-3 py-1.5 rounded border border-blue-200">
            <ShieldCheck className="w-4 h-4 text-[#1D4ED8]" />
            <span>Calibrated &amp; Traceable Standards</span>
          </div>
        </div>

        {/* 4 Clean Instruments Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilityData.instruments.map((inst, idx) => (
            <div 
              key={inst.id}
              className="bg-white border-2 border-gray-200 hover:border-[#2563EB] rounded-lg p-4 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group relative"
            >
              {/* Top Accent Fold Number Tab */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold bg-[#1E3A8A] text-white px-2 py-0.5 rounded">
                  0{idx + 1}
                </span>
                <span className="text-[10px] font-mono font-bold text-gray-500 uppercase">
                  {inst.category}
                </span>
              </div>

              <div>
                {/* Real Cropped Instrument Photo Frame */}
                <div className="aspect-[4/3] bg-white border border-gray-200 rounded p-3 flex items-center justify-center overflow-hidden mb-3 group-hover:bg-[#EFF6FF] transition-colors">
                  <img 
                    src={inst.image} 
                    alt={inst.name} 
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300" 
                  />
                </div>

                {/* Instrument Name */}
                <h3 className="font-bold text-sm text-[#0B192C] group-hover:text-[#1D4ED8] transition-colors leading-tight mb-1.5 line-clamp-2">
                  {inst.name}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed mb-3 line-clamp-3">
                  {inst.description}
                </p>
              </div>

              {/* Specs & Inspection Tag */}
              <div className="pt-3 border-t border-gray-100 space-y-2">
                <div className="text-[10px] font-mono text-gray-600 bg-gray-50 p-1.5 rounded border border-gray-200 leading-tight">
                  {inst.specs}
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] font-bold text-[#1D4ED8] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>In-House Active</span>
                  </span>
                  <button
                    onClick={() => openQuoteModal({ productName: `Metrology Inspection via ${inst.name}` })}
                    className="text-[11px] font-bold text-[#DC2626] hover:underline cursor-pointer"
                  >
                    Report Inquiry &rarr;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>
      )}

      {/* 4. CREDENTIALS SECTION (Hidden on Home Page) */}
      {!embedded && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1D4ED8]">
              Core Strengths &amp; Compliance
            </span>
            <span className="text-[#DC2626] text-sm tracking-wider font-bold">● ● ●</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B192C] uppercase tracking-tight">
            Credentials
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Upholding engineering integrity, skilled craftsmanship, and industry association standards.
          </p>
        </div>

        {/* 5 Credential Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {facilityData.credentials.map((cred) => (
            <div 
              key={cred.number}
              className="bg-white border-2 border-gray-200 hover:border-[#2563EB] rounded-lg p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group relative overflow-hidden font-['Inter',_sans-serif]"
            >
              {/* Top Royal Blue to Crimson Accent Bar */}
              <div className="h-1.5 bg-gradient-to-r from-[#1D4ED8] to-[#DC2626] w-full absolute top-0 left-0"></div>

              <div>
                <div className="flex items-center justify-between mb-3 mt-1">
                  {/* Number Badge */}
                  <span className="w-10 h-10 rounded bg-[#0B192C] text-white group-hover:bg-[#DC2626] flex items-center justify-center font-black text-sm transition-colors shadow">
                    {cred.number}
                  </span>
                  <Award className="w-5 h-5 text-gray-400 group-hover:text-[#1D4ED8] transition-colors" />
                </div>

                {/* Relevant Image Frame for Each Box */}
                {cred.image && (
                  <div className="h-28 w-full bg-[#FAFBFD] border border-gray-200/80 rounded-md overflow-hidden mb-3.5 flex items-center justify-center p-2 group-hover:border-blue-300 transition-colors">
                    <img 
                      src={cred.image} 
                      alt={cred.title}
                      className="max-h-full max-w-full object-contain filter drop-shadow-xs group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                <h3 className="font-black text-sm text-[#0B192C] mb-2 leading-tight">
                  {cred.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed">
                  {cred.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 mt-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                TMT Standard
              </div>
            </div>
          ))}
        </div>

      </section>
      )}

      {/* 5. CALL TO ACTION STRIP (Hidden on Home Page) */}
      {!embedded && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-[#0B192C] text-white rounded-lg p-8 sm:p-10 border-2 border-[#1D4ED8] relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#60A5FA]">
                  Facility Tour &amp; Supplier Audit
                </span>
                <span className="text-[#DC2626] text-sm">● ● ●</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                Inspect Our Manufacturing &amp; Testing Facility
              </h3>
              <p className="text-xs sm:text-sm text-blue-100/80 max-w-2xl leading-relaxed">
                We welcome quality audit teams and tooling procurement heads to visit our 2000 SFT plant, review our SAACKE &amp; Ecogrind 5-axis CNC grinding centers, and witness our optical metrology workflows firsthand.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <button
                onClick={() => openQuoteModal({ productName: 'Plant Visit & Supplier Quality Audit Request' })}
                className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-black text-xs sm:text-sm px-6 py-3 rounded shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Schedule Plant Audit</span>
              </button>
              
              <Link
                to="/contact"
                className="bg-transparent hover:bg-white/10 text-white border border-blue-400/50 font-bold text-xs px-5 py-2.5 rounded transition-colors text-center"
              >
                Contact Factory Desk
              </Link>
            </div>

          </div>
        </div>
      </section>
      )}

    </div>
  );
}
