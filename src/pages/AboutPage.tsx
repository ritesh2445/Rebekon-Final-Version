import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Award, Check } from 'lucide-react';
import { SITE_CONFIG, ACHIEVEMENTS } from '../data/siteData';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. EDITORIAL BIO SECTION */}
      <section className="bg-white pt-14 pb-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
              <div className="w-full max-w-sm bg-white">
                <img
                  src="/images/real/celia_about.jpg"
                  alt="Celia Sandhya Daniels — Founder & Principal"
                  className="w-full h-auto object-contain portrait-paper-blend"
                />
              </div>
              <div className="mt-3 flex items-center justify-between w-full max-w-sm pt-3 border-t border-slate-200">
                <div>
                  <div className="font-bold text-[#0B1221] text-base">{SITE_CONFIG.founder}</div>
                  <div className="text-xs text-[#007BB5] font-semibold">{SITE_CONFIG.pronouns}</div>
                </div>
                <span className="px-2.5 py-1 rounded bg-[#FDF2F8] text-[#EB008B] text-[11px] font-bold uppercase tracking-wider">
                  Founder &amp; CEO
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5]">
                <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
                <span>Executive Profile &amp; Leadership</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
                {SITE_CONFIG.founder}{' '}
                <span className="text-xl sm:text-2xl text-slate-500 font-normal">
                  {SITE_CONFIG.pronouns}
                </span>
              </h1>
              <p className="text-xs sm:text-sm font-bold text-[#EB008B] uppercase tracking-wider">
                Entrepreneur · Keynote Speaker · Health Equity Strategist · DEI Champion
              </p>

              <div className="space-y-4 text-base text-slate-600 leading-relaxed">
                <p>
                  Celia Sandhya Daniels is an entrepreneur, motivational speaker, DEI champion, blogger, composer, musician, photographer, hiker, and filmmaker residing in Southern California with her family. She is an Asian Indian who identifies as gender non-binary, trans femme.
                </p>
                <p>
                  Growing up as a lonely closeted trans child in Southern India and spending 25–30+ years in senior leadership across Fortune 100 healthcare, life sciences, and technology companies, she brings lived intersectional authenticity to corporate boardrooms.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link to="/book-online" className="btn-pink">
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-ink"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 2024 CONGRESSIONAL HONORS & CORPORATE PEDIGREE */}
      <section className="bg-[#F8FAFC] py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Congressional Award Card */}
          <div className="editorial-card p-8 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5">
                <div className="rounded-lg overflow-hidden border border-slate-200">
                  <img
                    src="/images/real/award_congressional.png"
                    alt="2024 Diversity Spotlight Award presented by US Congress"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="md:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#FDF2F8] text-[#EB008B] text-xs font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" />
                  Congressional Honors
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1221]">
                  2024 Diversity Spotlight Award
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Presented to Celia Sandhya Daniels by a Member of the United States Congress alongside Diversity Collective in recognition of exemplary dedication uplifting the LGBTQ+ and transgender community.
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B1221]">
                  <Check className="w-4 h-4 text-[#EB008B]" />
                  <span>Recognized by US Congress, Endpoints News &amp; LinkedIn Top Voices</span>
                </div>
              </div>
            </div>
          </div>

          {/* Corporate Track Record */}
          <div className="editorial-card p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5]">
                  Corporate &amp; Academic Background
                </div>
                <h2 className="text-3xl font-extrabold text-[#0B1221]">
                  25–30+ Years Fortune 100 Consulting &amp; Computer Science
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Celia holds Bachelor’s and Master’s degrees in Computer Science and has spearheaded media, healthcare, and life sciences engagements for Fortune 100 leaders including <strong>Amgen, Genentech, UnitedHealth, BlueCross, and Americhoice</strong>.
                </p>
                <p className="text-base text-slate-600 leading-relaxed">
                  As a senior regional executive at <strong>IQVIA, Capgemini, Cognizant, and Dun &amp; Bradstreet</strong>, she led global cross-functional teams delivering enterprise IT strategies while building bridges across Legal, ERGs, DEI Councils, HR, IT, and C-Suite leadership.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-lg overflow-hidden border border-slate-200">
                  <img
                    src="/images/real/celia_studio.jpg"
                    alt="Celia Sandhya Daniels"
                    className="w-full aspect-[4/4.5] object-cover object-top"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ACHIEVEMENTS & APPOINTMENTS */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-[#0B1221] text-white p-8 sm:p-12">
            <div className="max-w-2xl mb-10">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#009FE3] mb-2">
                Honors &amp; Governance
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Achievements &amp; Advisory Boards
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ACHIEVEMENTS.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-lg bg-white/5 border border-white/10 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center gap-2">
                    {item.year && (
                      <span className="text-xs font-mono font-bold text-[#009FE3]">{item.year}</span>
                    )}
                    {item.badge && (
                      <span className="px-2.5 py-0.5 rounded bg-[#EB008B]/20 text-[#FF85CC] text-[10px] font-bold uppercase tracking-wider">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-white leading-snug">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
