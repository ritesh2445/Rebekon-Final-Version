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
  Headphones,
  Clock,
  Calendar,
  X,
  ExternalLink,
  ArrowUp,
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
import ReadinessCheck from '../components/ReadinessCheck';

export function HomePage() {
  const [selectedVideo, setSelectedVideo] = useState<MediaItem | null>(null);
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [capModalOpen, setCapModalOpen] = useState(false);
  const [caseIdx, setCaseIdx] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState('sec-hero');

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 650);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!readingPost) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReadingPost(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [readingPost]);

  useEffect(() => {
    const ids = [
      'sec-hero',
      'sec-leadership',
      'sec-pillars',
      'sec-ai',
      'sec-readiness',
      'sec-cases',
      'sec-media',
      'sec-insights',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const featuredCase = CASE_STUDIES[caseIdx];
  const heroVideo = MEDIA_ITEMS[0];
  const spotlightMedia = MEDIA_ITEMS[activeMediaIdx] ?? MEDIA_ITEMS[0];
  const leadPost = BLOG_POSTS[0];
  const secondaryPosts = BLOG_POSTS.slice(1, 4);

  const handlePrevCase = () => {
    setCaseIdx((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);
  };

  const handleNextCase = () => {
    setCaseIdx((prev) => (prev + 1) % CASE_STUDIES.length);
  };

  return (
    <div className="bg-[#EEF2F6] text-[#0B1221]">
      {/* =====================================================================
          1. HERO SECTION — Soft Matte Studio Canvas + Seamless Portrait
         ===================================================================== */}
      <section id="sec-hero" className="relative overflow-hidden bg-[#F1F4F8] min-h-[calc(100vh-4.5rem)] flex items-center py-12 lg:py-16 border-b border-slate-200 scroll-mt-20">
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left 7 Columns: Editorial Typography & Direct Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#007BB5] mb-5">
                <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
                <span>Rebekon Consulting LLC · Strategic Advisory</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-extrabold tracking-tight text-[#0B1221] leading-[1.04]">
                Educate. Engage.{' '}
                <span className="text-[#EB008B]">Empower.</span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
                US-based management, healthcare equity, and strategic AI consultancy—transforming complex institutions{' '}
                <span className="font-serif-editorial italic text-[#0B1221] font-medium">
                  from the Bathroom to the Boardroom.
                </span>
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link to="/book-online" className="btn-pink group">
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <Link to="/services" className="btn-outline-ink">
                  <span>Explore Practice Areas</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setSelectedVideo(heroVideo)}
                  className="inline-flex items-center gap-2.5 px-3 py-2.5 text-sm font-semibold text-[#0B1221] hover:text-[#EB008B] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-slate-300 bg-slate-50 text-[#EB008B]">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </span>
                  <span>Watch Keynote Reel</span>
                </button>
              </div>

              {/* 4-Column Typographic Stat Ledger */}
              <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {ESTABLISHED_STATS.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="space-y-1"
                  >
                    <div
                      className={`text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums ${
                        idx % 2 === 0 ? 'text-[#0B1221]' : 'text-[#007BB5]'
                      }`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      {stat.label}
                    </div>
                    <div className="text-xs text-slate-500 leading-snug">
                      {stat.subtext}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right 5 Columns: Seamless White-Paper Portrait Blend */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex flex-col items-center lg:items-end"
            >
              <div className="relative w-full max-w-[490px]">
                <img
                  src="/images/real/celia_about.jpg"
                  alt="Celia Sandhya Daniels, Founder and Principal Consultant at Rebekon Consulting"
                  className="w-full h-auto object-contain portrait-paper-blend select-none"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="mt-3 text-center lg:text-right max-w-[490px] w-full">
                <p className="text-sm font-bold text-[#0B1221]">
                  {SITE_CONFIG.founder} <span className="font-normal text-slate-500">{SITE_CONFIG.pronouns}</span>
                </p>
                <p className="text-xs text-slate-500">
                  Founder &amp; Principal Consultant · Rebekon Consulting LLC
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. EDITORIAL BIO & LEADERSHIP SPLIT
         ===================================================================== */}
      <section id="sec-leadership" className="bg-[#E7ECF2] py-20 lg:py-28 border-b border-slate-300/70 scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Portrait + Animated Handwritten Signature */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative bg-white p-3.5 rounded-xl border border-slate-200 shadow-lg max-w-md mx-auto lg:mx-0">
                <div className="h-1.5 w-full rounded-t bg-gradient-to-r from-[#009FE3] to-[#EB008B] mb-3" />
                <img
                  src="/images/real/celia_studio.jpg"
                  alt="Celia Sandhya Daniels executive portrait"
                  className="w-full aspect-[4/5] object-cover object-top rounded-lg"
                  loading="lazy"
                />
                <div className="px-3 pt-4 pb-2 flex items-center justify-between border-t border-slate-100 mt-3">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#007BB5]">
                      Principal Advisor
                    </div>
                    <div className="text-sm font-extrabold text-[#0B1221]">
                      Celia Sandhya Daniels
                    </div>
                  </div>
                  {/* Handwritten Signature SVG */}
                  <svg
                    viewBox="0 0 220 56"
                    className="w-36 h-10 text-[#0B1221]"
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
            </motion.div>

            {/* Right Authentic Firm & Founder Profile */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B]">
                <span className="h-2 w-2 rounded-full bg-[#009FE3]" />
                <span>Leadership &amp; Practice Philosophy</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#0B1221] leading-[1.12]">
                Transforming organizations through{' '}
                <span className="font-serif-editorial italic text-[#007BB5] font-semibold">
                  evidence-based strategy
                </span>
                , policy, and inclusive leadership.
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                With over two decades spanning biomedical research, pharmaceutical development, executive strategy, and health equity policy, Celia Sandhya Daniels founded Rebekon Consulting LLC in Ventura, California to bridge the gap between boardroom mandates and frontline human reality.
              </p>

              {/* High-Contrast Recognition Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-4 rounded-lg bg-[#0B1221] text-white">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#EB008B]">
                    2024 Congressional Honor
                  </div>
                  <div className="text-xs font-bold mt-1 leading-snug">
                    Diversity Spotlight Award (US Congress)
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-[#0B1221] text-white">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#009FE3]">
                    Endpoints News
                  </div>
                  <div className="text-xs font-bold mt-1 leading-snug">
                    Top 20 LGBTQ+ Biopharma Leaders
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-[#0B1221] text-white">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#EB008B]">
                    LinkedIn Top Voices
                  </div>
                  <div className="text-xs font-bold mt-1 leading-snug">
                    Top 10 LGBTQ+ Voices (US &amp; Canada)
                  </div>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link to="/about" className="btn-blue">
                  <span>Read Firm Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setCapModalOpen(true)}
                  className="btn-outline-ink"
                >
                  <FileText className="w-4 h-4 text-[#EB008B]" />
                  <span>Capabilities Statement</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CORE SERVICE OFFERINGS — Asymmetric Photographic Editorial Grid
         ===================================================================== */}
      <section id="sec-pillars" className="bg-[#F1F4F8] py-20 lg:py-28 border-b border-slate-200 scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-3">
                Practice Areas
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1221]">
                Core Consulting &amp; Advisory Pillars
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600">
                Integrated advisory designed for executive leadership, healthcare systems, and emerging AI ecosystems.
              </p>
            </div>

            <Link to="/services" className="btn-outline-ink shrink-0">
              <span>View All Practice Areas</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Lead Photographic Feature Card (Pillar 1: Strategic AI Planning) */}
            {SERVICE_PILLARS[0] && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6 flex"
              >
                <Link
                  to={SERVICE_PILLARS[0].link}
                  className="group relative w-full min-h-[420px] lg:min-h-[520px] rounded-xl overflow-hidden bg-[#0B1221] flex flex-col justify-end shadow-lg"
                >
                  <img
                    src={SERVICE_PILLARS[0].imageUrl}
                    alt={SERVICE_PILLARS[0].title}
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 opacity-85"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221] via-[#0B1221]/65 to-transparent" />
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-[#EB008B]" />

                  <div className="relative z-10 p-8 sm:p-10 space-y-3">
                    <span className="inline-block px-3 py-1 rounded bg-[#EB008B] text-white text-[11px] font-bold uppercase tracking-wider">
                      {SERVICE_PILLARS[0].badge}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-[#009FE3] transition-colors">
                      {SERVICE_PILLARS[0].title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                      {SERVICE_PILLARS[0].description}
                    </p>
                    <div className="pt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#EB008B]">
                      <span>Explore AI Planning</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* Right 6 Cols: 3 Stacked Photographic Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 gap-5">
              {SERVICE_PILLARS.slice(1).map((pillar, idx) => {
                const isBlue = idx % 2 === 0;
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={pillar.link}
                      className="group relative rounded-xl overflow-hidden bg-[#0B1221] grid grid-cols-1 sm:grid-cols-12 min-h-[160px] shadow-md hover:shadow-xl transition-shadow"
                    >
                      <div className="sm:col-span-5 relative overflow-hidden min-h-[150px]">
                        <img
                          src={pillar.imageUrl}
                          alt={pillar.title}
                          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="sm:col-span-7 p-6 flex flex-col justify-between bg-[#0B1221] text-white border-l border-white/10">
                        <div>
                          <div
                            className={`text-[10px] font-bold uppercase tracking-[0.16em] mb-1.5 ${
                              isBlue ? 'text-[#009FE3]' : 'text-[#EB008B]'
                            }`}
                          >
                            {pillar.badge}
                          </div>
                          <h3 className="text-lg font-extrabold text-white group-hover:text-[#009FE3] transition-colors leading-snug">
                            {pillar.title}
                          </h3>
                          <p className="mt-2 text-xs text-slate-300 leading-relaxed line-clamp-2">
                            {pillar.description}
                          </p>
                        </div>
                        <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/90 group-hover:text-[#EB008B]">
                          <span>{pillar.ctaText}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. INTERACTIVE ADVISORY & AI SCOPE CONFIGURATOR
         ===================================================================== */}
      <div id="sec-ai" className="scroll-mt-20">
        <AIUseCaseExplorer />
      </div>

      {/* =====================================================================
          4B. 30-SECOND ORGANIZATIONAL AI & EQUITY READINESS PULSE
         ===================================================================== */}
      <div id="sec-readiness" className="scroll-mt-20">
        <ReadinessCheck />
      </div>

      {/* =====================================================================
          5. PROVEN IMPACT — Executive Case Dossier Carousel + Client Marquee
         ===================================================================== */}
      <section id="sec-cases" className="bg-[#F1F4F8] py-20 lg:py-24 border-b border-slate-200 scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B] mb-3">
                Client Outcomes · Case Dossiers
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
                Proven Impact Across Industries
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrevCase}
                aria-label="Previous case study"
                className="w-10 h-10 rounded-md border border-slate-300 bg-white text-[#0B1221] hover:border-[#0B1221] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold tabular-nums text-slate-500 px-2">
                {String(caseIdx + 1).padStart(2, '0')} / {String(CASE_STUDIES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handleNextCase}
                aria-label="Next case study"
                className="w-10 h-10 rounded-md border border-slate-300 bg-white text-[#0B1221] hover:border-[#0B1221] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Numbered Dossier Index Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-6">
            {CASE_STUDIES.map((cs, idx) => {
              const isActive = idx === caseIdx;
              return (
                <button
                  key={cs.id}
                  type="button"
                  onClick={() => setCaseIdx(idx)}
                  className={`p-2.5 rounded-md border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0B1221] text-white border-[#0B1221]'
                      : 'bg-[#F8FAFC] text-slate-600 border-slate-200 hover:border-[#009FE3]'
                  }`}
                >
                  <div
                    className={`text-[10px] font-mono font-bold ${
                      isActive ? 'text-[#EB008B]' : 'text-[#007BB5]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] font-semibold truncate mt-0.5">
                    {cs.category}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Case Dossier Stage */}
          <div className="rounded-xl bg-[#0B1221] text-white overflow-hidden shadow-2xl border border-slate-800">
            <AnimatePresence mode="wait">
              <motion.div
                key={featuredCase.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 bg-slate-900 relative min-h-[280px] lg:min-h-[430px] overflow-hidden">
                  <img
                    src={featuredCase.imageUrl}
                    alt={featuredCase.title}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221] via-transparent to-transparent opacity-70" />
                  <div className="absolute top-5 left-5 flex items-center gap-2">
                    <span className="px-3 py-1 rounded bg-[#EB008B] text-white text-[11px] font-bold uppercase tracking-wider shadow">
                      Dossier {String(caseIdx + 1).padStart(2, '0')}
                    </span>
                    <span className="px-3 py-1 rounded bg-[#0B1221]/85 text-[#009FE3] text-[11px] font-bold uppercase tracking-wider">
                      {featuredCase.category}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-[#009FE3] mb-2">
                      {featuredCase.clientType}
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                      {featuredCase.title}
                    </h3>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-white/10">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                          The Challenge
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {featuredCase.challenge}
                        </p>
                      </div>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#EB008B] mb-1.5">
                          Verified Outcome
                        </div>
                        <p className="text-sm text-white font-medium leading-relaxed">
                          {featuredCase.outcomeSummary}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 flex-1">
                      {featuredCase.metrics.map((m, idx) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-lg bg-white/5 border border-white/10"
                        >
                          <div
                            className={`text-lg sm:text-xl font-extrabold tabular-nums ${
                              idx % 2 === 0 ? 'text-[#009FE3]' : 'text-[#EB008B]'
                            }`}
                          >
                            {m.value}
                          </div>
                          <div className="text-[11px] text-slate-300 mt-0.5">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <Link
                      to="/case-studies"
                      className="btn-pink shrink-0"
                    >
                      <span>All 8 Case Studies</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Full-Color Client Organizations Marquee */}
          <div className="mt-16 pt-12 border-t border-slate-200">
            <div className="text-center text-xs font-bold uppercase tracking-[0.16em] text-slate-500 mb-8">
              Trusted by Leading Healthcare Systems &amp; Fortune 100 Enterprises
            </div>

            <div className="relative overflow-hidden">
              <div className="flex items-center gap-12 animate-marquee w-max">
                {[...CLIENT_PARTNERS, ...CLIENT_PARTNERS].map((partner, idx) => (
                  <div
                    key={`${partner.name}-${idx}`}
                    className="flex items-center justify-center h-12 px-2 shrink-0"
                  >
                    {partner.logoUrl ? (
                      <img
                        src={partner.logoUrl}
                        alt={partner.name}
                        className="h-8 sm:h-9 w-auto object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <span className="text-sm font-bold text-[#0B1221] whitespace-nowrap">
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
          6. PODCASTS, KEYNOTES & BROADCAST STUDIO STAGE
         ===================================================================== */}
      <section id="sec-media" className="bg-[#E7ECF2] py-20 lg:py-24 border-b border-slate-300/70 scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-3">
                <Headphones className="w-3.5 h-3.5 text-[#EB008B]" />
                <span>Podcasts, Keynotes &amp; Broadcasts</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
                Media &amp; Executive Conversations
              </h2>
            </div>

            <Link to="/media" className="btn-outline-ink">
              <span>Explore All Media &amp; Press</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 7 Cols: Active Broadcast Spotlight */}
            <div className="lg:col-span-7 rounded-lg bg-[#0B1221] text-white overflow-hidden flex flex-col justify-between">
              <div
                onClick={() => setSelectedVideo(spotlightMedia)}
                className="relative aspect-video w-full overflow-hidden bg-black cursor-pointer group"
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
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-[#EB008B] text-white text-[11px] font-bold uppercase tracking-wider">
                    {spotlightMedia.type}
                  </span>
                  {spotlightMedia.duration && (
                    <span className="px-2.5 py-1 rounded bg-[#0B1221]/85 text-white text-[11px] font-mono tabular-nums">
                      {spotlightMedia.duration}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-7 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#009FE3]">
                    {spotlightMedia.source}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                    {spotlightMedia.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {spotlightMedia.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedVideo(spotlightMedia)}
                  className="btn-pink shrink-0 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Play Episode</span>
                </button>
              </div>
            </div>

            {/* Right 5 Cols: Interactive Episode Tracklist Queue */}
            <div className="lg:col-span-5 editorial-card p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0B1221]">
                    Episode Queue
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Select to preview
                  </span>
                </div>

                <div className="space-y-2.5">
                  {MEDIA_ITEMS.slice(0, 4).map((item, idx) => {
                    const isActive = idx === activeMediaIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveMediaIdx(idx)}
                        className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer flex items-center gap-3.5 ${
                          isActive
                            ? 'bg-[#0B1221] text-white border-[#0B1221] shadow-md'
                            : 'bg-[#F8FAFC] text-[#0B1221] border-slate-200 hover:border-[#009FE3]'
                        }`}
                      >
                        <div className="relative w-20 h-14 rounded overflow-hidden shrink-0 bg-slate-900">
                          <img
                            src={item.thumbnailUrl}
                            alt={item.title}
                            className="w-full h-full object-cover opacity-90"
                            loading="lazy"
                          />
                          {isActive && (
                            <div className="absolute inset-0 bg-[#0B1221]/50 flex items-center justify-center gap-0.5">
                              <motion.span
                                animate={{ height: ['6px', '14px', '6px'] }}
                                transition={{ duration: 0.8, repeat: Infinity }}
                                className="w-1 bg-[#EB008B] rounded-full"
                              />
                              <motion.span
                                animate={{ height: ['12px', '5px', '12px'] }}
                                transition={{ duration: 0.7, repeat: Infinity }}
                                className="w-1 bg-[#009FE3] rounded-full"
                              />
                              <motion.span
                                animate={{ height: ['7px', '15px', '7px'] }}
                                transition={{ duration: 0.9, repeat: Infinity }}
                                className="w-1 bg-white rounded-full"
                              />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider mb-1">
                            <span className={isActive ? 'text-[#009FE3]' : 'text-[#EB008B]'}>
                              {item.type} · {item.source}
                            </span>
                            {item.duration && (
                              <span className={`tabular-nums ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                                {item.duration}
                              </span>
                            )}
                          </div>
                          <div className="text-sm font-bold leading-snug line-clamp-2">
                            {item.title}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-500">
                <span>Available on:</span>
                <div className="flex flex-wrap items-center gap-2 text-[#0B1221]">
                  <span className="px-2 py-0.5 rounded bg-slate-100">Apple Podcasts</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100">Spotify</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100">YouTube</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. EXECUTIVE INSIGHTS & PUBLICATIONS (Broadsheet Lead + Index)
         ===================================================================== */}
      <section id="sec-insights" className="bg-[#F1F4F8] py-20 lg:py-24 scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B] mb-3">
                Thought Leadership · Rebekon.com
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
                Executive Insights &amp; Essays
              </h2>
            </div>

            <Link to="/blogs" className="btn-outline-ink">
              <span>View All Publications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 6 Cols: High-Contrast Magazine Lead Essay */}
            {leadPost && (
              <article className="lg:col-span-6 rounded-xl bg-[#0B1221] text-white p-8 sm:p-10 border-t-4 border-t-[#EB008B] flex flex-col justify-between shadow-lg">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-5">
                    <span className="px-2.5 py-1 rounded bg-[#EB008B] text-white">
                      Lead Essay · {leadPost.category}
                    </span>
                    <span className="text-slate-300 flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#009FE3]" />
                      {leadPost.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-white leading-snug mb-5">
                    {leadPost.title}
                  </h3>

                  <p className="text-base text-slate-300 leading-relaxed mb-8">
                    {leadPost.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#009FE3]" />
                    {leadPost.date}
                  </span>

                  <button
                    type="button"
                    onClick={() => setReadingPost(leadPost)}
                    className="btn-pink cursor-pointer"
                  >
                    <span>Read Lead Essay</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            )}

            {/* Right 6 Cols: Tactile Numbered Editorial Dispatch Cards */}
            <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
              {secondaryPosts.map((post, idx) => {
                const isBlue = idx % 2 === 0;
                return (
                  <article
                    key={post.id}
                    onClick={() => setReadingPost(post)}
                    className={`bg-[#F8FAFC] rounded-xl border border-slate-200 p-6 group cursor-pointer flex items-start gap-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all border-l-4 ${
                      isBlue ? 'border-l-[#009FE3]' : 'border-l-[#EB008B]'
                    }`}
                  >
                    <span className="text-2xl font-extrabold font-mono text-slate-300 group-hover:text-[#EB008B] transition-colors pt-0.5">
                      0{idx + 2}
                    </span>
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-wider">
                        <span className={isBlue ? 'text-[#007BB5]' : 'text-[#EB008B]'}>
                          {post.category}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="text-slate-500">{post.date}</span>
                        <span className="text-slate-300">·</span>
                        <span className="text-slate-500">{post.readTime}</span>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#0B1221] group-hover:text-[#EB008B] transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#EB008B] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. CLOSING FULL-BLEED EXECUTIVE SPEAKER BANNER
         ===================================================================== */}
      <section className="relative bg-[#0B1221] text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-24">
          <div className="relative rounded-2xl overflow-hidden bg-[#0F172A] border border-white/10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#009FE3]">
                <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
                <span>Partner With Rebekon Consulting LLC</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                Ready to transform your institution{' '}
                <span className="font-serif-editorial italic text-[#EB008B]">
                  from the Bathroom to the Boardroom?
                </span>
              </h2>

              <p className="text-base text-slate-300 leading-relaxed max-w-xl">
                Book a confidential executive briefing, keynote engagement, or Strategic AI &amp; Health Equity consultation directly with Celia Sandhya Daniels.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link to="/book-online" className="btn-pink">
                  <span>Schedule Executive Briefing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setCapModalOpen(true)}
                  className="px-6 py-3 rounded-md border border-white/25 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Capabilities Statement
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-72 sm:h-96 lg:h-full min-h-[340px]">
              <img
                src="/images/real/celia_official_speaker.jpg"
                alt="Celia Sandhya Daniels speaking on stage"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0F172A] via-[#0F172A]/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Desktop Quick-Jump Section Rail */}
      <nav
        aria-label="Page sections"
        className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
      >
        {[
          { id: 'sec-hero', label: 'Overview' },
          { id: 'sec-leadership', label: 'Leadership' },
          { id: 'sec-pillars', label: 'Practices' },
          { id: 'sec-ai', label: 'AI Scope' },
          { id: 'sec-readiness', label: 'Readiness' },
          { id: 'sec-cases', label: 'Case Dossiers' },
          { id: 'sec-media', label: 'Podcasts' },
          { id: 'sec-insights', label: 'Insights' },
        ].map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-2.5 cursor-pointer"
              aria-label={`Jump to ${item.label}`}
            >
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#0B1221] text-white transition-all ${
                  active ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  active
                    ? 'w-2.5 h-2.5 bg-[#EB008B]'
                    : 'w-2 h-2 bg-slate-300 group-hover:bg-[#009FE3]'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Back-to-Top Floating Pill */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0B1221] text-white text-xs font-bold shadow-lg border border-white/15 hover:bg-[#EB008B] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Top</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Modals */}
      <VideoModal item={selectedVideo} onClose={() => setSelectedVideo(null)} />
      <CapabilitiesModal isOpen={capModalOpen} onClose={() => setCapModalOpen(false)} />

      {/* Inline Article Reader Modal */}
      {readingPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1221]/80 backdrop-blur-sm"
          onClick={() => setReadingPost(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-white text-[#0B1221] rounded-lg shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#F8FAFC]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EB008B]">
                {readingPost.category} · {readingPost.date}
              </span>
              <button
                type="button"
                onClick={() => setReadingPost(null)}
                className="w-8 h-8 rounded text-slate-500 hover:text-[#0B1221] hover:bg-slate-200/70 flex items-center justify-center cursor-pointer"
                aria-label="Close article"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-10 overflow-y-auto space-y-5">
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#0B1221] leading-tight">
                {readingPost.title}
              </h2>
              <div className="text-xs text-slate-500">
                By <strong className="text-[#0B1221]">{SITE_CONFIG.founder}</strong> · {readingPost.readTime}
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed pt-2">
                {readingPost.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {readingPost.sourceUrl && (
                <div className="pt-4 border-t border-slate-200">
                  <a
                    href={readingPost.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#007BB5] hover:text-[#EB008B]"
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
