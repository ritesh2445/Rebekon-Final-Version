import React from 'react';
import { Link } from 'react-router-dom';
import { Users, CheckCircle2, ArrowRight, ShieldCheck, Calendar, Briefcase, Building2, LineChart, Check } from 'lucide-react';
import { SERVICES_INCLUDE, SITE_CONFIG } from '../data/siteData';

export const DeibPage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF] text-slate-900 font-sans">
      {/* =========================================================================
          1. HERO HEADER (ROYAL BLUE BACKDROP)
         ========================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-20 bg-[#001F4D] text-white border-b border-blue-900">
        <div className="absolute top-0 right-0 w-32 sm:w-64 h-2 bg-[#EC4899] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-3">
              Practice Area: Humanizing Workplace
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Diversity and Inclusion Consulting
            </h1>
            <p className="text-blue-100 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl font-normal">
              With years of experience, we have the capabilities and expertise to take your organizational change from the Bathroom to the Boardroom. We combine our insights and skills to transform your People, Processes, and IT strategies into an inclusive company.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-8">
              <Link
                to="/book-online"
                className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold py-3.5 px-6 shadow-xl shadow-[#EC4899]/30"
              >
                <Calendar className="w-4 h-4 mr-1.5" />
                <span>Schedule DEIB Consultation</span>
              </Link>
              <Link
                to="/case-studies"
                className="btn-outline-white text-xs uppercase tracking-wider font-extrabold py-3.5 px-6"
              >
                <span>Read Case Studies</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. DETAILED BREAKDOWN & WORKPLACE INTERVENTIONS (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-extrabold tracking-widest text-[#0066FF] uppercase block mb-1">
                Strategic Workplace Interventions
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Inclusive Workplace Consultation
              </h2>
              <div className="w-16 h-1 bg-[#0066FF] mb-4" />
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We assess, design, and implement holistic organizational change across business and operational units:
              </p>

              <div className="space-y-4 pt-2">
                {SERVICES_INCLUDE.workplace.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="w-6 h-6 rounded-full bg-[#EC4899]/10 flex items-center justify-center text-[#EC4899] shrink-0 mt-0.5">
                      <Check className="w-4 h-4" />
                    </div>
                    <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                      {bullet}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Card: 3-Tier Transformation */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-8 rounded-2xl bg-[#001F4D] text-white shadow-xl relative overflow-hidden border border-blue-900">
                <span className="text-xs font-extrabold tracking-widest text-[#EC4899] uppercase block mb-2">
                  3-Tier Transformation
                </span>
                <h3 className="font-extrabold text-2xl text-white mb-6">
                  People, Processes & IT Strategies
                </h3>
                
                <div className="space-y-4 text-xs">
                  <div className="p-4 rounded-xl bg-white/10 border border-white/15">
                    <strong className="text-[#0066FF] text-sm block font-bold mb-1">1. People</strong>
                    <span className="text-blue-100 leading-relaxed block">
                      Cultivating psychological safety, empathetic executive leadership, and active ERG allyship.
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/10 border border-white/15">
                    <strong className="text-[#EC4899] text-sm block font-bold mb-1">2. Processes</strong>
                    <span className="text-blue-100 leading-relaxed block">
                      Recruiting audits, bathroom policies, healthcare benefits, and complaint resolution mechanisms.
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/10 border border-white/15">
                    <strong className="text-[#0066FF] text-sm block font-bold mb-1">3. IT Strategies</strong>
                    <span className="text-blue-100 leading-relaxed block">
                      Self-ID systems, email aliases, CRM/HRIS chosen name fields, and gender-inclusive data architecture.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CLOSING CTA BANNER WITH CELIA'S REAL IMAGE
         ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#001F4D] text-white border-t border-blue-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <img
                src="/images/real/celia_founder_avatar.jpg?v=10"
                alt="Celia Sandhya Daniels"
                className="w-20 h-20 rounded-full object-cover border-3 border-[#EC4899] shadow-xl"
              />
              <span className="absolute bottom-0 right-0 w-5 h-5 bg-[#0066FF] rounded-full border-2 border-white" />
            </div>
          </div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
            Enterprise Engagement
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">
            Transform Your Workplace from the Bathroom to the Boardroom
          </h2>
          <p className="text-sm sm:text-base text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule a confidential gap assessment or executive briefing with Celia Sandhya Daniels.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/book-online"
              className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold px-8 py-3.5 shadow-xl shadow-[#EC4899]/30"
            >
              Request DEIB Assessment
            </Link>
            <Link
              to="/policies"
              className="btn-outline-white text-xs uppercase tracking-wider font-extrabold px-8 py-3.5"
            >
              View Workplace Guidelines
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DeibPage;
