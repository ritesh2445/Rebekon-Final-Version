import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES_INCLUDE } from '../data/siteData';

export const DeibPage: React.FC = () => {
  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-white pt-14 pb-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B] mb-4">
              <span className="h-2 w-2 rounded-full bg-[#009FE3]" />
              <span>Practice Area · Humanizing Workplace</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
              Humanizing Workplace from the Bathroom to the Boardroom
            </h1>
            <p className="text-[#162238] text-base sm:text-lg mt-4 leading-relaxed max-w-2xl">
              We combine market insights, current trends, and your organization’s behavioral, structural, and operational model to transform People, Processes, and IT strategies into an inclusive company.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-8">
              <Link to="/book-online?service=deib" className="btn-pink">
                <span>Schedule DEIB Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/case-studies" className="btn-outline-ink">
                <span>Read Case Studies</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INCLUSION FRAMEWORK & 3-TIER ARCHITECTURE */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 editorial-card p-8 sm:p-10 space-y-6">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B]">
              Inclusion Framework
            </div>
            <h2 className="text-3xl font-extrabold text-[#0B1221] tracking-tight">
              Behavioral, Structural &amp; Operational Assessments
            </h2>
            <p className="text-sm sm:text-base text-[#162238] leading-relaxed">
              Our methodology examines every layer of organizational culture to uncover hidden gaps and deliver an actionable roadmap across People, Processes, and IT:
            </p>

            <div className="space-y-3.5">
              {SERVICES_INCLUDE.workplace.map((bullet, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 p-4 rounded-lg bg-[#F8FAFC] border border-slate-200"
                >
                  <div className="w-6 h-6 rounded-full bg-[#EB008B] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm text-[#0B1221] leading-relaxed font-medium">
                    {bullet}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg bg-[#0B1221] text-white p-8 sm:p-10 space-y-6">
            <div className="text-xs font-bold uppercase tracking-widest text-[#009FE3]">
              3-Tier Architecture
            </div>
            <h3 className="text-2xl font-extrabold text-white">
              People, Processes &amp; IT Strategies
            </h3>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <strong className="text-[#009FE3] text-sm block font-bold mb-1">1. People</strong>
                <span className="text-xs text-[#E2EEFA] leading-relaxed block">
                  Psychological safety, executive allyship, Pride 365 culture, and empowering ERGs.
                </span>
              </div>

              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <strong className="text-[#EB008B] text-sm block font-bold mb-1">2. Processes</strong>
                <span className="text-xs text-[#E2EEFA] leading-relaxed block">
                  TGI Transition Guidelines, restroom &amp; locker room dignity, inclusive recruiting, and affirming benefits.
                </span>
              </div>

              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <strong className="text-[#009FE3] text-sm block font-bold mb-1">3. IT Strategies</strong>
                <span className="text-xs text-[#E2EEFA] leading-relaxed block">
                  Global Self-ID, chosen-name &amp; pronoun alignment across HRIS, badges, email aliases, and AI/ML models.
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Link to="/policies" className="btn-blue w-full justify-center">
                <span>View TGI Policies &amp; Guidelines</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DeibPage;
