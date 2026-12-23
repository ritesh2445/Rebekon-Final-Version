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
import LanguageSelector from './LanguageSelector';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuScrollRef = useRef<HTMLDivElement>(null);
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

  // Lock page & Lenis scroll while the mobile hamburger menu is open (prevents scroll bleeding / chaining)
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const html = document.documentElement;
    const body = document.body;
    const scrollbarGap = window.innerWidth - html.clientWidth;
    const prevBodyPaddingRight = body.style.paddingRight;

    html.dataset.menuOpen = 'true';
    if (scrollbarGap > 0) {
      body.style.paddingRight = `${scrollbarGap}px`;
    }

    let lastTouchY = 0;

    const shouldBlockScroll = (target: EventTarget | null, deltaY: number) => {
      const scroller = mobileMenuScrollRef.current;
      if (!scroller || !(target instanceof Node) || !scroller.contains(target)) {
        return true;
      }
      const canScrollInternally = scroller.scrollHeight > scroller.clientHeight + 1;
      if (!canScrollInternally) {
        return true;
      }
      const atTop = scroller.scrollTop <= 0;
      const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
      return (deltaY < 0 && atTop) || (deltaY > 0 && atBottom);
    };

    const handleWheel = (e: WheelEvent) => {
      if (shouldBlockScroll(e.target, e.deltaY)) {
        if (e.cancelable) e.preventDefault();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      lastTouchY = e.touches[0]?.clientY ?? 0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const currentY = e.touches[0]?.clientY ?? lastTouchY;
      const deltaY = lastTouchY - currentY;
      lastTouchY = currentY;
      if (shouldBlockScroll(e.target, deltaY)) {
        if (e.cancelable) e.preventDefault();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false, capture: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true, capture: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false, capture: true });

    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    desktopMq.addEventListener('change', handleViewportChange);

    return () => {
      window.removeEventListener('wheel', handleWheel, { capture: true });
      window.removeEventListener('touchstart', handleTouchStart, { capture: true });
      window.removeEventListener('touchmove', handleTouchMove, { capture: true });
      desktopMq.removeEventListener('change', handleViewportChange);
      delete html.dataset.menuOpen;
      body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [mobileMenuOpen]);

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
      {/* Edge-to-Edge Top Scroll Progress Bar (Never Clipped by Rounded Corners) */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#009FE3] via-[#EB008B] to-[#009FE3] pointer-events-none"
      />

      {/* Backdrop Overlay when Mobile Hamburger Menu is Open (Blocks background interaction & scroll bleed) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            data-lenis-prevent
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 lg:hidden bg-[#0B1221]/60 backdrop-blur-[2px] overscroll-none touch-none"
          />
        )}
      </AnimatePresence>

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled ? 'px-3 sm:px-6 lg:px-8 pt-3' : 'px-0 pt-0'
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 bg-[#0B1221]/94 backdrop-blur-xl text-white ${
            isScrolled
              ? 'max-w-[1400px] rounded-2xl border border-white/15 shadow-[0_16px_48px_rgba(11,18,33,0.4)]'
              : 'w-full border-b border-white/12'
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-3 sm:px-5 xl:px-8 min-h-[70px] py-1.5 flex items-center justify-between gap-2 xl:gap-3">
            {/* 1. LEFT: OFFICIAL LOGO (CROPPED EMBLEM + CRISP SCALABLE TEXT) */}
            <Link
              to="/"
              className="inline-flex items-center shrink-0 min-w-0 focus:outline-none group"
              aria-label={SITE_CONFIG.companyName}
            >
              <div className="flex items-center gap-2 sm:gap-2.5 transition-transform duration-300 group-hover:scale-[1.02]">
                <img
                  src="/images/real/rebekon_emblem_new.png"
                  alt=""
                  aria-hidden="true"
                  className="h-9 w-9 sm:h-12 sm:w-12 lg:h-11 lg:w-11 xl:h-[54px] xl:w-[54px] rounded-full object-contain block shrink-0 drop-shadow-[0_2px_8px_rgba(235,0,139,0.35)]"
                />
                <div className="notranslate flex flex-col leading-none">
                  <span
                    className="text-white text-[14px] min-[420px]:text-[16px] sm:text-[22px] lg:text-[18px] xl:text-[24px] 2xl:text-[26px] tracking-[0.015em] whitespace-nowrap"
                    style={{ fontFamily: "'Anton', Impact, 'Arial Narrow Bold', sans-serif" }}
                  >
                    Rebekon Consulting LLC
                  </span>
                  <span className="hidden sm:block lg:hidden xl:block mt-1 pt-1 border-t border-white/70 text-[9.5px] xl:text-[10.5px] text-white/90 tracking-[0.02em] whitespace-nowrap">
                    Organizational empowerment is in our DNA
                  </span>
                </div>
              </div>
            </Link>

            {/* 2. CENTER: INTERACTIVE NAV LINKS WITH GRADIENT ACTIVE PILL */}
            <nav className="hidden lg:flex items-center gap-0.5 2xl:gap-1 min-w-0">
              {navLinks.slice(0, 2).map((item) => {
                const active = isCurrent(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative px-2 2xl:px-3 py-1.5 rounded-full text-[12px] 2xl:text-[13px] font-bold transition-colors whitespace-nowrap ${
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
                  className={`relative inline-flex items-center gap-1 px-2 2xl:px-3 py-1.5 rounded-full text-[12px] 2xl:text-[13px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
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
                    className={`relative px-2 2xl:px-3 py-1.5 rounded-full text-[12px] 2xl:text-[13px] font-bold transition-colors whitespace-nowrap ${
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

            {/* 3. RIGHT: LANGUAGE SELECTOR + GLASS SEARCH + GRADIENT CTA */}
            <div className="flex items-center gap-2 shrink-0">
              <LanguageSelector compact />

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setServicesDropdownOpen(false);
                  setSearchOpen(true);
                }}
                aria-label="Search Rebekon directory"
                className="inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 text-[#009FE3]" />
                <span className="hidden 2xl:inline">Search</span>
                <kbd className="notranslate hidden 2xl:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#0B1221]/80 border border-white/15 rounded text-[#E2EEFA]">
                  ⌘K
                </kbd>
              </button>

              <Link
                to="/book-online"
                className="hidden sm:inline-flex group items-center gap-1.5 rounded-full bg-gradient-to-r from-[#EB008B] to-[#C70074] hover:from-[#009FE3] hover:to-[#EB008B] text-white text-xs font-extrabold py-2 px-3.5 2xl:px-5 shadow-lg shadow-[#EB008B]/25 transition-all whitespace-nowrap"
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
                data-lenis-prevent
                onWheel={(e) => e.stopPropagation()}
                onTouchMove={(e) => e.stopPropagation()}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-[#0F172A] border-t border-white/10 overflow-hidden rounded-b-2xl"
              >
                <div
                  ref={mobileMenuScrollRef}
                  data-lenis-prevent
                  onWheel={(e) => e.stopPropagation()}
                  onTouchMove={(e) => e.stopPropagation()}
                  className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain touch-pan-y px-6 py-5 space-y-4"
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
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
      <CommandSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Navbar;
