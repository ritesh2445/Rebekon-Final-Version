import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  Search,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  HeartHandshake,
  Users,
  Presentation,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import CommandSearch from './CommandSearch';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setServicesDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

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
      title: 'Strategic AI Planning',
      path: '/services',
      desc: 'AI governance, bias mitigation & execution',
      icon: Sparkles,
      accent: 'pink' as const,
    },
    {
      title: 'Health Equity & Clinical Trials',
      path: '/healthcare',
      desc: '4Ps of Healthcare, SOGI data & inclusive R&D',
      icon: HeartHandshake,
      accent: 'blue' as const,
    },
    {
      title: 'Workplace DEIB Consulting',
      path: '/deib',
      desc: 'Bathroom-to-Boardroom People, Processes & IT',
      icon: Users,
      accent: 'pink' as const,
    },
    {
      title: 'Workshops & Keynotes',
      path: '/topics',
      desc: 'AI/ML equity, allyship & executive speaking',
      icon: Presentation,
      accent: 'blue' as const,
    },
    {
      title: 'TGI Policy & Guidelines',
      path: '/policies',
      desc: 'Transition toolkits, restroom access & HR compliance',
      icon: ShieldCheck,
      accent: 'pink' as const,
    },
  ];

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Case Studies', path: '/case-studies' },
    { label: 'Media', path: '/media' },
    { label: 'Insights', path: '/blogs' },
    { label: 'Resources', path: '/resources' },
    { label: 'Contact', path: '/contact' },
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
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled ? 'px-3 sm:px-6 lg:px-8 pt-2.5' : 'px-0 pt-0'
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 bg-[#0B1221]/92 backdrop-blur-xl text-white overflow-visible ${
            isScrolled
              ? 'max-w-[1400px] rounded-2xl border border-white/15 shadow-[0_14px_45px_rgba(11,18,33,0.35)]'
              : 'w-full border-b border-white/10'
          }`}
        >
          {/* Top Signature Brand Gradient Bar */}
          <div
            className={`h-[3px] w-full bg-gradient-to-r from-[#009FE3] via-[#EB008B] to-[#009FE3] ${
              isScrolled ? 'rounded-t-2xl' : ''
            }`}
          />

          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-[68px] flex items-center justify-between gap-4">
            {/* 1. LEFT: OFFICIAL LOGO (IMAGE ONLY — NO DUPLICATE TEXT) */}
            <Link
              to="/"
              className="inline-flex items-center shrink-0 focus:outline-none group"
              aria-label={SITE_CONFIG.companyName}
            >
              <div className="bg-white px-2.5 py-1 rounded-lg shadow-xs transition-transform duration-300 group-hover:scale-[1.02]">
                <img
                  src="/images/real/rebekon_official_logo.jpg"
                  alt="Rebekon Consulting LLC"
                  className="h-8 sm:h-9 w-auto object-contain block"
                />
              </div>
            </Link>

            {/* 2. CENTER: INTERACTIVE NAV LINKS WITH GRADIENT ACTIVE PILL */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.slice(0, 2).map((item) => {
                const active = isCurrent(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative px-3 py-1.5 rounded-full text-[13px] font-bold transition-colors whitespace-nowrap ${
                      active ? 'text-white' : 'text-[#E2EEFA] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="header-active-pill"
                        transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#009FE3] to-[#EB008B]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}

              {/* Practice Areas Mega-Menu Trigger */}
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setServicesDropdownOpen((v) => !v)}
                  aria-expanded={servicesDropdownOpen}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    isServiceActive || servicesDropdownOpen
                      ? 'text-white'
                      : 'text-[#E2EEFA] hover:text-white'
                  }`}
                >
                  {(isServiceActive || servicesDropdownOpen) && (
                    <motion.span
                      layoutId="header-active-pill"
                      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#009FE3] to-[#EB008B]"
                    />
                  )}
                  <span className="relative z-10">Practices</span>
                  <ChevronDown
                    className={`relative z-10 w-3.5 h-3.5 transition-transform duration-200 ${
                      servicesDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {servicesDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[640px] rounded-2xl bg-[#0F172A] border border-white/15 shadow-2xl overflow-hidden grid grid-cols-12"
                    >
                      <div className="col-span-7 p-4 space-y-1">
                        <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#009FE3]">
                          Advisory Practices
                        </div>
                        {practiceAreas.map((area) => {
                          const Icon = area.icon;
                          const isPink = area.accent === 'pink';
                          return (
                            <Link
                              key={area.path}
                              to={area.path}
                              onClick={() => setServicesDropdownOpen(false)}
                              className="group flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                            >
                              <span
                                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                  isPink
                                    ? 'bg-[#EB008B]/20 text-[#EB008B] group-hover:bg-[#EB008B] group-hover:text-white'
                                    : 'bg-[#009FE3]/20 text-[#009FE3] group-hover:bg-[#009FE3] group-hover:text-white'
                                } transition-colors`}
                              >
                                <Icon className="w-4 h-4" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[13px] font-extrabold text-white group-hover:text-[#009FE3] transition-colors">
                                    {area.title}
                                  </span>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-[#EB008B] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                                </div>
                                <div className="text-[11px] text-[#E2EEFA]/85 truncate mt-0.5">
                                  {area.desc}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      <div className="col-span-5 bg-gradient-to-br from-[#009FE3]/20 via-[#0B1221] to-[#EB008B]/25 p-6 flex flex-col justify-between border-l border-white/10">
                        <div className="space-y-3">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EB008B] text-white text-[10px] font-extrabold uppercase tracking-wider">
                            Executive Advisory
                          </span>
                          <h4 className="font-serif-editorial italic text-xl text-white leading-snug">
                            From the Bathroom to the Boardroom.
                          </h4>
                          <p className="text-xs text-[#E2EEFA] leading-relaxed">
                            Partner directly with Celia Sandhya Daniels on Strategic AI, Health Equity, and DEIB.
                          </p>
                        </div>
                        <Link
                          to="/book-online"
                          onClick={() => setServicesDropdownOpen(false)}
                          className="btn-pink w-full justify-center text-xs mt-6"
                        >
                          <span>Book Briefing</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.slice(2).map((item) => {
                const active = isCurrent(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative px-3 py-1.5 rounded-full text-[13px] font-bold transition-colors whitespace-nowrap ${
                      active ? 'text-white' : 'text-[#E2EEFA] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="header-active-pill"
                        transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#009FE3] to-[#EB008B]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* 3. RIGHT: GLASS SEARCH + GRADIENT CTA */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search Rebekon directory"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 text-[#009FE3]" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#0B1221]/80 border border-white/15 rounded text-[#E2EEFA]">
                  ⌘K
                </kbd>
              </button>

              <Link
                to="/book-online"
                className="hidden sm:inline-flex group items-center gap-2 rounded-full bg-gradient-to-r from-[#EB008B] to-[#C70074] hover:from-[#009FE3] hover:to-[#EB008B] text-white text-xs font-extrabold py-2.5 px-5 shadow-lg shadow-[#EB008B]/25 transition-all whitespace-nowrap"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full bg-white/10 border border-white/15 text-white hover:bg-[#EB008B] transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* MOBILE MENU */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-[#0F172A] border-t border-white/10 px-6 py-5 space-y-4 overflow-hidden rounded-b-2xl"
              >
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Home', path: '/' },
                    { label: 'About', path: '/about' },
                    { label: 'Services & AI', path: '/services' },
                    { label: 'Healthcare', path: '/healthcare' },
                    { label: 'Workplace DEIB', path: '/deib' },
                    { label: 'Workshops', path: '/topics' },
                    { label: 'TGI Policies', path: '/policies' },
                    { label: 'Case Studies', path: '/case-studies' },
                    { label: 'Media', path: '/media' },
                    { label: 'Insights', path: '/blogs' },
                    { label: 'Resources', path: '/resources' },
                    { label: 'Contact', path: '/contact' },
                  ].map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`py-2.5 px-3 rounded-lg text-xs font-extrabold border transition-colors ${
                        isCurrent(link.path)
                          ? 'bg-gradient-to-r from-[#009FE3] to-[#EB008B] text-white border-transparent'
                          : 'bg-white/5 text-[#E2EEFA] border-white/10 hover:border-[#009FE3]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <a href="tel:8052220502" className="text-xs font-extrabold text-[#009FE3]">
                    {SITE_CONFIG.phoneFormatted}
                  </a>
                  <Link
                    to="/book-online"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-full bg-[#EB008B] text-white text-xs font-bold py-2 px-4"
                  >
                    Book Consultation
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scroll Progress Hairline */}
          <motion.div
            style={{ scaleX }}
            className="h-[2px] w-full origin-left bg-gradient-to-r from-[#009FE3] via-[#EB008B] to-[#009FE3]"
          />
        </div>
      </header>
      <CommandSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Navbar;
