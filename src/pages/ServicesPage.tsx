import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, ArrowRight, HeartHandshake, Users, Check, Cpu } from 'lucide-react';
import { FRAMEWORK_STEPS, SERVICES_INCLUDE, CERTIFICATIONS, NAICS_CODES } from '../data/siteData';
import { CapabilitiesModal } from '../components/CapabilitiesModal';
import AIUseCaseExplorer from '../components/AIUseCaseExplorer';

export const ServicesPage: React.FC = () => {
  const [capabilitiesModalOpen, setCapabilitiesModalOpen] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. EDITORIAL PAGE HEADER */}
      <section className="bg-white pt-14 pb-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-4">
                <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
                <span>Strategic Advisory &amp; AI Practice</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
                Our Practice &amp; Services
              </h1>
              <p className="text-[#162238] text-base sm:text-lg mt-4 leading-relaxed max-w-2xl">
                Transforming organizations to be truly inclusive from the Bathroom to the Boardroom — uniting Strategic AI Planning, Health Equity Consultation, and Enterprise DEIB.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCapabilitiesModalOpen(true)}
              className="btn-pink shrink-0 cursor-pointer"
            >
              <span>Capabilities Statement</span>
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. VISION & MISSION */}
      <section className="bg-[#F8FAFC] py-14 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="editorial-card p-8 sm:p-12 border-t-4 border-t-[#EB008B] text-center">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B] mb-3">
              Vision &amp; Mission
            </div>
            <blockquote className="font-serif-editorial text-xl sm:text-2xl lg:text-[1.7rem] text-[#0B1221] leading-snug">
              “Transforming organizations to foster genuine inclusivity at all levels from the Bathroom to the Boardroom, unlocking the potential of employees to drive innovation, enhance productivity, and cultivate a profound sense of authenticity and belonging.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* 3. THREE-PART METHODOLOGY: EDUCATE · ENGAGE · EMPOWER */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-2">
              Structured Methodology
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221] mb-3">
              Educate. Engage. Empower.
            </h2>
            <p className="text-sm sm:text-base text-[#162238] leading-relaxed">
              Interactive phased consulting architecture moving teams from foundational awareness to measurable structural equity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {FRAMEWORK_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`p-6 rounded-lg text-left transition-all border cursor-pointer ${
                    isActive
                      ? 'bg-[#0B1221] text-white border-[#0B1221] shadow-sm'
                      : 'bg-white text-[#0B1221] border-slate-200 hover:border-[#009FE3]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[11px] font-bold tracking-wider px-2.5 py-0.5 rounded ${
                        isActive ? 'bg-white/15 text-white' : 'bg-slate-100 text-[#162238]'
                      }`}
                    >
                      Phase {step.stepNumber}
                    </span>
                    <span
                      className={`text-xs font-bold uppercase tracking-widest ${
                        isActive ? 'text-[#EB008B]' : 'text-[#007BB5]'
                      }`}
                    >
                      {step.stepName}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold">{step.title}</h3>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Card */}
          <div className="editorial-card p-8 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B]">
                  Phase {FRAMEWORK_STEPS[activeStep].stepNumber} · {FRAMEWORK_STEPS[activeStep].stepName}
                </div>
                <h3 className="text-2xl font-extrabold text-[#0B1221] mt-1">
                  {FRAMEWORK_STEPS[activeStep].title}
                </h3>
              </div>
              <Link to={FRAMEWORK_STEPS[activeStep].link} className="btn-blue shrink-0">
                <span>{FRAMEWORK_STEPS[activeStep].ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {FRAMEWORK_STEPS[activeStep].bullets.map((b, i) => (
                <div key={i} className="p-5 rounded-lg bg-[#F8FAFC] border border-slate-200 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#EB008B] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-sm text-[#162238] leading-relaxed">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. STRATEGIC AI PLANNING & EXECUTION */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B]">
                <Cpu className="w-4 h-4" />
                <span>Humanizing Business</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
                Strategic AI Planning &amp; Execution
              </h2>
              <p className="text-base text-[#162238] leading-relaxed">
                Looking to develop your business in the age of AI? Rebekon helps executive leadership align AI/ML deployment with diverse teams—mitigating algorithmic bias, minimizing hallucinations, and ensuring human dignity remains central to business value.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/book-online?service=ai" className="btn-pink">
                  <span>Book AI Strategy Briefing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/topics" className="btn-outline-ink">
                  <span>View AI/ML Workshops</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="editorial-card overflow-hidden">
                <img
                  src="/images/real/corporate_training.jpeg"
                  alt="Strategic AI Planning and Execution"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        <AIUseCaseExplorer />
      </section>

      {/* 5. HEALTHCARE & WORKPLACE DELIVERABLES */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="editorial-card p-8 border-t-4 border-t-[#009FE3]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-md bg-[#E6F6FD] text-[#007BB5] flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#007BB5]">Healthcare Equity</div>
                <h3 className="text-xl font-extrabold text-[#0B1221]">Health Equity &amp; Clinical Trials</h3>
              </div>
            </div>
            <ul className="space-y-3 mt-5">
              {SERVICES_INCLUDE.healthcare.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#162238] leading-relaxed">
                  <Check className="w-4 h-4 text-[#007BB5] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 pt-5 border-t border-slate-100">
              <Link to="/healthcare" className="btn-blue">
                <span>Explore Healthcare Practice</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="editorial-card p-8 border-t-4 border-t-[#EB008B]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-md bg-[#FDF2F8] text-[#EB008B] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#EB008B]">Workplace DEIB</div>
                <h3 className="text-xl font-extrabold text-[#0B1221]">From the Bathroom to the Boardroom</h3>
              </div>
            </div>
            <ul className="space-y-3 mt-5">
              {SERVICES_INCLUDE.workplace.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#162238] leading-relaxed">
                  <Check className="w-4 h-4 text-[#EB008B] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 pt-5 border-t border-slate-100">
              <Link to="/deib" className="btn-pink">
                <span>Explore DEIB Practice</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROCUREMENT CREDENTIALS & NAICS */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="editorial-card p-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B] mb-4">
              Supplier Diversity &amp; Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CERTIFICATIONS.map((c) => (
                <div key={c.name} className="p-3.5 rounded-md bg-[#F8FAFC] border border-slate-200">
                  <div className="text-sm font-bold text-[#0B1221]">{c.name}</div>
                  <div className="text-xs font-mono text-[#007BB5] mt-1">{c.code}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="editorial-card p-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-4">
              Federal &amp; State NAICS Codes
            </h3>
            <div className="space-y-2.5">
              {NAICS_CODES.map((n) => (
                <div key={n.code} className="flex items-center gap-3 p-3 rounded-md bg-[#F8FAFC] border border-slate-200 text-sm">
                  <span className="font-mono font-bold text-[#EB008B] bg-white px-2.5 py-0.5 rounded border border-slate-200">
                    {n.code}
                  </span>
                  <span className="text-[#0B1221] font-medium">{n.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CapabilitiesModal isOpen={capabilitiesModalOpen} onClose={() => setCapabilitiesModalOpen(false)} />
    </div>
  );
};

export default ServicesPage;
