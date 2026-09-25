import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, ArrowRight, CheckCircle2, ShieldCheck, Award, Sparkles, HeartHandshake, Users, FileText, ChevronRight, Check } from 'lucide-react';
import { FRAMEWORK_STEPS, SERVICES_INCLUDE, CERTIFICATIONS, ESTABLISHED_STATS, NAICS_CODES, SITE_CONFIG } from '../data/siteData';
import { CapabilitiesModal } from '../components/CapabilitiesModal';

export const ServicesPage: React.FC = () => {
  const [capabilitiesModalOpen, setCapabilitiesModalOpen] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <div className="bg-[#FFFFFF] text-slate-900 font-sans">
      {/* =========================================================================
          1. HERO HEADER (ROYAL BLUE BACKDROP)
         ========================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-20 bg-[#001F4D] text-white border-b border-blue-900">
        <div className="absolute top-0 right-0 w-32 sm:w-64 h-2 bg-[#EC4899] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-3">
                Strategic Advisory & Solutions
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Our Practice & Services
              </h1>
              <p className="text-blue-100 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl font-normal">
                Comprehensive advisory, training, and strategic transformation designed to take your organizational change from the Bathroom to the Boardroom.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCapabilitiesModalOpen(true)}
              className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold px-6 py-3.5 shadow-xl shadow-[#EC4899]/30 cursor-pointer shrink-0"
            >
              <Download className="w-4 h-4 mr-1.5" />
              <span>Capabilities Statement</span>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. MISSION & VISION PULL QUOTE (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <span className="text-xs font-extrabold tracking-widest text-[#0066FF] uppercase block mb-3">
            Core Operating Philosophy
          </span>
          <blockquote className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug my-6">
            "Transforming organizations to foster genuine inclusivity at all levels from the Bathroom to the Boardroom, unlocking human potential to drive clinical excellence, enterprise innovation, and authentic belonging."
          </blockquote>
          <div className="w-20 h-1 bg-[#EC4899] mx-auto" />
        </div>
      </section>

      {/* =========================================================================
          3. THREE-PART FRAMEWORK (EDUCATE -> ENGAGE -> EMPOWER)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-widest text-[#EC4899] uppercase block mb-2">
              Structured Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              Educate · Engage · Empower
            </h2>
            <div className="w-16 h-1 bg-[#0066FF] mx-auto mb-4" />
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              A systematic, phased methodology designed to move organizations from foundational awareness to enterprise-level equity.
            </p>
          </div>

          {/* Stepper Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {FRAMEWORK_STEPS.map((step, idx) => (
              <button
                key={step.stepNumber}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-xl text-left transition-all duration-200 border cursor-pointer ${
                  activeStep === idx
                    ? 'bg-[#001F4D] text-white border-[#001F4D] shadow-xl'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[11px] font-extrabold tracking-wider px-2.5 py-1 rounded ${
                    activeStep === idx ? 'bg-[#EC4899] text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    PHASE {step.stepNumber}
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#0066FF]">
                    {step.stepName}
                  </span>
                </div>
                <h3 className="font-bold text-lg leading-tight">
                  {step.title}
                </h3>
              </button>
            ))}
          </div>

          {/* Active Step Details Card */}
          <div className="bg-[#FFFFFF] border border-slate-200 rounded-2xl p-8 sm:p-12 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
                  Phase {FRAMEWORK_STEPS[activeStep].stepNumber} Scope
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                  {FRAMEWORK_STEPS[activeStep].title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {FRAMEWORK_STEPS[activeStep].stepName === 'EDUCATE' && 
                    'Comprehensive workshops and keynotes that break down microaggressions, clinical trial barriers, and intersectional identity.'}
                  {FRAMEWORK_STEPS[activeStep].stepName === 'ENGAGE' && 
                    'Hands-on gap audits and project management across HR, IT identity workflows, healthcare provider protocols, and ERG structures.'}
                  {FRAMEWORK_STEPS[activeStep].stepName === 'EMPOWER' && 
                    'Public speaking, policy advocacy with state boards, job fairs, and lasting community resilience.'}
                </p>
                <Link
                  to={FRAMEWORK_STEPS[activeStep].link}
                  className="btn-solid-blue text-xs uppercase tracking-wider font-bold py-3 px-6"
                >
                  <span>{FRAMEWORK_STEPS[activeStep].ctaText}</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>

              <div className="lg:col-span-7 bg-slate-50 p-6 sm:p-8 rounded-xl border border-slate-200">
                <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-4">
                  Key Strategic Deliverables:
                </h4>
                <ul className="space-y-4">
                  {FRAMEWORK_STEPS[activeStep].bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. PRACTICE PILLARS: HEALTHCARE & WORKPLACE (SPLIT ROYAL BLUE THEME)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#001F4D] text-white border-b border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-widest text-[#EC4899] uppercase block mb-2">
              Practice Specializations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
              Comprehensive Service Breakdown
            </h2>
            <div className="w-16 h-1 bg-[#0066FF] mx-auto mb-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Healthcare Box */}
            <div className="bg-white/10 backdrop-blur-sm p-8 sm:p-10 flex flex-col justify-between rounded-2xl border border-white/15 border-t-4 border-t-[#0066FF]">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#0066FF]/20 text-[#0066FF] flex items-center justify-center">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF]">
                      Clinical Focus
                    </span>
                    <h3 className="text-2xl font-bold text-white">Healthcare & Life Sciences</h3>
                  </div>
                </div>

                <ul className="space-y-4 text-sm text-blue-100 mb-8">
                  {SERVICES_INCLUDE.healthcare.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/healthcare"
                className="btn-solid-blue text-xs uppercase tracking-wider font-bold py-3 text-center"
              >
                Explore Healthcare Practice
              </Link>
            </div>

            {/* Workplace DEIB Box */}
            <div className="bg-white/10 backdrop-blur-sm p-8 sm:p-10 flex flex-col justify-between rounded-2xl border border-white/15 border-t-4 border-t-[#EC4899]">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#EC4899]/20 text-[#EC4899] flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#EC4899]">
                      Enterprise Focus
                    </span>
                    <h3 className="text-2xl font-bold text-white">Workplace DEI & Transition</h3>
                  </div>
                </div>

                <ul className="space-y-4 text-sm text-blue-100 mb-8">
                  {SERVICES_INCLUDE.workplace.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#EC4899] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/deib"
                className="btn-solid-pink text-xs uppercase tracking-wider font-bold py-3 text-center shadow-xl shadow-[#EC4899]/30"
              >
                Explore Workplace Practice
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Statement Modal */}
      <CapabilitiesModal 
        isOpen={capabilitiesModalOpen} 
        onClose={() => setCapabilitiesModalOpen(false)} 
      />
    </div>
  );
};

export default ServicesPage;
