import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Phone,
  ExternalLink,
  HeartHandshake,
  Briefcase,
  Sparkles,
  FileCheck,
  Copy,
  Check,
  ShieldAlert,
} from 'lucide-react';
import { MaskedReveal, SpotlightCard } from '../components/MotionPrimitives';

interface PartnerOrg {
  name: string;
  url: string;
  category: 'Legal & Policy' | 'Economic & Career' | 'Global & Research';
  note: string;
}

const PARTNER_ORGS: PartnerOrg[] = [
  {
    name: 'Transgender Law Center (TLC)',
    url: 'https://transgenderlawcenter.org',
    category: 'Legal & Policy',
    note: 'National legal advocacy, employment rights, and policy defense.',
  },
  {
    name: 'National Center for Transgender Equality',
    url: 'https://transequality.org',
    category: 'Legal & Policy',
    note: 'Federal policy education, ID document guidance, and healthcare rights.',
  },
  {
    name: 'TransLatina Coalition',
    url: 'https://www.translatinacoalition.org',
    category: 'Legal & Policy',
    note: 'California & national advocacy for transgender Latinx communities.',
  },
  {
    name: 'Trans Can Work / TransWork',
    url: 'https://transcanwork.org',
    category: 'Economic & Career',
    note: 'Workforce development, job placement, and employer inclusion training.',
  },
  {
    name: 'Sahodari Foundation (India)',
    url: 'https://sahodari.org',
    category: 'Global & Research',
    note: 'Empowering transgender & gender non-binary communities through education and arts.',
  },
  {
    name: 'UCLA Williams Institute Workplace Research',
    url: 'https://williamsinstitute.law.ucla.edu',
    category: 'Global & Research',
    note: 'Empirical research on sexual orientation, gender identity law, and public policy.',
  },
];

export const ResourcesPage: React.FC = () => {
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [dirFilter, setDirFilter] = useState<string>('All');

  const crisisHotlines = [
    {
      name: 'National Suicide Prevention Lifeline',
      contact: '988 / 800-273-8255',
      tel: '988',
      note: '24/7 free, confidential crisis support across the U.S.',
    },
    {
      name: 'Trans Lifeline',
      contact: '877-565-8860',
      tel: '8775658860',
      note: 'Peer support hotline run by and for transgender people.',
    },
    {
      name: 'The Trevor Project 24/7 Lifeline',
      contact: '866-488-7386',
      tel: '8664887386',
      note: '24/7/365 crisis intervention for LGBTQ+ young people.',
    },
  ];

  const empowermentPrograms = [
    {
      title: 'Resume Building & Personal Branding',
      description:
        'Sessions tailored for transgender, gender-diverse, and intersectional job seekers navigating career transitions and inclusive interviewing.',
      icon: FileCheck,
      accent: 'pink' as const,
    },
    {
      title: 'Job Readiness & Workplace Toolkits',
      description:
        'Preparing candidates and managers using the Trans and Gender Diverse Toolkit for Employers and OSHA restroom best practices.',
      icon: Briefcase,
      accent: 'blue' as const,
    },
    {
      title: 'US & Global Trans Economic Empowerment',
      description:
        'Connecting talent with supportive networks including Trans Can Work, TransTech Social Enterprises, Sahodari Foundation, Pride Circle, and Peri Ferry.',
      icon: HeartHandshake,
      accent: 'blue' as const,
    },
    {
      title: 'Ventura & California Community Advocacy',
      description:
        'Partnering with California vs Hate Hotline, Ventura County Family Justice Center, PFLAG Ventura County, and Stonewall Democrats.',
      icon: Sparkles,
      accent: 'pink' as const,
    },
  ];

  const dirCategories = ['All', 'Legal & Policy', 'Economic & Career', 'Global & Research'];
  const visiblePartners =
    dirFilter === 'All'
      ? PARTNER_ORGS
      : PARTNER_ORGS.filter((p) => p.category === dirFilter);

  const handleCopy = async (num: string) => {
    try {
      await navigator.clipboard.writeText(num);
      setCopiedPhone(num);
      setTimeout(() => setCopiedPhone(null), 2000);
    } catch {
      // safe fallback
    }
  };

  return (
    <div className="bg-[#F5F6F8] text-[#0B1221] min-h-screen">
      {/* 1. VIBRANT COLOR-WASH HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EDF6FD] via-[#F7F6FA] to-[#FCEEF6] py-16 lg:py-22 border-b border-[#0B1221]/12">
        <div className="pointer-events-none absolute -top-24 right-[10%] w-[420px] h-[420px] rounded-full bg-[#EB008B]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-[8%] w-[380px] h-[380px] rounded-full bg-[#009FE3]/16 blur-3xl" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/90 border border-[#009FE3]/35 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#007BB5]">
                Empower · Resources &amp; Support
              </span>

              <MaskedReveal>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1221] leading-[1.05]">
                  Resources &amp;{' '}
                  <span className="text-[#009FE3]">Community</span>{' '}
                  <span className="text-[#EB008B]">Support</span>
                </h1>
              </MaskedReveal>

              <p className="text-[#162238] text-base sm:text-lg leading-relaxed max-w-2xl">
                Curated 24/7 crisis lifelines, transgender advocacy directories, workplace toolkits, and economic empowerment networks selected by Celia Sandhya Daniels.
              </p>

              {/* Quick Section Jump Pills */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="#crisis-helplines"
                  className="px-4 py-2 rounded-full bg-[#EB008B] text-white text-xs font-extrabold hover:bg-[#C70074] transition-colors"
                >
                  24/7 Crisis Lifelines
                </a>
                <a
                  href="#empowerment-programs"
                  className="px-4 py-2 rounded-full bg-[#E6F6FD] text-[#007BB5] border border-[#009FE3]/30 text-xs font-extrabold hover:bg-[#009FE3] hover:text-white transition-colors"
                >
                  Empowerment Programs
                </a>
                <a
                  href="#partner-directory"
                  className="px-4 py-2 rounded-full bg-white text-[#0B1221] border border-[#0B1221]/15 text-xs font-extrabold hover:border-[#EB008B] transition-colors"
                >
                  Advocacy Directory
                </a>
              </div>
            </div>

            {/* Right 5 Cols: Community Empowerment Visual */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl overflow-hidden bg-[#0B1221] shadow-2xl border border-[#0B1221]/15">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#EB008B] to-[#009FE3]" />
                <div className="relative aspect-[4/3.1] overflow-hidden">
                  <img
                    src="/images/real/community_empowerment.jpg"
                    alt="Community empowerment and advocacy"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221] via-transparent to-transparent opacity-75" />
                  <div className="absolute bottom-4 inset-x-5 flex items-center justify-between text-white">
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#009FE3]">
                      Verified Support Network
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#EB008B] text-white text-[11px] font-extrabold">
                      24/7 Access
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 24/7 CRISIS & HELPLINE COMMAND BAND */}
      <section id="crisis-helplines" className="py-16 bg-[#0B1221] text-white border-b border-white/10 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EB008B]/20 border border-[#EB008B]/40 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#EB008B] mb-3">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>24/7 Immediate Support</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Crisis &amp; Helpline Resources
              </h2>
            </div>
            <p className="text-sm text-[#E2EEFA] max-w-md">
              Free, confidential support for LGBTQ+, transgender, and gender-diverse individuals. Tap to call or copy any helpline directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {crisisHotlines.map((line, idx) => {
              const isPink = idx % 2 === 0;
              const isCopied = copiedPhone === line.contact;
              return (
                <motion.div
                  key={line.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={`rounded-2xl p-6 flex flex-col justify-between border ${
                    isPink
                      ? 'bg-[#EB008B]/12 border-[#EB008B]/40'
                      : 'bg-[#009FE3]/12 border-[#009FE3]/40'
                  }`}
                >
                  <div>
                    <div
                      className={`inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider mb-2 ${
                        isPink ? 'text-[#EB008B]' : 'text-[#009FE3]'
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Direct 24/7 Helpline</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-white leading-snug">
                      {line.name}
                    </h3>
                    <p className="text-xs text-[#E2EEFA] mt-2 leading-relaxed">
                      {line.note}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between gap-3">
                    <a
                      href={`tel:${line.tel}`}
                      className="text-base font-mono font-extrabold text-white hover:text-[#009FE3] transition-colors"
                    >
                      {line.contact}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(line.contact)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors cursor-pointer shrink-0"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#009FE3]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. EMPOWERMENT & ORGANIZATIONAL PROGRAMS */}
      <section
        id="empowerment-programs"
        className="py-18 lg:py-24 bg-gradient-to-b from-[#EDF6FC] to-[#F5F6F8] border-b border-[#0B1221]/12 scroll-mt-24"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FDF2F8] text-[#EB008B] text-[11px] font-extrabold uppercase tracking-[0.2em] mb-3">
              Economic &amp; Career Empowerment
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
              Programs &amp; Workplace Toolkits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {empowermentPrograms.map((program, idx) => {
              const Icon = program.icon;
              const isPink = program.accent === 'pink';
              return (
                <motion.div
                  key={program.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex"
                >
                  <SpotlightCard
                    accent={program.accent}
                    className={`w-full rounded-2xl p-8 flex flex-col justify-between border shadow-sm hover:shadow-xl transition-all ${
                      isPink
                        ? 'bg-gradient-to-br from-white to-[#FDF2F8]/80 border-[#EB008B]/25'
                        : 'bg-gradient-to-br from-white to-[#E6F6FD]/80 border-[#009FE3]/30'
                    }`}
                  >
                    <div>
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 shadow-xs ${
                          isPink
                            ? 'bg-[#EB008B] text-white'
                            : 'bg-[#009FE3] text-white'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-extrabold text-[#0B1221] mb-3">
                        {program.title}
                      </h3>
                      <p className="text-sm text-[#162238] leading-relaxed mb-6">
                        {program.description}
                      </p>
                    </div>
                    <Link
                      to="/contact"
                      className={`inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] ${
                        isPink
                          ? 'text-[#EB008B] hover:text-[#007BB5]'
                          : 'text-[#007BB5] hover:text-[#EB008B]'
                      }`}
                    >
                      <span>Collaborate With Rebekon</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE FILTERABLE ADVOCACY DIRECTORY */}
      <section id="partner-directory" className="py-18 lg:py-24 bg-[#F5F6F8] scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#E6F6FD] text-[#007BB5] text-[11px] font-extrabold uppercase tracking-[0.2em] mb-3">
                Curated Partners
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
                Advocacy &amp; Empowerment Directory
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {dirCategories.map((cat) => {
                const active = dirFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setDirFilter(cat)}
                    className={`relative px-4 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'bg-white text-[#0B1221] border border-[#0B1221]/12 hover:border-[#009FE3]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="resource-dir-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#0B1221]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {visiblePartners.map((org, idx) => {
                const isPink = idx % 2 === 0;
                return (
                  <motion.a
                    layout
                    key={org.name}
                    href={org.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    className={`group rounded-2xl p-6 bg-white border transition-all flex flex-col justify-between shadow-xs hover:shadow-lg hover:-translate-y-0.5 ${
                      isPink
                        ? 'border-[#EB008B]/20 hover:border-[#EB008B]'
                        : 'border-[#009FE3]/25 hover:border-[#009FE3]'
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider mb-3 ${
                          isPink
                            ? 'bg-[#FDF2F8] text-[#EB008B]'
                            : 'bg-[#E6F6FD] text-[#007BB5]'
                        }`}
                      >
                        {org.category}
                      </span>
                      <h3 className="text-lg font-extrabold text-[#0B1221] group-hover:text-[#EB008B] transition-colors">
                        {org.name}
                      </h3>
                      <p className="text-xs text-[#162238] leading-relaxed mt-2">
                        {org.note}
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#0B1221]/8 flex items-center justify-between text-xs font-extrabold text-[#007BB5] group-hover:text-[#EB008B]">
                      <span>Visit Organization</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </motion.a>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;
