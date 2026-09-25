import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, CheckCircle2, ArrowRight, HeartHandshake, Mic, Sparkles, Briefcase, FileCheck, Check } from 'lucide-react';

export const ResourcesPage: React.FC = () => {
  const empowermentPrograms = [
    {
      title: 'Resume Building & Personal Branding',
      description: 'One-on-one and cohort sessions tailored for transgender, non-binary, and intersectional job seekers navigating career transitions and legal name updates.',
      icon: FileCheck,
      color: '#EC4899'
    },
    {
      title: 'Job Readiness & Interview Coaching',
      description: 'Preparing candidates with confidence, interviewing strategies, negotiating affirming benefits, and evaluating prospective employer safety.',
      icon: Briefcase,
      color: '#0066FF'
    },
    {
      title: 'Diverse Job Fairs & Corporate Matchmaking',
      description: 'Partnering with certified diversity employers, NGLCC affiliates, and Fortune 100 enterprise ERGs seeking qualified underrepresented talent.',
      icon: HeartHandshake,
      color: '#EC4899'
    },
    {
      title: 'Mentorship & Wrap-Around Services',
      description: 'Connecting community members with holistic support networks, legal aid referrals, mental health professionals, and gender-affirming healthcare guidance.',
      icon: Sparkles,
      color: '#0066FF'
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
              Empower: Community & Advocacy
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Resources & Advocacy Initiatives
            </h1>
            <p className="text-blue-100 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl font-normal">
              Advancing human dignity through public speaking, community advocacy with policymakers, and grassroots empowerment events that open doors to economic self-sufficiency.
            </p>
            <div className="pt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/book-online"
                className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold py-3.5 px-6 shadow-xl shadow-[#EC4899]/30"
              >
                <Calendar className="w-4 h-4 mr-1.5" />
                <span>Book a Speaking Event</span>
              </Link>
              <Link
                to="/blogs"
                className="btn-outline-white text-xs uppercase tracking-wider font-extrabold py-3.5 px-6"
              >
                <span>Read Insights & Articles</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. KEYNOTE & PUBLIC SPEAKING (CRISP WHITE BACKGROUND WITH REAL PHOTOS)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#0066FF] block mb-1">
                Keynotes & Panels
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Community Awareness & Public Speaking
              </h2>
              <div className="w-16 h-1 bg-[#EC4899] mb-4" />
              <p className="text-slate-600 text-base leading-relaxed">
                Celia Sandhya Daniels delivers inspiring keynote presentations, moderates high-stakes executive panels, and speaks at global corporate conferences, universities, and healthcare symposia.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900">
                  <Check className="w-5 h-5 text-[#EC4899] shrink-0" />
                  <span>"From the Bathroom to the Boardroom: Building Genuine Belonging"</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900">
                  <Check className="w-5 h-5 text-[#0066FF] shrink-0" />
                  <span>"Health Equity & Intersectionality in Clinical Research"</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900">
                  <Check className="w-5 h-5 text-[#0066FF] shrink-0" />
                  <span>"Courageous Allyship: Moving Beyond Performative Corporate Gestures"</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-100">
                <img
                  src="/images/real/conference_stage.jpg"
                  alt="Celia Daniels Keynote on Stage"
                  className="w-full aspect-[4/3] object-cover filter contrast-110"
                />
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
                <img
                  src="/images/real/celia_founder_avatar.jpg?v=10"
                  alt="Celia Sandhya Daniels"
                  className="w-10 h-10 rounded-full object-cover border border-[#EC4899]"
                />
                <div className="text-xs text-slate-700">
                  <strong className="text-slate-900">Celia Sandhya Daniels</strong> • Keynote Speaker & Executive DEI Strategist
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. EMPOWERMENT PROGRAMS (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
              Actionable Initiatives
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              Community Empowerment Programs
            </h2>
            <div className="w-16 h-1 bg-[#0066FF] mx-auto mb-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {empowermentPrograms.map((program, idx) => {
              const Icon = program.icon;
              return (
                <div
                  key={idx}
                  className="editorial-card-white p-8 flex flex-col justify-between"
                >
                  <div>
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-white"
                      style={{ backgroundColor: program.color }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {program.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {program.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 text-right">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider hover:underline"
                      style={{ color: program.color }}
                    >
                      <span>Inquire Collaboration</span>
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
          4. CLOSING CTA BANNER
         ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#001F4D] text-white border-t border-blue-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
            Get Involved
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">
            Partner With Rebekon on Community Initiatives
          </h2>
          <p className="text-sm sm:text-base text-blue-100 mb-8 max-w-2xl mx-auto">
            We collaborate with civic organizations, healthcare clinics, and diverse supplier networks.
          </p>
          <Link
            to="/contact"
            className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold px-8 py-3.5 shadow-xl shadow-[#EC4899]/30"
          >
            Contact Advocacy Office
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;
