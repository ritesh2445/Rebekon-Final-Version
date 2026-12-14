import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  Award,
  Check,
  ShieldCheck,
  Landmark,
  Sparkles,
  Globe,
  Users,
} from 'lucide-react';
import { SITE_CONFIG, ACHIEVEMENTS, Achievement } from '../data/siteData';

type AchievementFilter = 'all' | 'award' | 'board';

const getAchievementCategory = (item: Achievement): 'award' | 'board' => {
  const text = `${item.badge ?? ''} ${item.title}`.toLowerCase();
  if (
    text.includes('council') ||
    text.includes('board') ||
    text.includes('policy') ||
    text.includes('advisor') ||
    text.includes('leadership') ||
    text.includes('ambassador') ||
    text.includes('ethics') ||
    text.includes('empowerment')
  ) {
    return 'board';
  }
  return 'award';
};

const getAchievementIcon = (item: Achievement) => {
  const badge = (item.badge ?? '').toLowerCase();
  if (badge.includes('congress') || badge.includes('policy') || badge.includes('civic')) {
    return Landmark;
  }
  if (badge.includes('council') || badge.includes('board') || badge.includes('ethics')) {
    return ShieldCheck;
  }
  if (badge.includes('global') || badge.includes('international')) {
    return Globe;
  }
  if (badge.includes('community') || badge.includes('empowerment') || badge.includes('social')) {
    return Users;
  }
  if (badge.includes('voice') || badge.includes('visionary') || badge.includes('biopharma')) {
    return Sparkles;
  }
  return Award;
};

export const AboutPage: React.FC = () => {
  const [filter, setFilter] = useState<AchievementFilter>('all');

  const counts = useMemo(() => {
    const boardCount = ACHIEVEMENTS.filter((a) => getAchievementCategory(a) === 'board').length;
    return {
      all: ACHIEVEMENTS.length,
      award: ACHIEVEMENTS.length - boardCount,
      board: boardCount,
    };
  }, []);

  const visibleAchievements = useMemo(() => {
    if (filter === 'all') return ACHIEVEMENTS;
    return ACHIEVEMENTS.filter((item) => getAchievementCategory(item) === filter);
  }, [filter]);
  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. EDITORIAL BIO SECTION */}
      <section className="bg-white pt-14 pb-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
              <div className="w-full max-w-sm bg-white">
                <img
                  src="/images/real/celia_about.jpg"
                  alt="Celia Sandhya Daniels — Founder & Principal"
                  className="w-full h-auto object-contain portrait-paper-blend"
                />
              </div>
              <div className="mt-3 flex items-center justify-between w-full max-w-sm pt-3 border-t border-slate-200">
                <div>
                  <div className="font-bold text-[#0B1221] text-base">{SITE_CONFIG.founder}</div>
                  <div className="text-xs text-[#007BB5] font-semibold">{SITE_CONFIG.pronouns}</div>
                </div>
                <span className="px-2.5 py-1 rounded bg-[#FDF2F8] text-[#EB008B] text-[11px] font-bold uppercase tracking-wider">
                  Founder &amp; CEO
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5]">
                <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
                <span>Executive Profile &amp; Leadership</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
                {SITE_CONFIG.founder}{' '}
                <span className="text-xl sm:text-2xl text-[#162238] font-normal">
                  {SITE_CONFIG.pronouns}
                </span>
              </h1>
              <p className="text-xs sm:text-sm font-bold text-[#EB008B] uppercase tracking-wider">
                Entrepreneur · Keynote Speaker · Health Equity Strategist · DEI Champion
              </p>

              <div className="space-y-4 text-base text-[#162238] leading-relaxed">
                <p>
                  Celia Sandhya Daniels is an entrepreneur, motivational speaker, DEI champion, blogger, composer, musician, photographer, hiker, and filmmaker residing in Southern California with her family. She is an Asian Indian who identifies as gender non-binary, trans femme.
                </p>
                <p>
                  Growing up as a lonely closeted trans child in Southern India and spending 25–30+ years in senior leadership across Fortune 100 healthcare, life sciences, and technology companies, she brings lived intersectional authenticity to corporate boardrooms.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link to="/book-online" className="btn-pink">
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-ink"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 2024 CONGRESSIONAL HONORS & CORPORATE PEDIGREE */}
      <section className="bg-[#F8FAFC] py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Congressional Award Card */}
          <div className="editorial-card p-8 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5">
                <div className="rounded-lg overflow-hidden border border-slate-200">
                  <img
                    src="/images/real/award_congressional.png"
                    alt="2024 Diversity Spotlight Award presented by US Congress"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="md:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#FDF2F8] text-[#EB008B] text-xs font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" />
                  Congressional Honors
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1221]">
                  2024 Diversity Spotlight Award
                </h2>
                <p className="text-base text-[#162238] leading-relaxed">
                  Presented to Celia Sandhya Daniels by a Member of the United States Congress alongside Diversity Collective in recognition of exemplary dedication uplifting the LGBTQ+ and transgender community.
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B1221]">
                  <Check className="w-4 h-4 text-[#EB008B]" />
                  <span>Recognized by US Congress, Endpoints News &amp; LinkedIn Top Voices</span>
                </div>
              </div>
            </div>
          </div>

          {/* Corporate Track Record */}
          <div className="editorial-card p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5]">
                  Corporate &amp; Academic Background
                </div>
                <h2 className="text-3xl font-extrabold text-[#0B1221]">
                  25–30+ Years Fortune 100 Consulting &amp; Computer Science
                </h2>
                <p className="text-base text-[#162238] leading-relaxed">
                  Celia holds Bachelor’s and Master’s degrees in Computer Science and has spearheaded media, healthcare, and life sciences engagements for Fortune 100 leaders including <strong>Amgen, Genentech, UnitedHealth, BlueCross, and Americhoice</strong>.
                </p>
                <p className="text-base text-[#162238] leading-relaxed">
                  As a senior regional executive at <strong>IQVIA, Capgemini, Cognizant, and Dun &amp; Bradstreet</strong>, she led global cross-functional teams delivering enterprise IT strategies while building bridges across Legal, ERGs, DEI Councils, HR, IT, and C-Suite leadership.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-lg overflow-hidden border border-slate-200">
                  <img
                    src="/images/real/celia_studio.jpg"
                    alt="Celia Sandhya Daniels"
                    className="w-full aspect-[4/4.5] object-cover object-top"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ACHIEVEMENTS & APPOINTMENTS (Vibrant Color-Wash Editorial Showcase) */}
      <section
        id="achievements"
        className="relative overflow-hidden bg-gradient-to-br from-[#EDF6FD] via-[#FAF8FC] to-[#FCEEF6] py-20 lg:py-28 border-b border-[#0B1221]/10"
      >
        {/* Ambient Brand Color Washes */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full bg-[#009FE3]/16 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-[440px] h-[440px] rounded-full bg-[#EB008B]/16 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header & Interactive Metrics */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#009FE3]/30 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#007BB5] shadow-xs">
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#EB008B] to-[#009FE3]" />
                <span>Honors &amp; Governance</span>
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
                Achievements &amp;{' '}
                <span className="text-[#009FE3]">Advisory</span>{' '}
                <span className="text-[#EB008B]">Boards</span>
              </h2>

              <p className="text-sm sm:text-base text-[#162238] leading-relaxed">
                National congressional and industry honors paired with executive governance roles across healthcare equity, public policy, and economic empowerment.
              </p>
            </div>

            {/* Compact Dual-Color Summary Tiles */}
            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="px-4 py-3.5 rounded-2xl bg-white/95 border border-[#0B1221]/10 shadow-xs text-center">
                <div className="text-2xl font-extrabold text-[#0B1221] tabular-nums">{counts.all}</div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#162238] mt-0.5">
                  Distinctions
                </div>
              </div>
              <div className="px-4 py-3.5 rounded-2xl bg-[#FDF2F8]/95 border border-[#EB008B]/25 shadow-xs text-center">
                <div className="text-2xl font-extrabold text-[#EB008B] tabular-nums">{counts.award}</div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0B1221] mt-0.5">
                  Honors
                </div>
              </div>
              <div className="px-4 py-3.5 rounded-2xl bg-[#E6F6FD]/95 border border-[#009FE3]/30 shadow-xs text-center">
                <div className="text-2xl font-extrabold text-[#007BB5] tabular-nums">{counts.board}</div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0B1221] mt-0.5">
                  Boards
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {(
              [
                { id: 'all', label: `All Distinctions (${counts.all})` },
                { id: 'award', label: `Honors & Awards (${counts.award})` },
                { id: 'board', label: `Advisory Boards & Governance (${counts.board})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-4 py-2.5 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                    active
                      ? 'text-white shadow-md shadow-[#EB008B]/15'
                      : 'bg-white/90 text-[#0B1221] border border-[#0B1221]/12 hover:border-[#009FE3]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="about-achievements-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#009FE3] to-[#EB008B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Luminous Interactive Cards Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {visibleAchievements.map((item, idx) => {
                const category = getAchievementCategory(item);
                const isPink = category === 'award';
                const Icon = getAchievementIcon(item);

                return (
                  <motion.article
                    key={item.title}
                    layout
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, delay: Math.min(idx * 0.025, 0.2) }}
                    className={`group relative rounded-2xl bg-white/95 backdrop-blur-xs border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between p-6 ${
                      isPink
                        ? 'border-[#EB008B]/20 hover:border-[#EB008B]/55'
                        : 'border-[#009FE3]/25 hover:border-[#009FE3]/60'
                    }`}
                  >
                    {/* Crisp Top Brand Accent Strip */}
                    <div
                      className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${
                        isPink
                          ? 'from-[#EB008B] via-[#FF3DAA] to-[#009FE3]'
                          : 'from-[#009FE3] via-[#38BDF8] to-[#EB008B]'
                      }`}
                    />

                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                              isPink
                                ? 'bg-[#FDF2F8] text-[#EB008B] border border-[#EB008B]/20'
                                : 'bg-[#E6F6FD] text-[#007BB5] border border-[#009FE3]/25'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>

                          {item.badge && (
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border ${
                                isPink
                                  ? 'bg-[#FDF2F8] text-[#C70074] border-[#EB008B]/20'
                                  : 'bg-[#E6F6FD] text-[#007BB5] border-[#009FE3]/25'
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>

                        {item.year && (
                          <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#0B1221] text-white font-mono text-[11px] font-bold">
                            {item.year}
                          </span>
                        )}
                      </div>

                      <p className="text-sm sm:text-[15px] font-bold text-[#0B1221] leading-relaxed">
                        {item.title}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-[#0B1221]/8 flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider">
                      <span className={isPink ? 'text-[#C70074]' : 'text-[#007BB5]'}>
                        {isPink ? 'Recognition & Honor' : 'Board & Governance'}
                      </span>
                      <span className="font-mono text-[#0B1221]/60 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
