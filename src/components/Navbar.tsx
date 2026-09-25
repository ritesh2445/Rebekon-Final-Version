import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Phone, 
  Calendar,
  HeartHandshake, 
  Users, 
  Sparkles, 
  ShieldCheck, 
  FileText
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on page navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  // Click outside to close services dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const practiceAreas = [
    {
      title: 'Health Equity & Clinical Trials',
      path: '/healthcare',
      desc: 'Bridging protocol disparities and gender-affirming care',
      icon: HeartHandshake,
      color: '#0066FF'
    },
    {
      title: 'Workplace DEIB & Transition Guidelines',
      path: '/deib',
      desc: 'From the Bathroom to the Boardroom cultural transformation',
      icon: Users,
      color: '#EC4899'
    },
    {
      title: 'Keynotes & Masterclasses',
      path: '/topics',
      desc: 'Executive keynotes on intersectionality and leadership',
      icon: Sparkles,
      color: '#0066FF'
    },
    {
      title: 'Corporate Policies & Guidelines',
      path: '/policies',
      desc: 'Standardized enterprise transition protocols and compliance',
      icon: ShieldCheck,
      color: '#EC4899'
    },
    {
      title: 'Executive Services Framework',
      path: '/services',
      desc: 'Educate, Engage, Empower 3-pillar consulting model',
      icon: FileText,
      color: '#0066FF'
    }
  ];

  const isCurrent = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const isServiceActive = 
    location.pathname.startsWith('/services') ||
    location.pathname.startsWith('/healthcare') ||
    location.pathname.startsWith('/topics') ||
    location.pathname.startsWith('/deib') ||
    location.pathname.startsWith('/policies');

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <nav 
        className={`w-full transition-all duration-300 relative ${
          isScrolled 
            ? 'bg-[#0B132B]/85 backdrop-blur-xl border-b border-[#0066FF]/30 shadow-[0_4px_25px_rgba(0,102,255,0.15)]' 
            : 'bg-[#0B132B]/50 backdrop-blur-md border-b border-[#0066FF]/25 shadow-[0_4px_20px_rgba(0,102,255,0.1)]'
        }`}
      >
        {/* Ambient Blue Edge Lighting Thin (Quiet optical edge line along bottom) */}
        <div className="absolute -bottom-[1px] inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#0066FF] to-transparent opacity-80 shadow-[0_0_8px_#0066FF]" />

        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6 lg:gap-8 xl:gap-12">
          
          {/* 1. LEFT: AUTHENTIC REBEKON EMBLEM + CORPORATE TYPOGRAPHY (Zero black frame, crisp vector emblem) */}
          <div className="flex items-center shrink-0">
            <Link 
              to="/" 
              className="inline-flex items-center gap-3 shrink-0 focus:outline-none group border-none outline-none"
              aria-label={SITE_CONFIG.companyName}
            >
              <img 
                src="/images/real/rebekon_emblem.png" 
                alt="Rebekon Emblem"
                className="h-9 w-9 object-contain transition-transform group-hover:scale-105 shrink-0"
                loading="eager"
                fetchPriority="high"
              />
              <div className="flex flex-col text-left">
                <span className="text-white font-bold text-base tracking-wider leading-none">
                  REBEKON
                </span>
                <span className="text-slate-300 font-semibold text-[8.5px] tracking-[0.26em] uppercase leading-none mt-1">
                  CONSULTING LLC
                </span>
              </div>
            </Link>
          </div>

          {/* 2. CENTER: NAVIGATION LINKS (clean, quiet, non-distracting) */}
          <div className="hidden lg:flex items-center justify-center gap-4 xl:gap-7 shrink-0">
            <Link 
              to="/" 
              className={`text-xs xl:text-[13px] font-semibold tracking-wider uppercase transition-colors whitespace-nowrap py-2 ${
                isCurrent('/') ? 'text-[#EC4899] font-bold' : 'text-slate-300 hover:text-white'
              }`}
            >
              Home
            </Link>

            <Link 
              to="/about" 
              className={`text-xs xl:text-[13px] font-semibold tracking-wider uppercase transition-colors whitespace-nowrap py-2 ${
                isCurrent('/about') ? 'text-[#EC4899] font-bold' : 'text-slate-300 hover:text-white'
              }`}
            >
              About
            </Link>

            {/* Practice Areas Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                className={`flex items-center gap-1.5 text-xs xl:text-[13px] font-semibold tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap py-2 ${
                  isServiceActive ? 'text-[#EC4899] font-bold' : 'text-slate-300 hover:text-white'
                }`}
                aria-expanded={servicesDropdownOpen}
              >
                <span>Practice Areas</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-[#EC4899]' : 'text-slate-400'}`} />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-96 bg-[#0B132B]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-2.5 z-50 animate-in fade-in zoom-in-95 duration-200">
                  <div className="px-3 py-2 border-b border-white/10 mb-1 flex items-center justify-between">
                    <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">
                      Advisory & Practice Pillars
                    </span>
                    <span className="text-[10px] font-bold text-[#EC4899] uppercase">
                      5 Pillars
                    </span>
                  </div>
                  <div className="space-y-1">
                    {practiceAreas.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                          onClick={() => setServicesDropdownOpen(false)}
                        >
                          <div 
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 text-white shadow-xs"
                            style={{ backgroundColor: item.color }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white group-hover:text-[#EC4899] transition-colors">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-slate-400 leading-snug mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link 
              to="/case-studies" 
              className={`text-xs xl:text-[13px] font-semibold tracking-wider uppercase transition-colors whitespace-nowrap py-2 ${
                isCurrent('/case-studies') ? 'text-[#EC4899] font-bold' : 'text-slate-300 hover:text-white'
              }`}
            >
              Case Studies
            </Link>

            <Link 
              to="/media" 
              className={`text-xs xl:text-[13px] font-semibold tracking-wider uppercase transition-colors whitespace-nowrap py-2 ${
                isCurrent('/media') ? 'text-[#EC4899] font-bold' : 'text-slate-300 hover:text-white'
              }`}
            >
              Media
            </Link>

            <Link 
              to="/blogs" 
              className={`text-xs xl:text-[13px] font-semibold tracking-wider uppercase transition-colors whitespace-nowrap py-2 ${
                isCurrent('/blogs') ? 'text-[#EC4899] font-bold' : 'text-slate-300 hover:text-white'
              }`}
            >
              Insights
            </Link>

            <Link 
              to="/contact" 
              className={`text-xs xl:text-[13px] font-semibold tracking-wider uppercase transition-colors whitespace-nowrap py-2 ${
                isCurrent('/contact') ? 'text-[#EC4899] font-bold' : 'text-slate-300 hover:text-white'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* 3. RIGHT: CALL & CONSULTATION BUTTON */}
          <div className="flex items-center justify-end gap-3 sm:gap-4 shrink-0">
            <a 
              href="tel:8052220502" 
              className="hidden xl:inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-slate-300 hover:text-white transition-all whitespace-nowrap py-1.5 px-3 rounded-full hover:bg-white/10 border border-white/10"
              title="Direct Telephone line to Rebekon Consulting"
            >
              <div className="w-7 h-7 rounded-full bg-[#0066FF]/20 text-[#0066FF] flex items-center justify-center shrink-0">
                <Phone className="w-3.5 h-3.5" />
              </div>
              <div className="text-left leading-tight">
                <span className="text-[9px] text-[#0066FF] block font-bold leading-none mb-0.5 tracking-wider">Direct Line</span>
                <span className="font-bold text-white text-xs">(805) 222-0502</span>
              </div>
            </a>

            <Link 
              to="/book-online" 
              className="inline-flex items-center justify-center gap-2 bg-[#EC4899] hover:bg-[#db2777] text-white text-xs uppercase tracking-wider font-bold py-2.5 px-5 rounded-full shadow-md shadow-[#EC4899]/25 hover:shadow-lg hover:shadow-[#EC4899]/35 transition-all transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Consultation</span>
            </Link>

            {/* 4. MOBILE HAMBURGER BUTTON */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white focus:outline-none cursor-pointer shrink-0 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#EC4899]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* 5. MOBILE EXPANDED MENU */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0B132B]/95 backdrop-blur-2xl border-b border-[#0066FF]/30 px-6 py-6 space-y-4 animate-in slide-in-from-top-2 duration-200 relative shadow-2xl">
            <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#0066FF] to-transparent opacity-80" />
            <div className="flex flex-col space-y-2 border-b border-white/10 pb-4">
              <Link 
                to="/" 
                className="py-2 text-sm font-bold text-white hover:text-[#EC4899] uppercase tracking-wider"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/about" 
                className="py-2 text-sm font-bold text-slate-900 hover:text-[#EC4899] uppercase tracking-wider"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Firm
              </Link>
              <Link 
                to="/services" 
                className="py-2 text-sm font-bold text-slate-900 hover:text-[#EC4899] uppercase tracking-wider"
                onClick={() => setMobileMenuOpen(false)}
              >
                Practice Areas
              </Link>
              <Link 
                to="/healthcare" 
                className="pl-4 py-1 text-xs text-slate-600 hover:text-[#EC4899]"
                onClick={() => setMobileMenuOpen(false)}
              >
                • Health Equity & Clinical Trials
              </Link>
              <Link 
                to="/deib" 
                className="pl-4 py-1 text-xs text-slate-600 hover:text-[#EC4899]"
                onClick={() => setMobileMenuOpen(false)}
              >
                • Bathroom to Boardroom DEIB
              </Link>
              <Link 
                to="/topics" 
                className="pl-4 py-1 text-xs text-slate-600 hover:text-[#EC4899]"
                onClick={() => setMobileMenuOpen(false)}
              >
                • Keynotes & Masterclasses
              </Link>
              <Link 
                to="/policies" 
                className="pl-4 py-1 text-xs text-slate-600 hover:text-[#EC4899]"
                onClick={() => setMobileMenuOpen(false)}
              >
                • Corporate Policies & Guidelines
              </Link>
              <Link 
                to="/case-studies" 
                className="py-2 text-sm font-bold text-slate-900 hover:text-[#EC4899] uppercase tracking-wider"
                onClick={() => setMobileMenuOpen(false)}
              >
                Case Studies
              </Link>
              <Link 
                to="/media" 
                className="py-2 text-sm font-bold text-slate-900 hover:text-[#EC4899] uppercase tracking-wider"
                onClick={() => setMobileMenuOpen(false)}
              >
                Media & Podcasts
              </Link>
              <Link 
                to="/blogs" 
                className="py-2 text-sm font-bold text-slate-900 hover:text-[#EC4899] uppercase tracking-wider"
                onClick={() => setMobileMenuOpen(false)}
              >
                Insights & Articles
              </Link>
              <Link 
                to="/contact" 
                className="py-2 text-sm font-bold text-slate-900 hover:text-[#EC4899] uppercase tracking-wider"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <Link 
                to="/book-online" 
                className="btn-solid-pink w-full justify-center uppercase tracking-wider text-xs py-3"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Calendar className="w-4 h-4 mr-1.5" />
                <span>Book Consultation</span>
              </Link>

              <a 
                href="tel:8052220502" 
                className="flex items-center justify-center gap-2 py-2.5 rounded bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider border border-slate-200"
              >
                <Phone className="w-3.5 h-3.5 text-[#EC4899]" />
                <span>(805) 222-0502</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
