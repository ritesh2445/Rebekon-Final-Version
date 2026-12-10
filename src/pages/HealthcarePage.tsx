import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES_INCLUDE } from '../data/siteData';

export const HealthcarePage: React.FC = () => {
  const clinicalPillars = [
    {
      num: '01',
      title: 'Pharmaceuticals & Life Sciences',
      desc: 'Decentralized clinical trials, inclusive informed consent & case report forms, Real World Data (RWD) analysis, and degendering studies.'
    },
    {
      num: '02',
      title: 'Medical Providers & Clinics',
      desc: 'Gender-affirming care workshops, trauma-informed intake protocols, EHR SOGI/disability data capture, and affirming clinical environments.'
    },
    {
      num: '03',
      title: 'Payers & Healthcare Insurance',
      desc: 'Aligning medical policies, gender-affirming transition coverage, healthcare service contractors, Medicare/Medicaid, and member care navigation.'
    },
    {
      num: '04',
      title: 'Policymakers & Public Health',
      desc: 'Advancing equitable healthcare legislation, non-discrimination protections, and inclusive clinical research mandates for underserved communities.'
    }
  ];

  const specializedTracks = [
    {
      title: 'Gender-Affirming Care Training',
      bullets: [
        'Understanding gender identity, gender expression & lived intersections',
        'Best practices for correct pronouns and inclusive clinical language',
        'Sensitive, affirming care across clinical and hospital contexts'
      ]
    },
    {
      title: 'Inclusive Clinical Research & Trials',
      bullets: [
        'Leveraging decentralized clinical trials to reach underrepresented populations',
        'Support and advocacy in Real World Data (RWD) & SOGI analytics',
        'Updating inclusion/exclusion criteria, consent forms, and site selection'
      ]
    },
    {
      title: 'Patient Education & HIV/AIDS Equity',
      bullets: [
        'Tailored resources empowering LGBTQ+ and disabled patients',
        'Addressing healthcare disparities facing communities living with HIV',
        'Building community trust between clinical investigators and marginalized groups'
      ]
    }
  ];

  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-white pt-14 pb-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-4">
              <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
              <span>Practice Area · Humanizing Healthcare</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
              Influencing the Healthcare Ecosystem
            </h1>
            <p className="text-[#162238] text-base sm:text-lg mt-4 leading-relaxed max-w-2xl">
              Addressing healthcare disparities facing Racial, Sexual, Gender minorities, and people with disabilities — through inclusive clinical trials, SOGI &amp; disability data strategy, and affirming clinical training.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-8">
              <Link to="/book-online?service=healthcare" className="btn-pink">
                <span>Book Healthcare Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/blogs" className="btn-outline-ink">
                <span>Read Health Equity Blogs</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLINICAL DELIVERABLES SPLIT */}
      <section className="bg-[#F8FAFC] py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="editorial-card p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-lg overflow-hidden border border-slate-200">
                  <img
                    src="/images/real/healthcare_workshop.jpeg"
                    alt="Inclusive Healthcare Consultation"
                    className="w-full aspect-[4/3] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 space-y-5">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B]">
                  Clinical &amp; Biopharma Deliverables
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1221]">
                  Equitable Care &amp; Clinical Trial Inclusion
                </h2>
                <div className="space-y-3">
                  {SERVICES_INCLUDE.healthcare.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 rounded-lg bg-[#F8FAFC] border border-slate-200">
                      <span className="w-6 h-6 rounded-full bg-[#009FE3] text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <p className="text-sm text-[#162238] leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE 4Ps OF HEALTHCARE */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-2">
              Systemic Architecture
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
              The 4Ps of Healthcare Framework
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clinicalPillars.map((p, idx) => (
              <div
                key={p.num}
                className={`editorial-card p-6 border-t-4 ${
                  idx % 2 === 0 ? 'border-t-[#EB008B]' : 'border-t-[#009FE3]'
                }`}
              >
                <div className="text-xs font-bold font-mono text-[#007BB5] mb-3">
                  PILLAR {p.num}
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1221] mb-2.5">{p.title}</h3>
                <p className="text-sm text-[#162238] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SPECIALIZED TRACKS */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {specializedTracks.map((track) => (
              <div key={track.title} className="editorial-card p-7">
                <h3 className="text-lg font-extrabold text-[#0B1221] mb-4 pb-3 border-b border-slate-100">
                  {track.title}
                </h3>
                <ul className="space-y-3">
                  {track.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#162238] leading-relaxed">
                      <Check className="w-4 h-4 text-[#EB008B] shrink-0 mt-1" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HealthcarePage;
