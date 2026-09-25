import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderGit2, CheckCircle2, ArrowRight, Quote, Plus, Building2, TrendingUp, Check } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteData';

export const CaseStudiesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredStudies = selectedCategory === 'all'
    ? CASE_STUDIES
    : CASE_STUDIES.filter((cs) => cs.category.toLowerCase().includes(selectedCategory.toLowerCase()));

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
              Proven Track Record
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Enterprise Case Studies
            </h1>
            <p className="text-blue-100 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl font-normal">
              Real-world transformations across Fortune 100 biotechnology, healthcare systems, and corporate workplace culture.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. CASE STUDIES DIRECTORY (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2 mb-12">
            {[
              { id: 'all', label: 'All Engagements' },
              { id: 'healthcare', label: 'Healthcare & Clinical' },
              { id: 'workplace', label: 'Workplace DEI' },
              { id: 'policy', label: 'Policy & Guidelines' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#EC4899] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStudies.map((study) => (
              <div
                key={study.id}
                className="editorial-card-white p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded bg-[#0066FF]/10 text-[#0066FF] border border-[#0066FF]/20 font-mono">
                      {study.category}
                    </span>
                    <span className="text-xs text-slate-400 font-mono font-bold">
                      Case #{study.id.toUpperCase()}
                    </span>
                  </div>

                  <div className="text-xs font-bold text-slate-500 mb-2">
                    Client: {study.clientType}
                  </div>

                  <h3 className="font-extrabold text-xl text-slate-900 mb-4 leading-snug">
                    {study.title}
                  </h3>

                  <div className="space-y-4 mb-6 text-xs text-slate-600">
                    <div>
                      <strong className="text-slate-900 block text-xs uppercase tracking-wider mb-1 font-bold">
                        Challenge:
                      </strong>
                      <p className="leading-relaxed">{study.challenge}</p>
                    </div>

                    <div>
                      <strong className="text-slate-900 block text-xs uppercase tracking-wider mb-1 font-bold">
                        Solution:
                      </strong>
                      <p className="leading-relaxed">{study.solution}</p>
                    </div>
                  </div>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200 mb-6 text-center">
                    {study.metrics.map((m, i) => (
                      <div key={i}>
                        <div className="text-base font-extrabold text-[#EC4899] font-mono">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-slate-500 font-semibold leading-tight mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {study.quote && (
                    <blockquote className="p-3 bg-[#001F4D] text-white rounded-lg text-xs italic mb-4 leading-relaxed">
                      "{study.quote}"
                      {study.author && (
                        <div className="text-[10px] text-[#0066FF] font-bold mt-1 not-italic text-right">
                          — {study.author}
                        </div>
                      )}
                    </blockquote>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 text-right">
                  <Link
                    to="/book-online"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066FF] hover:underline"
                  >
                    <span>Request Similar Case Brief</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CLOSING CTA BANNER
         ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#001F4D] text-white border-t border-blue-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
            Measurable Transformation
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">
            Achieve Proven Results for Your Organization
          </h2>
          <p className="text-sm sm:text-base text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact us for custom benchmarks, ROI models, and tailored case study presentations for your leadership.
          </p>
          <Link
            to="/book-online"
            className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold px-8 py-3.5 shadow-xl shadow-[#EC4899]/30"
          >
            Schedule Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;
