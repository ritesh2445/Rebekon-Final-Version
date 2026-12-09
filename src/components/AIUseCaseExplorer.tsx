import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Download, ArrowRight } from 'lucide-react';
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
    <section id="ai-explorer" className="py-20 lg:py-28 bg-[#0B1221] text-white border-y border-slate-800">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#009FE3] mb-3">
              <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
              <span>Interactive Engagement Planner</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Configure Your Advisory &amp; AI Strategy Scope
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Select your practice domain, industry sector, and priority deliverables to prepare a tailored consultation brief for Celia Sandhya Daniels.
            </p>
          </div>
          <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
            Instant Scope Brief · Export Ready
          </div>
        </div>

        {/* Clean 12-Column Soft-Stone Editorial Workspace */}
        <div className="bg-[#F1F4F8] text-[#0B1221] border border-slate-300/70 rounded-xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-8 border-b lg:border-b-0 lg:border-r border-slate-200">
            {/* Step 1: Domain */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                1. Practice Domain
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {DOMAIN_MODES.map((mode) => {
                  const active = activeDomain === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => handleDomainSwitch(mode.id)}
                      className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0B1221] text-white border-[#0B1221]'
                          : 'bg-[#F8FAFC] text-[#0B1221] border-slate-200 hover:border-[#009FE3]'
                      }`}
                    >
                      <div className={`text-[10px] font-bold uppercase tracking-wider ${active ? 'text-[#009FE3]' : 'text-[#EB008B]'}`}>
                        {mode.pillar}
                      </div>
                      <div className="text-sm font-bold leading-snug mt-1">{mode.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Sector */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                2. Industry Sector
              </div>
              <div className="flex flex-wrap gap-2">
                {SECTORS.map((sec) => {
                  const active = selectedSectorId === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setSelectedSectorId(sec.id)}
                      className={`px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#009FE3] text-white border-[#009FE3]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {sec.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Deliverables */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                3. Priority Deliverables
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentDomain.deliverables.map((item) => {
                  const selected = selectedDeliverables.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleDeliverable(item)}
                      className={`flex items-start gap-3 p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#FFF5FA] border-[#EB008B] text-[#0B1221]'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                          selected
                            ? 'bg-[#EB008B] text-white'
                            : 'border border-slate-300 text-transparent'
                        }`}
                      >
                        <Check className="w-3 h-3" />
                      </span>
                      <span className="text-xs font-semibold leading-snug">{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Executive Summary */}
          <div className="lg:col-span-5 p-6 sm:p-10 bg-[#0B1221] text-white flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#009FE3]">
                  Consultation Brief
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {selectedDeliverables.length} Selected
                </span>
              </div>

              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  Recommended Track
                </div>
                <h3 className="text-xl font-bold text-white mt-1">
                  {currentDomain.engagementTrack}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
                  {currentDomain.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  Sector Alignment
                </div>
                <div className="text-sm font-semibold text-white mt-1">
                  {currentSector.label} — <span className="text-[#009FE3]">{currentSector.focusNote}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  Recommended Workshop
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#EB008B] mt-1 leading-snug">
                  {recommendedWorkshop.title}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <Link
                to={`/book-online?service=${currentDomain.bookingServiceId}&track=${encodeURIComponent(currentDomain.engagementTrack)}`}
                className="btn-pink w-full"
              >
                <span>Schedule With This Brief</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#009FE3]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Brief'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadBrief}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export .txt</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIUseCaseExplorer;
