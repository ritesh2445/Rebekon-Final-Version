import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, SlidersHorizontal } from 'lucide-react';

interface Dimension {
  id: string;
  shortLabel: string;
  label: string;
  question: string;
  recommendation: string;
}

const DIMENSIONS: Dimension[] = [
  {
    id: 'ai',
    shortLabel: 'AI Gov',
    label: 'Strategic AI & Bias Governance',
    question: 'How mature are your AI/ML bias audits, hallucination guardrails, and diverse human-in-the-loop reviews?',
    recommendation: 'Strategic AI Planning & Execution + AI/ML Equity Workshop',
  },
  {
    id: 'health',
    shortLabel: 'Health Equity',
    label: 'Health Equity & SOGI Data',
    question: 'Are SOGI & disability fields standardized across your clinical trials, EHRs, or care navigation workflows?',
    recommendation: '4Ps of Healthcare Alignment & Inclusive Clinical Trials Advisory',
  },
  {
    id: 'policy',
    shortLabel: 'TGI Policy',
    label: 'TGI Policy & Transition Guidelines',
    question: 'Do your HR, Facilities, and IT systems support seamless chosen-name, pronoun, and workplace transition protocols?',
    recommendation: 'TGI Workplace Transition Toolkit & Bathroom-to-Boardroom Audit',
  },
  {
    id: 'leadership',
    shortLabel: 'Leadership',
    label: 'Executive & ERG Alignment',
    question: 'Are C-suite leaders, Legal, HR, and ERGs aligned around measurable, year-round accountability metrics?',
    recommendation: 'Executive Capability Building & Behavioral/Structural Gap Assessment',
  },
];

const LEVELS = [
  { label: 'Early', value: 1 },
  { label: 'Developing', value: 2 },
  { label: 'Structured', value: 3 },
  { label: 'Leading', value: 4 },
];

export const ReadinessCheck: React.FC = () => {
  const [scores, setScores] = useState<Record<string, number>>({
    ai: 2,
    health: 2,
    policy: 2,
    leadership: 3,
  });

  const total = Object.values(scores).reduce((acc, v) => acc + v, 0);
  const pct = Math.round((total / (DIMENSIONS.length * 4)) * 100);

  const lowestDim = DIMENSIONS.reduce(
    (min, dim) => (scores[dim.id] < scores[min.id] ? dim : min),
    DIMENSIONS[0]
  );

  const tier =
    pct >= 80
      ? { name: 'Leading Practice', color: 'text-[#009FE3]' }
      : pct >= 60
      ? { name: 'Structured Progress', color: 'text-[#009FE3]' }
      : pct >= 40
      ? { name: 'Emerging Foundation', color: 'text-[#EB008B]' }
      : { name: 'High-Priority Gap', color: 'text-[#EB008B]' };

  // Compute 4-axis diamond polygon points (center 110,110; max radius 78)
  const cx = 110;
  const cy = 110;
  const maxR = 76;
  const rTop = (scores.ai / 4) * maxR;
  const rRight = (scores.health / 4) * maxR;
  const rBottom = (scores.policy / 4) * maxR;
  const rLeft = (scores.leadership / 4) * maxR;

  const polygonPoints = `${cx},${cy - rTop} ${cx + rRight},${cy} ${cx},${cy + rBottom} ${cx - rLeft},${cy}`;

  return (
    <section className="bg-[#E7ECF2] py-20 lg:py-28 border-b border-slate-300/70">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-3">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#EB008B]" />
              <span>30-Second Executive Diagnostic</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1221]">
              Organizational AI &amp; Equity Readiness Pulse
            </h2>
            <p className="mt-3 text-base text-[#162238]">
              Benchmark your organization across four core Rebekon pillars to visualize gaps and identify your highest-leverage advisory focus.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Cols: 4 Interactive Dimension Controls */}
          <div className="lg:col-span-7 space-y-4">
            {DIMENSIONS.map((dim, idx) => {
              const isPink = idx % 2 === 0;
              return (
                <div
                  key={dim.id}
                  className={`bg-[#F8FAFC] rounded-xl p-6 border border-slate-200/90 shadow-xs hover:shadow-md transition-all border-l-4 ${
                    isPink ? 'border-l-[#EB008B]' : 'border-l-[#009FE3]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1 max-w-md">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-bold text-[#007BB5]">
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-extrabold text-[#0B1221]">{dim.label}</span>
                      </div>
                      <p className="text-xs text-[#162238] leading-relaxed">{dim.question}</p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 bg-[#E7ECF2] p-1 rounded-lg border border-slate-300/60">
                      {LEVELS.map((lvl) => {
                        const active = scores[dim.id] === lvl.value;
                        return (
                          <button
                            key={lvl.label}
                            type="button"
                            onClick={() => setScores((prev) => ({ ...prev, [dim.id]: lvl.value }))}
                            className={`px-3 py-1.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                              active
                                ? isPink
                                  ? 'bg-[#EB008B] text-white shadow-xs'
                                  : 'bg-[#009FE3] text-white shadow-xs'
                                : 'text-[#162238] hover:text-[#0B1221]'
                            }`}
                          >
                            {lvl.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 5 Cols: Live 4-Axis SVG Benchmark Polygon + Priority Recommendation */}
          <div className="lg:col-span-5 rounded-xl bg-[#0B1221] text-white p-8 sm:p-10 flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#E2EEFA]">
                    Readiness Index
                  </div>
                  <div className={`text-sm font-bold mt-1 ${tier.color}`}>{tier.name}</div>
                </div>
                <div className="text-4xl sm:text-5xl font-extrabold tabular-nums text-white">
                  {pct}%
                </div>
              </div>

              {/* Live 4-Axis Benchmark Diamond Chart */}
              <div className="flex items-center justify-center py-2">
                <svg viewBox="0 0 220 220" className="w-52 h-52 overflow-visible">
                  {/* Concentric Diamond Rings */}
                  {[0.25, 0.5, 0.75, 1].map((scale) => {
                    const r = maxR * scale;
                    const pts = `${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`;
                    return (
                      <polygon
                        key={scale}
                        points={pts}
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Axis Crosshairs */}
                  <line x1={cx} y1={cy - maxR} x2={cx} y2={cy + maxR} stroke="rgba(255,255,255,0.12)" />
                  <line x1={cx - maxR} y1={cy} x2={cx + maxR} y2={cy} stroke="rgba(255,255,255,0.12)" />

                  {/* Animated Score Polygon */}
                  <motion.polygon
                    points={polygonPoints}
                    initial={{ points: polygonPoints }}
                    animate={{ points: polygonPoints }}
                    transition={{ type: 'spring', stiffness: 140, damping: 18 }}
                    fill="rgba(235, 0, 139, 0.22)"
                    stroke="#009FE3"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />

                  {/* Axis Labels */}
                  <text x={cx} y={cy - maxR - 12} textAnchor="middle" className="fill-[#E2EEFA] text-[10px] font-bold uppercase tracking-wider">
                    AI Gov
                  </text>
                  <text x={cx + maxR + 10} y={cy + 3} textAnchor="start" className="fill-[#E2EEFA] text-[10px] font-bold uppercase tracking-wider">
                    Health
                  </text>
                  <text x={cx} y={cy + maxR + 18} textAnchor="middle" className="fill-[#E2EEFA] text-[10px] font-bold uppercase tracking-wider">
                    TGI Policy
                  </text>
                  <text x={cx - maxR - 10} y={cy + 3} textAnchor="end" className="fill-[#E2EEFA] text-[10px] font-bold uppercase tracking-wider">
                    Leaders
                  </text>
                </svg>
              </div>

              <div className="p-5 rounded-lg bg-white/5 border border-white/10 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#EB008B]">
                  Priority Focus Area
                </div>
                <div className="text-base font-extrabold text-white">{lowestDim.label}</div>
                <div className="flex items-start gap-2 text-xs text-[#E2EEFA] pt-1">
                  <CheckCircle2 className="w-4 h-4 text-[#009FE3] shrink-0 mt-0.5" />
                  <span>Recommended engagement: {lowestDim.recommendation}</span>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Link
                to={`/book-online?service=general&track=${encodeURIComponent(
                  `Readiness Pulse (${pct}% - ${lowestDim.label})`
                )}`}
                className="btn-pink w-full justify-center"
              >
                <span>Schedule Briefing With This Score</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReadinessCheck;
