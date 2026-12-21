import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Download, ArrowRight, HeartHandshake, Users, Check, Cpu, RotateCcw, Sparkles, ShieldCheck, Layers } from 'lucide-react';
import { FRAMEWORK_STEPS, SERVICES_INCLUDE, CERTIFICATIONS, NAICS_CODES } from '../data/siteData';
import { CapabilitiesModal } from '../components/CapabilitiesModal';
import AIUseCaseExplorer from '../components/AIUseCaseExplorer';
import { SpotlightCard, AppleReveal, MaskedReveal } from '../components/MotionPrimitives';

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
      className="relative overflow-hidden py-18 lg:py-24 bg-gradient-to-b from-[#DFF2FF] via-[#F7F4FC] to-[#FFE4F3]/75 border-b border-[#0B1221]/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Neon-Edge Apple Keynote Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 160, damping: 24 }}
          className="relative p-[2.5px] rounded-[2rem] neon-pill-rim shadow-[0_30px_70px_-18px_rgba(235,0,139,0.28),0_18px_44px_-16px_rgba(0,159,227,0.28)]"
        >
          <div className="relative rounded-[1.85rem] bg-gradient-to-br from-[#0B1428] via-[#101C36] to-[#1D0F2B] text-white p-8 sm:p-14 overflow-hidden">
            {/* Vibrant Breathing Brand Ambient Glows */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], x: [0, 18, 0], opacity: [0.28, 0.42, 0.28] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-[#009FE3] blur-3xl"
            />
            <motion.div
              animate={{ scale: [1.15, 0.96, 1.15], x: [0, -18, 0], opacity: [0.28, 0.44, 0.28] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -bottom-28 -right-24 w-96 h-96 rounded-full bg-[#EB008B] blur-3xl"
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
    <div className="bg-[#F5F7FB] text-[#0B1221]">
      {/* 1. APPLE-STYLE VIBRANT COLOR-WASH HERO HEADER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#D8F0FF] via-[#F8F5FF] to-[#FFE0F1] pt-16 pb-16 lg:pt-20 lg:pb-20 border-b border-[#0B1221]/10">
        {/* Floating Vibrant Ambient Orbs */}
        <motion.div
          animate={{ x: [0, 24, 0], y: [0, -16, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 right-[6%] w-[440px] h-[440px] rounded-full bg-[#009FE3]/26 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -22, 0], y: [0, 18, 0], scale: [1.06, 0.96, 1.06] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-28 left-[8%] w-[420px] h-[420px] rounded-full bg-[#EB008B]/24 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-5">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                className="relative inline-flex rounded-full"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[2px] rounded-full blur-[6px] opacity-80 neon-pill-aura"
                />
                <span className="relative inline-flex rounded-full p-[1.5px] neon-pill-rim">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#007BB5]">
                    <span className="h-2 w-2 rounded-full bg-[#EB008B] animate-pulse" />
                    <span>Strategic Advisory &amp; AI Practice</span>
                  </span>
                </span>
              </motion.div>

              <MaskedReveal>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1221] leading-[1.05]">
                  Our Practice &amp;{' '}
                  <span className="apple-vibrant-text">Services</span>
                </h1>
              </MaskedReveal>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="text-[#162238] text-base sm:text-lg leading-relaxed max-w-2xl"
              >
                Transforming organizations to be truly inclusive from the Bathroom to the Boardroom — uniting{' '}
                <strong className="text-[#007BB5]">Strategic AI Planning</strong>,{' '}
                <strong className="text-[#EB008B]">Health Equity Consultation</strong>, and Enterprise DEIB.
              </motion.p>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setCapabilitiesModalOpen(true)}
              className="btn-pink shrink-0 cursor-pointer"
            >
              <span>Capabilities Statement</span>
              <Download className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* 2. VISION & MISSION — Extreme Typewriter + Highlighted Gradient Showcase */}
      <VisionMissionShowcase />

      {/* 3. THREE-PART METHODOLOGY: EDUCATE · ENGAGE · EMPOWER */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EDF7FF] via-[#FAF7FC] to-[#FFEBF6]/80 py-20 lg:py-28 border-b border-[#0B1221]/10">
        <div className="pointer-events-none absolute top-16 -right-24 w-96 h-96 rounded-full bg-[#009FE3]/16 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 -left-24 w-96 h-96 rounded-full bg-[#EB008B]/14 blur-3xl" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full apple-glass text-[#007BB5] text-[11px] font-extrabold uppercase tracking-[0.2em] mb-4">
                <Layers className="w-3.5 h-3.5 text-[#EB008B]" />
                <span>Structured Methodology</span>
              </span>
              <MaskedReveal>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-tight">
                  Educate.{' '}
                  <span className="text-[#009FE3]">Engage.</span>{' '}
                  <span className="text-[#EB008B]">Empower.</span>
                </h2>
              </MaskedReveal>
              <p className="mt-3 text-sm sm:text-base text-[#162238] leading-relaxed">
                Interactive phased consulting architecture moving teams from foundational awareness to measurable structural equity.
              </p>
            </div>

            {/* Live Phase Progress Indicator */}
            <div className="inline-flex items-center gap-3.5 px-4 py-2.5 rounded-full apple-glass shrink-0">
              <span className="text-xs font-mono font-extrabold text-[#0B1221] tabular-nums">
                0{activeStep + 1} / 03
              </span>
              <div className="w-32 h-2.5 rounded-full bg-[#0B1221]/10 overflow-hidden p-0.5">
                <motion.div
                  animate={{ width: `${((activeStep + 1) / 3) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#009FE3] via-[#8B5CF6] to-[#EB008B]"
                />
              </div>
            </div>
          </div>

          {/* Interactive 3-Phase Apple Spring Selector Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
            {FRAMEWORK_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              const isPink = idx % 2 === 0;
              return (
                <motion.button
                  key={step.stepNumber}
                  type="button"
                  whileHover={{ y: -4, scale: 1.012 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  onClick={() => setActiveStep(idx)}
                  className={`relative p-6 sm:p-7 rounded-[1.5rem] text-left transition-shadow border cursor-pointer overflow-hidden ${
                    isActive
                      ? isPink
                        ? 'bg-gradient-to-br from-[#EB008B] via-[#D8007E] to-[#9B0063] text-white border-white/30 shadow-[0_22px_48px_-14px_rgba(235,0,139,0.55)]'
                        : 'bg-gradient-to-br from-[#00A8F0] via-[#009FE3] to-[#006DA8] text-white border-white/30 shadow-[0_22px_48px_-14px_rgba(0,159,227,0.55)]'
                      : 'apple-glass text-[#0B1221] hover:border-[#009FE3]/50 hover:shadow-xl'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="services-phase-bar"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute top-0 inset-x-0 h-1.5 bg-white/75"
                    />
                  )}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-[11px] font-mono font-extrabold tracking-wider px-3 py-1 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white backdrop-blur-xs border border-white/25'
                          : isPink
                          ? 'bg-[#FDF2F8] text-[#EB008B] border border-[#EB008B]/20'
                          : 'bg-[#E6F6FD] text-[#007BB5] border border-[#009FE3]/25'
                      }`}
                    >
                      Phase {step.stepNumber}
                    </span>
                    <span
                      className={`text-xs font-extrabold uppercase tracking-[0.2em] ${
                        isActive ? 'text-white/95' : isPink ? 'text-[#EB008B]' : 'text-[#007BB5]'
                      }`}
                    >
                      {step.stepName}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold leading-snug">{step.title}</h3>
                </motion.button>
              );
            })}
          </div>

          {/* Animated Active Step Detail Stage */}
          <div className="relative rounded-[1.75rem] apple-glass p-8 sm:p-11 overflow-hidden">
            {/* Subtle Oversized Phase Watermark */}
            <AnimatePresence mode="wait">
              <motion.span
                key={`wm-${activeStep}`}
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 0.06, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="pointer-events-none select-none absolute -right-4 -top-8 text-[11rem] font-extrabold apple-vibrant-text leading-none"
              >
                {FRAMEWORK_STEPS[activeStep].stepNumber}
              </motion.span>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={FRAMEWORK_STEPS[activeStep].stepNumber}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ type: 'spring', stiffness: 240, damping: 26 }}
                className="relative z-10"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-7 mb-7 border-b border-[#0B1221]/10">
                  <div>
                    <span className="inline-block px-3.5 py-1 rounded-full bg-gradient-to-r from-[#FDF2F8] to-[#E6F6FD] border border-[#EB008B]/20 text-[#EB008B] text-[11px] font-extrabold uppercase tracking-[0.18em] mb-2">
                      Phase {FRAMEWORK_STEPS[activeStep].stepNumber} · {FRAMEWORK_STEPS[activeStep].stepName}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1221]">
                      {FRAMEWORK_STEPS[activeStep].title}
                    </h3>
                  </div>
                  <Link
                    to={FRAMEWORK_STEPS[activeStep].link}
                    className="btn-pink shrink-0 text-xs uppercase tracking-wider"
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
                        initial={{ opacity: 0, y: 14, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 220, damping: 24, delay: i * 0.07 }}
                        className="h-full"
                      >
                        <SpotlightCard
                          accent={isBlue ? 'blue' : 'pink'}
                          className={`h-full p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl flex flex-col justify-between gap-4 ${
                            isBlue
                              ? 'bg-gradient-to-br from-white via-[#F3FBFF] to-[#DCF3FF] border-[#009FE3]/35'
                              : 'bg-gradient-to-br from-white via-[#FFF5FA] to-[#FFE0F1] border-[#EB008B]/30'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`w-9 h-9 rounded-xl text-white flex items-center justify-center shrink-0 shadow-md ${
                                isBlue
                                  ? 'bg-gradient-to-br from-[#1AB8FF] to-[#007BB5] shadow-[#009FE3]/35'
                                  : 'bg-gradient-to-br from-[#FF2FA4] to-[#C70074] shadow-[#EB008B]/35'
                              }`}
                            >
                              <Check className="w-4 h-4" />
                            </span>
                            <span
                              className={`text-xs font-mono font-extrabold px-2.5 py-0.5 rounded-full bg-white/85 ${
                                isBlue ? 'text-[#007BB5]' : 'text-[#EB008B]'
                              }`}
                            >
                              0{i + 1}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-[#0B1221] leading-relaxed flex-1">
                            {b}
                          </p>
                        </SpotlightCard>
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
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F2F9FF] to-[#FDF2F8]/65 py-18 lg:py-24 border-b border-[#0B1221]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <AppleReveal className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FDF2F8] border border-[#EB008B]/25 text-xs font-extrabold uppercase tracking-[0.16em] text-[#EB008B]">
                <Cpu className="w-4 h-4" />
                <span>Humanizing Business</span>
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
                Strategic AI{' '}
                <span className="apple-vibrant-text">Planning &amp; Execution</span>
              </h2>
              <p className="text-base sm:text-lg text-[#162238] leading-relaxed">
                Looking to develop your business in the age of AI? Rebekon helps executive leadership align AI/ML deployment with diverse teams—mitigating algorithmic bias, minimizing hallucinations, and ensuring human dignity remains central to business value.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link to="/book-online?service=ai" className="btn-pink">
                  <span>Book AI Strategy Briefing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/topics" className="btn-outline-ink">
                  <span>View AI/ML Workshops</span>
                </Link>
              </div>
            </AppleReveal>
            <AppleReveal delay={0.12} className="lg:col-span-5">
              <div className="relative p-[2px] rounded-[1.75rem] bg-gradient-to-br from-[#009FE3] via-[#8B5CF6] to-[#EB008B] shadow-[0_24px_56px_-18px_rgba(0,159,227,0.38)]">
                <div className="relative rounded-[1.6rem] overflow-hidden bg-white">
                  <img
                    src="/images/real/corporate_training.jpeg"
                    alt="Strategic AI Planning and Execution"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute bottom-3 left-3 right-3 px-4 py-2.5 rounded-xl bg-white/90 backdrop-blur-md border border-white/80 flex items-center justify-between shadow-lg">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B1221]">
                      AI Governance &amp; Equity
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#009FE3] to-[#EB008B] text-[10px] font-extrabold text-white">
                      Human-Centered
                    </span>
                  </div>
                </div>
              </div>
            </AppleReveal>
          </div>
        </div>

        <AIUseCaseExplorer />
      </section>

      {/* 5. HEALTHCARE & WORKPLACE DELIVERABLES (Vibrant Apple Bento Split) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#E2F4FF] via-[#F8F6FC] to-[#FFE4F3] py-20 lg:py-26 border-b border-[#0B1221]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <AppleReveal className="h-full">
            <SpotlightCard
              accent="blue"
              className="apple-bento-card bg-gradient-to-br from-white via-[#F5FBFF] to-[#DFF3FF] border-[#009FE3]/35 p-8 sm:p-10 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center gap-4 mb-7">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1AB8FF] to-[#007BB5] text-white flex items-center justify-center shadow-lg shadow-[#009FE3]/35 shrink-0">
                    <HeartHandshake className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="inline-block px-3 py-0.5 rounded-full bg-[#E6F6FD] border border-[#009FE3]/25 text-[#007BB5] text-[10px] font-extrabold uppercase tracking-[0.18em]">
                      Healthcare Equity
                    </span>
                    <h3 className="text-2xl sm:text-2xl font-extrabold text-[#0B1221] mt-1">
                      Health Equity &amp; Clinical Trials
                    </h3>
                  </div>
                </div>
                <ul className="space-y-3.5">
                  {SERVICES_INCLUDE.healthcare.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm font-medium text-[#162238] leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#1AB8FF] to-[#007BB5] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-[#009FE3]/20">
                <Link to="/healthcare" className="btn-blue">
                  <span>Explore Healthcare Practice</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </SpotlightCard>
          </AppleReveal>

          <AppleReveal delay={0.1} className="h-full">
            <SpotlightCard
              accent="pink"
              className="apple-bento-card bg-gradient-to-br from-white via-[#FFF6FB] to-[#FFE2F2] border-[#EB008B]/30 p-8 sm:p-10 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center gap-4 mb-7">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF2FA4] to-[#C70074] text-white flex items-center justify-center shadow-lg shadow-[#EB008B]/35 shrink-0">
                    <Users className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="inline-block px-3 py-0.5 rounded-full bg-[#FDF2F8] border border-[#EB008B]/25 text-[#EB008B] text-[10px] font-extrabold uppercase tracking-[0.18em]">
                      Workplace DEIB
                    </span>
                    <h3 className="text-2xl sm:text-2xl font-extrabold text-[#0B1221] mt-1">
                      From the Bathroom to the Boardroom
                    </h3>
                  </div>
                </div>
                <ul className="space-y-3.5">
                  {SERVICES_INCLUDE.workplace.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm font-medium text-[#162238] leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#FF2FA4] to-[#C70074] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-[#EB008B]/20">
                <Link to="/deib" className="btn-pink">
                  <span>Explore DEIB Practice</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </SpotlightCard>
          </AppleReveal>
        </div>
      </section>

      {/* 6. PROCUREMENT CREDENTIALS & NAICS (Bright Vibrant Apple Bento) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5F7FB] via-[#EDF7FF] to-[#FFEBF6]/60 py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <AppleReveal className="h-full">
            <div className="apple-bento-card bg-gradient-to-br from-white via-[#FFF7FB] to-[#FFE6F4] border-[#EB008B]/25 p-8 sm:p-10 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FDF2F8] border border-[#EB008B]/25 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#EB008B]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Supplier Diversity &amp; Certifications</span>
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {CERTIFICATIONS.map((c, idx) => (
                    <motion.div
                      key={c.name}
                      whileHover={{ y: -3, scale: 1.015 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className={`p-4 rounded-2xl border bg-white/92 shadow-xs ${
                        idx % 2 === 0
                          ? 'border-[#009FE3]/30 hover:border-[#009FE3]'
                          : 'border-[#EB008B]/25 hover:border-[#EB008B]'
                      }`}
                    >
                      <div className="text-sm font-extrabold text-[#0B1221]">{c.name}</div>
                      <div
                        className={`inline-block text-xs font-mono font-extrabold mt-2 px-2.5 py-0.5 rounded-full ${
                          idx % 2 === 0
                            ? 'bg-[#E6F6FD] text-[#007BB5]'
                            : 'bg-[#FDF2F8] text-[#C70074]'
                        }`}
                      >
                        {c.code}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </AppleReveal>

          <AppleReveal delay={0.1} className="h-full">
            <div className="apple-bento-card bg-gradient-to-br from-white via-[#F4FAFF] to-[#E2F4FF] border-[#009FE3]/30 p-8 sm:p-10 flex flex-col justify-between h-full">
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F6FD] border border-[#009FE3]/25 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#007BB5] mb-6">
                  <Sparkles className="w-3.5 h-3.5 text-[#EB008B]" />
                  <span>Federal &amp; State NAICS Codes</span>
                </span>
                <div className="space-y-3">
                  {NAICS_CODES.map((n, idx) => (
                    <motion.div
                      key={n.code}
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className={`flex items-center gap-3.5 p-4 rounded-2xl border bg-white/92 shadow-xs text-sm ${
                        idx % 2 === 0
                          ? 'border-[#009FE3]/30'
                          : 'border-[#EB008B]/25'
                      }`}
                    >
                      <span
                        className={`font-mono font-extrabold text-xs px-3 py-1 rounded-full text-white shrink-0 shadow-xs ${
                          idx % 2 === 0
                            ? 'bg-gradient-to-r from-[#1AB8FF] to-[#007BB5]'
                            : 'bg-gradient-to-r from-[#FF2FA4] to-[#C70074]'
                        }`}
                      >
                        {n.code}
                      </span>
                      <span className="text-[#0B1221] font-bold">{n.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </AppleReveal>
        </div>
      </section>

      <CapabilitiesModal isOpen={capabilitiesModalOpen} onClose={() => setCapabilitiesModalOpen(false)} />
    </div>
  );
};

export default ServicesPage;
