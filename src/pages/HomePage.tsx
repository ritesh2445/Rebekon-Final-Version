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
  const [activeMediaIdx, setActiveMediaIdx] = useState(1);
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [capModalOpen, setCapModalOpen] = useState(false);
  const [caseIdx, setCaseIdx] = useState(0);
  const [heroRevealed, setHeroRevealed] = useState(
    () => typeof document === 'undefined' || document.documentElement.dataset.curtainOpen !== 'true'
  );

  useEffect(() => {
    const onReveal = () => setHeroRevealed(true);
    window.addEventListener('rebekon:curtain-lifted', onReveal);
    const fallback = setTimeout(() => setHeroRevealed(true), 2800);
    return () => {
      window.removeEventListener('rebekon:curtain-lifted', onReveal);
      clearTimeout(fallback);
    };
  }, []);

  const activePillar = SERVICE_PILLARS[activePillarIdx] ?? SERVICE_PILLARS[0];
  const featuredCase = CASE_STUDIES[caseIdx] ?? CASE_STUDIES[0];
  const heroVideo = MEDIA_ITEMS[0];
  const spotlightMedia = MEDIA_ITEMS[activeMediaIdx] ?? MEDIA_ITEMS[0];

  useEffect(() => {
    const urls = [
      '/images/real/celia_studio.jpg',
      ...SERVICE_PILLARS.map((p) => p.imageUrl),
      ...CASE_STUDIES.slice(0, 4).map((c) => c.imageUrl),
      ...MEDIA_ITEMS.slice(0, 3).map((m) => m.thumbnailUrl),
    ];
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
  }, []);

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
          CHAPTER 1 — HERO (Vibrant Rebekon Color Wash + Animated Portrait Arrival)
         ===================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EDF6FD] via-[#F7F6FA] to-[#FCEEF6] min-h-[calc(100vh-76px)] flex items-center py-12 lg:py-16 border-b border-[#0B1221]/12">
        {/* Soft Watercolor-Style Brand Color Washes (Seamless Behind Blended Portrait) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={heroRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -top-24 right-[6%] w-[460px] h-[460px] rounded-full bg-[#009FE3]/18 blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={heroRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -bottom-24 right-[18%] w-[420px] h-[420px] rounded-full bg-[#EB008B]/16 blur-3xl"
        />
        <div className="pointer-events-none absolute top-1/3 -left-24 w-[320px] h-[320px] rounded-full bg-[#009FE3]/10 blur-3xl" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left 7 Columns */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={heroRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="relative inline-flex rounded-full mb-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[2px] rounded-full blur-[7px] opacity-85 neon-pill-aura"
                />
                <span className="relative inline-flex rounded-full p-[2px] neon-pill-rim">
                  <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xs text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#007BB5]">
                    Rebekon Consulting LLC · Strategic Advisory
                  </span>
                </span>
              </div>

              <h1 className="text-[2.5rem] sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight text-[#0B1221] leading-[1.04]">
                Educate.{' '}
                <span className="text-[#009FE3]">Engage.</span>{' '}
                <span className="text-[#EB008B]">Empower.</span>
              </h1>

              <p className="mt-5 text-lg sm:text-xl text-[#162238] leading-relaxed max-w-xl">
                Strategic AI, Health Equity, and DEIB advisory —{' '}
                <span className="font-serif-editorial italic text-[#0B1221] font-semibold">
                  from the Bathroom to the Boardroom.
                </span>
              </p>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/book-online"
                  className="group btn-pink"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <Link
                  to="/services"
                  className="btn-outline-ink"
                >
                  <span>Explore Practices</span>
                </Link>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedVideo(heroVideo)}
                  className="inline-flex items-center gap-2.5 px-3 py-2 rounded-full bg-white/75 backdrop-blur-md border border-[#EB008B]/25 text-sm font-bold text-[#0B1221] hover:text-[#EB008B] hover:border-[#EB008B]/60 shadow-xs transition-colors cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF2FA4] to-[#C70074] shadow-md shadow-[#EB008B]/35 flex items-center justify-center text-white">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </span>
                  <span>Keynote Reel</span>
                </motion.button>
              </div>

              {/* Punchy Apple-Glass 4-Column Stat Strip */}
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {ESTABLISHED_STATS.map((stat, idx) => {
                  const isBlue = idx % 2 === 0;
                  return (
                    <motion.div
                      key={stat.label}
                      whileHover={{ y: -4, scale: 1.02 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      className={`relative overflow-hidden p-4 rounded-2xl border backdrop-blur-xl shadow-sm hover:shadow-lg transition-shadow ${
                        isBlue
                          ? 'bg-gradient-to-br from-white/95 to-[#DEF4FF]/90 border-[#009FE3]/35'
                          : 'bg-gradient-to-br from-white/95 to-[#FFE3F2]/90 border-[#EB008B]/30'
                      }`}
                    >
                      <span
                        className={`absolute top-0 inset-x-0 h-1 ${
                          isBlue
                            ? 'bg-gradient-to-r from-[#1AB8FF] to-[#007BB5]'
                            : 'bg-gradient-to-r from-[#FF2FA4] to-[#C70074]'
                        }`}
                      />
                      <div
                        className={`text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums ${
                          isBlue ? 'text-[#007BB5]' : 'text-[#EB008B]'
                        }`}
                      >
                        <AnimatedStatValue value={stat.value} />
                      </div>
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B1221] mt-1">
                        {stat.label}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Right 5 Columns: Seamless Blended Portrait with Dramatic Arrival Motion */}
            <motion.div
              initial={{ opacity: 0, y: 44, scale: 0.92 }}
              animate={
                heroRevealed
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 44, scale: 0.92 }
              }
              transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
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
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={heroRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
                className="mt-3 text-center lg:text-right max-w-[460px] w-full"
              >
                <p className="text-sm font-extrabold text-[#0B1221]">
                  {SITE_CONFIG.founder} <span className="font-semibold text-[#EB008B]">{SITE_CONFIG.pronouns}</span>
                </p>
                <p className="text-xs font-semibold text-[#007BB5]">
                  Founder &amp; Principal Consultant · Ventura, California
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 2 — INTERACTIVE PRACTICE INDEX (Editorial Hover-Reveal Split)
         ===================================================================== */}
      <section className="bg-gradient-to-b from-[#F5F6F8] via-[#F9FAFC] to-[#EDF6FC]/60 py-24 lg:py-32 border-b border-[#0B1221]/12">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FDF2F8] text-[#EB008B] text-[11px] font-extrabold uppercase tracking-[0.2em] mb-4">
                01 / Practice Areas
              </span>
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
            {/* Left 5 Cols: Clean Photographic Stage with Dual Brand Bar */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative rounded-2xl aspect-[4/4.6] w-full overflow-hidden bg-[#0B1221] shadow-xl">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#009FE3] to-[#EB008B] z-10" />
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePillar.id}
                    src={activePillar.imageUrl}
                    alt={activePillar.title}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                    decoding="async"
                  />
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#0B1221] via-[#0B1221]/65 to-transparent text-white">
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#009FE3]">
                    {activePillar.badge}
                  </div>
                  <div className="text-lg font-extrabold mt-1">{activePillar.title}</div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Color-Accented Interactive Apple Spring Rows */}
            <div className="lg:col-span-7 space-y-3.5">
              {SERVICE_PILLARS.map((pillar, idx) => {
                const isActive = idx === activePillarIdx;
                const isPink = idx % 2 === 0;
                return (
                  <motion.div
                    key={pillar.id}
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    onMouseEnter={() => setActivePillarIdx(idx)}
                    onClick={() => setActivePillarIdx(idx)}
                    className={`rounded-2xl p-6 sm:p-7 cursor-pointer group transition-all border ${
                      isActive
                        ? isPink
                          ? 'bg-gradient-to-br from-white via-[#FFF4FA] to-[#FFE2F2] border-[#EB008B]/50 shadow-lg shadow-[#EB008B]/12'
                          : 'bg-gradient-to-br from-white via-[#F2FAFF] to-[#DCF3FF] border-[#009FE3]/55 shadow-lg shadow-[#009FE3]/12'
                        : 'bg-white/85 backdrop-blur-xs border-[#0B1221]/10 hover:bg-white hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex items-center gap-4">
                        <span
                          className={`w-8 h-8 rounded-lg text-xs font-mono font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? isPink
                                ? 'bg-[#EB008B] text-white'
                                : 'bg-[#009FE3] text-white'
                              : isPink
                              ? 'bg-[#FDF2F8] text-[#EB008B]'
                              : 'bg-[#E6F6FD] text-[#007BB5]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div>
                          <h3
                            className={`text-xl sm:text-2xl font-extrabold tracking-tight transition-colors ${
                              isActive
                                ? isPink
                                  ? 'text-[#EB008B]'
                                  : 'text-[#007BB5]'
                                : 'text-[#0B1221] group-hover:text-[#EB008B]'
                            }`}
                          >
                            {pillar.title}
                          </h3>
                        </div>
                      </div>
                      <Link
                        to={pillar.link}
                        aria-label={`Explore ${pillar.title}`}
                        className={`w-10 h-10 rounded-full shrink-0 border flex items-center justify-center transition-colors ${
                          isActive
                            ? isPink
                              ? 'border-[#EB008B] bg-[#EB008B] text-white'
                              : 'border-[#009FE3] bg-[#009FE3] text-white'
                            : 'border-[#0B1221]/15 text-[#0B1221] group-hover:border-[#EB008B] group-hover:text-[#EB008B]'
                        }`}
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
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pl-0 sm:pl-12 pt-3 pr-2 sm:pr-4 space-y-3">
                            <p className="text-sm text-[#162238] leading-relaxed line-clamp-2">
                              {pillar.description}
                            </p>
                            <Link
                              to={pillar.link}
                              className={`inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] ${
                                isPink ? 'text-[#EB008B]' : 'text-[#007BB5]'
                              }`}
                            >
                              <span>{pillar.ctaText}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 3 — PRINCIPAL & MONOGRAPH (Full-Bleed Executive Ink)
         ===================================================================== */}
      <section className="relative bg-[#0B1221] text-white py-24 lg:py-32 border-b border-white/10 overflow-hidden">
        {/* Subtle Brand Ambient Tints */}
        <div className="pointer-events-none absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-[#009FE3]/12 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#EB008B]/12 blur-3xl" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left 5 Cols: Studio Portrait + Dual Accent Bar + Signature */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl overflow-hidden bg-[#111B30] max-w-md mx-auto lg:mx-0 shadow-2xl border border-white/10">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#EB008B] to-[#009FE3]" />
                <img
                  src="/images/real/celia_studio.jpg"
                  alt="Celia Sandhya Daniels executive portrait"
                  className="w-full aspect-[4/4.8] object-cover object-top"
                  loading="eager"
                  decoding="async"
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
              <span className="inline-block px-3 py-1 rounded-full bg-[#009FE3]/15 border border-[#009FE3]/35 text-xs font-extrabold uppercase tracking-[0.2em] text-[#009FE3]">
                02 / Leadership &amp; Pedigree
              </span>

              <MaskedReveal>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[3rem] font-semibold text-white leading-[1.12]">
                  “Aligning business value with{' '}
                  <span className="italic text-[#EB008B]">human dignity.</span>”
                </h2>
              </MaskedReveal>

              <p className="text-base sm:text-lg text-[#E2EEFA] leading-relaxed max-w-xl">
                30+ years advising Fortune 100 leaders at Amgen, Genentech, UnitedHealth, IQVIA, and Capgemini. Founded Rebekon Consulting in Ventura, CA to bridge boardroom strategy with frontline inclusion.
              </p>

              {/* Color-Tinted Recognition Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                <div className="p-4 rounded-xl bg-[#EB008B]/12 border border-[#EB008B]/30">
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EB008B]">
                    2024 US Congress
                  </div>
                  <div className="text-sm font-bold text-white mt-1">
                    Diversity Spotlight Award
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#009FE3]/12 border border-[#009FE3]/30">
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#009FE3]">
                    Endpoints News
                  </div>
                  <div className="text-sm font-bold text-white mt-1">
                    Top 20 Biopharma Leaders
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#EB008B]/12 border border-[#EB008B]/30">
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EB008B]">
                    LinkedIn Top Voices
                  </div>
                  <div className="text-sm font-bold text-white mt-1">
                    Top 10 US &amp; Canada
                  </div>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-md bg-[#009FE3] hover:bg-[#007BB5] text-white text-sm font-bold px-7 py-3.5 transition-colors"
                >
                  <span>Read Full Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setCapModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-md border border-white/30 hover:border-[#EB008B] hover:bg-[#EB008B]/15 text-white text-sm font-bold px-7 py-3.5 transition-colors cursor-pointer"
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
          CHAPTER 4 — SELECTED CLIENT IMPACT (Color-Infused Showcase + Logos)
         ===================================================================== */}
      <section className="bg-gradient-to-b from-[#EDF6FC] via-[#F5F6F8] to-[#FDF2F8]/50 py-24 lg:py-32 border-b border-[#0B1221]/12">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#E6F6FD] text-[#007BB5] text-[11px] font-extrabold uppercase tracking-[0.2em] mb-4">
                03 / Selected Outcomes
              </span>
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
                className="w-11 h-11 rounded-full border border-[#0B1221]/20 bg-white hover:border-[#009FE3] hover:bg-[#009FE3] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer shadow-xs"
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
                className="w-11 h-11 rounded-full border border-[#0B1221]/20 bg-white hover:border-[#EB008B] hover:bg-[#EB008B] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={featuredCase.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="rounded-2xl bg-white border border-[#0B1221]/10 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
            >
              <div className="lg:col-span-5 overflow-hidden bg-[#0B1221] aspect-[4/3] lg:h-full">
                <img
                  src={featuredCase.imageUrl}
                  alt={featuredCase.title}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <div className="lg:col-span-7 p-8 sm:p-10 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.16em]">
                  <span className="px-3 py-1 rounded-full bg-[#EB008B] text-white">
                    {featuredCase.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#E6F6FD] text-[#007BB5]">
                    {featuredCase.clientType}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1221] leading-tight">
                  {featuredCase.title}
                </h3>

                <p className="text-base sm:text-lg text-[#162238] leading-relaxed max-w-xl">
                  {featuredCase.outcomeSummary}
                </p>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div className="grid grid-cols-3 gap-3 sm:gap-4 flex-1">
                    {featuredCase.metrics.map((m, idx) => (
                      <div
                        key={m.label}
                        className={`p-3.5 rounded-xl ${
                          idx % 2 === 0
                            ? 'bg-[#E6F6FD] border border-[#009FE3]/25'
                            : 'bg-[#FDF2F8] border border-[#EB008B]/25'
                        }`}
                      >
                        <div
                          className={`text-lg sm:text-xl font-extrabold tabular-nums ${
                            idx % 2 === 0 ? 'text-[#007BB5]' : 'text-[#EB008B]'
                          }`}
                        >
                          {m.value}
                        </div>
                        <div className="text-[11px] font-bold text-[#0B1221] mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/case-studies"
                    className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#EB008B] hover:text-[#007BB5] shrink-0 transition-colors"
                  >
                    <span>All 8 Cases</span>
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
          CHAPTER 6 — CONVERSATIONS & EDITORIAL JOURNAL (High-Contrast Studio)
         ===================================================================== */}
      <section className="bg-gradient-to-b from-[#F5F6F8] to-[#EDF5FB] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 7 Cols: Sophisticated Uncluttered Broadcast Showcase */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#E6F6FD] text-[#007BB5] text-[11px] font-extrabold uppercase tracking-[0.2em] mb-3">
                    05 / Broadcasts &amp; Keynotes
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
                    Media &amp; Podcasts
                  </h2>
                </div>
                <Link
                  to="/media"
                  className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0B1221] hover:text-[#EB008B] transition-colors"
                >
                  All Media →
                </Link>
              </div>

              {/* Clean Editorial Video Card (Zero Cramped Strip) */}
              <div className="rounded-2xl overflow-hidden bg-white border border-[#0B1221]/10 shadow-lg">
                {/* Clean 16:9 Stage */}
                <div
                  onClick={() => setSelectedVideo(spotlightMedia)}
                  className="relative aspect-video w-full overflow-hidden bg-[#0B1221] cursor-pointer group"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={spotlightMedia.id}
                      src={spotlightMedia.thumbnailUrl}
                      alt={spotlightMedia.title}
                      initial={{ opacity: 0.4, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1.02 }}
                      exit={{ opacity: 0.4 }}
                      transition={{ duration: 0.2 }}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-[#0B1221]/25 group-hover:bg-[#0B1221]/15 transition-colors flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full bg-white text-[#EB008B] shadow-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>

                {/* Spacious, Sophisticated Metadata + Minimal Switcher */}
                <div className="p-6 sm:p-8 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.16em]">
                      <span className="px-2.5 py-1 rounded-full bg-[#FDF2F8] text-[#EB008B]">
                        {spotlightMedia.type}
                      </span>
                      <span className="text-[#007BB5]">{spotlightMedia.source}</span>
                      {spotlightMedia.duration && (
                        <span className="font-mono text-[#162238]">{spotlightMedia.duration}</span>
                      )}
                    </div>

                    {/* Minimal Next / Prev Episode Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveMediaIdx((prev) => (prev - 1 + 3) % 3)
                        }
                        aria-label="Previous episode"
                        className="w-8 h-8 rounded-full border border-[#0B1221]/15 hover:border-[#009FE3] hover:bg-[#009FE3] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-mono font-extrabold text-[#0B1221] px-1 tabular-nums">
                        0{activeMediaIdx + 1} / 03
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveMediaIdx((prev) => (prev + 1) % 3)
                        }
                        aria-label="Next episode"
                        className="w-8 h-8 rounded-full border border-[#0B1221]/15 hover:border-[#EB008B] hover:bg-[#EB008B] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#0B1221] leading-snug">
                    {spotlightMedia.title}
                  </h3>

                  <div className="pt-4 border-t border-[#0B1221]/10 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedVideo(spotlightMedia)}
                      className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#EB008B] hover:text-[#007BB5] transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Watch Full Conversation</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setActiveMediaIdx(i)}
                          aria-label={`Select episode ${i + 1}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            activeMediaIdx === i
                              ? 'w-7 bg-gradient-to-r from-[#009FE3] to-[#EB008B]'
                              : 'w-2 bg-[#0B1221]/20 hover:bg-[#009FE3]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Curated Editorial Dispatches */}
            <div className="lg:col-span-5 space-y-6">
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
                  className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0B1221] hover:text-[#EB008B] transition-colors"
                >
                  All Articles →
                </Link>
              </div>

              <div className="space-y-3.5">
                {/* Featured Lead Article Card */}
                {BLOG_POSTS[0] && (
                  <article
                    onClick={() => setReadingPost(BLOG_POSTS[0])}
                    className="group cursor-pointer rounded-2xl bg-[#0B1221] text-white p-6 sm:p-7 shadow-lg hover:shadow-xl transition-all border border-[#0B1221]"
                  >
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="px-2.5 py-1 rounded-full bg-[#EB008B] text-white text-[10px] font-extrabold uppercase tracking-[0.16em]">
                        Featured · {BLOG_POSTS[0].category}
                      </span>
                      <span className="text-xs font-mono font-bold text-[#009FE3]">
                        {BLOG_POSTS[0].readTime}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-white group-hover:text-[#009FE3] transition-colors leading-snug">
                      {BLOG_POSTS[0].title}
                    </h3>
                    <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs font-extrabold uppercase tracking-[0.16em]">
                      <span className="text-[#E2EEFA]">Read Essay</span>
                      <ArrowUpRight className="w-4 h-4 text-[#EB008B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </article>
                )}

                {/* Tactile Remaining Dispatches */}
                {BLOG_POSTS.slice(1).map((post, idx) => (
                  <article
                    key={post.id}
                    onClick={() => setReadingPost(post)}
                    className="group cursor-pointer rounded-xl bg-white border border-[#0B1221]/10 hover:border-[#EB008B] p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.16em]">
                        <span className="font-mono text-[#EB008B]">0{idx + 2}</span>
                        <span className="text-[#007BB5]">{post.category}</span>
                        <span className="text-[#162238]">{post.readTime}</span>
                      </div>
                      <h3 className="font-serif-editorial text-base sm:text-lg font-bold text-[#0B1221] group-hover:text-[#EB008B] transition-colors leading-snug">
                        {post.title}
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-[#F5F6F8] group-hover:bg-[#EB008B] text-[#0B1221] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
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
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1221]/80 backdrop-blur-sm overscroll-contain"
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

            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="p-6 sm:p-10 overflow-y-auto overscroll-contain space-y-5"
            >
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
