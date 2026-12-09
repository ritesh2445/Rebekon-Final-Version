import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Check, ArrowRight } from 'lucide-react';
import { LinkedinIcon, YoutubeIcon, FacebookIcon, InstagramIcon } from './SocialIcons';
import { SITE_CONFIG, NAICS_CODES } from '../data/siteData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0B1221] text-slate-300 border-t border-slate-800">
      {/* 1. PRE-FOOTER CONTACT STRIP IN REBEKON LOGO PINK */}
      <div className="bg-[#EB008B] text-white py-6 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/25">
          <div className="flex items-center gap-4 md:pr-6">
            <Phone className="w-5 h-5 text-white shrink-0" />
            <div>
              <span className="text-[11px] uppercase tracking-wider text-white/80 block font-semibold">
                Direct Consultation Line
              </span>
              <a href="tel:8052220502" className="text-lg font-bold hover:underline">
                {SITE_CONFIG.phoneFormatted}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 md:pt-0 md:px-6">
            <MapPin className="w-5 h-5 text-white shrink-0" />
            <div>
              <span className="text-[11px] uppercase tracking-wider text-white/80 block font-semibold">
                California Office
              </span>
              <span className="text-sm font-bold block">{SITE_CONFIG.address}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
            <Mail className="w-5 h-5 text-white shrink-0" />
            <div>
              <span className="text-[11px] uppercase tracking-wider text-white/80 block font-semibold">
                Inquiries &amp; RFP
              </span>
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-lg font-bold hover:underline">
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN EXECUTIVE FOOTER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Col 1-2: Brand & Founder */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 bg-white px-3.5 py-2 rounded-md">
              <img
                src="/images/real/rebekon_emblem.png"
                alt="Rebekon Consulting"
                className="h-7 w-7 object-contain"
              />
              <div className="leading-none">
                <span className="text-sm font-extrabold text-[#0B1221] block">Rebekon Consulting LLC</span>
                <span className="text-[10px] font-semibold text-[#007BB5] block mt-0.5">
                  Educate · Engage · Empower
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              We educate, engage, and empower organizations to be truly inclusive — from the Bathroom to the Boardroom.
            </p>

            <div className="flex items-center gap-3.5 pt-1">
              <img
                src="/images/real/celia_founder_avatar.jpg?v=10"
                alt={SITE_CONFIG.founder}
                className="w-11 h-11 rounded-full object-cover border-2 border-[#009FE3] shrink-0"
              />
              <div className="text-xs">
                <span className="text-slate-400 text-[10px] uppercase tracking-wider font-bold block">
                  Principal &amp; Founder
                </span>
                <strong className="text-white text-sm font-bold">{SITE_CONFIG.founder}</strong>{' '}
                <span className="text-[#EB008B] font-semibold">{SITE_CONFIG.pronouns}</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-2 max-w-sm">
              {subscribed ? (
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#009FE3]">
                  <Check className="w-4 h-4" />
                  <span>Subscribed to Rebekon executive updates.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work email for insights"
                    className="flex-1 bg-white/5 border border-white/15 rounded-md px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#009FE3]"
                  />
                  <button
                    type="submit"
                    className="bg-[#009FE3] hover:bg-[#007BB5] text-white px-3.5 py-2 rounded-md text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Join</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Col 3: Practice Areas */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-[#EB008B] pl-2.5">
              Practice Areas
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/services" className="hover:text-white transition-colors">Services &amp; Strategic AI</Link></li>
              <li><Link to="/healthcare" className="hover:text-white transition-colors">Health Equity &amp; Clinical Trials</Link></li>
              <li><Link to="/deib" className="hover:text-white transition-colors">Workplace DEIB Consulting</Link></li>
              <li><Link to="/topics" className="hover:text-white transition-colors">Workshops &amp; Keynotes</Link></li>
              <li><Link to="/policies" className="hover:text-white transition-colors">TGI Policy &amp; Guidelines</Link></li>
            </ul>
          </div>

          {/* Col 4: Firm & Insights */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-[#009FE3] pl-2.5">
              Firm &amp; Insights
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About Celia Sandhya Daniels</Link></li>
              <li><Link to="/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link to="/media" className="hover:text-white transition-colors">Media &amp; Podcasts</Link></li>
              <li><Link to="/resources" className="hover:text-white transition-colors">Community Resources</Link></li>
              <li><Link to="/blogs" className="hover:text-white transition-colors">Insights &amp; Blogs</Link></li>
              <li><Link to="/book-online" className="hover:text-white transition-colors">Book Consultation</Link></li>
            </ul>
          </div>

          {/* Col 5: NAICS & Credentials */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-white/40 pl-2.5">
              Federal NAICS Codes
            </h4>
            <ul className="space-y-2 text-[11px] text-slate-400">
              {NAICS_CODES.map((n) => (
                <li key={n.code} className="leading-snug">
                  <strong className="text-white font-mono">{n.code}</strong> — {n.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-md bg-white/10 hover:bg-[#009FE3] text-white flex items-center justify-center transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-8 h-8 rounded-md bg-white/10 hover:bg-[#EB008B] text-white flex items-center justify-center transition-colors"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-8 h-8 rounded-md bg-white/10 hover:bg-[#009FE3] text-white flex items-center justify-center transition-colors"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-md bg-white/10 hover:bg-[#EB008B] text-white flex items-center justify-center transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
          </div>

          <div className="text-center sm:text-right">
            <span>CPUC VON 24000841 · CA/LA SBE #2034333 · </span>
            <span>© {currentYear} {SITE_CONFIG.companyName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
