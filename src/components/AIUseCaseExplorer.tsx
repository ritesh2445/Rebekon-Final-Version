import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Download, ArrowRight, Sparkles } from 'lucide-react';
import { WORKSHOP_TOPICS } from '../data/siteData';

type DomainId = 'ai' | 'healthcare' | 'deib';

const SECTORS = [
  { id: 'biopharma', label: 'BioPharma & Life Sciences', focusNote: 'Protocol Equity & Real World Data' },
  { id: 'healthcare', label: 'Healthcare Providers & Payors', focusNote: '4Ps Ecosystem & Affirming Care' },
  { id: 'enterprise', label: 'Fortune 100 / Enterprise IT', focusNote: 'People, Processes & IT Alignment' },
  { id: 'policy', label: 'Public Sector & Policy', focusNote: 'Statutory & TGI Compliance' }
];

const DOMAIN_MODES: {
  id: DomainId;
  label: string;
  pillar: string;
  summary: string;
  deliverables: string[];
  engagementTrack: string;
  bookingServiceId: string;
  recommendedTopicId: string;
}[] = [
  {
    id: 'ai',
    label: 'Strategic AI Planning & Execution',
    pillar: 'Humanizing Business',
    summary:
      'Helping organizations build for the future in the age of AI with diverse teams — regaining business value by focusing on human value while mitigating algorithmic bias and hallucinations.',
    deliverables: [
      'AI/ML Algorithmic Bias & Hallucination Review',
      'Intersectional Training Data Audit (SOGI, Race & Disability)',
      'Enterprise AI Governance with Diverse Teams',
      'Human-in-the-Loop Clinical & HR AI Guidelines'
    ],
    engagementTrack: 'Strategic AI Planning & Execution',
    bookingServiceId: 'general',
    recommendedTopicId: 'ai-ml-equity'
  },
  {
    id: 'healthcare',
    label: 'Health Equity & Clinical Trials',
    pillar: 'Humanizing Healthcare',
    summary:
      'Market analysis, strategic planning, and implementation support for inclusive healthcare and clinical trials across Providers, Payors, Pharmaceuticals, and Policymakers.',
    deliverables: [
      'Decentralized Clinical Trials & Underrepresented Recruitment',
      'Real World Data (RWD) & SOGI Data Integrity',
      'Inclusive Informed Consent & Case Report Forms',
      'Gender-Affirming Care Training for Clinical Sites'
    ],
    engagementTrack: 'Humanizing Healthcare Consultation',
    bookingServiceId: 'healthcare',
    recommendedTopicId: 'health-equity-4ps'
  },
  {
    id: 'deib',
    label: 'Workplace DEIB & TGI Policies',
    pillar: 'Humanizing Workplace',
    summary:
      'Behavioral, structural, and operational DEI gap assessments transforming People, Processes, and IT strategies from the Bathroom to the Boardroom.',
    deliverables: [
      'Behavioral, Structural & Operational Gap Assessment',
      'Transgender & Gender-Diverse (TGI) Transition Toolkit',
      'Global Self-ID, Chosen Name & Pronoun IT Workflows',
      'Executive Allyship & Pride 365 ERG Mobilization'
    ],
    engagementTrack: 'Bathroom-to-Boardroom DEIB Advisory',
    bookingServiceId: 'general',
    recommendedTopicId: 'bathroom-to-boardroom'
  }
];

export const AIUseCaseExplorer: React.FC = () => {
  const [activeDomain, setActiveDomain] = useState<DomainId>('ai');
  const [selectedSectorId, setSelectedSectorId] = useState<string>('biopharma');
  const [selectedDeliverables, setSelectedDeliverables] = useState<string[]>([
    'AI/ML Algorithmic Bias & Hallucination Review',
    'Intersectional Training Data Audit (SOGI, Race & Disability)'
  ]);
  const [copied, setCopied] = useState(false);

  const currentDomain = DOMAIN_MODES.find((d) => d.id === activeDomain)!;
  const currentSector = SECTORS.find((s) => s.id === selectedSectorId)!;
  const recommendedWorkshop =
    WORKSHOP_TOPICS.find((t) => t.id === currentDomain.recommendedTopicId) || WORKSHOP_TOPICS[0];

  const handleDomainSwitch = (id: DomainId) => {
    setActiveDomain(id);
    const next = DOMAIN_MODES.find((d) => d.id === id)!;
    setSelectedDeliverables(next.deliverables.slice(0, 2));
  };

  const toggleDeliverable = (item: string) => {
    setSelectedDeliverables((prev) =>
      prev.includes(item) ? (prev.length > 1 ? prev.filter((x) => x !== item) : prev) : [...prev, item]
    );
  };

  const buildBriefText = () =>
    [
      `REBEKON CONSULTING LLC — ADVISORY SCOPE BRIEF`,
      `Practice Pillar: ${currentDomain.label} (${currentDomain.pillar})`,
      `Sector: ${currentSector.label} — ${currentSector.focusNote}`,
      `Engagement Track: ${currentDomain.engagementTrack}`,
      `Selected Deliverables:`,
      ...selectedDeliverables.map((d) => `- ${d}`),
      `Paired Workshop: ${recommendedWorkshop.title}`,
      `Contact: info@rebekon.com | (805) 222-0502 | 2471 Portola Rd Suite 100, Ventura, CA 93003`
    ].join('\n');

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadBrief = () => {
    const blob = new Blob([buildBriefText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Rebekon_${activeDomain.toUpperCase()}_Scope_Brief.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="ai-explorer"
      className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-br from-[#DFF2FF] via-[#F7F3FC] to-[#FFE2F2] border-y border-[#0B1221]/10"
    >
      {/* Vibrant Ambient Glow Orbs */}
      <div className="pointer-events-none absolute -top-24 left-[10%] w-[420px] h-[420px] rounded-full bg-[#009FE3]/22 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-[8%] w-[420px] h-[420px] rounded-full bg-[#EB008B]/20 blur-3xl" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full apple-glass text-xs font-extrabold uppercase tracking-[0.16em] text-[#007BB5] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#EB008B]" />
              <span>Interactive Engagement Planner</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-tight">
              Configure Your{' '}
              <span className="apple-vibrant-text">Advisory &amp; AI Scope</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#162238] leading-relaxed">
              Select your domain, sector, and deliverables to generate an instant executive consultation brief.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full apple-glass text-xs font-mono font-extrabold uppercase tracking-wider text-[#007BB5] shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#EB008B] animate-pulse" />
            <span>Instant Scope Brief · Export Ready</span>
          </div>
        </div>

        {/* Vibrant 12-Column Apple Bento Workspace */}
        <div className="p-[2px] rounded-[2rem] bg-gradient-to-br from-[#009FE3]/55 via-white to-[#EB008B]/55 shadow-[0_28px_70px_-20px_rgba(11,18,33,0.18)]">
          <div className="bg-white/92 backdrop-blur-xl text-[#0B1221] rounded-[1.9rem] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-8 border-b lg:border-b-0 lg:border-r border-[#0B1221]/10">
              {/* Step 1: Domain */}
              <div>
                <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#007BB5] mb-3">
                  1. Practice Domain
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {DOMAIN_MODES.map((mode) => {
                    const active = activeDomain === mode.id;
                    return (
                      <motion.button
                        key={mode.id}
                        type="button"
                        whileHover={{ y: -2, scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleDomainSwitch(mode.id)}
                        className={`relative text-left p-4 rounded-2xl border transition-all cursor-pointer overflow-hidden ${
                          active
                            ? 'text-white border-transparent shadow-lg shadow-[#EB008B]/25'
                            : 'bg-white/95 text-[#0B1221] border-[#0B1221]/12 hover:border-[#009FE3]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="ai-explorer-domain-bg"
                            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                            className="absolute inset-0 bg-gradient-to-br from-[#009FE3] via-[#5E4AE3] to-[#EB008B]"
                          />
                        )}
                        <div className="relative z-10">
                          <div
                            className={`text-[10px] font-extrabold uppercase tracking-wider ${
                              active ? 'text-white/90' : 'text-[#EB008B]'
                            }`}
                          >
                            {mode.pillar}
                          </div>
                          <div className="text-sm font-extrabold leading-snug mt-1">{mode.label}</div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Sector */}
              <div>
                <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#EB008B] mb-3">
                  2. Industry Sector
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {SECTORS.map((sec) => {
                    const active = selectedSectorId === sec.id;
                    return (
                      <motion.button
                        key={sec.id}
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedSectorId(sec.id)}
                        className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-[#1AB8FF] to-[#007BB5] text-white border-transparent shadow-md shadow-[#009FE3]/35'
                            : 'bg-white text-[#162238] border-[#0B1221]/15 hover:border-[#009FE3] hover:text-[#007BB5]'
                        }`}
                      >
                        {sec.label}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Deliverables */}
              <div>
                <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#007BB5] mb-3">
                  3. Priority Deliverables
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentDomain.deliverables.map((item) => {
                    const selected = selectedDeliverables.includes(item);
                    return (
                      <motion.button
                        key={item}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => toggleDeliverable(item)}
                        className={`flex items-start gap-3 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                          selected
                            ? 'bg-gradient-to-br from-[#FFF4FA] to-[#FFE5F3] border-[#EB008B]/60 text-[#0B1221] shadow-sm'
                            : 'bg-white border-[#0B1221]/12 text-[#162238] hover:border-[#009FE3]/50'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                            selected
                              ? 'bg-gradient-to-br from-[#FF2FA4] to-[#C70074] text-white shadow-xs scale-105'
                              : 'border border-slate-300 text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                        <span className="text-xs font-bold leading-snug">{item}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Executive Summary (Vibrant Deep-Glass Keynote Card) */}
            <div className="lg:col-span-5 relative p-6 sm:p-10 bg-gradient-to-br from-[#0A162D] via-[#102344] to-[#290B31] text-white flex flex-col justify-between space-y-6 overflow-hidden">
              <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#009FE3]/25 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[#EB008B]/25 blur-3xl" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeDomain}-${selectedSectorId}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#5CD6FF]">
                      Consultation Brief
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-xs text-white font-bold">
                      {selectedDeliverables.length} Selected
                    </span>
                  </div>

                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#5CD6FF] font-bold">
                      Recommended Track
                    </div>
                    <h3 className="text-xl font-extrabold text-white mt-1">
                      {currentDomain.engagementTrack}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#E2EEFA] leading-relaxed mt-2">
                      {currentDomain.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/15">
                    <div className="text-[11px] uppercase tracking-wider text-[#5CD6FF] font-bold">
                      Sector Alignment
                    </div>
                    <div className="text-sm font-bold text-white mt-1">
                      {currentSector.label} —{' '}
                      <span className="text-[#5CD6FF]">{currentSector.focusNote}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/15">
                    <div className="text-[11px] uppercase tracking-wider text-[#5CD6FF] font-bold">
                      Recommended Workshop
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold text-[#FF79C6] mt-1 leading-snug">
                      {recommendedWorkshop.title}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="relative z-10 pt-6 border-t border-white/15 space-y-3">
                <Link
                  to={`/book-online?service=${currentDomain.bookingServiceId}&track=${encodeURIComponent(currentDomain.engagementTrack)}`}
                  className="btn-pink w-full"
                >
                  <span>Schedule With This Brief</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="grid grid-cols-2 gap-2.5">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleCopyBrief}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-white/12 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#5CD6FF]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Brief'}</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleDownloadBrief}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-white/12 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export .txt</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIUseCaseExplorer;
