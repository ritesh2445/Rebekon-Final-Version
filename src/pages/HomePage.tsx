import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Play, 
  Check, 
  ChevronRight, 
  HeartHandshake, 
  Users, 
  Sparkles, 
  ShieldCheck, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  Quote, 
  TrendingUp, 
  Award, 
  CheckCircle2,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { VideoModal } from '../components/VideoModal';
import { CapabilitiesModal } from '../components/CapabilitiesModal';
import { SITE_CONFIG, MediaItem, CLIENT_PARTNERS, CERTIFICATIONS } from '../data/siteData';

export const HomePage: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<MediaItem | null>(null);
  const [capabilitiesModalOpen, setCapabilitiesModalOpen] = useState(false);
  
  // Consultation Form state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    service: 'Health Equity & Clinical Trials',
    message: ''
  });

  const featuredVideo: MediaItem = {
    id: 'bathroom-to-boardroom',
    title: 'Bathroom to Boardroom: Transforming Healthcare & Corporate Inclusion',
    source: 'Rebekon Keynote Series',
    type: 'Keynote',
    embedUrl: 'https://www.youtube.com/embed/5a4G3p08f3Y',
    thumbnailUrl: '/images/real/yt_thumb_bathroom_boardroom.jpg',
    description: 'Celia Sandhya Daniels on dismantling systemic barriers and fostering intersectional equity.'
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    try {
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#EC4899', '#0066FF', '#FFFFFF']
      });
    } catch {
      // safe fallback
    }

    setFormSubmitted(true);
  };

  return (
    <div className="bg-[#FFFFFF] text-slate-900 font-sans">
      
      {/* =========================================================================
          1. HERO SECTION (ORGANIZED LUXURY EDITORIAL STYLE WITH REAL PORTRAIT)
             Featuring exact Rebekon logo Pink (#EC4899) and Blue (#0066FF)
         ========================================================================= */}
      <section className="relative pt-24 sm:pt-32 lg:pt-36 pb-20 sm:pb-28 lg:pb-36 bg-[#0B132B] text-white overflow-hidden border-b border-slate-200">
        
        {/* Authentic High-Res Portrait of Celia Daniels (Clean B&W on Right) */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-1/2 z-0 overflow-hidden pointer-events-none opacity-45 lg:opacity-75">
          <img 
            src="/images/real/celia_about.jpg" 
            alt="Celia Sandhya Daniels — Principal & Founder" 
            className="w-full h-full object-cover object-top filter grayscale contrast-125 brightness-95"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B132B] via-[#0B132B]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-transparent to-[#0B132B]/30" />
        </div>

        {/* Diagonal Architectural Trim Ribbons in Exact Logo Pink */}
        <div className="absolute top-0 right-12 w-48 sm:w-80 h-2 bg-[#EC4899] pointer-events-none" />
        <div className="absolute -bottom-1 right-8 sm:right-24 w-40 sm:w-72 h-4 sm:h-6 bg-[#EC4899] -skew-x-12 z-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            
            {/* Play Button & Topic Eyebrow Row */}
            <div className="flex items-center gap-4 mb-6 sm:mb-8">
              <button
                type="button"
                onClick={() => setSelectedVideo(featuredVideo)}
                className="play-pulse-btn shrink-0 cursor-pointer"
                aria-label="Play Bathroom to Boardroom Reel"
              >
                <Play className="w-6 h-6 ml-0.5 fill-white text-white" />
              </button>
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-[#EC4899] block">
                  Rebekon Keynote Series
                </span>
                <span className="text-xs text-slate-300 font-medium">
                  Watch "Bathroom to Boardroom" Reel (04:15)
                </span>
              </div>
            </div>

            {/* Authoritative Primary Headline with Logo Pink Accent */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
              The Premier Health Equity Firm in{' '}
              <span className="text-[#EC4899] block sm:inline">
                Healthcare & Enterprise
              </span>
            </h1>

            {/* Sub-headline Paragraph */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8 font-normal">
              Educate. Engage. Empower. Transforming organizational outcomes from the <strong className="text-white font-semibold">Bathroom to the Boardroom</strong> with 30+ years of Fortune 100 enterprise consulting rigor.
            </p>

            {/* CTA Button Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
              <Link 
                to="/book-online" 
                className="btn-solid-pink text-xs sm:text-sm uppercase tracking-wider font-extrabold py-3.5 px-8 shadow-xl shadow-[#EC4899]/30 text-center"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>

              <Link 
                to="/services" 
                className="btn-outline-white text-xs sm:text-sm uppercase tracking-wider font-extrabold py-3.5 px-8 text-center"
              >
                <span>Explore Practice Areas</span>
              </Link>
            </div>

            {/* Credential Indicators Strip */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#EC4899]" />
                <span className="text-white font-semibold">30+ Years F100 Advisory</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#0066FF]" />
                <span className="text-white font-semibold">NGLCC Certified LGBTBE (#30210)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#0066FF]" />
                <span className="text-white font-semibold">Syneos Health Equity Council</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          2. PRACTICE OVERVIEW & 3-CARD SIGNATURE COMPOSITE (CRISP WHITE BACKGROUND)
             Featuring Celia's real portrait and exact logo Pink (#EC4899)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Headline + 2 Column Editorial Text */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
                Executive Advisory
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                We Provide Solid Advisory Practice
              </h2>
              <div className="w-16 h-1 bg-[#EC4899] mt-4 mb-4" />
              <Link 
                to="/about" 
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066FF] hover:text-[#0052CC]"
              >
                <span>Read Firm Profile</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Healthcare systems and Fortune 100 corporations face unprecedented scrutiny in delivering measurable health equity and authentic DEI governance. Rebekon provides strategic management consulting, protocol advisory, and leadership coaching rooted in both corporate rigor and authentic lived experience.
            </div>

            <div className="lg:col-span-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Founded by Celia Sandhya Daniels, a recognized LinkedIn Top Voice, Syneos Health Equity Advisory Council member, and Biopharma Leader, we bridge the gap between compliance mandates and human dignity — taking inclusion from the Bathroom to the Boardroom.
            </div>
          </div>

          {/* The 3-Box Signature Composite */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            
            {/* Box 1: Executive Real Portrait of Celia Daniels */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg group bg-slate-100 flex flex-col min-h-[360px]">
              <img 
                src="/images/real/celia_portrait_2.jpg?v=3" 
                alt="Celia Sandhya Daniels — Founder & CEO"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] font-extrabold tracking-widest uppercase text-[#EC4899] block mb-1">
                  Founder & CEO
                </span>
                <h3 className="text-xl font-bold tracking-tight text-white">
                  Celia Sandhya Daniels
                </h3>
                <p className="text-xs text-slate-300 mt-1 font-medium">
                  30+ Years Fortune 100 Management Consultant
                </p>
              </div>
            </div>

            {/* Box 2: Deep Dark Executive Quote Card with Signature */}
            <div className="bg-[#0B132B] text-white rounded-2xl p-8 flex flex-col justify-between shadow-xl border border-white/10 relative overflow-hidden min-h-[360px]">
              <div className="absolute -top-6 -right-6 text-white/5 pointer-events-none">
                <Quote className="w-32 h-32" />
              </div>
              <div>
                <div className="w-10 h-10 rounded-full bg-[#0066FF]/20 flex items-center justify-center text-[#0066FF] mb-4">
                  <Quote className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#0066FF] mb-3">
                  Leadership Principle
                </h4>
                <p className="text-base sm:text-lg font-medium italic text-slate-200 leading-relaxed">
                  "True belonging begins where policy meets human empathy — from the bathroom to the boardroom."
                </p>
              </div>

              <div className="pt-6 border-t border-white/15">
                <div className="font-serif italic text-2xl text-slate-300 tracking-wide">
                  Celia S. Daniels
                </div>
                <div className="text-[11px] text-slate-400 uppercase tracking-widest mt-1">
                  Thousand Oaks, California
                </div>
              </div>
            </div>

            {/* Box 3: Solid Exact Logo Pink Block "What We Offer" */}
            <div className="solid-pink-block rounded-2xl p-8 flex flex-col justify-between shadow-xl min-h-[360px]">
              <div>
                <span className="text-[11px] font-extrabold tracking-widest uppercase text-white/80 block mb-2">
                  Specialized Scope
                </span>
                <h3 className="text-2xl font-extrabold text-white mb-6">
                  What We Offer
                </h3>
                <ul className="space-y-3.5 text-sm font-semibold text-white/95">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-white shrink-0" />
                    <span>Health Equity & Clinical Trials Consultation</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-white shrink-0" />
                    <span>Workplace DEIB & Restroom Policy Audits</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-white shrink-0" />
                    <span>Transgender Transition Guidelines</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-white shrink-0" />
                    <span>Executive Keynotes & Interactive Workshops</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-white shrink-0" />
                    <span>AI Ethics & Diverse Workforce Strategy</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6">
                <Link 
                  to="/services" 
                  className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white hover:underline"
                >
                  <span>View All Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          3. "WHY WORK WITH US" (DEEP ARCHITECTURAL SECTION)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#0B132B] text-white border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
              Practice Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              Why Work With Us
            </h2>
            <div className="w-16 h-1 bg-[#0066FF] mx-auto mb-6" />
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We combine three decades of enterprise information technology, management consulting, and healthcare operations with world-renowned lived experience.
            </p>
          </div>

          {/* 3 Core Practice Pillar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="editorial-card-navy p-8 flex flex-col justify-between group">
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#0066FF]/20 border border-[#0066FF]/40 flex items-center justify-center text-[#0066FF] mb-6 group-hover:bg-[#0066FF] group-hover:text-white transition-colors">
                  <HeartHandshake className="w-7 h-7" />
                </div>
                <span className="text-[11px] font-extrabold tracking-widest text-[#EC4899] uppercase block mb-1">
                  Pillar 01
                </span>
                <h3 className="text-xl font-bold text-white mb-3">
                  Health Equity & Clinical Inclusion
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Strategic advisory for healthcare providers, clinical researchers, and biopharma leaders. We optimize clinical trial patient recruitment protocols and eliminate systemic disparities for LGBTQ+ and intersectional populations.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/10">
                <Link 
                  to="/healthcare" 
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0066FF] group-hover:text-white transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="editorial-card-navy p-8 flex flex-col justify-between group border-[#EC4899]/30">
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#EC4899]/20 border border-[#EC4899]/40 flex items-center justify-center text-[#EC4899] mb-6 group-hover:bg-[#EC4899] group-hover:text-white transition-colors">
                  <Users className="w-7 h-7" />
                </div>
                <span className="text-[11px] font-extrabold tracking-widest text-[#0066FF] uppercase block mb-1">
                  Pillar 02
                </span>
                <h3 className="text-xl font-bold text-white mb-3">
                  Bathroom to Boardroom DEIB
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Structural and operational gap assessments across HR, legal, IT, facilities, and diverse supplier pipelines. We implement enterprise gender transition guidelines and establish measurable accountability for executive ERGs.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/10">
                <Link 
                  to="/deib" 
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC4899] group-hover:text-white transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="editorial-card-navy p-8 flex flex-col justify-between group">
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#0066FF]/20 border border-[#0066FF]/40 flex items-center justify-center text-[#0066FF] mb-6 group-hover:bg-[#0066FF] group-hover:text-white transition-colors">
                  <Sparkles className="w-7 h-7" />
                </div>
                <span className="text-[11px] font-extrabold tracking-widest text-[#EC4899] uppercase block mb-1">
                  Pillar 03
                </span>
                <h3 className="text-xl font-bold text-white mb-3">
                  Keynotes & AI Strategy
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  High-impact executive masterclasses and keynote addresses. We also consult on responsible AI governance, auditing automated healthcare and HR models to prevent the technological replication of historical bias.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/10">
                <Link 
                  to="/topics" 
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0066FF] group-hover:text-white transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. SIGNATURE MEDIA & FIELD IMPACT SHOWCASE
             Designed with luxury navy (#0B132B), brand pink (#EC4899), 
             royal blue (#0066FF), frosted glass cards, and authentic photography.
         ========================================================================= */}
      <section className="relative py-16 sm:py-24 bg-[#0B132B] text-white overflow-hidden border-y border-white/10">
        {/* Ambient atmospheric radial glows */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#0066FF]/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#EC4899]/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066FF]/15 border border-[#0066FF]/30 text-[#0066FF] text-xs font-extrabold uppercase tracking-widest mb-3">
                <span className="w-2 h-2 rounded-full bg-[#EC4899] animate-pulse" />
                Executive Media & Field Impact
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                From the Bathroom to the Boardroom
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                Keynote presentations, documentary reels, and healthcare advisory sessions led by Celia Sandhya Daniels.
              </p>
            </div>
            
            <Link
              to="/media"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC4899] hover:text-white transition-colors shrink-0 group"
            >
              <span>Explore All Media & Press</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* 3 Showcase Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 1: Global Keynotes & Executive Speaking */}
            <div className="group relative rounded-2xl overflow-hidden bg-slate-900/60 border border-white/10 hover:border-[#0066FF]/60 transition-all duration-300 shadow-2xl flex flex-col justify-between h-[420px]">
              {/* Background Image of Celia speaking */}
              <div className="absolute inset-0 overflow-hidden">
                <img 
                  src="/images/real/celia_official_speaker.jpg" 
                  alt="Celia Sandhya Daniels — Keynote Speaker" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-90 group-hover:brightness-95"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
              </div>

              {/* Top Tag */}
              <div className="relative z-10 p-6 flex items-start justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0066FF]/80 backdrop-blur-md text-white text-[11px] font-extrabold uppercase tracking-wider border border-white/20 shadow-md">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                  Global Keynotes
                </span>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10 p-6 sm:p-7 flex flex-col justify-end">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-snug group-hover:text-[#0066FF] transition-colors">
                  Corporate Summits & Keynote Addresses
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 line-clamp-2">
                  Inspiring Fortune 500 leadership with lived intersectional authority, authentic storytelling, and actionable DEI frameworks.
                </p>
                <Link
                  to="/topics"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0066FF] group-hover:text-white transition-colors"
                >
                  <span>Explore Speaking Topics</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Card 2: Center Featured Keynote Reel (Interactive Video Player) */}
            <div 
              onClick={() => setSelectedVideo(featuredVideo)}
              className="group relative rounded-2xl overflow-hidden bg-slate-900/60 border border-white/10 hover:border-[#EC4899]/60 transition-all duration-300 shadow-2xl flex flex-col justify-between h-[420px] cursor-pointer"
            >
              {/* Background Reel Artwork */}
              <div className="absolute inset-0 overflow-hidden">
                <img 
                  src="/images/real/yt_thumb_outburo.jpg" 
                  alt="Bathroom to Boardroom Documentary Reel" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-75 group-hover:brightness-85"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/50 to-transparent" />
                <div className="absolute inset-0 bg-[#0B132B]/30" />
              </div>

              {/* Top Tag */}
              <div className="relative z-10 p-6 flex items-start justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EC4899]/85 backdrop-blur-md text-white text-[11px] font-extrabold uppercase tracking-wider border border-white/20 shadow-md">
                  <Play className="w-3.5 h-3.5 fill-white text-white" />
                  Featured Reel
                </span>
                <span className="text-[11px] font-bold text-white/80 bg-black/50 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/10">
                  45 Mins
                </span>
              </div>

              {/* Center Play Button with ripple effect */}
              <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center px-4">
                <div className="w-16 h-16 rounded-full bg-[#EC4899] text-white flex items-center justify-center shadow-[0_0_30px_rgba(236,72,153,0.6)] ring-4 ring-[#EC4899]/30 group-hover:ring-[#EC4899]/60 group-hover:scale-110 transition-all duration-300 mb-3">
                  <Play className="w-7 h-7 ml-0.5 fill-white text-white" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-white drop-shadow-md">
                  Play Keynote Reel
                </span>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10 p-6 sm:p-7 flex flex-col justify-end">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-snug group-hover:text-[#EC4899] transition-colors">
                  Bathroom to Boardroom Documentary
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 line-clamp-2">
                  Watch Celia Daniels examine the systemic barriers facing marginalized talent and how executive sponsors create real change.
                </p>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC4899] group-hover:text-white transition-colors">
                  <span>Watch Presentation</span>
                  <Play className="w-3.5 h-3.5 fill-current" />
                </div>
              </div>
            </div>

            {/* Card 3: Clinical Trials & Protocol Advisory */}
            <div className="group relative rounded-2xl overflow-hidden bg-slate-900/60 border border-white/10 hover:border-[#0066FF]/60 transition-all duration-300 shadow-2xl flex flex-col justify-between h-[420px]">
              {/* Background Image */}
              <div className="absolute inset-0 overflow-hidden">
                <img 
                  src="/images/real/healthcare_workshop.jpeg" 
                  alt="Clinical Trials & Health Equity Advisory" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-85 group-hover:brightness-95"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
              </div>

              {/* Top Tag */}
              <div className="relative z-10 p-6 flex items-start justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0066FF]/80 backdrop-blur-md text-white text-[11px] font-extrabold uppercase tracking-wider border border-white/20 shadow-md">
                  <ShieldCheck className="w-3.5 h-3.5 text-white" />
                  Clinical & Advisory
                </span>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10 p-6 sm:p-7 flex flex-col justify-end">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-snug group-hover:text-[#0066FF] transition-colors">
                  Clinical Trials & Health Equity
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 line-clamp-2">
                  Advising biopharmaceutical sponsors, trial investigators, and health systems to elevate transgender and intersectional patient care.
                </p>
                <Link
                  to="/healthcare"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0066FF] group-hover:text-white transition-colors"
                >
                  <span>Explore Clinical Practice</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. EDITORIAL PULL QUOTE TESTIMONIAL (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] text-slate-900 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-12 rounded-full bg-[#EC4899]/10 text-[#EC4899] flex items-center justify-center mx-auto mb-6">
            <Quote className="w-6 h-6" />
          </div>

          <blockquote className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-slate-900 leading-snug mb-8">
            "Their strategic insight transformed our clinical trial site readiness, helped our leadership navigate delicate questions with empathy and rigor, and created genuine trust across patient communities."
          </blockquote>

          <div>
            <div className="text-sm font-extrabold uppercase tracking-widest text-[#0066FF]">
              Dr. Evelyn Vance
            </div>
            <div className="text-xs text-slate-500 mt-1 font-semibold">
              VP of Clinical Strategy & Health Equity • Syneos Health Advisory Council
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. "WHY WE ARE THE BEST" SPLIT SECTION WITH PROGRESS BARS & CELIA SPOTLIGHT
             (Featuring exact logo Pink #EC4899)
         ========================================================================= */}
      <section className="grid grid-cols-1 lg:grid-cols-2 border-b border-white/10">
        {/* Left Side: Solid Exact Logo Pink Block with Progress Meters */}
        <div className="bg-[#EC4899] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/80 block mb-2">
              Measurable Performance
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-6">
              Why We Are The Best
            </h2>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed mb-10 max-w-xl">
              Unlike generic consultants who stop at surface-level surveys, Rebekon delivers operational integration across IT infrastructure, healthcare protocols, and executive accountability. Our 30+ year track record speaks in measurable results.
            </p>

            {/* Progress Bars */}
            <div className="space-y-6 max-w-xl">
              <div>
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider mb-2">
                  <span>Enterprise Policy Satisfaction</span>
                  <span>98%</span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: '98%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider mb-2">
                  <span>Clinical Trial Site Readiness</span>
                  <span>94%</span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: '94%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider mb-2">
                  <span>Inclusion Index Elevation</span>
                  <span>91%</span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: '91%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider mb-2">
                  <span>Diverse ERG Mobilization</span>
                  <span>89%</span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: '89%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Deep Architectural Section with Numbered Highlights & Celia Real Photo */}
        <div className="bg-[#0B132B] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10">
          <div className="space-y-8 max-w-xl">
            <div className="flex items-start gap-5">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#0066FF] tracking-tighter shrink-0">
                01.
              </span>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                  Enterprise Operational Rigor
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Decades of leadership inside Fortune 100 technology enterprises and healthcare systems ensure our recommendations align seamlessly with corporate governance, IT workflows, and legal compliance.
                </p>
              </div>
            </div>

            {/* Pillar 02: Featuring Celia's Real Portrait Badge */}
            <div className="flex items-start gap-5 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 ring-2 ring-[#EC4899] shadow-md">
                <img 
                  src="/images/real/celia_founder_avatar.jpg?v=10" 
                  alt="Celia Sandhya Daniels" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-black uppercase text-[#EC4899] tracking-wider">
                    02. Lived Intersectional Authority
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mb-1">
                  Celia Sandhya Daniels
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  As an Asian-Indian transgender woman and executive advocate, Celia brings irreplaceable authenticity that dismantles performative gestures and builds genuine workplace trust.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#0066FF] tracking-tighter shrink-0">
                03.
              </span>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                  Institutional Governance Impact
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Advising national health equity councils, state workforce boards, and biopharma leaders ensures your enterprise stays ahead of rapidly shifting regulatory and social requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. ADVISORY & ENGAGEMENT PACKAGES ("Our Practice Plans")
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#0066FF] block mb-2">
              Advisory Sprints & Retainers
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
              Our Practice Plans
            </h2>
            <div className="w-16 h-1 bg-[#EC4899] mx-auto mb-6" />
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Transparent, structured engagement tiers designed for organizations of all sizes seeking rapid diagnostic clarity or enterprise transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {/* Card 1 */}
            <div className="editorial-card-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400 block mb-2">
                  Tier 01
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Diagnostic Audit
                </h3>
                <div className="mb-6">
                  <span className="text-3xl font-extrabold text-slate-900">Sprint</span>
                  <span className="text-xs text-slate-500 block mt-1">2-Week Rapid Assessment</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-600 mb-8">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>Behavioral & Structural Gap Audit</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>HR & Facilities Review</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>Executive Findings Report</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>Bathroom-to-Boardroom Checklist</span>
                  </li>
                </ul>
              </div>
              <Link 
                to="/book-online" 
                className="btn-outline-navy w-full text-xs uppercase tracking-wider font-bold py-2.5 text-center"
              >
                Inquire Sprint
              </Link>
            </div>

            {/* Card 2 */}
            <div className="editorial-card-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-2">
                  Tier 02
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Keynote Series
                </h3>
                <div className="mb-6">
                  <span className="text-3xl font-extrabold text-slate-900">Workshops</span>
                  <span className="text-xs text-slate-500 block mt-1">Virtual or On-Site Keynote</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-600 mb-8">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>60-90 Min Executive Masterclass</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>Interactive Q&A & Leadership Coaching</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>Workplace Allyship Frameworks</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>Actionable Takeaway Toolkits</span>
                  </li>
                </ul>
              </div>
              <Link 
                to="/book-online" 
                className="btn-outline-navy w-full text-xs uppercase tracking-wider font-bold py-2.5 text-center"
              >
                Book Keynote
              </Link>
            </div>

            {/* Card 3: Featured Retainer (Highlighted in Logo Pink) */}
            <div className="editorial-card-white p-6 sm:p-8 flex flex-col justify-between border-2 border-[#EC4899] shadow-2xl relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#EC4899] text-white text-[10px] font-extrabold uppercase tracking-widest py-1 px-3 rounded-full">
                Most Comprehensive
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
                  Tier 03
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Advisory Retainer
                </h3>
                <div className="mb-6">
                  <span className="text-3xl font-extrabold text-[#EC4899]">Retainer</span>
                  <span className="text-xs text-slate-500 block mt-1">Ongoing Strategic Counsel</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-600 mb-8">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#EC4899]" />
                    <span>Bi-weekly Executive Advisory Sessions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#EC4899]" />
                    <span>Complete Transition Policy Rollout</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#EC4899]" />
                    <span>C-Suite & ERG Leadership Mentorship</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#EC4899]" />
                    <span>Priority On-Demand Consultation</span>
                  </li>
                </ul>
              </div>
              <Link 
                to="/book-online" 
                className="btn-solid-pink w-full text-xs uppercase tracking-wider font-bold py-2.5 shadow-md shadow-[#EC4899]/20 text-center"
              >
                Request Retainer
              </Link>
            </div>

            {/* Card 4 */}
            <div className="editorial-card-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-2">
                  Tier 04
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Clinical Trial Equity
                </h3>
                <div className="mb-6">
                  <span className="text-3xl font-extrabold text-slate-900">Custom</span>
                  <span className="text-xs text-slate-500 block mt-1">Biopharma & Life Sciences</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-600 mb-8">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>Protocol & Consent Form Optimization</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>Investigator Site Readiness Training</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>LGBTQ+ Patient Community Advisory</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span>EHR Data Dignity Guidelines</span>
                  </li>
                </ul>
              </div>
              <Link 
                to="/book-online" 
                className="btn-outline-navy w-full text-xs uppercase tracking-wider font-bold py-2.5 text-center"
              >
                Consult Clinical
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. EXECUTIVE STRATEGY CONSULTATION BOOKING SECTION
             (Split layout with Celia's real training photo on left & floating form)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#0B132B] text-white border-b border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Real Corporate Training Photo with Celia Daniels */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden shadow-2xl min-h-[440px] sm:min-h-[540px]">
              <img 
                src="/images/real/corporate_training.jpeg" 
                alt="Executive Consultation with Celia Daniels" 
                className="w-full h-full object-cover filter contrast-125 brightness-90"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-8">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] mb-1">
                  Confidential Advisory
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                  Direct C-Suite & Boardroom Counsel
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
                  Whether navigating sensitive workplace transitions, federal supplier diversity mandates, or inclusive trial protocol recruitment, we provide clear, confidential solutions.
                </p>
              </div>
            </div>

            {/* Right Column: Floating Crisp White Consultation Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#FFFFFF] text-slate-900 rounded-2xl p-8 sm:p-10 shadow-2xl border border-slate-200">
                <div className="mb-6">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-1">
                    Direct Inquiry
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    Get An Executive Consultation
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Receive a response from our executive office within 24 business hours.
                  </p>
                </div>

                {formSubmitted ? (
                  <div className="p-8 text-center bg-slate-50 rounded-xl border border-slate-200 animate-in fade-in">
                    <div className="w-14 h-14 rounded-full bg-[#EC4899]/10 text-[#EC4899] flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">
                      Inquiry Received
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-6">
                      Thank you, <strong className="text-slate-900">{formData.name}</strong>. Our executive strategy team will reach out at <strong className="text-slate-900">{formData.email}</strong> to coordinate your advisory session.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="btn-outline-navy text-xs uppercase tracking-wider py-2 px-6"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Dr. Jordan Hayes"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899] focus:ring-1 focus:ring-[#EC4899]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Work Email *
                        </label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="jordan@company.com"
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899] focus:ring-1 focus:ring-[#EC4899]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Organization / Role
                        </label>
                        <input 
                          type="text" 
                          value={formData.organization}
                          onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          placeholder="Organization name"
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899] focus:ring-1 focus:ring-[#EC4899]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Advisory Focus Area
                      </label>
                      <select 
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899] focus:ring-1 focus:ring-[#EC4899]"
                      >
                        <option>Health Equity & Clinical Trials Consultation</option>
                        <option>Bathroom to Boardroom DEIB Gap Assessment</option>
                        <option>Transgender Transition Guidelines & Policy</option>
                        <option>Executive Keynote or Leadership Workshop</option>
                        <option>Strategic AI Ethics Planning</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Project Scope / Brief
                      </label>
                      <textarea 
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your organization's challenges, timeline, and goals..."
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#EC4899] focus:ring-1 focus:ring-[#EC4899]"
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="btn-solid-pink w-full py-3.5 text-xs uppercase tracking-wider font-extrabold shadow-lg shadow-[#EC4899]/30 cursor-pointer"
                    >
                      <span>Submit Consultation Request</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          9. CLIENT & CERTIFICATIONS SHOWCASE ROW (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-14 sm:py-18 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400 block">
              Trusted by Leading Healthcare Systems & Fortune 100 Enterprises
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-14">
            {CLIENT_PARTNERS.map((client) => (
              <div 
                key={client.name} 
                className="h-8 sm:h-9 flex items-center justify-center transition-transform duration-200 hover:scale-105"
                title={client.name}
              >
                <img 
                  src={client.logoUrl} 
                  alt={client.name}
                  className="max-h-full max-w-[130px] object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600 font-semibold">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.name} className="px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-300 flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-[#0066FF]" />
                <span>{cert.name} ({cert.code})</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal Component */}
      <VideoModal 
        item={selectedVideo} 
        onClose={() => setSelectedVideo(null)} 
      />

      {/* Capabilities Modal Component */}
      <CapabilitiesModal 
        isOpen={capabilitiesModalOpen} 
        onClose={() => setCapabilitiesModalOpen(false)} 
      />

    </div>
  );
};

export default HomePage;
