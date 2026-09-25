import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Calendar, CheckCircle2, ExternalLink, Heart, Sparkles, ArrowRight, ShieldCheck, MapPin, Check } from 'lucide-react';
import { SITE_CONFIG, ACHIEVEMENTS, CERTIFICATIONS, CLIENT_PARTNERS } from '../data/siteData';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF] text-slate-900 font-sans">
      {/* =========================================================================
          1. HERO HEADER (CRISP ULTRA-PROFESSIONAL WHITE/SLATE WITH REAL PORTRAIT)
         ========================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-20 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200 text-slate-900">
        <div className="absolute top-0 right-0 w-32 sm:w-64 h-2 bg-[#EC4899] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Executive Portrait Frame */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-200 bg-white">
                <img
                  src="/images/real/celia_about.jpg"
                  alt="Celia Sandhya Daniels — Founder & CEO"
                  className="w-full aspect-[4/5] object-cover object-top filter contrast-105"
                />
                <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white text-sm">{SITE_CONFIG.founder}</div>
                    <div className="text-xs text-[#EC4899] font-bold">{SITE_CONFIG.pronouns}</div>
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF] px-2.5 py-1 rounded bg-[#0066FF]/20 border border-[#0066FF]/40">
                    Founder & CEO
                  </span>
                </div>
              </div>
            </div>

            {/* Profile Intro */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
                Executive Profile & Leadership
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
                {SITE_CONFIG.founder}{' '}
                <span className="text-xl sm:text-2xl text-slate-500 font-normal">
                  {SITE_CONFIG.pronouns}
                </span>
              </h1>
              <div className="text-xs sm:text-sm font-bold text-[#0066FF] tracking-wide uppercase">
                Entrepreneur • Keynote Speaker • DEIB Champion • Healthcare Advisory Leader
              </div>

              <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
                <p>
                  Celia is an entrepreneur, motivational speaker, DEI champion, blogger, composer, and healthcare equity strategist. She currently resides in Thousand Oaks, California with her family. She is an Asian Indian who identifies as gender non-binary, trans femme.
                </p>

                <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 font-medium text-sm">
                  Recognized as one of the <strong className="text-[#0066FF]">Top 20 LGBTQ leaders in Biopharma</strong> (Endpoints News), <strong className="text-[#EC4899]">Top 10 LGBTQ+ Voices on LinkedIn</strong> in the US & Canada, and <strong>Top 100 LGBTQ+ Women in DEI</strong> worldwide.
                </div>

                <p>
                  Growing up as a closeted trans child in Southern India and later spending 25+ years in senior leadership across Fortune 100 technology and life sciences enterprises, Celia bridges lived community realities with boardroom governance.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/book-online"
                  className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold py-3.5 px-6 shadow-xl shadow-[#EC4899]/20"
                >
                  <Calendar className="w-4 h-4 mr-1.5" />
                  <span>Schedule Executive Briefing</span>
                </Link>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-navy text-xs uppercase tracking-wider font-extrabold py-3.5 px-6 border-slate-300 hover:border-slate-900"
                >
                  <span>Connect on LinkedIn</span>
                  <ExternalLink className="w-4 h-4 ml-1.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. 2024 CONGRESSIONAL HONORS SPOTLIGHT (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="bg-[#FFFFFF] border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5">
                <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md">
                  <img
                    src="/images/real/award_congressional.png"
                    alt="2024 Congressional Diversity Spotlight Award"
                    className="w-full h-auto object-cover filter contrast-110"
                  />
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#EC4899] px-3 py-1 rounded bg-[#EC4899]/10 inline-block font-mono">
                  Congressional Honors
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  2024 Diversity Spotlight Award
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Presented to Celia Sandhya Daniels by a Member of the United States Congress from Diversity Collective for exemplary, tireless service uplifting the LGBTQ+ and transgender community across Southern California and nationwide.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs text-slate-700 font-bold">
                  <Check className="w-4 h-4 text-[#0066FF]" />
                  <span>Recognized by US Congress & California Public Leaders</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. PROFESSIONAL BACKGROUND & CREDIBILITY (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#0066FF] block mb-2">
                  Corporate Pedigree
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                  Professional Background & Track Record
                </h2>
                <div className="w-16 h-1 bg-[#EC4899] mt-4 mb-6" />
              </div>

              <div className="space-y-4 text-slate-700 text-base leading-relaxed">
                <p>
                  Celia is a management consultant with over <strong>30+ years of demonstrated success</strong> in operating, growing, and spearheading media, healthcare, and life sciences engagements for Fortune 100 companies including <strong>Amgen, Genentech, United Health, BlueCross, and Americhoice</strong>.
                </p>

                <p>
                  As a senior regional executive with companies like <strong>IQVIA, Capgemini, Cognizant, and Dun & Bradstreet</strong>, she has managed global cross-functional teams and implemented enterprise IT strategies, maximizing ROI for multi-billion dollar clients. She holds Bachelor's and Master's degrees in computer science.
                </p>

                <blockquote className="p-5 rounded-xl bg-slate-50 border-l-4 border-[#0066FF] text-base font-semibold text-slate-900 italic my-4">
                  "She advocates for the LGBTQ+ community with Providers, Payers, Pharmaceuticals, and Policymakers in the U.S. and South Asia. She strives to make LGBTQ+ communities, particularly the trans community, feel welcomed and accepted in all facets of society, from the bathroom to the boardroom."
                </blockquote>

                <p>
                  She reaches across divides to navigate complex, fraught, and divisive topics to build consensus among various groups — from Legal, ERGs, DEI council, IT, HR, and Corporate Communications to Senior leadership.
                </p>
              </div>
            </div>

            {/* Celia's Executive Portrait & Credentials */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden border-2 border-slate-200 shadow-xl bg-slate-100">
                <img
                  src="/images/real/celia_portrait_2.jpg?v=3"
                  alt="Celia Sandhya Daniels — Executive Management Consultant"
                  className="w-full aspect-[4/5] object-cover object-center filter contrast-105"
                />
                <div className="p-4 bg-slate-900 text-white">
                  <div className="font-bold text-sm">Celia Sandhya Daniels</div>
                  <div className="text-xs text-[#EC4899] font-medium">30+ Years Enterprise Advisory & Health Equity</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. CIVIC & INSTITUTIONAL ACHIEVEMENTS TIMELINE (ROYAL BLUE ACCENT THEME)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#001F4D] text-white border-b border-blue-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
              Recognitions & Appointments
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
              Achievements & Engagements
            </h2>
            <div className="w-16 h-1 bg-[#0066FF] mx-auto mb-4" />
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              A chronicle of civic appointments, congressional recognition, and biopharma health equity leadership.
            </p>
          </div>

          <div className="space-y-4">
            {ACHIEVEMENTS.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    {item.year && (
                      <span className="text-xs font-bold text-[#EC4899] font-mono">
                        {item.year}
                      </span>
                    )}
                    {item.badge && (
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-white px-2 py-0.5 rounded bg-[#0066FF] border border-[#0066FF]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-white text-base leading-snug">
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className="text-xs text-blue-200">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/book-online"
              className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold py-3.5 px-8 shadow-xl shadow-[#EC4899]/30"
            >
              <span>Schedule Consultation With Celia</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
