import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Play,
  ArrowUpRight,
  X,
  ExternalLink,
} from 'lucide-react';
import {
  ESTABLISHED_STATS,
  SERVICE_PILLARS,
  CASE_STUDIES,
  CLIENT_PARTNERS,
  MEDIA_ITEMS,
  BLOG_POSTS,
  SITE_CONFIG,
  MediaItem,
  BlogPost,
} from '../data/siteData';
import VideoModal from '../components/VideoModal';
import CapabilitiesModal from '../components/CapabilitiesModal';
import AIUseCaseExplorer from '../components/AIUseCaseExplorer';
import { MaskedReveal, AnimatedStatValue } from '../components/MotionPrimitives';

export function HomePage() {
  const [selectedVideo, setSelectedVideo] = useState<MediaItem | null>(null);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [capModalOpen, setCapModalOpen] = useState(false);
  const [caseIdx, setCaseIdx] = useState(0);

  const activePillar = SERVICE_PILLARS[activePillarIdx] ?? SERVICE_PILLARS[0];
  const featuredCase = CASE_STUDIES[caseIdx] ?? CASE_STUDIES[0];
  const heroVideo = MEDIA_ITEMS[0];
  const spotlightMedia = MEDIA_ITEMS[activeMediaIdx] ?? MEDIA_ITEMS[0];

  useEffect(() => {
    if (!readingPost) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReadingPost(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [readingPost]);

  const handlePrevCase = () => {
    setCaseIdx((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);
  };

  const handleNextCase = () => {
    setCaseIdx((prev) => (prev + 1) % CASE_STUDIES.length);
  };

  return (
    <div className="bg-[#F5F6F8] text-[#0B1221]">
      {/* =====================================================================
          CHAPTER 1 — HERO (Full-Viewport Alabaster Canvas + Seamless Portrait)
         ===================================================================== */}
      <section className="relative overflow-hidden bg-[#F5F6F8] min-h-[calc(100vh-76px)] flex items-center py-12 lg:py-16 border-b border-[#0B1221]/12">
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left 7 Columns */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#007BB5] mb-5">
                Rebekon Consulting LLC · Strategic Advisory
              </p>

              <h1 className="text-[2.5rem] sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight text-[#0B1221] leading-[1.04]">
                Educate. Engage.{' '}
                <span className="text-[#EB008B]">Empower.</span>
              </h1>

              <p className="mt-5 text-lg sm:text-xl text-[#162238] leading-relaxed max-w-xl">
                Strategic AI, Health Equity, and DEIB advisory —{' '}
                <span className="font-serif-editorial italic text-[#0B1221] font-semibold">
                  from the Bathroom to the Boardroom.
                </span>
              </p>

              {/* Actions */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/book-online"
                  className="group inline-flex items-center gap-2.5 bg-[#EB008B] hover:bg-[#C70074] text-white text-sm font-bold px-7 py-3.5 transition-colors"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 border border-[#0B1221] text-[#0B1221] hover:bg-[#0B1221] hover:text-white text-sm font-bold px-7 py-3.5 transition-colors"
                >
                  <span>Explore Practices</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setSelectedVideo(heroVideo)}
                  className="inline-flex items-center gap-2.5 px-2 py-2 text-sm font-bold text-[#0B1221] hover:text-[#EB008B] transition-colors cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-full border border-[#0B1221]/25 flex items-center justify-center text-[#EB008B]">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </span>
                  <span>Keynote Reel</span>
                </button>
              </div>

              {/* Clean 4-Column Typographic Stat Ledger */}
              <div className="mt-12 pt-7 border-t border-[#0B1221]/12 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {ESTABLISHED_STATS.map((stat, idx) => (
                  <div key={stat.label} className="space-y-1">
                    <div
                      className={`text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums ${
                        idx % 2 === 0 ? 'text-[#0B1221]' : 'text-[#007BB5]'
                      }`}
                    >
                      <AnimatedStatValue value={stat.value} />
                    </div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#0B1221]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right 5 Columns: Seamless Blended Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex flex-col items-center lg:items-end"
            >
              <div className="relative w-full max-w-[460px]">
                <img
                  src="/images/real/celia_about.jpg"
                  alt="Celia Sandhya Daniels, Founder and Principal Consultant at Rebekon Consulting"
                  className="w-full max-h-[520px] h-auto object-contain portrait-paper-blend select-none"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="mt-3 text-center lg:text-right max-w-[460px] w-full">
                <p className="text-sm font-extrabold text-[#0B1221]">
                  {SITE_CONFIG.founder} <span className="font-semibold text-[#007BB5]">{SITE_CONFIG.pronouns}</span>
                </p>
                <p className="text-xs font-medium text-[#162238]">
                  Founder &amp; Principal Consultant · Ventura, California
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 2 — INTERACTIVE PRACTICE INDEX (Editorial Hover-Reveal Split)
         ===================================================================== */}
      <section className="bg-[#F5F6F8] py-24 lg:py-32 border-b border-[#0B1221]/12">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#EB008B] mb-3">
                01 / Practice Areas
              </p>
              <MaskedReveal>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
                  Integrated Advisory for{' '}
                  <span className="font-serif-editorial italic font-semibold text-[#007BB5]">
                    Modern Institutions
                  </span>
                </h2>
              </MaskedReveal>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B1221] hover:text-[#EB008B] transition-colors shrink-0"
            >
              <span>All Practice Areas</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 5 Cols: Clean Frameless Photographic Stage */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#0B1221]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePillar.id}
                    src={activePillar.imageUrl}
                    alt={activePillar.title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover object-top"
                  />
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#0B1221] via-[#0B1221]/60 to-transparent text-white">
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#009FE3]">
                    {activePillar.badge}
                  </div>
                  <div className="text-lg font-extrabold mt-1">{activePillar.title}</div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Spacious Hairline Architectural Rows */}
            <div className="lg:col-span-7 divide-y divide-[#0B1221]/15 border-y border-[#0B1221]/15">
              {SERVICE_PILLARS.map((pillar, idx) => {
                const isActive = idx === activePillarIdx;
                return (
                  <div
                    key={pillar.id}
                    onMouseEnter={() => setActivePillarIdx(idx)}
                    onClick={() => setActivePillarIdx(idx)}
                    className="py-7 sm:py-8 cursor-pointer group transition-colors"
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`text-xs font-mono font-extrabold ${
                            isActive ? 'text-[#EB008B]' : 'text-[#007BB5]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div>
                          <h3
                            className={`text-xl sm:text-2xl lg:text-[1.7rem] font-extrabold tracking-tight transition-colors ${
                              isActive ? 'text-[#EB008B]' : 'text-[#0B1221] group-hover:text-[#EB008B]'
                            }`}
                          >
                            {pillar.title}
                          </h3>
                        </div>
                      </div>
                      <Link
                        to={pillar.link}
                        aria-label={`Explore ${pillar.title}`}
                        className="w-10 h-10 shrink-0 border border-[#0B1221]/20 group-hover:border-[#EB008B] group-hover:bg-[#EB008B] group-hover:text-white flex items-center justify-center transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pl-0 sm:pl-10 pt-3 pr-2 sm:pr-4 space-y-3">
                            <p className="text-sm text-[#162238] leading-relaxed line-clamp-2">
                              {pillar.description}
                            </p>
                            <Link
                              to={pillar.link}
                              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B1221] hover:text-[#EB008B]"
                            >
                              <span>{pillar.ctaText}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 3 — PRINCIPAL & MONOGRAPH (Full-Bleed Executive Ink)
         ===================================================================== */}
      <section className="bg-[#0B1221] text-white py-24 lg:py-32 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left 5 Cols: Frameless Studio Portrait + Handwritten Signature */}
            <div className="lg:col-span-5 space-y-5">
              <div className="overflow-hidden bg-[#111B30] max-w-md mx-auto lg:mx-0">
                <img
                  src="/images/real/celia_studio.jpg"
                  alt="Celia Sandhya Daniels executive portrait"
                  className="w-full aspect-[4/4.8] object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-between max-w-md mx-auto lg:mx-0 pt-2 border-t border-white/15">
                <div>
                  <div className="text-sm font-extrabold text-white">Celia Sandhya Daniels</div>
                  <div className="text-xs text-[#009FE3] font-semibold">Founder &amp; Principal</div>
                </div>
                <svg
                  viewBox="0 0 220 56"
                  className="w-32 h-9 text-white"
                  fill="none"
                  aria-label="Signature of Celia S. Daniels"
                >
                  <motion.path
                    d="M12 38 C 22 14, 42 12, 34 36 C 28 48, 48 44, 58 30 C 62 24, 66 38, 72 34 C 78 30, 82 22, 86 34 C 92 22, 98 42, 108 26 C 118 14, 122 44, 134 32 C 144 22, 152 38, 168 30 C 180 24, 194 34, 208 28"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0.3 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.4, ease: 'easeInOut' }}
                  />
                </svg>
              </div>
            </div>

            {/* Right 7 Cols: Editorial Monograph */}
            <div className="lg:col-span-7 space-y-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#009FE3]">
                02 / Leadership &amp; Pedigree
              </p>

              <MaskedReveal>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[3rem] font-semibold text-white leading-[1.12]">
                  “Aligning business value with human dignity.”
                </h2>
              </MaskedReveal>

              <p className="text-base sm:text-lg text-[#E2EEFA] leading-relaxed max-w-xl">
                30+ years advising Fortune 100 leaders at Amgen, Genentech, UnitedHealth, IQVIA, and Capgemini. Founded Rebekon Consulting in Ventura, CA to bridge boardroom strategy with frontline inclusion.
              </p>

              {/* Clean Typographic Recognition Ledger (Zero Box Clutter) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/15">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EB008B]">
                    2024 US Congress
                  </div>
                  <div className="text-sm font-bold text-white mt-1">
                    Diversity Spotlight Award
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#009FE3]">
                    Endpoints News
                  </div>
                  <div className="text-sm font-bold text-white mt-1">
                    Top 20 Biopharma Leaders
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EB008B]">
                    LinkedIn Top Voices
                  </div>
                  <div className="text-sm font-bold text-white mt-1">
                    Top 10 US &amp; Canada
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-[#009FE3] hover:bg-[#007BB5] text-white text-sm font-bold px-7 py-3.5 transition-colors"
                >
                  <span>Read Full Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setCapModalOpen(true)}
                  className="inline-flex items-center gap-2 border border-white/30 hover:border-[#EB008B] text-white text-sm font-bold px-7 py-3.5 transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#EB008B]" />
                  <span>Capabilities Statement</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 4 — SELECTED CLIENT IMPACT (Clean Editorial Showcase + Logos)
         ===================================================================== */}
      <section className="bg-[#F5F6F8] py-24 lg:py-32 border-b border-[#0B1221]/12">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#EB008B] mb-3">
                03 / Selected Outcomes
              </p>
              <MaskedReveal>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1221]">
                  Proven Enterprise Impact
                </h2>
              </MaskedReveal>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrevCase}
                aria-label="Previous case study"
                className="w-11 h-11 border border-[#0B1221]/25 hover:border-[#0B1221] hover:bg-[#0B1221] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono font-extrabold text-[#0B1221] px-2 tabular-nums">
                {String(caseIdx + 1).padStart(2, '0')} / {String(CASE_STUDIES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handleNextCase}
                aria-label="Next case study"
                className="w-11 h-11 border border-[#0B1221]/25 hover:border-[#0B1221] hover:bg-[#0B1221] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={featuredCase.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div className="lg:col-span-5 overflow-hidden bg-[#0B1221] aspect-[4/3]">
                <img
                  src={featuredCase.imageUrl}
                  alt={featuredCase.title}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em]">
                  <span className="text-[#EB008B]">{featuredCase.category}</span>
                  <span className="text-[#0B1221]/25">·</span>
                  <span className="text-[#007BB5]">{featuredCase.clientType}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1221] leading-tight">
                  {featuredCase.title}
                </h3>

                <p className="text-base sm:text-lg text-[#162238] leading-relaxed max-w-xl">
                  {featuredCase.outcomeSummary}
                </p>

                <div className="pt-6 border-t border-[#0B1221]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div className="grid grid-cols-3 gap-3 sm:gap-6">
                    {featuredCase.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-lg sm:text-2xl font-extrabold text-[#0B1221] tabular-nums">
                          {m.value}
                        </div>
                        <div className="text-xs font-semibold text-[#162238] mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/case-studies"
                    className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B1221] hover:text-[#EB008B] shrink-0"
                  >
                    <span>All 8 Case Studies</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Clean Full-Color Client Logo Marquee */}
          <div className="mt-20 pt-12 border-t border-[#0B1221]/12">
            <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#162238] mb-8">
              Trusted Across Life Sciences, Healthcare &amp; Fortune 100 Enterprises
            </div>
            <div className="relative overflow-hidden">
              <div className="flex items-center gap-14 animate-marquee w-max">
                {[...CLIENT_PARTNERS, ...CLIENT_PARTNERS].map((partner, idx) => (
                  <div
                    key={`${partner.name}-${idx}`}
                    className="flex items-center justify-center h-10 shrink-0"
                  >
                    {partner.logoUrl ? (
                      <img
                        src={partner.logoUrl}
                        alt={partner.name}
                        className="h-8 w-auto object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <span className="text-sm font-extrabold text-[#0B1221] whitespace-nowrap">
                        {partner.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 5 — INTERACTIVE ADVISORY & AI SCOPE PLANNER
         ===================================================================== */}
      <AIUseCaseExplorer />

      {/* =====================================================================
          CHAPTER 6 — CONVERSATIONS & EDITORIAL JOURNAL (Clean 2-Column Split)
         ===================================================================== */}
      <section className="bg-[#F5F6F8] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Left 6 Cols: Keynotes & Podcasts */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#007BB5] mb-2">
                    05 / Broadcasts &amp; Keynotes
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
                    Media &amp; Podcasts
                  </h2>
                </div>
                <Link
                  to="/media"
                  className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0B1221] hover:text-[#EB008B]"
                >
                  All Media →
                </Link>
              </div>

              {/* Active Video Frame */}
              <div
                onClick={() => setSelectedVideo(spotlightMedia)}
                className="relative aspect-video w-full overflow-hidden bg-[#0B1221] cursor-pointer group"
              >
                <img
                  src={spotlightMedia.thumbnailUrl}
                  alt={spotlightMedia.title}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#0B1221]/30 group-hover:bg-[#0B1221]/15 transition-colors flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-white text-[#EB008B] shadow-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                </div>
              </div>

              {/* Clean Hairline Episode Selector */}
              <div className="divide-y divide-[#0B1221]/12 border-y border-[#0B1221]/12">
                {MEDIA_ITEMS.slice(0, 3).map((item, idx) => {
                  const active = idx === activeMediaIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveMediaIdx(idx)}
                      className="w-full py-4 text-left flex items-center justify-between gap-4 group cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#007BB5]">
                          {item.type} · {item.source}
                        </div>
                        <div
                          className={`text-sm sm:text-base font-extrabold mt-0.5 truncate transition-colors ${
                            active ? 'text-[#EB008B]' : 'text-[#0B1221] group-hover:text-[#EB008B]'
                          }`}
                        >
                          {item.title}
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#162238] shrink-0">
                        {item.duration}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 6 Cols: Executive Insights & Essays */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#EB008B] mb-2">
                    06 / Publications
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
                    Executive Insights
                  </h2>
                </div>
                <Link
                  to="/blogs"
                  className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0B1221] hover:text-[#EB008B]"
                >
                  All Articles →
                </Link>
              </div>

              <div className="divide-y divide-[#0B1221]/15 border-y border-[#0B1221]/15">
                {BLOG_POSTS.map((post, idx) => (
                  <article
                    key={post.id}
                    onClick={() => setReadingPost(post)}
                    className="py-5 group cursor-pointer flex items-center justify-between gap-5"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.16em]">
                        <span className="font-mono text-[#EB008B]">0{idx + 1}</span>
                        <span className="text-[#007BB5]">{post.category}</span>
                        <span className="text-[#162238]">{post.readTime}</span>
                      </div>
                      <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[#0B1221] group-hover:text-[#EB008B] transition-colors leading-snug">
                        {post.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[#0B1221] group-hover:text-[#EB008B] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <VideoModal item={selectedVideo} onClose={() => setSelectedVideo(null)} />
      <CapabilitiesModal isOpen={capModalOpen} onClose={() => setCapModalOpen(false)} />

      {/* Clean Article Reader Modal */}
      {readingPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1221]/80 backdrop-blur-sm"
          onClick={() => setReadingPost(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#F5F6F8] text-[#0B1221] shadow-2xl border border-[#0B1221]/15 max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#0B1221]/12 bg-white">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#EB008B]">
                {readingPost.category} · {readingPost.date}
              </span>
              <button
                type="button"
                onClick={() => setReadingPost(null)}
                className="w-8 h-8 text-[#0B1221] hover:text-[#EB008B] flex items-center justify-center cursor-pointer"
                aria-label="Close article"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-10 overflow-y-auto space-y-5">
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#0B1221] leading-tight">
                {readingPost.title}
              </h2>
              <div className="text-xs font-bold text-[#162238]">
                By {SITE_CONFIG.founder} · {readingPost.readTime}
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#162238] leading-relaxed pt-2">
                {readingPost.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {readingPost.sourceUrl && (
                <div className="pt-4 border-t border-[#0B1221]/12">
                  <a
                    href={readingPost.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#007BB5] hover:text-[#EB008B]"
                  >
                    <span>View Original Publication on Rebekon.com</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomePage;
