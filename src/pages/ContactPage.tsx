import React, { useState } from 'react';
import { Mail, Phone, MapPin, Download, CheckCircle2, ArrowRight, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SITE_CONFIG, CERTIFICATIONS } from '../data/siteData';
import { CapabilitiesModal } from '../components/CapabilitiesModal';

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-3">
                <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
                <span>Inquiries, RFP &amp; Capabilities</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221]">
                Let’s Connect
              </h1>
              <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">
                Reach out for capability briefings, Strategic AI Planning, RFP submissions, and confidential consultations.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCapabilitiesModalOpen(true)}
              className="btn-pink shrink-0 cursor-pointer"
            >
              <span>Capabilities Statement</span>
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. FORM & CONTACT SIDEBAR */}
      <section className="bg-[#F8FAFC] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Panel */}
          <div className="lg:col-span-7 editorial-card p-8 sm:p-10">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#FDF2F8] text-[#EB008B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#0B1221]">
                  Inquiry Received
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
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
                <div>
                  <h2 className="font-extrabold text-2xl text-[#0B1221] mb-1">
                    Send a Confidential Inquiry
                  </h2>
                  <p className="text-xs text-slate-500">
                    We look forward to partnering with your organization. Complete the details below.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Your Name *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#009FE3]"
                    />
                    {errors.name && <p className="text-xs text-[#EB008B] mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Organization *</label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Company or Agency"
                      className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#009FE3]"
                    />
                    {errors.organization && <p className="text-xs text-[#EB008B] mt-1">{errors.organization}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Work Email *</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@organization.com"
                      className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#009FE3]"
                    />
                    {errors.email && <p className="text-xs text-[#EB008B] mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Phone (Optional)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(805) 555-0199"
                      className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#009FE3]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Area of Interest</label>
                  <select
                    value={interestArea}
                    onChange={(e) => setInterestArea(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#009FE3]"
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
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Message *</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your organization's objectives..."
                    className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm focus:outline-none focus:border-[#009FE3]"
                  />
                  {errors.message && <p className="text-xs text-[#EB008B] mt-1">{errors.message}</p>}
                </div>

                <button type="submit" className="btn-pink cursor-pointer">
                  <span>Submit Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-lg bg-[#0B1221] text-white p-8 space-y-5">
              <div className="text-xs font-bold uppercase tracking-widest text-[#009FE3]">
                Direct Headquarters
              </div>
              <h3 className="text-xl font-extrabold text-white">
                {SITE_CONFIG.companyName}
              </h3>
              <div className="space-y-4 text-sm text-slate-300">
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
                  className="flex items-start gap-3 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#EB008B] shrink-0 mt-1" />
                  <span>{SITE_CONFIG.phoneFormatted}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-3 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#009FE3] shrink-0 mt-1" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#EB008B] shrink-0 mt-1" />
                  <span>{SITE_CONFIG.address}</span>
                </div>
              </div>
            </div>

            <div className="editorial-card p-8">
              <div className="text-xs font-bold uppercase tracking-wider text-[#EB008B] mb-4">
                Certified Supplier Credentials
              </div>
              <div className="space-y-2.5">
                {CERTIFICATIONS.map((c) => (
                  <div key={c.name} className="flex items-center justify-between text-xs py-2 border-b border-slate-100 last:border-0">
                    <span className="font-semibold text-[#0B1221] flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#007BB5]" />
                      {c.name}
                    </span>
                    <span className="font-mono text-slate-500">{c.code}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CapabilitiesModal isOpen={capabilitiesModalOpen} onClose={() => setCapabilitiesModalOpen(false)} />
    </div>
  );
};

export default ContactPage;
