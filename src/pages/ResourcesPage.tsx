import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, ExternalLink, HeartHandshake, Briefcase, Sparkles, FileCheck } from 'lucide-react';

export const ResourcesPage: React.FC = () => {
  const crisisHotlines = [
    { name: 'The National Suicide Prevention Lifeline', contact: '800-273-TALK (8255) / 988' },
    { name: 'Trans Lifeline', contact: '877-565-8860' },
    { name: 'The Trevor Project 24/7/365 Lifeline', contact: '866-4-U-TREVOR (866-488-7386)' }
  ];

  const empowermentPrograms = [
    {
      title: 'Resume Building & Personal Branding',
      description:
        'Sessions tailored for transgender, gender-diverse, and intersectional job seekers navigating career transitions and inclusive interviewing.',
      icon: FileCheck
    },
    {
      title: 'Job Readiness & Workplace Toolkits',
      description:
        'Preparing candidates and managers using the Trans and Gender Diverse Toolkit for Employers and OSHA restroom best practices.',
      icon: Briefcase
    },
    {
      title: 'US & Global Trans Economic Empowerment',
      description:
        'Connecting talent with supportive networks including Trans Can Work, TransTech Social Enterprises, Sahodari Foundation, Pride Circle, and Peri Ferry.',
      icon: HeartHandshake
    },
    {
      title: 'Ventura & California Community Advocacy',
      description:
        'Partnering with California vs Hate Hotline, Ventura County Family Justice Center, PFLAG Ventura County, and Stonewall Democrats.',
      icon: Sparkles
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
              <span>Empower · Resources &amp; Support</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
              Resources &amp; Community Support
            </h1>
            <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl">
              Curated crisis lifelines, transgender advocacy directories, workplace toolkits, and economic empowerment resources curated by Celia Sandhya Daniels.
            </p>
            <div className="pt-8 flex flex-wrap items-center gap-4">
              <Link to="/book-online" className="btn-pink">
                <span>Book a Speaking Event</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/blogs" className="btn-outline-ink">
                <span>Read Insights &amp; Articles</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CRISIS SUPPORT HOTLINES */}
      <section className="bg-[#F8FAFC] py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-[#0B1221] text-white p-8 sm:p-10">
            <div className="text-xs font-bold uppercase tracking-widest text-[#009FE3] mb-2">
              24/7 Crisis Support for LGBTQ+ &amp; TGI Communities
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
              Immediate Crisis &amp; Helpline Resources
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {crisisHotlines.map((line) => (
                <div key={line.name} className="p-5 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 text-[#EB008B] text-xs font-bold mb-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Direct Helpline</span>
                  </div>
                  <div className="font-bold text-sm text-white">{line.name}</div>
                  <div className="text-sm font-mono text-[#009FE3] mt-1">{line.contact}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. EMPOWERMENT & ORGANIZATIONAL RESOURCES */}
      <section className="bg-white py-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {empowermentPrograms.map((program, idx) => {
            const Icon = program.icon;
            const isPink = idx % 2 === 0;
            return (
              <div key={program.title} className="editorial-card p-8 flex flex-col justify-between">
                <div>
                  <div
                    className={`w-11 h-11 rounded-md flex items-center justify-center mb-5 ${
                      isPink ? 'bg-[#FDF2F8] text-[#EB008B]' : 'bg-[#E6F6FD] text-[#007BB5]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0B1221] mb-3">{program.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {program.description}
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EB008B] hover:text-[#C70074]"
                >
                  <span>Collaborate With Rebekon</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. KEY DIRECTORIES */}
      <section className="bg-[#F8FAFC] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="editorial-card p-8 sm:p-10">
            <h3 className="text-2xl font-extrabold text-[#0B1221] mb-5">
              Advocacy &amp; Economic Empowerment Partners Featured on Rebekon.com
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {[
                { name: 'Transgender Law Center (TLC)', url: 'https://transgenderlawcenter.org' },
                { name: 'National Center for Transgender Equality', url: 'https://transequality.org' },
                { name: 'TransLatina Coalition', url: 'https://www.translatinacoalition.org' },
                { name: 'Trans Can Work / TransWork', url: 'https://transcanwork.org' },
                { name: 'Sahodari Foundation (India)', url: 'https://sahodari.org' },
                { name: 'UCLA Williams Institute Workplace Research', url: 'https://williamsinstitute.law.ucla.edu' }
              ].map((org) => (
                <a
                  key={org.name}
                  href={org.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-md bg-[#F8FAFC] border border-slate-200 hover:border-[#EB008B] text-[#0B1221] font-semibold transition-colors"
                >
                  <span>{org.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#EB008B]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;
