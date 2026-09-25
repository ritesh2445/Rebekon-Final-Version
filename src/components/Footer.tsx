import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ArrowRight, ShieldCheck, Award, FileText } from 'lucide-react';
import { LinkedinIcon, YoutubeIcon, FacebookIcon, InstagramIcon } from './SocialIcons';
import { SITE_CONFIG, NAICS_CODES, CERTIFICATIONS } from '../data/siteData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#070B19] text-slate-300">
      {/* =========================================================================
          1. PRE-FOOTER CONTACT STRIP IN EXACT LOGO PINK (#EC4899)
         ========================================================================= */}
      <div className="bg-[#EC4899] text-white py-6 sm:py-8 px-4 sm:px-8 border-b border-white/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-white/20">
          {/* Phone */}
          <div className="flex flex-col md:flex-row items-center gap-4 px-4 pt-4 md:pt-0">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-widest text-white/80 block font-semibold">
                Direct Consultation Line
              </span>
              <a 
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`} 
                className="text-lg sm:text-xl font-extrabold hover:underline"
              >
                ({SITE_CONFIG.phone.slice(0,3)}) {SITE_CONFIG.phone.slice(4,7)}-{SITE_CONFIG.phone.slice(8)}
              </a>
            </div>
          </div>

          {/* Location & Hours */}
          <div className="flex flex-col md:flex-row items-center gap-4 px-4 pt-4 md:pt-0">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-widest text-white/80 block font-semibold">
                Headquarters & Hours
              </span>
              <span className="text-base sm:text-lg font-bold block">
                {SITE_CONFIG.location}
              </span>
              <span className="text-xs text-white/80">Mon – Fri: 8:00 AM – 6:00 PM PST</span>
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col md:flex-row items-center gap-4 px-4 pt-4 md:pt-0">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-widest text-white/80 block font-semibold">
                General Inquiries & RFP
              </span>
              <a 
                href={`mailto:${SITE_CONFIG.email}`} 
                className="text-lg sm:text-xl font-extrabold hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. DEEP ARCHITECTURAL FOOTER
         ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1 & 2: Real Logo & Celia Daniels Bio */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="inline-block bg-white px-3.5 py-2 rounded-xl shadow-xs">
              <img 
                src="/images/real/rebekon_logo_transparent.png" 
                alt={SITE_CONFIG.companyName}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              We educate, engage, and empower organizations to achieve genuine inclusion — from the Bathroom to the Boardroom.
            </p>

            {/* Founder Real Photo & Credential */}
            <div className="flex items-center gap-3.5 pt-1">
              <img 
                src="/images/real/celia_founder_avatar.jpg?v=10" 
                alt={SITE_CONFIG.founder} 
                className="w-12 h-12 rounded-full object-cover object-center ring-2 ring-[#EC4899] shadow-lg shrink-0"
                loading="eager"
              />
              <div className="text-xs text-slate-300">
                <span className="block text-slate-400 text-[10px] uppercase tracking-widest font-bold">Principal & Founder</span>
                <strong className="text-white text-sm font-bold block">{SITE_CONFIG.founder}</strong>
                <span className="text-[11px] text-[#EC4899] font-semibold">{SITE_CONFIG.pronouns}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <span className="text-xs px-2.5 py-1 rounded bg-[#0066FF]/10 text-[#0066FF] border border-[#0066FF]/30 font-semibold">
                NGLCC Certified LGBTBE (#30210)
              </span>
              <span className="text-xs px-2.5 py-1 rounded bg-[#EC4899]/10 text-[#EC4899] border border-[#EC4899]/30 font-semibold">
                CPUC Supplier Diversity
              </span>
            </div>
          </div>

          {/* Column 3: Practice Areas */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-white mb-4 border-l-2 border-[#EC4899] pl-2">
              Practice Areas
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              <li>
                <Link to="/healthcare" className="hover:text-white transition-colors">
                  Health Equity & Clinical Trials
                </Link>
              </li>
              <li>
                <Link to="/deib" className="hover:text-white transition-colors">
                  Workplace DEIB & Restroom Dignity
                </Link>
              </li>
              <li>
                <Link to="/topics" className="hover:text-white transition-colors">
                  Keynotes & Leadership Masterclasses
                </Link>
              </li>
              <li>
                <Link to="/policies" className="hover:text-white transition-colors">
                  Transgender Workplace Guidelines
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Executive Advisory Sprints
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Links */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-white mb-4 border-l-2 border-[#0066FF] pl-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Founder & Firm
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="hover:text-white transition-colors">
                  Case Studies & ROI
                </Link>
              </li>
              <li>
                <Link to="/media" className="hover:text-white transition-colors">
                  Media Appearances & Podcasts
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-white transition-colors">
                  Advisory Insights & Articles
                </Link>
              </li>
              <li>
                <Link to="/book-online" className="hover:text-white transition-colors">
                  Book an Advisory Session
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Office
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Federal NAICS Codes */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-white mb-4 border-l-2 border-white/40 pl-2">
              NAICS Codes
            </h4>
            <ul className="space-y-1.5 text-[11px] text-slate-400">
              {NAICS_CODES.map((item) => (
                <li key={item.code} className="leading-tight">
                  <strong className="text-white">{item.code}</strong> — {item.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* =========================================================================
            3. COPYRIGHT & SOCIALS
           ========================================================================= */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <a 
              href={SITE_CONFIG.socials.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded bg-white/10 hover:bg-[#0066FF] text-white flex items-center justify-center transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a 
              href={SITE_CONFIG.socials.youtube} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-8 h-8 rounded bg-white/10 hover:bg-[#EC4899] text-white flex items-center justify-center transition-colors"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
            <a 
              href={SITE_CONFIG.socials.facebook} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-8 h-8 rounded bg-white/10 hover:bg-[#0066FF] text-white flex items-center justify-center transition-colors"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a 
              href={SITE_CONFIG.socials.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded bg-white/10 hover:bg-[#EC4899] text-white flex items-center justify-center transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-slate-400">
            <Link to="/policies" className="hover:text-white">Privacy Policy</Link>
            <span>•</span>
            <Link to="/policies" className="hover:text-white">Terms of Engagement</Link>
            <span>•</span>
            <span>© {currentYear} {SITE_CONFIG.companyName}. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
