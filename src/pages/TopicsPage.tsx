import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { WORKSHOP_TOPICS } from '../data/siteData';

export const TopicsPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const categories = ['All', 'Most Popular', 'AI & Clinical Equity', 'Workplace & Policy', 'Personal & Motivational'];

  const filteredTopics =
    filter === 'All' ? WORKSHOP_TOPICS : WORKSHOP_TOPICS.filter((t) => t.category === filter);

  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-white pt-14 pb-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-4">
              <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
              <span>Educate · Trainings, Workshops &amp; Keynotes</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
              Workshops, Masterclasses &amp; Keynotes
            </h1>
            <p className="text-[#162238] text-base sm:text-lg mt-4 leading-relaxed max-w-2xl">
              Featuring our most-requested talks on AI/ML equity, eliminating hallucinations, the 4Ps of Healthcare, and transforming workplaces from the Bathroom to the Boardroom.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-8">
              <Link to="/book-online" className="btn-pink">
                <span>Book a Workshop / Keynote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/media" className="btn-outline-ink">
                <span>Watch Speaking Clips</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTER & CURRICULUM GRID */}
      <section className="bg-[#F8FAFC] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-md text-xs font-bold border transition-all cursor-pointer ${
                  filter === c
                    ? 'bg-[#0B1221] text-white border-[#0B1221]'
                    : 'bg-white text-[#162238] border-slate-200 hover:border-[#009FE3]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTopics.map((topic) => (
              <div
                key={topic.id}
                className={`editorial-card p-7 flex flex-col justify-between ${
                  topic.popular ? 'border-t-4 border-t-[#EB008B]' : 'border-t-4 border-t-[#009FE3]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wider ${
                        topic.popular
                          ? 'bg-[#FDF2F8] text-[#EB008B]'
                          : 'bg-[#E6F6FD] text-[#007BB5]'
                      }`}
                    >
                      {topic.popular && <Sparkles className="w-3 h-3" />}
                      {topic.category}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1221] leading-snug mb-3">
                    {topic.title}
                  </h3>

                  <p className="text-sm text-[#162238] leading-relaxed mb-5">
                    {topic.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <div className="text-xs text-[#162238]">
                    <span className="font-bold text-[#0B1221] uppercase tracking-wider block mb-0.5">
                      Target Audience
                    </span>
                    {topic.audience}
                  </div>
                  <Link
                    to={`/book-online?topic=${encodeURIComponent(topic.title)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EB008B] hover:text-[#C70074]"
                  >
                    <span>Request This Session</span>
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

export default TopicsPage;
