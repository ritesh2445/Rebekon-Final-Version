import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Download, CheckCircle2, ArrowRight, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SITE_CONFIG, CERTIFICATIONS } from '../data/siteData';
import { CapabilitiesModal } from '../components/CapabilitiesModal';
import { MaskedReveal } from '../components/MotionPrimitives';

export const ContactPage: React.FC = () => {
  const [capabilitiesModalOpen, setCapabilitiesModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interestArea, setInterestArea] = useState('Strategic AI Planning & Execution');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!name.trim()) errs.name = 'Please provide your name';
    if (!organization.trim()) errs.organization = 'Please provide your organization';
    if (!email.trim() || !email.includes('@')) errs.email = 'Please provide a valid email';
    if (!message.trim()) errs.message = 'Please include a brief message';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#EB008B', '#009FE3', '#FFFFFF'],
      });
    } catch {
      // safe fallback
    }
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F5F6F8] text-[#0B1221] min-h-screen">
      {/* 1. VIBRANT COLOR-WASH HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EDF6FD] via-[#F7F6FA] to-[#FCEEF6] py-16 lg:py-22 border-b border-[#0B1221]/12">
        <div className="pointer-events-none absolute -top-24 right-[10%] w-[420px] h-[420px] rounded-full bg-[#EB008B]/14 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-[8%] w-[380px] h-[380px] rounded-full bg-[#009FE3]/16 blur-3xl" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/90 border border-[#009FE3]/35 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#007BB5]">
                Inquiries, RFP &amp; Capabilities
              </span>
              <MaskedReveal>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1221]">
                  Let’s <span className="text-[#EB008B]">Connect</span>
                </h1>
              </MaskedReveal>
              <p className="text-[#162238] text-base sm:text-lg leading-relaxed">
                Reach out for capability briefings, Strategic AI Planning, RFP submissions, and confidential consultations.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCapabilitiesModalOpen(true)}
              className="btn-pink rounded-full px-7 shrink-0 cursor-pointer shadow-md"
            >
              <span>Capabilities Statement</span>
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. FORM & CONTACT SIDEBAR */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 rounded-2xl bg-white border border-[#0B1221]/12 shadow-xl p-8 sm:p-10"
          >
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#FDF2F8] text-[#EB008B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#0B1221]">
                  Inquiry Received
                </h2>
                <p className="text-sm text-[#162238] max-w-md mx-auto">
                  Thank you, <strong>{name}</strong>. We have logged your inquiry regarding{' '}
                  <strong>{interestArea}</strong> and will respond to <strong>{email}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-outline-ink cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="pb-4 border-b border-[#0B1221]/10">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#EB008B]">
                    Direct Advisory Intake
                  </span>
                  <h2 className="font-extrabold text-2xl sm:text-3xl text-[#0B1221] mt-1">
                    Send a Confidential Inquiry
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-[#0B1221] mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F6F8] border border-[#0B1221]/15 text-sm text-[#0B1221] focus:outline-none focus:border-[#009FE3] focus:bg-white transition-colors"
                    />
                    {errors.name && <p className="text-xs font-bold text-[#EB008B] mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-[#0B1221] mb-1.5">Organization *</label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Company or Agency"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F6F8] border border-[#0B1221]/15 text-sm text-[#0B1221] focus:outline-none focus:border-[#009FE3] focus:bg-white transition-colors"
                    />
                    {errors.organization && <p className="text-xs font-bold text-[#EB008B] mt-1">{errors.organization}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-[#0B1221] mb-1.5">Work Email *</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@organization.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F6F8] border border-[#0B1221]/15 text-sm text-[#0B1221] focus:outline-none focus:border-[#009FE3] focus:bg-white transition-colors"
                    />
                    {errors.email && <p className="text-xs font-bold text-[#EB008B] mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-[#0B1221] mb-1.5">Phone (Optional)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(805) 555-0199"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F6F8] border border-[#0B1221]/15 text-sm text-[#0B1221] focus:outline-none focus:border-[#009FE3] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#0B1221] mb-1.5">Area of Interest</label>
                  <select
                    value={interestArea}
                    onChange={(e) => setInterestArea(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F6F8] border border-[#0B1221]/15 text-sm font-semibold text-[#0B1221] focus:outline-none focus:border-[#009FE3] focus:bg-white transition-colors"
                  >
                    <option>Strategic AI Planning &amp; Execution</option>
                    <option>Health Equity &amp; Inclusive Clinical Trials</option>
                    <option>Workplace DEIB (Bathroom to Boardroom)</option>
                    <option>TGI Policy &amp; Transition Guidelines</option>
                    <option>Keynote Speaking / Workshop</option>
                    <option>RFP / Supplier Diversity Procurement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#0B1221] mb-1.5">Message *</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your organization's objectives..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F6F8] border border-[#0B1221]/15 text-sm text-[#0B1221] focus:outline-none focus:border-[#009FE3] focus:bg-white transition-colors"
                  />
                  {errors.message && <p className="text-xs font-bold text-[#EB008B] mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#EB008B] to-[#C70074] hover:from-[#009FE3] hover:to-[#EB008B] text-white text-sm font-extrabold px-8 py-3.5 shadow-lg transition-all cursor-pointer"
                >
                  <span>Submit Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>

          {/* Right Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="relative rounded-2xl bg-[#0B1221] text-white p-8 space-y-5 shadow-xl overflow-hidden">
              <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#009FE3]/20 blur-3xl" />
              <div className="relative z-10 space-y-5">
                <span className="inline-block px-3 py-1 rounded-full bg-[#009FE3]/20 border border-[#009FE3]/40 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#009FE3]">
                  Direct Headquarters
                </span>
                <h3 className="text-2xl font-extrabold text-white">
                  {SITE_CONFIG.companyName}
                </h3>
                <div className="space-y-4 text-sm font-semibold text-[#E2EEFA]">
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#EB008B] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#EB008B] shrink-0" />
                    <span className="text-white">{SITE_CONFIG.phoneFormatted}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#009FE3] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#009FE3] shrink-0" />
                    <span className="text-white">{SITE_CONFIG.email}</span>
                  </a>
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <MapPin className="w-4 h-4 text-[#EB008B] shrink-0 mt-0.5" />
                    <span>{SITE_CONFIG.address}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-white to-[#FDF2F8]/80 border border-[#EB008B]/25 p-8 shadow-sm">
              <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#EB008B] mb-4">
                Certified Supplier Credentials
              </div>
              <div className="space-y-2.5">
                {CERTIFICATIONS.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center justify-between text-xs py-2.5 border-b border-[#0B1221]/8 last:border-0"
                  >
                    <span className="font-bold text-[#0B1221] flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#009FE3]" />
                      {c.name}
                    </span>
                    <span className="font-mono font-bold text-[#007BB5]">{c.code}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CapabilitiesModal isOpen={capabilitiesModalOpen} onClose={() => setCapabilitiesModalOpen(false)} />
    </div>
  );
};

export default ContactPage;
