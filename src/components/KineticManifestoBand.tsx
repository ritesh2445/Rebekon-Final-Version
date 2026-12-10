import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { FRAMEWORK_STEPS } from '../data/siteData';

const MARQUEE_TOPICS = [
  'Strategic AI Planning & Governance',
  '4Ps of Healthcare Equity',
  'From the Bathroom to the Boardroom',
  'Diversity in Clinical Trials & RWD',
  'TGI Workplace Transition Guidelines',
  'AI/ML Bias & Hallucination Mitigation',
];

export const KineticManifestoBand: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStep = FRAMEWORK_STEPS[activeIdx] ?? FRAMEWORK_STEPS[0];

  return (
    <section className="bg-[#0B1221] text-white border-b border-slate-800 overflow-hidden">
      {/* Top Kinetic Ticker Ribbon */}
      <div className="border-b border-white/10 py-3.5 bg-[#070D19] overflow-hidden">
        <div className="flex items-center gap-10 animate-marquee w-max">
          {[...MARQUEE_TOPICS, ...MARQUEE_TOPICS].map((label, i) => (
            <div key={i} className="flex items-center gap-10 shrink-0">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E2EEFA]">
                {label}
              </span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  i % 2 === 0 ? 'bg-[#EB008B]' : 'bg-[#009FE3]'
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 3-Chapter Methodology Stage */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 5 Cols: Chapter Selector */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#009FE3] mb-2">
                Rebekon Methodology
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Three Phases of Lasting{' '}
                <span className="font-serif-editorial italic text-[#EB008B]">
                  Transformation
                </span>
              </h2>
            </div>

            <div className="space-y-2.5">
              {FRAMEWORK_STEPS.map((step, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`relative w-full text-left px-5 py-4 rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-4 border ${
                      isActive
                        ? 'border-[#EB008B]/60 text-white'
                        : 'border-white/10 text-[#E2EEFA] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="manifesto-active-pill"
                        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-white/[0.07] border border-[#EB008B]/50 pointer-events-none"
                      />
                    )}
                    <div className="relative z-10 flex items-center gap-4">
                      <span
                        className={`text-xs font-mono font-bold ${
                          isActive ? 'text-[#EB008B]' : 'text-[#009FE3]'
                        }`}
                      >
                        {step.stepNumber}
                      </span>
                      <div>
                        <div className="text-sm font-extrabold uppercase tracking-[0.16em]">
                          {step.stepName}
                        </div>
                        <div className="text-xs text-[#E2EEFA] mt-0.5">{step.title}</div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`relative z-10 w-4 h-4 transition-transform ${
                        isActive ? 'text-[#EB008B] translate-x-0.5' : 'text-[#E2EEFA]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 7 Cols: Animated Chapter Content */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-2xl bg-[#111B30] border border-white/10 p-8 sm:p-10 min-h-[340px] flex flex-col justify-between overflow-hidden">
              {/* Oversized Architectural Chapter Watermark */}
              <AnimatePresence mode="wait">
                <motion.span
                  key={`num-${activeStep.stepNumber}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 0.06, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="pointer-events-none select-none absolute -right-4 -top-8 text-[11rem] font-extrabold leading-none text-white"
                >
                  {activeStep.stepNumber}
                </motion.span>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.stepNumber}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded bg-[#EB008B] text-white text-[11px] font-bold uppercase tracking-widest">
                      Phase {activeStep.stepNumber} · {activeStep.stepName}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    {activeStep.title}
                  </h3>

                  <div className="space-y-3.5">
                    {activeStep.bullets.map((bullet, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-[#E2EEFA] leading-relaxed">
                        <span className="w-5 h-5 rounded-full bg-[#009FE3]/20 text-[#009FE3] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <Link to={activeStep.link} className="btn-pink">
                      <span>{activeStep.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KineticManifestoBand;
