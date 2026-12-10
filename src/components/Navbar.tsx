import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, Search, ArrowRight, ArrowUpRight } from 'lucide-react';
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
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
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
      desc: 'AI governance, bias mitigation & Educate · Engage · Empower',
    },
    {
      title: 'Health Equity & Clinical Trials',
      path: '/healthcare',
      desc: '4Ps of Healthcare, SOGI data & inclusive R&D',
    },
    {
      title: 'Workplace DEIB Consulting',
      path: '/deib',
      desc: 'Bathroom-to-Boardroom People, Processes & IT',
    },
    {
      title: 'Workshops & Keynotes',
      path: '/topics',
      desc: 'AI/ML equity, allyship & executive speaking',
    },
    {
      title: 'TGI Policy & Guidelines',
      path: '/policies',
      desc: 'Transition toolkits, restroom access & HR compliance',
    },
  ];

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Case Studies', path: '/case-studies' },
    { label: 'Media', path: '/media' },
    { label: 'Insights', path: '/blogs' },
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
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-[#F5F6F8]/92 backdrop-blur-xl border-b ${
          isScrolled ? 'border-[#0B1221]/15' : 'border-[#0B1221]/8'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 h-[74px] flex items-center justify-between gap-6">
          {/* 1. LEFT: CRISP LOGO */}
          <Link
            to="/"
            className="inline-flex items-center gap-3 shrink-0 focus:outline-none group"
            aria-label={SITE_CONFIG.companyName}
          >
            <img
              src="/images/real/rebekon_emblem.png"
              alt="Rebekon Consulting LLC"
              className="h-8 w-8 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-[16px] font-extrabold tracking-tight text-[#0B1221]">
              REBEKON
            </span>
          </Link>

          {/* 2. CENTER: CLEAN ARCHITECTURAL NAVIGATION (NO PILL CLUTTER) */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.slice(0, 2).map((item) => {
              const active = isCurrent(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative py-2 text-[13px] font-bold tracking-tight transition-colors whitespace-nowrap ${
                    active ? 'text-[#0B1221]' : 'text-[#162238] hover:text-[#EB008B]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-[#EB008B]"
                    />
                  )}
                </Link>
              );
            })}

            {/* Practice Areas Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setServicesDropdownOpen((v) => !v)}
                aria-expanded={servicesDropdownOpen}
                className={`relative inline-flex items-center gap-1.5 py-2 text-[13px] font-bold tracking-tight transition-colors whitespace-nowrap cursor-pointer ${
                  isServiceActive || servicesDropdownOpen
                    ? 'text-[#0B1221]'
                    : 'text-[#162238] hover:text-[#EB008B]'
                }`}
              >
                <span>Practice Areas</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdownOpen ? 'rotate-180 text-[#EB008B]' : ''
                  }`}
                />
                {(isServiceActive || servicesDropdownOpen) && (
                  <motion.span
                    layoutId="nav-active-line"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute bottom-0 inset-x-0 h-[2px] bg-[#EB008B]"
                  />
                )}
              </button>

              <AnimatePresence>
                {servicesDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[600px] bg-[#F5F6F8] border border-[#0B1221]/15 shadow-2xl overflow-hidden grid grid-cols-12"
                  >
                    <div className="col-span-7 p-4 divide-y divide-[#0B1221]/8">
                      {practiceAreas.map((area) => (
                        <Link
                          key={area.path}
                          to={area.path}
                          onClick={() => setServicesDropdownOpen(false)}
                          className="group block py-3 px-2 hover:pl-3 transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[13px] font-extrabold text-[#0B1221] group-hover:text-[#EB008B] transition-colors">
                              {area.title}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#007BB5] group-hover:text-[#EB008B]" />
                          </div>
                          <div className="text-[11px] font-medium text-[#162238] mt-0.5">
                            {area.desc}
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="col-span-5 bg-[#0B1221] text-white p-6 flex flex-col justify-between">
                      <div className="space-y-3">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#009FE3] block">
                          Direct Advisory
                        </span>
                        <h4 className="font-serif-editorial italic text-lg text-white leading-snug">
                          From the Bathroom to the Boardroom.
                        </h4>
                        <p className="text-xs text-[#E2EEFA] leading-relaxed">
                          Work directly with Celia Sandhya Daniels on Strategic AI, Health Equity, and Workplace DEIB.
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
                  className={`relative py-2 text-[13px] font-bold tracking-tight transition-colors whitespace-nowrap ${
                    active ? 'text-[#0B1221]' : 'text-[#162238] hover:text-[#EB008B]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-[#EB008B]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* 3. RIGHT: MINIMAL SEARCH + CRISP BOOK CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Rebekon directory"
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-bold text-[#0B1221] hover:text-[#007BB5] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <Link
              to="/book-online"
              className="hidden sm:inline-flex group items-center gap-2 bg-[#0B1221] hover:bg-[#EB008B] text-white text-xs font-bold py-2.5 px-5 transition-colors whitespace-nowrap"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#0B1221] hover:text-[#EB008B] transition-colors cursor-pointer"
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
              className="lg:hidden bg-[#F5F6F8] border-t border-[#0B1221]/12 px-6 py-5 space-y-4 overflow-hidden"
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
                    className={`py-2.5 px-3 text-xs font-extrabold border-b border-[#0B1221]/10 ${
                      isCurrent(link.path) ? 'text-[#EB008B]' : 'text-[#0B1221]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="pt-2 flex items-center justify-between">
                <a href="tel:8052220502" className="text-xs font-extrabold text-[#007BB5]">
                  {SITE_CONFIG.phoneFormatted}
                </a>
                <Link
                  to="/book-online"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-[#EB008B] text-white text-xs font-bold py-2 px-4"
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
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#009FE3] to-[#EB008B]"
        />
      </header>
      <CommandSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Navbar;
