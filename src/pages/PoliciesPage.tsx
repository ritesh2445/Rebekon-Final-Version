import React from 'react';
import { Link } from 'react-router-dom';
import { FileCheck, CheckCircle2, ArrowRight, Shield, Calendar, Scale, Building, HeartHandshake, Check } from 'lucide-react';

export const PoliciesPage: React.FC = () => {
  const policyFocusAreas = [
    {
      title: 'Workplace Gender Transition Roadmaps',
      description: 'Comprehensive, step-by-step guidance supporting transitioning employees, managers, HR partners, and peer teams with privacy, respect, and clear timelines.',
      icon: HeartHandshake,
      color: '#EC4899'
    },
    {
      title: 'Restroom, Locker Room & Facilities Guidelines',
      description: 'Clear, compliant policies ensuring safe, non-discriminatory access to restrooms and gender-neutral facilities across multi-building campuses and plants.',
      icon: Building,
      color: '#0066FF'
    },
    {
      title: 'Name, Pronoun & HRIS Systems Governance',
      description: 'Auditing and reconfiguring enterprise IT directory systems, badges, email aliases, payroll, and background check protocols to protect chosen identities.',
      icon: FileCheck,
      color: '#0066FF'
    },
    {
      title: 'Gender-Affirming Healthcare Benefits Review',
      description: 'Benchmarking employee medical, surgical, mental health, and pharmaceutical benefits to remove arbitrary exclusions for trans and intersex staff.',
      icon: Scale,
      color: '#EC4899'
    }
  ];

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
              Institutional Governance & Compliance
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Inclusion Policies & Transition Guidelines
            </h1>
            <p className="text-blue-100 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl font-normal">
              Implementation of actionable policies and guidelines for Trans, Gender-diverse, and Intersex employees and job seekers — aligning legal compliance, operational safety, and human dignity.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-8">
              <Link
                to="/book-online"
                className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold py-3.5 px-6 shadow-xl shadow-[#EC4899]/30"
              >
                <Calendar className="w-4 h-4 mr-1.5" />
                <span>Request Policy Audit</span>
              </Link>
              <Link
                to="/contact"
                className="btn-outline-white text-xs uppercase tracking-wider font-extrabold py-3.5 px-6"
              >
                <span>Connect With Advisory Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. CORE POLICY AREAS (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-widest text-[#EC4899] uppercase block mb-1">
              Structured Advisory
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              Actionable Policy Architecture
            </h2>
            <div className="w-16 h-1 bg-[#0066FF] mx-auto mb-4" />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Moving beyond performative declarations into robust, legally defensible, and humane enterprise guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {policyFocusAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <div
                  key={idx}
                  className="editorial-card-white p-8 sm:p-10 flex flex-col justify-between"
                >
                  <div>
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-white"
                      style={{ backgroundColor: area.color }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                      {area.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {area.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
                      Standardized Protocol
                    </span>
                    <Link
                      to="/book-online"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider hover:underline"
                      style={{ color: area.color }}
                    >
                      <span>Consult Specialist</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CLOSING CTA BANNER
         ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#001F4D] text-white border-t border-blue-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
            Compliance & Culture
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">
            Protect Your Workforce with Defensible Policies
          </h2>
          <p className="text-sm sm:text-base text-blue-100 mb-8 max-w-2xl mx-auto">
            Audit your gender transition policies, bathroom accessibility standards, and employee benefits today.
          </p>
          <Link
            to="/book-online"
            className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold px-8 py-3.5 shadow-xl shadow-[#EC4899]/30"
          >
            Schedule Policy Audit Session
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PoliciesPage;
