import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Download, ArrowRight, HeartHandshake, Users, Check, Cpu, RotateCcw, Sparkles } from 'lucide-react';
import { FRAMEWORK_STEPS, SERVICES_INCLUDE, CERTIFICATIONS, NAICS_CODES } from '../data/siteData';
import { CapabilitiesModal } from '../components/CapabilitiesModal';
import AIUseCaseExplorer from '../components/AIUseCaseExplorer';

const VISION_SEGMENTS: { text: string; className?: string }[] = [
  { text: '“Transforming organizations to foster genuine inclusivity at all levels ' },
  {
    text: 'from the Bathroom to the Boardroom',
    className:
      'bg-gradient-to-r from-[#009FE3] via-[#5CD6FF] to-[#EB008B] bg-clip-text text-transparent font-extrabold italic',
  },
  { text: ', unlocking the potential of employees to ' },
  {
    text: 'drive innovation, enhance productivity',
    className: 'text-[#009FE3] font-bold underline decoration-[#009FE3]/50 underline-offset-4',
  },
  { text: ', and cultivate a profound sense of ' },
  {
    text: 'authenticity and belonging',
    className:
      'bg-gradient-to-r from-[#EB008B] to-[#FF6EC7] bg-clip-text text-transparent font-extrabold italic',
  },
  { text: '.”' },
];

const VISION_TOKENS = VISION_SEGMENTS.flatMap((seg) =>
  seg.text.split(/(\s+)/).filter(Boolean).map((word) => ({
    word,
    className: seg.className,
  }))
);

const VisionMissionShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.25 });
  const [runKey, setRunKey] = useState(0);

  return (
    <section
      ref={containerRef}
      className="py-18 lg:py-24 bg-gradient-to-b from-[#EDF6FD] via-[#F5F6F8] to-[#FCEEF6]/60 border-b border-slate-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Gradient Border Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="p-[2px] rounded-2xl bg-gradient-to-r from-[#009FE3] via-[#EB008B] to-[#009FE3] shadow-2xl"
        >
          <div className="relative rounded-[14px] bg-[#0B1221] text-white p-8 sm:p-14 overflow-hidden">
            {/* Soft Breathing Brand Ambient Glows */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.28, 0.18] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#009FE3] blur-3xl"
            />
            <motion.div
              animate={{ scale: [1.1, 1, 1.1], opacity: [0.18, 0.28, 0.18] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#EB008B] blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-center text-center">
              {/* Top Pill + Replay Control */}
              <div className="w-full flex items-center justify-between mb-8">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#009FE3]/20 to-[#EB008B]/20 border border-white/15 text-[11px] font-extrabold uppercase tracking-[0.22em] text-white">
                  <Sparkles className="w-3.5 h-3.5 text-[#EB008B]" />
                  <span>Vision &amp; Mission</span>
                </span>

                <button
                  type="button"
                  onClick={() => setRunKey((k) => k + 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-bold uppercase tracking-wider text-[#E2EEFA] transition-colors cursor-pointer"
                  aria-label="Replay reveal animation"
                >
                  <RotateCcw className="w-3 h-3 text-[#009FE3]" />
                  <span>Replay</span>
                </button>
              </div>

              {/* Word-by-Word Kinetic Blur-to-Sharp Editorial Reveal */}
              <blockquote
                key={runKey}
                className="font-serif-editorial text-2xl sm:text-3xl lg:text-[2.15rem] text-white leading-[1.42]"
              >
                {VISION_TOKENS.map((token, idx) =>
                  /^\s+$/.test(token.word) ? (
                    <span key={idx}>{token.word}</span>
                  ) : (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                      animate={
                        inView
                          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                          : { opacity: 0, y: 12, filter: 'blur(6px)' }
                      }
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.022,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`inline-block ${token.className ?? ''}`}
                    >
                      {token.word}
                    </motion.span>
                  )
                )}
              </blockquote>

              {/* Bottom Signature Pillar Bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.55, delay: 0.85 }}
                className="mt-10 pt-6 border-t border-white/15 w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-extrabold uppercase tracking-[0.22em]"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[#009FE3]">Educate</span>
                  <span className="text-white/30">·</span>
                  <span className="text-white">Engage</span>
                  <span className="text-white/30">·</span>
                  <span className="text-[#EB008B]">Empower</span>
                </div>
                <div className="text-[#E2EEFA] tracking-wider normal-case font-semibold">
                  — Celia Sandhya Daniels, Founder &amp; Principal
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const ServicesPage: React.FC = () => {
  const [capabilitiesModalOpen, setCapabilitiesModalOpen] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. EDITORIAL PAGE HEADER */}
      <section className="bg-white pt-14 pb-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-4">
                <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
                <span>Strategic Advisory &amp; AI Practice</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
                Our Practice &amp; Services
              </h1>
              <p className="text-[#162238] text-base sm:text-lg mt-4 leading-relaxed max-w-2xl">
                Transforming organizations to be truly inclusive from the Bathroom to the Boardroom — uniting Strategic AI Planning, Health Equity Consultation, and Enterprise DEIB.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCapabilitiesModalOpen(true)}
              className="btn-pink shrink-0 cursor-pointer"
            >
              <span>Capabilities Statement</span>
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. VISION & MISSION — Extreme Typewriter + Highlighted Gradient Showcase */}
      <VisionMissionShowcase />

      {/* 3. THREE-PART METHODOLOGY: EDUCATE · ENGAGE · EMPOWER */}
      <section className="bg-gradient-to-b from-[#F5F6F8] via-[#F9FAFC] to-[#EDF6FD]/80 py-20 lg:py-26 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#E6F6FD] text-[#007BB5] text-[11px] font-extrabold uppercase tracking-[0.2em] mb-4">
                Structured Methodology
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-tight">
                Educate.{' '}
                <span className="text-[#009FE3]">Engage.</span>{' '}
                <span className="text-[#EB008B]">Empower.</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#162238] leading-relaxed">
                Interactive phased consulting architecture moving teams from foundational awareness to measurable structural equity.
              </p>
            </div>

            {/* Live Phase Progress Indicator */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-mono font-extrabold text-[#0B1221]">
                0{activeStep + 1} / 03
              </span>
              <div className="w-28 h-2 rounded-full bg-[#0B1221]/10 overflow-hidden">
                <motion.div
                  animate={{ width: `${((activeStep + 1) / 3) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                  className="h-full bg-gradient-to-r from-[#009FE3] to-[#EB008B]"
                />
              </div>
            </div>
          </div>

          {/* Interactive 3-Phase Selector Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
            {FRAMEWORK_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              const isPink = idx % 2 === 0;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`relative p-6 sm:p-7 rounded-2xl text-left transition-all border cursor-pointer overflow-hidden ${
                    isActive
                      ? 'bg-[#0B1221] text-white border-[#0B1221] shadow-xl -translate-y-0.5'
                      : 'bg-white text-[#0B1221] border-[#0B1221]/12 hover:border-[#009FE3] hover:shadow-md'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="services-phase-bar"
                      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                      className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#009FE3] to-[#EB008B]"
                    />
                  )}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-[11px] font-mono font-extrabold tracking-wider px-3 py-1 rounded-full ${
                        isActive
                          ? isPink
                            ? 'bg-[#EB008B] text-white'
                            : 'bg-[#009FE3] text-white'
                          : isPink
                          ? 'bg-[#FDF2F8] text-[#EB008B]'
                          : 'bg-[#E6F6FD] text-[#007BB5]'
                      }`}
                    >
                      Phase {step.stepNumber}
                    </span>
                    <span
                      className={`text-xs font-extrabold uppercase tracking-[0.2em] ${
                        isActive
                          ? isPink
                            ? 'text-[#EB008B]'
                            : 'text-[#009FE3]'
                          : 'text-[#162238]'
                      }`}
                    >
                      {step.stepName}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold leading-snug">{step.title}</h3>
                </button>
              );
            })}
          </div>

          {/* Animated Active Step Detail Stage */}
          <div className="relative rounded-2xl bg-white border border-[#0B1221]/12 shadow-xl p-8 sm:p-11 overflow-hidden">
            {/* Subtle Oversized Phase Watermark */}
            <AnimatePresence mode="wait">
              <motion.span
                key={`wm-${activeStep}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 0.04, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="pointer-events-none select-none absolute -right-4 -top-8 text-[11rem] font-extrabold text-[#0B1221] leading-none"
              >
                {FRAMEWORK_STEPS[activeStep].stepNumber}
              </motion.span>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={FRAMEWORK_STEPS[activeStep].stepNumber}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-7 mb-7 border-b border-[#0B1221]/10">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#FDF2F8] text-[#EB008B] text-[11px] font-extrabold uppercase tracking-[0.18em] mb-2">
                      Phase {FRAMEWORK_STEPS[activeStep].stepNumber} · {FRAMEWORK_STEPS[activeStep].stepName}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1221]">
                      {FRAMEWORK_STEPS[activeStep].title}
                    </h3>
                  </div>
                  <Link
                    to={FRAMEWORK_STEPS[activeStep].link}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#009FE3] to-[#EB008B] hover:opacity-95 text-white text-xs font-extrabold uppercase tracking-wider px-6 py-3.5 shadow-md transition-opacity shrink-0"
                  >
                    <span>{FRAMEWORK_STEPS[activeStep].ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
                  {FRAMEWORK_STEPS[activeStep].bullets.map((b, i) => {
                    const isBlue = i % 2 === 0;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28, delay: i * 0.06 }}
                        className={`p-6 rounded-xl border transition-all hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between gap-4 ${
                          isBlue
                            ? 'bg-gradient-to-br from-white to-[#E6F6FD]/80 border-[#009FE3]/30'
                            : 'bg-gradient-to-br from-white to-[#FDF2F8]/80 border-[#EB008B]/25'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`w-8 h-8 rounded-lg text-white flex items-center justify-center shrink-0 ${
                              isBlue ? 'bg-[#009FE3]' : 'bg-[#EB008B]'
                            }`}
                          >
                            <Check className="w-4 h-4" />
                          </span>
                          <span
                            className={`text-xs font-mono font-extrabold ${
                              isBlue ? 'text-[#007BB5]' : 'text-[#EB008B]'
                            }`}
                          >
                            0{i + 1}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[#0B1221] leading-relaxed flex-1">
                          {b}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. STRATEGIC AI PLANNING & EXECUTION */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B]">
                <Cpu className="w-4 h-4" />
                <span>Humanizing Business</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
                Strategic AI Planning &amp; Execution
              </h2>
              <p className="text-base text-[#162238] leading-relaxed">
                Looking to develop your business in the age of AI? Rebekon helps executive leadership align AI/ML deployment with diverse teams—mitigating algorithmic bias, minimizing hallucinations, and ensuring human dignity remains central to business value.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/book-online?service=ai" className="btn-pink">
                  <span>Book AI Strategy Briefing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/topics" className="btn-outline-ink">
                  <span>View AI/ML Workshops</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="editorial-card overflow-hidden">
                <img
                  src="/images/real/corporate_training.jpeg"
                  alt="Strategic AI Planning and Execution"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        <AIUseCaseExplorer />
      </section>

      {/* 5. HEALTHCARE & WORKPLACE DELIVERABLES (Pixel-Aligned Buttons) */}
      <section className="bg-gradient-to-b from-[#EDF6FD]/60 to-[#F5F6F8] py-18 lg:py-24 border-b border-[#0B1221]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="rounded-2xl bg-gradient-to-br from-white to-[#E6F6FD]/85 border border-[#009FE3]/30 shadow-md hover:shadow-xl transition-all p-8 sm:p-10 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#009FE3] text-white flex items-center justify-center shadow-sm shrink-0">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E6F6FD] text-[#007BB5] text-[10px] font-extrabold uppercase tracking-[0.18em]">
                    Healthcare Equity
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1221] mt-1">
                    Health Equity &amp; Clinical Trials
                  </h3>
                </div>
              </div>
              <ul className="space-y-3.5">
                {SERVICES_INCLUDE.healthcare.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#162238] leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-[#009FE3]/15 text-[#007BB5] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-6 border-t border-[#009FE3]/20">
              <Link to="/healthcare" className="btn-blue rounded-full px-6 shadow-md">
                <span>Explore Healthcare Practice</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-white to-[#FDF2F8]/85 border border-[#EB008B]/25 shadow-md hover:shadow-xl transition-all p-8 sm:p-10 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#EB008B] text-white flex items-center justify-center shadow-sm shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FDF2F8] text-[#EB008B] text-[10px] font-extrabold uppercase tracking-[0.18em]">
                    Workplace DEIB
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1221] mt-1">
                    From the Bathroom to the Boardroom
                  </h3>
                </div>
              </div>
              <ul className="space-y-3.5">
                {SERVICES_INCLUDE.workplace.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#162238] leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-[#EB008B]/15 text-[#EB008B] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-6 border-t border-[#EB008B]/20">
              <Link to="/deib" className="btn-pink rounded-full px-6 shadow-md">
                <span>Explore DEIB Practice</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROCUREMENT CREDENTIALS & NAICS */}
      <section className="bg-[#F5F6F8] py-18 lg:py-22">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="rounded-2xl bg-[#0B1221] text-white p-8 sm:p-10 shadow-xl flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#EB008B]/20 border border-[#EB008B]/40 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#EB008B] mb-5">
                Supplier Diversity &amp; Certifications
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CERTIFICATIONS.map((c, idx) => (
                  <div
                    key={c.name}
                    className={`p-4 rounded-xl border ${
                      idx % 2 === 0
                        ? 'bg-[#009FE3]/10 border-[#009FE3]/30'
                        : 'bg-[#EB008B]/10 border-[#EB008B]/30'
                    }`}
                  >
                    <div className="text-sm font-extrabold text-white">{c.name}</div>
                    <div
                      className={`text-xs font-mono font-bold mt-1.5 ${
                        idx % 2 === 0 ? 'text-[#009FE3]' : 'text-[#EB008B]'
                      }`}
                    >
                      {c.code}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#0B1221]/12 p-8 sm:p-10 shadow-md flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#E6F6FD] text-[#007BB5] text-[10px] font-extrabold uppercase tracking-[0.2em] mb-5">
                Federal &amp; State NAICS Codes
              </span>
              <div className="space-y-3">
                {NAICS_CODES.map((n, idx) => (
                  <div
                    key={n.code}
                    className={`flex items-center gap-3.5 p-3.5 rounded-xl border text-sm ${
                      idx % 2 === 0
                        ? 'bg-[#E6F6FD]/60 border-[#009FE3]/25'
                        : 'bg-[#FDF2F8]/60 border-[#EB008B]/20'
                    }`}
                  >
                    <span
                      className={`font-mono font-extrabold text-xs px-3 py-1 rounded-lg text-white shrink-0 ${
                        idx % 2 === 0 ? 'bg-[#009FE3]' : 'bg-[#EB008B]'
                      }`}
                    >
                      {n.code}
                    </span>
                    <span className="text-[#0B1221] font-bold">{n.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CapabilitiesModal isOpen={capabilitiesModalOpen} onClose={() => setCapabilitiesModalOpen(false)} />
    </div>
  );
};

export default ServicesPage;
