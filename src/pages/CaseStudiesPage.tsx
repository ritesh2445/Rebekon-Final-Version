import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteData';
import { MaskedReveal, SpotlightCard } from '../components/MotionPrimitives';

export const CaseStudiesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Engagements' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'workplace', label: 'Workplace DEI' },
    { id: 'policy', label: 'Policy & Guidelines' },
    { id: 'media', label: 'Media & Public Policy' },
  ];

  const filteredStudies =
    selectedCategory === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) =>
          cs.category.toLowerCase().includes(selectedCategory.toLowerCase())
        );

  return (
    <div className="bg-[#F5F6F8] text-[#0B1221] min-h-screen">
      {/* 1. VIBRANT COLOR-WASH HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EDF6FD] via-[#F7F6FA] to-[#FCEEF6] py-16 lg:py-22 border-b border-[#0B1221]/12">
        <div className="pointer-events-none absolute -top-24 right-[8%] w-[420px] h-[420px] rounded-full bg-[#009FE3]/16 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-[10%] w-[380px] h-[380px] rounded-full bg-[#EB008B]/14 blur-3xl" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-5">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/90 border border-[#EB008B]/30 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#EB008B]">
                Success Stories · Proven Track Record
              </span>
              <MaskedReveal>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1221] leading-[1.06]">
                  Enterprise{' '}
                  <span className="text-[#009FE3]">Case</span>{' '}
                  <span className="text-[#EB008B]">Studies</span>
                </h1>
              </MaskedReveal>
              <p className="text-[#162238] text-base sm:text-lg leading-relaxed max-w-2xl">
                Verified transformations across SoCal Biotechnology, National Law Firms, California Energy &amp; Power, Clinical Facilities, California POST, California Endowment, and Hulu LA.
              </p>
            </div>

            <Link to="/book-online" className="btn-pink rounded-full px-7 shrink-0 shadow-md">
              <span>Discuss Your Initiative</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FILTERABLE ANIMATED CASE STUDIES GRID */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-[#0B1221]/10">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-white text-[#0B1221] border border-[#0B1221]/12 hover:border-[#EB008B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cases-filter-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#009FE3] to-[#EB008B]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredStudies.map((study, idx) => {
                const isPink = idx % 2 === 0;
                return (
                  <motion.div
                    layout
                    key={study.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="flex"
                  >
                    <SpotlightCard
                      accent={isPink ? 'pink' : 'blue'}
                      className={`w-full rounded-2xl overflow-hidden bg-white border shadow-sm hover:shadow-xl transition-all flex flex-col justify-between ${
                        isPink ? 'border-[#EB008B]/25' : 'border-[#009FE3]/30'
                      }`}
                    >
                      <div>
                        <div className="relative h-48 bg-[#0B1221] overflow-hidden">
                          <img
                            src={study.imageUrl}
                            alt={study.title}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            loading="eager"
                            decoding="async"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221]/70 via-transparent to-transparent" />
                          <div className="absolute top-3.5 left-3.5">
                            <span
                              className={`px-3 py-1 rounded-full text-white text-[10px] font-extrabold uppercase tracking-wider shadow ${
                                isPink ? 'bg-[#EB008B]' : 'bg-[#009FE3]'
                              }`}
                            >
                              {study.category}
                            </span>
                          </div>
                        </div>

                        <div className="p-6 pb-4">
                          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#007BB5] mb-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#EB008B] shrink-0" />
                            <span>{study.clientType}</span>
                          </div>

                          <h3 className="text-lg font-extrabold text-[#0B1221] mb-3 leading-snug">
                            {study.title}
                          </h3>

                          <p className="text-sm text-[#162238] leading-relaxed">
                            {study.outcomeSummary}
                          </p>
                        </div>
                      </div>

                      <div className="p-6 pt-4 border-t border-[#0B1221]/8 space-y-4">
                        <div className="grid grid-cols-3 gap-2">
                          {study.metrics.map((m, mIdx) => (
                            <div
                              key={m.label}
                              className={`p-2.5 rounded-xl border ${
                                mIdx % 2 === 0
                                  ? 'bg-[#E6F6FD]/80 border-[#009FE3]/25'
                                  : 'bg-[#FDF2F8]/80 border-[#EB008B]/20'
                              }`}
                            >
                              <div
                                className={`text-xs font-extrabold ${
                                  mIdx % 2 === 0 ? 'text-[#007BB5]' : 'text-[#EB008B]'
                                }`}
                              >
                                {m.value}
                              </div>
                              <div className="text-[10px] font-semibold text-[#0B1221] leading-tight mt-0.5">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        <Link
                          to="/book-online"
                          className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#EB008B] hover:text-[#007BB5] transition-colors"
                        >
                          <span>Discuss Similar Engagement</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;
