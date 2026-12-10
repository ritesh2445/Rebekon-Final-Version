import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { LinkedinIcon, YoutubeIcon, FacebookIcon, InstagramIcon } from './SocialIcons';
import { SITE_CONFIG } from '../data/siteData';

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
    <footer className="bg-[#0B1221] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 pb-10">
        {/* Main 4-Column Minimal Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/12">
          {/* Col 1-5: Brand & Direct Contact */}
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-full bg-[#F5F6F8] p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/images/real/rebekon_emblem.png"
                  alt="Rebekon Consulting LLC"
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
              <div className="leading-none">
                <span className="text-base font-extrabold tracking-tight text-white block">
                  Rebekon Consulting LLC
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#009FE3] block mt-1">
                  Educate · Engage · Empower
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#E2EEFA] leading-relaxed max-w-sm">
              US-based Strategic AI, Health Equity, and Workplace DEIB consultancy — from the Bathroom to the Boardroom.
            </p>

            <div className="space-y-1.5 text-sm font-semibold text-white pt-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <a href="tel:8052220502" className="hover:text-[#EB008B] transition-colors">
                  {SITE_CONFIG.phoneFormatted}
                </a>
                <span className="text-white/30">·</span>
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#009FE3] transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="text-xs font-medium text-[#E2EEFA]">{SITE_CONFIG.address}</div>
            </div>
          </div>

          {/* Col 6-7: Practice */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#009FE3] mb-5">
              Practice
            </h4>
            <ul className="space-y-3 text-sm font-medium text-[#E2EEFA]">
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Strategic AI
                </Link>
              </li>
              <li>
                <Link to="/healthcare" className="hover:text-white transition-colors">
                  Health Equity
                </Link>
              </li>
              <li>
                <Link to="/deib" className="hover:text-white transition-colors">
                  Workplace DEIB
                </Link>
              </li>
              <li>
                <Link to="/topics" className="hover:text-white transition-colors">
                  Workshops
                </Link>
              </li>
              <li>
                <Link to="/policies" className="hover:text-white transition-colors">
                  TGI Policies
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 8-9: Firm */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EB008B] mb-5">
              Firm
            </h4>
            <ul className="space-y-3 text-sm font-medium text-[#E2EEFA]">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Celia
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/media" className="hover:text-white transition-colors">
                  Media &amp; Press
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-white transition-colors">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 10-12: Minimal Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              Executive Briefings
            </h4>
            <p className="text-xs text-[#E2EEFA] leading-relaxed">
              Occasional dispatches on AI governance, health equity, and leadership.
            </p>
            {subscribed ? (
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#009FE3] pt-1">
                <Check className="w-4 h-4" />
                <span>Subscribed</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center border-b border-white/30 focus-within:border-[#EB008B] pb-2 transition-colors"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email address"
                  className="w-full bg-transparent text-sm text-white placeholder:text-[#E2EEFA]/65 focus:outline-none pr-3"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="text-white hover:text-[#EB008B] transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Clean Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E2EEFA]">
          <div>
            <span>© {currentYear} {SITE_CONFIG.companyName}</span>
            <span className="mx-2.5 text-white/25">·</span>
            <span>CPUC VON 24000841 · CA/LA SBE #2034333</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#E2EEFA] hover:text-[#009FE3] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-[#E2EEFA] hover:text-[#EB008B] transition-colors"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-[#E2EEFA] hover:text-[#009FE3] transition-colors"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#E2EEFA] hover:text-[#EB008B] transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
