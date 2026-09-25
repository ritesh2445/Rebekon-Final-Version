import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle2, Mail, Phone, MapPin, Sparkles, ArrowRight, ShieldCheck, HeartHandshake, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SITE_CONFIG } from '../data/siteData';

export const BookOnlinePage: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState('Healthcare & Clinical Trials');
  const [selectedDate, setSelectedDate] = useState('2026-10-05');
  const [selectedTime, setSelectedTime] = useState('10:00 AM PST');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const timeSlots = [
    '09:00 AM PST',
    '10:00 AM PST',
    '11:30 AM PST',
    '01:30 PM PST',
    '03:00 PM PST',
    '04:30 PM PST'
  ];

  const topics = [
    'Healthcare & Clinical Trials Equity',
    'Workplace DEIB Gap Assessment',
    'Executive Keynote or Workshop Booking',
    'Trans & Gender-Diverse Policy Audit',
    'Strategic AI Planning in Healthcare',
    'General Partnership / Other'
  ];

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!fullName.trim()) errs.fullName = 'Please enter your full name';
    if (!email.trim() || !email.includes('@')) errs.email = 'Please provide a valid work email';
    if (!organization.trim()) errs.organization = 'Please provide your organization name';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      confetti({
        particleCount: 75,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#EC4899', '#0066FF', '#FFFFFF']
      });
    } catch {
      // safe fallback
    }

    setSubmitted(true);
  };

  return (
    <div className="bg-[#FFFFFF] text-slate-900 font-sans">
      {/* =========================================================================
          1. HERO HEADER (ROYAL BLUE BACKDROP WITH CELIA'S PHOTO BADGE)
         ========================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-20 bg-[#001F4D] text-white border-b border-blue-900">
        <div className="absolute top-0 right-0 w-32 sm:w-64 h-2 bg-[#EC4899] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <img
                src="/images/real/celia_founder_avatar.jpg?v=10"
                alt="Celia Sandhya Daniels"
                className="w-20 h-20 rounded-full object-cover border-3 border-[#EC4899] shadow-xl"
              />
              <span className="absolute bottom-0 right-0 w-5 h-5 bg-[#0066FF] rounded-full border-2 border-white" />
            </div>
          </div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-3">
            Confidential Advisory Intake
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight max-w-4xl mx-auto">
            Schedule An Executive Strategy Consultation
          </h1>
          <p className="text-blue-100 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl mx-auto font-normal">
            Schedule an introductory consultation directly with Celia Sandhya Daniels to explore how Rebekon Consulting can support your executive leadership, clinical protocols, or DEI roadmap.
          </p>
        </div>
      </section>

      {/* =========================================================================
          2. BOOKING FORM & DIRECT CONTACT (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Direct Contact & Guarantees */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-[#001F4D] p-8 rounded-2xl text-white space-y-6 border border-blue-900 shadow-xl">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-1">
                    Direct Coordination
                  </span>
                  <h3 className="font-extrabold text-xl text-white">
                    Need Immediate Assistance?
                  </h3>
                  <p className="text-xs text-blue-100 mt-2 leading-relaxed">
                    Prefer direct email or phone? Our executive team responds within 24 business hours.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 hover:border-[#EC4899] transition-colors"
                  >
                    <div className="w-8 h-8 rounded bg-[#EC4899] text-white flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="text-xs">
                      <div className="text-slate-400">Direct Telephone</div>
                      <div className="font-bold text-white">({SITE_CONFIG.phone.slice(0,3)}) {SITE_CONFIG.phone.slice(4,7)}-{SITE_CONFIG.phone.slice(8)}</div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 hover:border-[#0066FF] transition-colors"
                  >
                    <div className="w-8 h-8 rounded bg-[#0066FF] text-white flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="text-xs">
                      <div className="text-slate-400">Executive Email</div>
                      <div className="font-bold text-white">{SITE_CONFIG.email}</div>
                    </div>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/10 text-xs text-blue-200 space-y-2">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#0066FF]" />
                    <span>Strict Executive Confidentiality (NDA on request)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#EC4899]" />
                    <span>NGLCC Certified LGBTBE (#30210)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Consultation Booking Form */}
            <div className="lg:col-span-8">
              <div className="editorial-card-white p-8 sm:p-12 shadow-2xl">
                {submitted ? (
                  <div className="p-8 text-center bg-slate-50 rounded-xl border border-slate-200 animate-in fade-in">
                    <div className="w-16 h-16 rounded-full bg-[#EC4899]/10 text-[#EC4899] flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
                      Consultation Request Confirmed
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed mb-6">
                      Thank you, <strong className="text-slate-900">{fullName}</strong>. We have registered your session request for <strong className="text-slate-900">{selectedTopic}</strong>. An executive calendar invitation will be sent to <strong className="text-slate-900">{email}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-outline-navy text-xs uppercase tracking-wider py-2.5 px-6"
                    >
                      Book Another Time
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBooking} className="space-y-6">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-1">
                        Step 1
                      </span>
                      <h4 className="text-lg font-bold text-slate-900 mb-3">
                        Select Advisory Focus
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {topics.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSelectedTopic(t)}
                            className={`p-3 rounded text-left text-xs font-bold border transition-colors cursor-pointer ${
                              selectedTopic === t
                                ? 'bg-[#EC4899] text-white border-[#EC4899]'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Dr. Alex Morgan"
                          className="w-full px-4 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899]"
                        />
                        {errors.fullName && <p className="text-xs text-[#EC4899] mt-1">{errors.fullName}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@organization.com"
                          className="w-full px-4 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899]"
                        />
                        {errors.email && <p className="text-xs text-[#EC4899] mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Organization / Company *
                        </label>
                        <input
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Organization name"
                          className="w-full px-4 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899]"
                        />
                        {errors.organization && <p className="text-xs text-[#EC4899] mt-1">{errors.organization}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full px-4 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Preferred Time Slot
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setSelectedTime(time)}
                            className={`py-2 px-3 rounded text-center text-xs font-mono font-bold border transition-colors cursor-pointer ${
                              selectedTime === time
                                ? 'bg-[#0066FF] text-white border-[#0066FF]'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Discussion Objectives / Notes
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Key questions, project timeline, or specific challenges..."
                        className="w-full px-4 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-solid-pink w-full py-4 text-xs uppercase tracking-wider font-extrabold shadow-xl shadow-[#EC4899]/30 cursor-pointer"
                    >
                      <span>Confirm Consultation Request</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookOnlinePage;
