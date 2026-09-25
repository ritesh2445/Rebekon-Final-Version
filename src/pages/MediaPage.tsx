import React, { useState } from 'react';
import { Play, ExternalLink, Radio, Award, Newspaper, Mic, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { YoutubeIcon } from '../components/SocialIcons';
import { MEDIA_ITEMS, SITE_CONFIG } from '../data/siteData';
import { VideoModal } from '../components/VideoModal';

export const MediaPage: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<typeof MEDIA_ITEMS[0] | null>(null);
  const [filterType, setFilterType] = useState<string>('all');

  const pressItems = [
    {
      title: "Endpoints News: Top 20 LGBTQ+ Leaders in the Biopharma Industry",
      publication: "Endpoints News",
      type: "Editorial Feature",
      link: "https://endpts.com",
      description: "Honoring Celia Sandhya Daniels among the executive pioneers accelerating representation and diversity across biotechnology and life sciences."
    },
    {
      title: "LinkedIn Top Voices: LGBTQ+ Leadership in the U.S. and Canada",
      publication: "LinkedIn",
      type: "Top Voice",
      link: "https://www.linkedin.com/in/celiasdaniels",
      description: "Recognized as one of the 10 most influential executive voices discussing intersectionality, gender equity, and workplace inclusion."
    },
    {
      title: "Diversity Collective: 2024 Diversity Spotlight Award",
      publication: "Congressional & Community Recognition",
      type: "Award Profile",
      link: "/about",
      description: "Presented by a Member of Congress for dedicated service uplifting the LGBTQ+ community in Southern California."
    },
    {
      title: "All American Speakers Bureau Keynote Profile",
      publication: "AASpeakers",
      type: "Speaker Roster",
      link: "/book-online",
      description: "Official keynote speaker portfolio for conferences, corporate summits, and university commencements."
    }
  ];

  const filteredMedia = filterType === 'all'
    ? MEDIA_ITEMS
    : MEDIA_ITEMS.filter((item) => item.type.toLowerCase() === filterType.toLowerCase());

  const featuredVideo = MEDIA_ITEMS[0];

  return (
    <div className="bg-[#FFFFFF] text-slate-900 font-sans">
      {/* =========================================================================
          1. HERO HEADER (ROYAL BLUE BACKDROP WITH CELIA'S PHOTO BADGE)
         ========================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-20 bg-[#001F4D] text-white border-b border-blue-900">
        <div className="absolute top-0 right-0 w-32 sm:w-64 h-2 bg-[#EC4899] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
                Media, Broadcasts & Keynotes
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Podcasts, Webcasts & Keynotes
              </h1>
              <p className="text-blue-100 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl font-normal">
                Explore authentic keynote recordings, podcast interviews, and press features on health equity, transgender advocacy, and enterprise DEI transformation with Celia Sandhya Daniels.
              </p>
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold py-3.5 px-6 shadow-xl shadow-[#EC4899]/30"
                >
                  <YoutubeIcon className="w-4 h-4 mr-1.5" />
                  <span>Visit YouTube Channel</span>
                </a>
              </div>
            </div>

            {/* Celia Daniels Media Badge */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 flex items-center gap-4 shadow-xl">
                <img
                  src="/images/real/celia_founder_avatar.jpg?v=10"
                  alt="Celia Sandhya Daniels"
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#EC4899] shadow"
                />
                <div>
                  <div className="font-bold text-white text-sm">Celia Sandhya Daniels</div>
                  <div className="text-[11px] text-[#EC4899] font-bold">Featured Keynote Speaker</div>
                  <div className="text-[10px] text-blue-200">Syneos Health Advisory Leader</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. FEATURED SPOTLIGHT VIDEO (ROYAL NAVY THEME)
         ========================================================================= */}
      {featuredVideo && (
        <section className="py-16 sm:py-20 bg-[#001838] text-white border-b border-blue-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-8 sm:p-12 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div
                    onClick={() => setActiveVideo(featuredVideo)}
                    className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group shadow-xl bg-black"
                  >
                    <img
                      src={featuredVideo.thumbnailUrl}
                      alt={featuredVideo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-[#EC4899] text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <Play className="w-7 h-7 ml-1 fill-white" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#EC4899] px-3 py-1 rounded bg-[#EC4899]/10 inline-block font-mono">
                    Featured Masterclass Reel
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {featuredVideo.title}
                  </h3>
                  <p className="text-sm text-blue-100 leading-relaxed">
                    {featuredVideo.description}
                  </p>
                  <div className="pt-2 text-xs text-blue-200">
                    Source: <strong className="text-white">{featuredVideo.source}</strong> • Duration: {featuredVideo.duration}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          3. MEDIA REEL & FILTERABLE GRID (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#0066FF] block mb-2">
                Broadcast Library
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Interviews & Keynotes
              </h2>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {['all', 'keynote', 'podcast', 'webcast'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFilterType(type)}
                  className={`px-4 py-2 rounded text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                    filterType === type
                      ? 'bg-[#EC4899] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMedia.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveVideo(item)}
                className="editorial-card-white overflow-hidden cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video overflow-hidden bg-slate-900">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-[#EC4899] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 ml-0.5 fill-white" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-2">
                      <span className="text-[#0066FF]">{item.type}</span>
                      {item.duration && <span>{item.duration}</span>}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 line-clamp-2 mb-2 group-hover:text-[#EC4899] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0 text-[11px] font-bold text-slate-400">
                  {item.source}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. PRESS & EDITORIAL PROFILES (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-2">
              National Recognition
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              Press & Editorial Features
            </h2>
            <div className="w-16 h-1 bg-[#0066FF] mx-auto mb-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pressItems.map((press, i) => (
              <div key={i} className="editorial-card-white p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-2">
                    {press.type} • {press.publication}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {press.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {press.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <a
                    href={press.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC4899] hover:underline"
                  >
                    <span>Read Feature</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VideoModal
        item={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
};

export default MediaPage;
