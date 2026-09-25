import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, CheckCircle2, Calendar, Users, Cpu, Heart, ArrowRight, Check } from 'lucide-react';

export const TopicsPage: React.FC = () => {
  const workshopTracks = [
    {
      title: 'Inclusive Workplace & Enterprise Allyship',
      audience: 'ERGs, HR, DEI Councils, Recruiters, IT, Corporate Communications & Diverse Suppliers',
      description: 'Interactive workshops moving teams from passive awareness to courageous, active allyship. Addresses workplace pronouns, micro-behaviors, safe bathroom and facility norms, and executive sponsorship.',
      icon: Users,
      badge: 'ENTERPRISE & ERG',
      color: '#EC4899'
    },
    {
      title: 'Humanizing Healthcare & Affirming Patient Care',
      audience: 'Healthcare Professionals, Medical Insurance, and Life Sciences Companies',
      description: 'Clinical and administrative workshops focused on Gender-Affirming Care, intersectional disparities, and HIV/AIDS care for LGBTQ+ patients across diverse racial and socio-economic backgrounds.',
      icon: Heart,
      badge: 'CLINICAL & PAYORS',
      color: '#0066FF'
    },
    {
      title: 'Inclusive Clinical Research & AI / ML Equity',
      audience: 'Clinical Trial Investigators, Biopharma Protocol Designers, Data Scientists & Regulators',
      description: 'Examines algorithmic bias, representation gaps in modern machine learning models, and actionable strategies for building diverse, trust-centered clinical trial patient cohorts.',
      icon: Cpu,
      badge: 'TECH & BIOPHARMA',
      color: '#EC4899'
    }
  ];

  return (
    <div className="bg-[#FFFFFF] text-slate-900 font-sans">
      {/* =========================================================================
          1. HERO HEADER (ROYAL BLUE BACKDROP)
         ========================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-20 bg-[#001F4D] text-white border-b border-blue-900">
        <div className="absolute top-0 right-0 w-32 sm:w-64 h-2 bg-[#EC4899] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-3">
              Educate: Trainings & Keynotes
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Workshops, Masterclasses & Keynotes
            </h1>
            <p className="text-blue-100 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl font-normal">
              Tailored learning experiences that dismantle stereotypes, empower employee resource groups (ERGs), and equip leaders with tactical allyship frameworks from the frontline to the boardroom.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-8">
              <Link
                to="/book-online"
                className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold py-3.5 px-6 shadow-xl shadow-[#EC4899]/30"
              >
                <Calendar className="w-4 h-4 mr-1.5" />
                <span>Book a Workshop / Keynote</span>
              </Link>
              <Link
                to="/media"
                className="btn-outline-white text-xs uppercase tracking-wider font-extrabold py-3.5 px-6"
              >
                <span>Watch Speaking Clips</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. WORKSHOP TRACKS (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-widest text-[#0066FF] uppercase block mb-1">
              Curriculum Tracks
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              Transformative Learning for Every Function
            </h2>
            <div className="w-16 h-1 bg-[#EC4899] mx-auto mb-4" />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              All sessions are customized to your organizational maturity, industry compliance, and participant roles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workshopTracks.map((track, idx) => {
              const Icon = track.icon;
              return (
                <div
                  key={idx}
                  className="editorial-card-white p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-white" style={{ backgroundColor: track.color }}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest block mb-1" style={{ color: track.color }}>
                      {track.badge}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {track.title}
                    </h3>
                    <div className="text-xs font-semibold text-slate-500 mb-4">
                      Target Audience: <span className="text-slate-700">{track.audience}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {track.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100">
                    <Link
                      to="/book-online"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider hover:underline"
                      style={{ color: track.color }}
                    >
                      <span>Inquire Session</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CLOSING CTA BANNER WITH CELIA'S REAL SPEAKING PHOTO
         ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#001F4D] text-white border-t border-blue-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <img
                src="/images/real/celia_official_speaker.jpg"
                alt="Celia Sandhya Daniels — Keynote Speaker"
                className="w-24 h-24 rounded-full object-cover object-top border-4 border-[#EC4899] shadow-2xl"
              />
              <span className="absolute bottom-1 right-1 w-6 h-6 bg-[#0066FF] rounded-full border-2 border-white flex items-center justify-center text-[10px]">
                ★
              </span>
            </div>
          </div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
            Elevate Your Organization
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">
            Bring Celia Sandhya Daniels to Your Next Event
          </h2>
          <p className="text-sm sm:text-base text-blue-100 mb-8 max-w-2xl mx-auto">
            Book an unforgettable executive keynote, panel discussion, or hands-on corporate workshop with an authentic industry pioneer.
          </p>
          <Link
            to="/book-online"
            className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold px-8 py-3.5 shadow-xl shadow-[#EC4899]/30"
          >
            Check Availability & Request Speaking
          </Link>
        </div>
      </section>
    </div>
  );
};

export default TopicsPage;
