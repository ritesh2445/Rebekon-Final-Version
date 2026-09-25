import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, CheckCircle2, ArrowRight, ShieldCheck, Calendar, Activity, Users, Award, Check } from 'lucide-react';
import { SERVICES_INCLUDE, SITE_CONFIG, CLIENT_PARTNERS } from '../data/siteData';

export const HealthcarePage: React.FC = () => {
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
              Practice Area: Humanizing Healthcare
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Health Equity & Inclusive Clinical Trials
            </h1>
            <p className="text-blue-100 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl font-normal">
              Healthcare organizations require expertise in developing and executing strategic plans to address challenges faced by underrepresented communities including LGBTQ+ patients and racial minorities. We provide inclusive healthcare and clinical trials consulting based on market analysis, strategic planning, and implementation support.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-8">
              <Link
                to="/book-online"
                className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold py-3.5 px-6 shadow-xl shadow-[#EC4899]/30"
              >
                <Calendar className="w-4 h-4 mr-1.5" />
                <span>Schedule Healthcare Consultation</span>
              </Link>
              <Link
                to="/services"
                className="btn-outline-white text-xs uppercase tracking-wider font-extrabold py-3.5 px-6"
              >
                <span>View Full Framework</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. DETAILED BREAKDOWN & CLINICAL FOCUS (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual card with Celia's real image spotlight */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-100">
                <img
                  src="/images/real/healthcare_workshop.jpeg"
                  alt="Inclusive Healthcare Workshop"
                  className="w-full aspect-[4/3] object-cover filter contrast-110"
                />
                <div className="p-6 bg-slate-900 text-white">
                  <div className="flex items-center gap-3.5 mb-3">
                    <img
                      src="/images/real/celia_founder_avatar.jpg?v=10"
                      alt="Celia Sandhya Daniels"
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#EC4899] shadow"
                    />
                    <div>
                      <div className="font-bold text-white text-sm">Celia Sandhya Daniels</div>
                      <span className="text-[10px] font-extrabold text-[#0066FF] uppercase tracking-widest block">
                        Syneos Health Advisory Council Member
                      </span>
                    </div>
                  </div>
                  <h4 className="font-bold text-white text-base">
                    Bridging Clinical Protocol & Patient Trust
                  </h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Celia Sandhya Daniels serves on the Syneos DEI and Health Equity Advisory Council, bringing 30+ years of life sciences acumen.
                  </p>
                </div>
              </div>
            </div>

            {/* Bullets content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-extrabold tracking-widest text-[#EC4899] uppercase block mb-1">
                Core Clinical Deliverables
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Best Inclusive Healthcare & Clinical Practices
              </h2>
              <div className="w-16 h-1 bg-[#EC4899] mb-4" />
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We work directly with medical providers, payors, biopharma developers, and clinical trial sites to eliminate structural barriers to affirming care:
              </p>

              <div className="space-y-4 pt-2">
                {SERVICES_INCLUDE.healthcare.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="w-6 h-6 rounded-full bg-[#0066FF]/10 flex items-center justify-center text-[#0066FF] shrink-0 mt-0.5">
                      <Check className="w-4 h-4" />
                    </div>
                    <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. FOUR PILLARS (4Ps) OF HEALTHCARE ECOSYSTEM (ROYAL NAVY THEME)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#001F4D] text-white border-b border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
              Systemic Ecosystem Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              The Four Pillars (4Ps) of Healthcare
            </h2>
            <div className="w-16 h-1 bg-[#0066FF] mx-auto mb-4" />
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Rebekon Consulting’s foundational framework aligning all four health ecosystem sectors around the dignity and clinical safety of LGBTQ+ and marginalized patients.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* 4Ps Diagram Graphic */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-white/15 max-w-md w-full">
                <img
                  src="/images/real/screenshot_40601.png"
                  alt="Rebekon 4Ps: Pharmaceuticals, Payers, Policymakers, Providers"
                  className="w-full h-auto object-contain rounded-xl filter contrast-125"
                  loading="lazy"
                />
                <div className="mt-4 text-center text-xs text-blue-200 font-semibold uppercase tracking-wider">
                  Official 4Ps Healthcare Ecosystem Architecture
                </div>
              </div>
            </div>

            {/* 4 Pillars Breakdown Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 border-t-4 border-t-[#EC4899]">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#EC4899] block mb-1">
                  Pillar 01
                </span>
                <h4 className="font-bold text-white text-base mb-2">Pharmaceuticals</h4>
                <p className="text-blue-100 text-xs leading-relaxed">
                  Research, develop, and distribute medicines, therapeutics, and clinical trials that represent diverse patient populations.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 border-t-4 border-t-[#0066FF]">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-1">
                  Pillar 02
                </span>
                <h4 className="font-bold text-white text-base mb-2">Providers</h4>
                <p className="text-blue-100 text-xs leading-relaxed">
                  Physicians, nurses, clinicians, and medical staff delivering culturally affirming, trauma-informed patient care.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 border-t-4 border-t-[#0066FF]">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-1">
                  Pillar 03
                </span>
                <h4 className="font-bold text-white text-base mb-2">Payers</h4>
                <p className="text-blue-100 text-xs leading-relaxed">
                  Insurance policies, healthcare service contractors, Medicare, Medicaid, and affirming transition coverage.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 border-t-4 border-t-[#EC4899]">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#EC4899] block mb-1">
                  Pillar 04
                </span>
                <h4 className="font-bold text-white text-base mb-2">Policymakers</h4>
                <p className="text-blue-100 text-xs leading-relaxed">
                  Legislative and regulatory branches advancing healthcare equity, civil rights, and non-discrimination mandates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. CLOSING CTA BANNER
         ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#EC4899] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">
            Ready to Humanize Your Healthcare Organization?
          </h2>
          <p className="text-sm sm:text-base text-white/90 mb-8 max-w-2xl mx-auto">
            Let us help you design affirming patient pathways and diverse clinical trials protocols.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/book-online"
              className="bg-white text-slate-900 hover:bg-slate-100 font-extrabold text-xs uppercase tracking-wider px-8 py-3.5 rounded shadow-lg transition-colors"
            >
              Contact Healthcare Practice
            </Link>
            <Link
              to="/case-studies"
              className="border-2 border-white text-white hover:bg-white/10 font-extrabold text-xs uppercase tracking-wider px-8 py-3.5 rounded transition-colors"
            >
              View Clinical Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HealthcarePage;
