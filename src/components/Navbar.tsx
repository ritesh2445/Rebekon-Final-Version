import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, Menu, X, Phone, Search } from 'lucide-react';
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
      title: 'Practice Overview & Strategic AI',
      path: '/services',
      desc: 'Educate · Engage · Empower framework & AI planning'
    },
    {
      title: 'Health Equity & Clinical Trials',
      path: '/healthcare',
      desc: '4Ps of Healthcare, SOGI data & inclusive R&D'
    },
    {
      title: 'Workplace DEIB Consulting',
      path: '/deib',
      desc: 'Bathroom-to-Boardroom People, Processes & IT'
    },
    {
      title: 'Workshops & Keynotes',
      path: '/topics',
      desc: 'AI/ML equity, allyship & executive speaking'
    },
    {
      title: 'TGI Policy & Guidelines',
      path: '/policies',
      desc: 'Transition toolkits, restroom access & HR compliance'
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
    <>
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 bg-[#F1F4F8]/95 backdrop-blur-md border-b ${
        isScrolled ? 'border-slate-300/80 shadow-xs' : 'border-slate-200/80'
      }`}
    >
      {/* Thin top dual-color brand bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#009FE3] via-[#009FE3] to-[#EB008B]" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 h-18 flex items-center justify-between gap-6">
        {/* 1. LEFT: OFFICIAL REBEKON LOGO */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 shrink-0 focus:outline-none"
          aria-label={SITE_CONFIG.companyName}
        >
          <img
            src="/images/real/rebekon_emblem.png"
            alt="Rebekon Consulting LLC"
            className="h-9 w-9 object-contain"
          />
          <div className="flex flex-col leading-none">
            <span className="text-[16px] font-extrabold tracking-tight text-[#0B1221]">
              Rebekon
            </span>
            <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#007BB5] mt-0.5">
              Consulting LLC
            </span>
          </div>
        </Link>

        {/* 2. CENTER: CLEAN ARCHITECTURAL NAV */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          <Link
            to="/"
            className={`text-[13px] font-semibold transition-colors whitespace-nowrap ${
              isCurrent('/') ? 'text-[#EB008B]' : 'text-slate-600 hover:text-[#0B1221]'
            }`}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={`text-[13px] font-semibold transition-colors whitespace-nowrap ${
              isCurrent('/about') ? 'text-[#EB008B]' : 'text-slate-600 hover:text-[#0B1221]'
            }`}
          >
            About
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
              className={`flex items-center gap-1 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isServiceActive ? 'text-[#EB008B]' : 'text-slate-600 hover:text-[#0B1221]'
              }`}
              aria-expanded={servicesDropdownOpen}
            >
              <span>Practice Areas</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  servicesDropdownOpen ? 'rotate-180 text-[#EB008B]' : 'text-slate-400'
                }`}
              />
            </button>

            {servicesDropdownOpen && (
              <div className="absolute top-full left-0 mt-3 w-80 bg-white border border-slate-200 rounded-lg shadow-xl p-2 z-50">
                <div className="px-3 py-2 border-b border-slate-100 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Advisory &amp; Practice Areas
                  </span>
                </div>
                <div className="space-y-0.5">
                  {practiceAreas.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setServicesDropdownOpen(false)}
                      className="block px-3 py-2.5 rounded-md hover:bg-slate-50 transition-colors group"
                    >
                      <div className="text-xs font-bold text-[#0B1221] group-hover:text-[#007BB5]">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {item.desc}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/case-studies"
            className={`text-[13px] font-semibold transition-colors whitespace-nowrap ${
              isCurrent('/case-studies') ? 'text-[#EB008B]' : 'text-slate-600 hover:text-[#0B1221]'
            }`}
          >
            Case Studies
          </Link>

          <Link
            to="/media"
            className={`text-[13px] font-semibold transition-colors whitespace-nowrap ${
              isCurrent('/media') ? 'text-[#EB008B]' : 'text-slate-600 hover:text-[#0B1221]'
            }`}
          >
            Media
          </Link>

          <Link
            to="/blogs"
            className={`text-[13px] font-semibold transition-colors whitespace-nowrap ${
              isCurrent('/blogs') ? 'text-[#EB008B]' : 'text-slate-600 hover:text-[#0B1221]'
            }`}
          >
            Insights
          </Link>

          <Link
            to="/contact"
            className={`text-[13px] font-semibold transition-colors whitespace-nowrap ${
              isCurrent('/contact') ? 'text-[#EB008B]' : 'text-slate-600 hover:text-[#0B1221]'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* 3. RIGHT: SEARCH + DIRECT PHONE + BOOK CTA */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search Rebekon directory"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-slate-200 bg-[#F8FAFC] hover:border-[#009FE3] text-xs font-semibold text-slate-600 hover:text-[#0B1221] transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-[#007BB5]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white border border-slate-200 rounded text-slate-400">
              ⌘K
            </kbd>
          </button>

          <a
            href="tel:8052220502"
            className="hidden xl:inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-[#007BB5] transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#009FE3]" />
            <span>{SITE_CONFIG.phoneFormatted}</span>
          </a>

          <Link
            to="/book-online"
            className="bg-[#EB008B] hover:bg-[#C70074] text-white text-xs font-semibold py-2.5 px-5 rounded-[6px] transition-colors whitespace-nowrap"
          >
            Book Consultation
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md border border-slate-200 text-[#0B1221] hover:bg-slate-50 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-5 py-5 space-y-4 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Home', to: '/' },
              { label: 'About Celia', to: '/about' },
              { label: 'Services & AI', to: '/services' },
              { label: 'Healthcare', to: '/healthcare' },
              { label: 'DEIB Advisory', to: '/deib' },
              { label: 'Workshops', to: '/topics' },
              { label: 'TGI Policies', to: '/policies' },
              { label: 'Case Studies', to: '/case-studies' },
              { label: 'Media', to: '/media' },
              { label: 'Resources', to: '/resources' },
              { label: 'Insights', to: '/blogs' },
              { label: 'Contact', to: '/contact' }
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-md text-xs font-semibold ${
                  isCurrent(item.to)
                    ? 'bg-[#EB008B] text-white'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <a href="tel:8052220502" className="text-xs font-semibold text-[#007BB5]">
              {SITE_CONFIG.phoneFormatted}
            </a>
            <Link
              to="/book-online"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-[#EB008B] text-white text-xs font-semibold py-2 px-4 rounded-md"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      )}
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
