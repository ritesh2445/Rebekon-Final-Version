import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, Phone, ArrowRight, Check, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SITE_CONFIG } from '../data/siteData';

const BOOKING_SERVICES = [
  {
    id: 'general',
    title: 'General Consultation',
    subtitle: 'Educate · Engage · Empower',
    duration: '30 min · Available online'
  },
  {
    id: 'healthcare',
    title: 'Humanizing Healthcare Consultation',
    subtitle: 'Redefining DEIB from the Bathroom to the Boardroom',
    duration: '30 min · Available online'
  },
  {
    id: 'coffee',
    title: 'Virtual Coffee',
    subtitle: "Let's Chat — Strategic AI, Keynotes & Partnerships",
    duration: '30 min · Available online'
  }
];

export const BookOnlinePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [selectedService, setSelectedService] = useState('General Consultation');
  const [selectedDate, setSelectedDate] = useState('2026-12-10');
  const [selectedTime, setSelectedTime] = useState('10:00 AM PST');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const srvParam = searchParams.get('service');
    const trackParam = searchParams.get('track');
    const topicParam = searchParams.get('topic');
    if (srvParam) {
      const match = BOOKING_SERVICES.find((s) => s.id === srvParam);
      if (match) setSelectedService(match.title);
    }
    if (trackParam) {
      setNotes(`Requested focus: ${trackParam}`);
    } else if (topicParam) {
      setNotes(`Requested workshop/keynote: ${topicParam}`);
    }
  }, [searchParams]);

  const timeSlots = [
    '09:00 AM PST',
    '10:00 AM PST',
    '11:30 AM PST',
    '01:30 PM PST',
    '03:00 PM PST',
    '04:30 PM PST'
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
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#EB008B', '#009FE3', '#FFFFFF']
      });
    } catch {
      // safe fallback
    }
    setSubmitted(true);
  };

  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-white pt-14 pb-12 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-5">
            <img
              src="/images/real/celia_founder_avatar.jpg?v=10"
              alt="Celia Sandhya Daniels"
              className="w-20 h-20 rounded-full object-cover border-2 border-[#EB008B] shadow-sm"
            />
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-3">
            <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
            <span>Direct Scheduling · Online Advisory</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221]">
            Schedule a Consultation
          </h1>
          <p className="text-slate-600 text-base sm:text-lg mt-3 max-w-2xl mx-auto">
            Book a 30-minute strategic consultation directly with {SITE_CONFIG.founder} for AI Planning, Health Equity, or Workplace DEIB.
          </p>
        </div>
      </section>

      {/* 2. BOOKING FORM */}
      <section className="bg-[#F8FAFC] py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="editorial-card p-10 text-center space-y-5 max-w-2xl mx-auto">
              <div className="w-14 h-14 rounded-full bg-[#FDF2F8] text-[#EB008B] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1221]">
                Consultation Request Received
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Thank you, <strong>{fullName}</strong> ({organization}). Your request for{' '}
                <strong>{selectedService}</strong> on <strong>{selectedDate}</strong> at{' '}
                <strong>{selectedTime}</strong> has been logged. We will confirm via <strong>{email}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-outline-ink cursor-pointer"
              >
                Schedule Another Session
              </button>
            </div>
          ) : (
            <form onSubmit={handleBooking} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 7 cols */}
              <div className="lg:col-span-7 editorial-card p-8 space-y-6">
                <div>
                  <h2 className="text-lg font-extrabold text-[#0B1221] mb-3">
                    1. Select Advisory Session
                  </h2>
                  <div className="space-y-2.5">
                    {BOOKING_SERVICES.map((srv) => {
                      const active = selectedService === srv.title;
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => setSelectedService(srv.title)}
                          className={`w-full text-left p-4 rounded-md border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                            active
                              ? 'bg-[#0B1221] text-white border-[#0B1221]'
                              : 'bg-white text-[#0B1221] border-slate-200 hover:border-[#009FE3]'
                          }`}
                        >
                          <div>
                            <div className="font-bold text-sm">{srv.title}</div>
                            <div className={`text-xs mt-0.5 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                              {srv.subtitle}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className={`text-[11px] font-medium flex items-center gap-1 ${active ? 'text-[#009FE3]' : 'text-slate-500'}`}>
                              <Clock className="w-3 h-3" />
                              30m
                            </span>
                            {active && <Check className="w-4 h-4 text-[#EB008B]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      2. Preferred Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm text-[#0B1221] focus:outline-none focus:border-[#009FE3]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      3. Time Slot (PST)
                    </label>
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm text-[#0B1221] bg-white focus:outline-none focus:border-[#009FE3]"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <h2 className="text-lg font-extrabold text-[#0B1221]">
                    4. Your Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name *</label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#009FE3]"
                      />
                      {errors.fullName && <p className="text-xs text-[#EB008B] mt-1">{errors.fullName}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Work Email *</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#009FE3]"
                      />
                      {errors.email && <p className="text-xs text-[#EB008B] mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Organization *</label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Organization or Enterprise Name"
                      className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#009FE3]"
                    />
                    {errors.organization && <p className="text-xs text-[#EB008B] mt-1">{errors.organization}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Consultation Notes (Optional)</label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share your goals, timeline, or RFP context..."
                      className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#009FE3]"
                    />
                  </div>
                </div>

                <button type="submit" className="btn-pink w-full justify-center cursor-pointer">
                  <span>Confirm Consultation Request</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Right 5 cols: Summary & Direct Contact */}
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-lg bg-[#0B1221] text-white p-7 space-y-4">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#009FE3]">
                    Booking Summary
                  </div>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-slate-400">Session</span>
                      <span className="font-bold text-right">{selectedService}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-slate-400">Date</span>
                      <span className="font-bold">{selectedDate}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-slate-400">Time</span>
                      <span className="font-bold text-[#EB008B]">{selectedTime}</span>
                    </div>
                  </div>
                </div>

                <div className="editorial-card p-7 space-y-3 text-sm">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#007BB5]">
                    Need Immediate Assistance?
                  </div>
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2.5 font-semibold text-[#0B1221] hover:text-[#EB008B]"
                  >
                    <Phone className="w-4 h-4 text-[#EB008B]" />
                    <span>{SITE_CONFIG.phoneFormatted}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-2.5 font-semibold text-[#0B1221] hover:text-[#007BB5]"
                  >
                    <Mail className="w-4 h-4 text-[#007BB5]" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default BookOnlinePage;
