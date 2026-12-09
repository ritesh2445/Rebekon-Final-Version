import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteData';

export const CaseStudiesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Engagements' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'workplace', label: 'Workplace DEI' },
    { id: 'policy', label: 'Policy & Guidelines' },
    { id: 'media', label: 'Media & Public Policy' }
  ];

  const filteredStudies =
    selectedCategory === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-white pt-14 pb-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B] mb-4">
              <span className="h-2 w-2 rounded-full bg-[#009FE3]" />
              <span>Success Stories · Proven Track Record</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
              Enterprise Case Studies
            </h1>
            <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl">
              Verified transformations across SoCal Biotechnology, National Law Firms, California Energy &amp; Power, Clinical Facilities, California POST, California Endowment, and Hulu LA.
            </p>
          </div>
        </div>
      </section>

      {/* 2. CASE STUDIES GRID */}
      <section className="bg-[#F8FAFC] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-md text-xs font-bold border transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#0B1221] text-white border-[#0B1221]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#009FE3]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudies.map((study, idx) => (
              <div
                key={study.id}
                className={`editorial-card p-6 flex flex-col justify-between border-t-4 ${
                  idx % 2 === 0 ? 'border-t-[#EB008B]' : 'border-t-[#009FE3]'
                }`}
              >
                <div>
                  <div className="rounded-md overflow-hidden h-44 bg-slate-100 mb-5 relative">
                    <img
                      src={study.imageUrl}
                      alt={study.title}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded bg-[#0B1221]/90 text-white text-[10px] font-bold uppercase tracking-wider">
                        {study.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#EB008B] mb-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{study.clientType}</span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0B1221] mb-3 leading-snug">
                    {study.title}
                  </h3>

                  <div className="space-y-3 text-xs text-slate-600 mb-5">
                    <div>
                      <strong className="text-[#0B1221] block mb-0.5 uppercase tracking-wider text-[10px]">
                        Challenge
                      </strong>
                      <p className="leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <strong className="text-[#0B1221] block mb-0.5 uppercase tracking-wider text-[10px]">
                        Outcome
                      </strong>
                      <p className="leading-relaxed">{study.outcomeSummary}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    {study.metrics.map((m) => (
                      <div key={m.label} className="bg-[#F8FAFC] p-2 rounded border border-slate-200/70">
                        <div className="text-xs font-extrabold text-[#0B1221]">{m.value}</div>
                        <div className="text-[10px] text-slate-500 leading-tight">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/book-online"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#007BB5] hover:text-[#EB008B]"
                  >
                    <span>Discuss Similar Engagement</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;
