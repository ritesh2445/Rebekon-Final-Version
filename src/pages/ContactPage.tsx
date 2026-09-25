import React, { useState } from 'react';
import { Mail, Phone, MapPin, Download, CheckCircle2, Send, ShieldCheck, Sparkles, Check, ArrowRight } from 'lucide-react';
import { LinkedinIcon, YoutubeIcon, FacebookIcon, InstagramIcon } from '../components/SocialIcons';
import confetti from 'canvas-confetti';
import { SITE_CONFIG, CERTIFICATIONS, NAICS_CODES } from '../data/siteData';
import { CapabilitiesModal } from '../components/CapabilitiesModal';

export const ContactPage: React.FC = () => {
  const [capabilitiesModalOpen, setCapabilitiesModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interestArea, setInterestArea] = useState('Healthcare & Clinical Trials');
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
        particleCount: 65,
        spread: 70,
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
          1. HERO HEADER (ROYAL BLUE BACKDROP)
         ========================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-20 bg-[#001F4D] text-white border-b border-blue-900">
        <div className="absolute top-0 right-0 w-32 sm:w-64 h-2 bg-[#EC4899] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-3">
            Inquiries, RFP & Capabilities
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight max-w-4xl mx-auto">
            Contact Rebekon Consulting LLC
          </h1>
          <p className="text-blue-100 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl mx-auto font-normal">
            Reach out for capability briefings, RFP inquiries, diverse supplier registration, and confidential advisory consultations.
          </p>
        </div>
      </section>

      {/* =========================================================================
          2. CAPABILITIES STATEMENT PROMO BANNER (ROYAL NAVY THEME)
         ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 -mt-8 relative z-20">
        <div className="bg-[#001838] border border-blue-900 rounded-2xl p-6 sm:p-8 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF]">
              Official Procurement Documentation
            </span>
            <h3 className="font-extrabold text-xl sm:text-2xl text-white">
              Download Rebekon Capabilities Statement
            </h3>
            <p className="text-blue-100 text-xs sm:text-sm max-w-xl">
              Includes full NAICS classifications, NGLCC/CPUC certifications, core competencies, and past performance.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCapabilitiesModalOpen(true)}
            className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold py-3.5 px-6 shadow-xl shadow-[#EC4899]/30 cursor-pointer shrink-0"
          >
            <Download className="w-4 h-4 mr-1.5" />
            <span>Download Statement (PDF)</span>
          </button>
        </div>
      </section>

      {/* =========================================================================
          3. MAIN CONTACT FORM & DETAILS (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Form */}
            <div className="lg:col-span-7">
              <div className="editorial-card-white p-8 sm:p-10 shadow-xl">
                <h3 className="font-extrabold text-2xl text-slate-900 mb-2">
                  Send a Confidential Inquiry
                </h3>
                <p className="text-xs text-slate-500 mb-8">
                  We look forward to partnering with your organization. Please complete the details below.
                </p>

                {submitted ? (
                  <div className="p-8 text-center bg-slate-50 rounded-xl border border-slate-200 animate-in fade-in">
                    <div className="w-14 h-14 rounded-full bg-[#EC4899]/10 text-[#EC4899] flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">
                      Message Dispatched
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-6">
                      Thank you, <strong className="text-slate-900">{name}</strong>. Our executive office will review your inquiry and follow up at <strong className="text-slate-900">{email}</strong> within 24 business hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-outline-navy text-xs uppercase tracking-wider py-2 px-6"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full px-4 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899]"
                        />
                        {errors.name && <p className="text-xs text-[#EC4899] mt-1">{errors.name}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Organization *
                        </label>
                        <input
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Company / Institution"
                          className="w-full px-4 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899]"
                        />
                        {errors.organization && <p className="text-xs text-[#EC4899] mt-1">{errors.organization}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="work@organization.com"
                          className="w-full px-4 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899]"
                        />
                        {errors.email && <p className="text-xs text-[#EC4899] mt-1">{errors.email}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(555) 000-0000"
                          className="w-full px-4 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Area of Interest
                      </label>
                      <select
                        value={interestArea}
                        onChange={(e) => setInterestArea(e.target.value)}
                        className="w-full px-4 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899]"
                      >
                        <option>Healthcare & Clinical Trials</option>
                        <option>Workplace DEIB & Transition Guidelines</option>
                        <option>Executive Keynote or Workshop</option>
                        <option>Supplier Diversity / RFP Request</option>
                        <option>Responsible AI Planning & Strategy</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Project Details / Message *
                      </label>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Please describe your timeline, objectives, or request details..."
                        className="w-full px-4 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899]"
                      />
                      {errors.message && <p className="text-xs text-[#EC4899] mt-1">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      className="btn-solid-pink w-full py-3.5 text-xs uppercase tracking-wider font-extrabold shadow-xl shadow-[#EC4899]/30 cursor-pointer"
                    >
                      <Send className="w-4 h-4 mr-1.5" />
                      <span>Submit Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Sidebar Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#001F4D] p-8 text-white space-y-6 rounded-2xl border border-blue-900 shadow-xl">
                {/* Celia Daniels Headshot Box */}
                <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
                  <img
                    src="/images/real/celia_founder_avatar.jpg?v=10"
                    alt="Celia Sandhya Daniels"
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#EC4899] shadow"
                  />
                  <div>
                    <h4 className="font-bold text-white text-base">Celia Sandhya Daniels</h4>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#EC4899] block">
                      Founder & Principal Consultant
                    </span>
                    <span className="text-xs text-blue-200">Rebekon Consulting LLC</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#EC4899] block mb-1">
                    Direct Corporate Office
                  </span>
                  <h3 className="font-extrabold text-xl text-white">
                    Headquarters
                  </h3>
                </div>

                <div className="space-y-4 text-xs text-blue-100">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-bold">Office Location:</strong>
                      <span>{SITE_CONFIG.location}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#EC4899] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-bold">Direct Phone:</strong>
                      <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`} className="hover:underline text-white">
                        ({SITE_CONFIG.phone.slice(0,3)}) {SITE_CONFIG.phone.slice(4,7)}-{SITE_CONFIG.phone.slice(8)}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-bold">General Email:</strong>
                      <a href={`mailto:${SITE_CONFIG.email}`} className="hover:underline text-white">
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-200 block mb-2">
                    Certifications & Registration:
                  </span>
                  {CERTIFICATIONS.slice(0, 3).map((cert, i) => (
                    <div key={i} className="text-xs text-blue-100 flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                      <span>{cert.name} ({cert.code})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Statement Modal */}
      <CapabilitiesModal
        isOpen={capabilitiesModalOpen}
        onClose={() => setCapabilitiesModalOpen(false)}
      />
    </div>
  );
};

export default ContactPage;
