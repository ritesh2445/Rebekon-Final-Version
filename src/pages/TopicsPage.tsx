import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Search,
  Check,
  Plus,
  Users,
  Clock,
  Play,
} from 'lucide-react';
import { WORKSHOP_TOPICS } from '../data/siteData';
import { MaskedReveal, SpotlightCard } from '../components/MotionPrimitives';

const FORMATS = [
  { id: 'keynote', label: 'Keynote · 60 min', note: 'Conferences, Pride Summits & All-Hands' },
  { id: 'workshop', label: 'Workshop · 90 min', note: 'Interactive Q&A, ERGs & Leadership Teams' },
  { id: 'intensive', label: 'Half-Day · 3 hrs', note: 'Deep-Dive Policy, AI/ML & Clinical Strategy' },
];

export const TopicsPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [selectedFormat, setSelectedFormat] = useState('workshop');
  const [agendaIds, setAgendaIds] = useState<string[]>(['ai-ml-equity']);

  const categories = [
    'All',
    'Most Popular',
    'AI & Clinical Equity',
    'Workplace & Policy',
    'Personal & Motivational',
  ];

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WORKSHOP_TOPICS.filter((t) => {
      const matchCat = filter === 'All' || t.category === filter;
      const matchQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.audience.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [filter, query]);

  const toggleAgenda = (id: string) => {
    setAgendaIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedTopics = WORKSHOP_TOPICS.filter((t) => agendaIds.includes(t.id));
  const activeFormat = FORMATS.find((f) => f.id === selectedFormat) ?? FORMATS[1];

  const bookingUrl = `/book-online?topic=${encodeURIComponent(
    selectedTopics.length > 0
      ? `${activeFormat.label}: ${selectedTopics.map((t) => t.title).join(' | ')}`
      : activeFormat.label
  )}`;

  return (
    <div className="bg-[#F5F6F8] text-[#0B1221] min-h-screen">
      {/* 1. VIBRANT COLOR-WASH HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EDF6FD] via-[#F7F6FA] to-[#FCEEF6] py-16 lg:py-22 border-b border-[#0B1221]/12">
        <div className="pointer-events-none absolute -top-24 right-[8%] w-[420px] h-[420px] rounded-full bg-[#009FE3]/16 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-[12%] w-[380px] h-[380px] rounded-full bg-[#EB008B]/14 blur-3xl" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/90 border border-[#EB008B]/30 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#EB008B]">
                Educate · Trainings, Workshops &amp; Keynotes
              </span>

              <MaskedReveal>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1221] leading-[1.05]">
                  Workshops,{' '}
                  <span className="text-[#009FE3]">Masterclasses</span> &amp;{' '}
                  <span className="text-[#EB008B]">Keynotes</span>
                </h1>
              </MaskedReveal>

              <p className="text-[#162238] text-base sm:text-lg leading-relaxed max-w-2xl">
                Interactive talks on AI/ML equity, the 4Ps of Healthcare, and transforming workplaces{' '}
                <span className="font-serif-editorial italic font-semibold text-[#0B1221]">
                  from the Bathroom to the Boardroom.
                </span>
              </p>

              {/* Interactive Delivery Format Switcher */}
              <div className="pt-2 space-y-2.5">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#007BB5]">
                  Select Session Format
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-2xl">
                  {FORMATS.map((fmt) => {
                    const active = fmt.id === selectedFormat;
                    return (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => setSelectedFormat(fmt.id)}
                        className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0B1221] text-white border-[#0B1221] shadow-md'
                            : 'bg-white/90 text-[#0B1221] border-[#0B1221]/12 hover:border-[#009FE3]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 text-xs font-extrabold">
                          <Clock
                            className={`w-3.5 h-3.5 ${
                              active ? 'text-[#EB008B]' : 'text-[#007BB5]'
                            }`}
                          />
                          <span>{fmt.label}</span>
                        </div>
                        <div
                          className={`text-[11px] mt-1 leading-snug ${
                            active ? 'text-[#E2EEFA]' : 'text-[#162238]'
                          }`}
                        >
                          {fmt.note}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link to={bookingUrl} className="btn-pink shadow-md shadow-[#EB008B]/20">
                  <span>Book Workshop / Keynote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/media"
                  className="inline-flex items-center gap-2 rounded-md bg-white border border-[#009FE3]/40 text-[#0B1221] hover:bg-[#009FE3] hover:text-white text-sm font-bold px-6 py-3 transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Speaking Clips</span>
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: Speaker Stage Photo */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl overflow-hidden bg-[#0B1221] shadow-2xl border border-[#0B1221]/15">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#009FE3] to-[#EB008B]" />
                <div className="relative aspect-[4/3.2] overflow-hidden">
                  <img
                    src="/images/real/celia_official_speaker.jpg"
                    alt="Celia Sandhya Daniels delivering executive keynote"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 inset-x-5 flex items-center justify-between text-white">
                    <div>
                      <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#009FE3]">
                        Keynote Speaker
                      </div>
                      <div className="text-sm font-extrabold">Celia Sandhya Daniels</div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#EB008B] text-white text-[11px] font-extrabold">
                      {WORKSHOP_TOPICS.length} Curricula
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE FILTER, SEARCH & CURRICULUM GRID */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          {/* Controls Bar: Animated Category Pills + Live Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#0B1221]/12">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((c) => {
                const active = filter === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setFilter(c)}
                    className={`relative px-4 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'bg-white text-[#0B1221] border border-[#0B1221]/12 hover:border-[#EB008B]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="topics-filter-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#0B1221]"
                      />
                    )}
                    <span className="relative z-10">{c}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#007BB5] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search workshops or audiences..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#0B1221]/15 text-xs font-semibold text-[#0B1221] placeholder:text-[#162238]/60 focus:outline-none focus:border-[#EB008B]"
              />
            </div>
          </div>

          {/* Perfectly Aligned 3-Column Interactive Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredTopics.map((topic, idx) => {
                const isSelected = agendaIds.includes(topic.id);
                const isPopular = Boolean(topic.popular);
                const isBlue = idx % 2 === 1;

                return (
                  <motion.div
                    layout
                    key={topic.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="flex"
                  >
                    <SpotlightCard
                      accent={isPopular ? 'pink' : isBlue ? 'blue' : 'pink'}
                      className={`w-full rounded-2xl p-7 flex flex-col justify-between border transition-all ${
                        isPopular
                          ? 'bg-[#0B1221] text-white border-[#0B1221] shadow-xl'
                          : isBlue
                          ? 'bg-gradient-to-br from-white to-[#E6F6FD]/70 text-[#0B1221] border-[#009FE3]/30 shadow-sm hover:shadow-lg'
                          : 'bg-gradient-to-br from-white to-[#FDF2F8]/70 text-[#0B1221] border-[#EB008B]/25 shadow-sm hover:shadow-lg'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-[0.16em] ${
                              isPopular
                                ? 'bg-[#EB008B] text-white'
                                : isBlue
                                ? 'bg-[#009FE3] text-white'
                                : 'bg-[#EB008B]/15 text-[#EB008B]'
                            }`}
                          >
                            {isPopular && <Sparkles className="w-3 h-3" />}
                            {topic.category}
                          </span>
                          <span
                            className={`text-xs font-mono font-extrabold ${
                              isPopular ? 'text-[#009FE3]' : 'text-[#007BB5]'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                        </div>

                        <h3
                          className={`text-xl font-extrabold leading-snug mb-3 ${
                            isPopular ? 'text-white' : 'text-[#0B1221]'
                          }`}
                        >
                          {topic.title}
                        </h3>

                        <p
                          className={`text-sm leading-relaxed mb-6 ${
                            isPopular ? 'text-[#E2EEFA]' : 'text-[#162238]'
                          }`}
                        >
                          {topic.description}
                        </p>
                      </div>

                      <div
                        className={`pt-5 border-t space-y-4 ${
                          isPopular ? 'border-white/15' : 'border-[#0B1221]/10'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 text-xs">
                          <Users
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isPopular ? 'text-[#009FE3]' : 'text-[#EB008B]'
                            }`}
                          />
                          <span className={isPopular ? 'text-[#E2EEFA]' : 'text-[#162238]'}>
                            <strong className={isPopular ? 'text-white' : 'text-[#0B1221]'}>
                              Audience:{' '}
                            </strong>
                            {topic.audience}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => toggleAgenda(topic.id)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#009FE3] text-white'
                                : isPopular
                                ? 'bg-white/10 text-white hover:bg-[#EB008B]'
                                : 'bg-[#0B1221] text-white hover:bg-[#EB008B]'
                            }`}
                          >
                            {isSelected ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Added to Agenda</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span>Add to Agenda</span>
                              </>
                            )}
                          </button>

                          <Link
                            to={`/book-online?topic=${encodeURIComponent(topic.title)}`}
                            className={`inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider ${
                              isPopular
                                ? 'text-[#EB008B] hover:text-white'
                                : 'text-[#007BB5] hover:text-[#EB008B]'
                            }`}
                          >
                            <span>Book Now</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* FLOATING INTERACTIVE CUSTOM AGENDA BAR */}
      <AnimatePresence>
        {selectedTopics.length > 0 && (
          <motion.div
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            className="fixed bottom-5 inset-x-4 z-40 flex justify-center pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-3xl rounded-2xl bg-[#0B1221] text-white px-5 py-4 shadow-2xl border border-[#009FE3]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-full bg-[#EB008B] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                  {selectedTopics.length}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#009FE3]">
                    Custom Agenda · {activeFormat.label}
                  </div>
                  <div className="text-xs text-[#E2EEFA] truncate">
                    {selectedTopics.map((t) => t.title).join(' · ')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setAgendaIds([])}
                  className="text-xs font-bold text-[#E2EEFA] hover:text-white cursor-pointer"
                >
                  Clear
                </button>
                <Link to={bookingUrl} className="btn-pink text-xs py-2.5 px-5">
                  <span>Book Selected Agenda</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TopicsPage;
