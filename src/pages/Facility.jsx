import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Award,
  ArrowRight,
  FileText,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { facilityData } from '../data/facility';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useQuote } from '../context/QuoteContext';

export default function Facility({ embedded = false }) {
  useDocumentTitle('Infrastructure & Manufacturing Facility | TECHNO MECH TOOLINGS', !embedded);
  const { openQuoteModal } = useQuote();

  return (
    <div className={`bg-[#FFFFFF] font-sans text-[#1F2937] ${embedded ? 'pb-12 sm:pb-14' : 'pb-16'}`}>

      {/* 1. CLEAN TOP HEADER BAND */}
      <div className={`bg-[#0B192C] text-white ${embedded ? 'py-8 sm:py-10' : 'py-10 sm:py-12'} px-4 sm:px-6 lg:px-8 border-b-4 border-[#DC2626]`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-block text-[11px] font-bold tracking-widest uppercase bg-[#DC2626] text-white px-3 py-1 rounded-full mb-2.5">
              {facilityData.header}
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white uppercase">
              Manufacturing Facility
            </h1>
          </div>

          {/* Clean Compact 4-Stat Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full md:w-auto">
            {facilityData.stats.map((st, idx) => (
              <div key={idx} className="bg-white/10 border border-white/15 px-3.5 py-2.5 rounded-xl text-center backdrop-blur-xs">
                <div className="text-sm sm:text-base font-black text-white font-mono leading-tight">
                  {st.value}
                </div>
                <div className="text-[10px] uppercase font-semibold text-blue-200 mt-0.5 tracking-wider">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. CAPABILITIES + MACHINERY MODERN GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">

          {/* Left Column: Sleek Royal Blue Capabilities Card (Concise Checklist) */}
          <div className="lg:col-span-4 bg-gradient-to-br from-[#1E3A8A] to-[#0B192C] rounded-2xl p-6 sm:p-7 text-white shadow-lg flex flex-col justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white mb-1">
                Core Capabilities
              </h2>
              <p className="text-xs text-blue-100/80 mb-5">
                Dedicated 5-axis CNC grinding &amp; optical inspection bays.
              </p>

              <ul className="divide-y divide-white/15">
                {facilityData.highlights.map((item, idx) => (
                  <li key={idx} className="py-3 first:pt-0 last:pb-0 flex items-center gap-3 text-xs sm:text-sm font-semibold text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" />
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-white/15">
              <button
                onClick={() => openQuoteModal({ productName: 'Manufacturing Facility Capacity Inquiry' })}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl shadow-md transition-colors cursor-pointer"
              >
                <span>Inquire Capacity</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Clean 2-Card Machinery Showcase */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
              {facilityData.machines.map((mach) => (
                <div
                  key={mach.id}
                  className="bg-white border border-gray-200 hover:border-[#1D4ED8] rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-[#1D4ED8] border border-blue-200 px-2.5 py-0.5 rounded-full mb-3">
                      {mach.category}
                    </span>

                    <div className="w-full aspect-[16/10] bg-white rounded-xl flex items-center justify-center overflow-hidden mb-4">
                      <img
                        src={mach.image}
                        alt={mach.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <h3 className="font-bold text-sm sm:text-base text-[#0B192C] group-hover:text-[#1D4ED8] transition-colors leading-snug mb-1.5">
                      {mach.name}
                    </h3>

                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {mach.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-gray-500">
                      {mach.badge}
                    </span>
                    <button
                      onClick={() => openQuoteModal({ productName: `Machine Technical Trial: ${mach.name}` })}
                      className="text-xs font-bold text-[#DC2626] hover:text-[#B91C1C] inline-flex items-center gap-1 cursor-pointer"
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
      </section>

      {/* 3. QUALITY INSPECTION INSTRUMENTS SECTION (Hidden on Home Page) */}
      {!embedded && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-3 border-b border-gray-200 mb-8 gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
                Optical &amp; Dimensional Metrology
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0B192C] uppercase tracking-tight mt-1">
                Quality Inspection Instruments
              </h2>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] bg-blue-50 px-3 py-1.5 rounded-full border border-blue-200 w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span>Calibrated Standards</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilityData.instruments.map((inst) => (
              <div
                key={inst.id}
                className="bg-white border border-gray-200 hover:border-[#1D4ED8] rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8] bg-blue-50 px-2.5 py-0.5 rounded-full mb-3">
                    {inst.category}
                  </span>

                  <div className="w-full aspect-[4/3] bg-white rounded-xl p-2 flex items-center justify-center overflow-hidden mb-3">
                    <img
                      src={inst.image}
                      alt={inst.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <h3 className="font-bold text-sm text-[#0B192C] group-hover:text-[#1D4ED8] transition-colors leading-snug mb-1.5 line-clamp-2">
                    {inst.name}
                  </h3>

                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                    {inst.description}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-semibold text-[#1D4ED8] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Active</span>
                  </span>
                  <button
                    onClick={() => openQuoteModal({ productName: `Metrology Inspection via ${inst.name}` })}
                    className="text-xs font-bold text-[#DC2626] hover:underline cursor-pointer"
                  >
                    Inquire &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. CREDENTIALS SECTION (Hidden on Home Page) */}
      {!embedded && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
              Standards &amp; Strengths
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B192C] uppercase tracking-tight mt-1">
              Credentials
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {facilityData.credentials.map((cred) => (
              <div
                key={cred.number}
                className="bg-white border border-gray-200 hover:border-[#1D4ED8] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="h-1 bg-gradient-to-r from-[#1D4ED8] to-[#DC2626] w-full absolute top-0 left-0" />

                <div>
                  <div className="flex items-center justify-between mb-3 mt-1">
                    <span className="w-8 h-8 rounded-lg bg-[#0B192C] text-white group-hover:bg-[#DC2626] flex items-center justify-center font-black text-xs transition-colors">
                      {cred.number}
                    </span>
                    <Award className="w-4 h-4 text-gray-400 group-hover:text-[#1D4ED8] transition-colors" />
                  </div>

                  {cred.image && (
                    <div className="h-24 w-full bg-white rounded-lg overflow-hidden mb-3 flex items-center justify-center p-1.5">
                      <img
                        src={cred.image}
                        alt={cred.title}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <h3 className="font-bold text-sm text-[#0B192C] mb-1.5 leading-snug">
                    {cred.title}
                  </h3>

                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                    {cred.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. CALL TO ACTION STRIP (Hidden on Home Page) */}
      {!embedded && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
          <div className="bg-[#0B192C] text-white rounded-2xl p-8 sm:p-10 border border-[#1D4ED8] flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                Facility Audit &amp; Visit
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                Inspect Our Manufacturing Facility
              </h3>
              <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed">
                Visit our 2,000+ SFT Chennai plant to review our SAACKE &amp; Ecogrind 5-axis CNC grinding centers and optical metrology workflow.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                onClick={() => openQuoteModal({ productName: 'Plant Visit & Supplier Quality Audit Request' })}
                className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Schedule Plant Audit</span>
              </button>

              <Link
                to="/contact"
                className="border border-blue-400/50 hover:bg-white/10 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors text-center"
              >
                Contact Desk
              </Link>
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
