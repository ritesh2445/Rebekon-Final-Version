import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Building, FileCheck, Scale, Check } from 'lucide-react';

export const PoliciesPage: React.FC = () => {
  const policySections = [
    {
      title: 'Best Practices & Manager Support',
      icon: ShieldCheck,
      items: [
        'Guidance for all employees across your organization',
        'Guidance for transitioning employees and managers of transitioning employees',
        'State guidelines and employment rights for TGI individuals',
        'Foundations of workplace allyship and psychological safety'
      ]
    },
    {
      title: 'Privacy, Confidentiality & Facilities',
      icon: Building,
      items: [
        'Coming out at work: rights, responsibilities & confidentiality',
        'Specific policies: names/pronouns, employee records, leave & dress code',
        'Professional license updates and restroom / locker room access standards',
        'Creating a safe physical and digital workplace environment'
      ]
    },
    {
      title: 'Transition-Related Care & Benefits',
      icon: Scale,
      items: [
        'Definitions of transition — Social, Legal, and Medical pathways',
        'Supporting transgender and gender-diverse staff choosing social transition',
        'Aligning TGI employee benefits with Payors and Healthcare Providers',
        'HR process workflow, team coordination & official start-day announcements'
      ]
    },
    {
      title: 'Training & Ongoing Awareness',
      icon: FileCheck,
      items: [
        'Transgender and gender-variant awareness trainings across departments',
        'Structured Allyship & LGBTQ+ Medical/Mental Health trainings',
        'Year-round community touchpoints beyond seasonal observances',
        'Ongoing follow-up and periodic post-transition check-ins'
      ]
    }
  ];

  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-white pt-14 pb-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B] mb-4">
              <span className="h-2 w-2 rounded-full bg-[#009FE3]" />
              <span>Governance · Policy Guidelines for the TGI Community</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
              Policy &amp; Transition Guidelines
            </h1>
            <p className="text-[#162238] text-base sm:text-lg mt-4 leading-relaxed max-w-2xl">
              Does your organization have current policies and transition guidelines for the TGI (Trans, Gender-Expansive, and Intersex) community? Based on current research and terminology, we help move the needle with confidence.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-8">
              <Link to="/book-online" className="btn-pink">
                <span>Request Policy Audit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-outline-ink">
                <span>Get in Touch</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POLICY ARCHITECTURE CARDS */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {policySections.map((sec, idx) => {
            const Icon = sec.icon;
            const isPink = idx % 2 === 0;
            return (
              <div
                key={sec.title}
                className={`editorial-card p-8 flex flex-col justify-between border-t-4 ${
                  isPink ? 'border-t-[#EB008B]' : 'border-t-[#009FE3]'
                }`}
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-md flex items-center justify-center mb-5 ${
                      isPink ? 'bg-[#FDF2F8] text-[#EB008B]' : 'bg-[#E6F6FD] text-[#007BB5]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1221] mb-5">
                    {sec.title}
                  </h2>
                  <ul className="space-y-3 text-sm text-[#162238]">
                    {sec.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isPink ? 'text-[#EB008B]' : 'text-[#007BB5]'
                          }`}
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default PoliciesPage;
