import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ExternalLink } from 'lucide-react';
import { YoutubeIcon } from '../components/SocialIcons';
import { MEDIA_ITEMS, SITE_CONFIG } from '../data/siteData';
import { VideoModal } from '../components/VideoModal';
import { MaskedReveal, SpotlightCard } from '../components/MotionPrimitives';

export const MediaPage: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<(typeof MEDIA_ITEMS)[0] | null>(null);
  const [filterType, setFilterType] = useState<string>('all');

  const pressItems = [
    {
      title: 'Endpoints News: Top 20 LGBTQ+ Leaders in the Biopharma Industry',
      publication: 'Endpoints News',
      type: 'Editorial Feature',
      link: 'https://endpts.com/biopharma-leaders-paving-the-way-for-lgbtq-scientists-patients-entrepreneurs-and-c-suites/',
      description:
        'Honoring Celia Sandhya Daniels among biopharma leaders advancing representation for LGBTQ+ scientists, patients, entrepreneurs, and executives.',
    },
    {
      title: 'LinkedIn Top Voices: LGBTQ+ Leadership in the U.S. and Canada',
      publication: 'LinkedIn',
      type: 'Top Voice',
      link: 'https://www.linkedin.com/in/celiasdaniels',
      description: 'Recognized among the Top 10 LGBTQ+ Voices on LinkedIn in the U.S. and Canada.',
    },
    {
      title: 'Top 100 Trailblazing LGBTQ+ Women Making a Difference in DEI',
      publication: 'myGwork Global Recognition',
      type: 'Global Honors',
      link: 'https://www.mygwork.com/en/my-g-news/pride-month-2023-celebrating-100-trailblazing-lgbtq-women',
      description: 'Celebrated globally alongside fellow trailblazing women advancing Diversity, Equity, and Inclusion.',
    },
    {
      title: 'HuffPost: Job Searching While Trans Has Risks Most People Don’t Realize',
      publication: 'HuffPost',
      type: 'Press Feature',
      link: 'https://www.huffpost.com/entry/trans-job-seekers_l_649c8170e4b08853f0761586',
      description: 'Candid insights on background checks, Self-ID privacy, and hiring barriers facing transgender job seekers.',
    },
  ];

  const filteredMedia =
    filterType === 'all'
      ? MEDIA_ITEMS
      : MEDIA_ITEMS.filter((item) => item.type.toLowerCase() === filterType.toLowerCase());

  const featuredVideo = MEDIA_ITEMS[1] ?? MEDIA_ITEMS[0];

  return (
    <div className="bg-[#F5F6F8] text-[#0B1221] min-h-screen">
      {/* 1. VIBRANT COLOR-WASH HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EDF6FD] via-[#F7F6FA] to-[#FCEEF6] py-16 lg:py-22 border-b border-[#0B1221]/12">
        <div className="pointer-events-none absolute -top-24 right-[10%] w-[420px] h-[420px] rounded-full bg-[#EB008B]/14 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-[8%] w-[380px] h-[380px] rounded-full bg-[#009FE3]/16 blur-3xl" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/90 border border-[#009FE3]/35 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#007BB5]">
                Media, Broadcasts &amp; Keynotes
              </span>
              <MaskedReveal>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1221] leading-[1.06]">
                  Media &amp; <span className="text-[#009FE3]">Podcasts</span> &amp;{' '}
                  <span className="text-[#EB008B]">Press</span>
                </h1>
              </MaskedReveal>
              <p className="text-[#162238] text-base sm:text-lg leading-relaxed max-w-2xl">
                Listen to “Celia Sandhya Daniels” or “Celia Daniels” on Apple Podcasts, Spotify, Google, Amazon, and YouTube.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pink rounded-full px-6 shadow-md"
                >
                  <YoutubeIcon className="w-4 h-4" />
                  <span>Visit YouTube Channel</span>
                </a>
                <Link
                  to="/book-online"
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-[#009FE3]/40 text-[#0B1221] hover:bg-[#009FE3] hover:text-white text-sm font-bold px-6 py-3 transition-colors"
                >
                  <span>Request Media / Keynote</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="rounded-2xl bg-[#0B1221] text-white p-5 shadow-xl flex items-center gap-4 border border-white/15">
                <img
                  src="/images/real/celia_founder_avatar.jpg?v=10"
                  alt="Celia Sandhya Daniels"
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#EB008B]"
                />
                <div>
                  <div className="font-extrabold text-white text-sm">{SITE_CONFIG.founder}</div>
                  <div className="text-xs text-[#009FE3] font-bold">Keynote Speaker &amp; Host</div>
                  <div className="text-[11px] text-[#E2EEFA]">Syneos Health Advisory Council</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPOTLIGHT FEATURED CONVERSATION */}
      {featuredVideo && (
        <section className="py-14 bg-[#0B1221] text-white border-b border-white/10">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div
                  onClick={() => setActiveVideo(featuredVideo)}
                  className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group bg-black border border-white/15 shadow-2xl"
                >
                  <img
                    src={featuredVideo.thumbnailUrl}
                    alt={featuredVideo.title}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-95"
                  />
                  <div className="absolute inset-0 bg-[#0B1221]/30 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[#EB008B] text-white ring-4 ring-white/25 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                      <Play className="w-7 h-7 ml-1 fill-current" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <span className="px-3 py-1 rounded-full bg-[#EB008B] text-white text-[11px] font-extrabold uppercase tracking-wider inline-block">
                  Featured Conversation
                </span>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {featuredVideo.title}
                </h2>
                <p className="text-sm text-[#E2EEFA] leading-relaxed">
                  {featuredVideo.description}
                </p>
                <div className="text-xs text-[#009FE3] font-bold">
                  {featuredVideo.source} · {featuredVideo.duration}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. FILTERABLE BROADCAST LIBRARY */}
      <section className="py-16 lg:py-22 border-b border-[#0B1221]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#E6F6FD] text-[#007BB5] text-[11px] font-extrabold uppercase tracking-[0.2em] mb-3">
                Broadcast Library
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
                Interviews, Podcasts &amp; Keynotes
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['all', 'keynote', 'podcast', 'webcast'].map((type) => {
                const active = filterType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFilterType(type)}
                    className={`relative px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'bg-white text-[#0B1221] border border-[#0B1221]/12 hover:border-[#EB008B]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="media-filter-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#009FE3] to-[#EB008B]"
                      />
                    )}
                    <span className="relative z-10">{type}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredMedia.map((item, idx) => {
                const isPink = idx % 2 === 0;
                return (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                  >
                    <SpotlightCard
                      accent={isPink ? 'pink' : 'blue'}
                      onClick={() => setActiveVideo(item)}
                      className={`h-full rounded-2xl bg-white border overflow-hidden cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-xl transition-all ${
                        isPink ? 'border-[#EB008B]/25' : 'border-[#009FE3]/30'
                      }`}
                    >
                      <div>
                        <div className="relative aspect-video overflow-hidden bg-[#0B1221]">
                          <img
                            src={item.thumbnailUrl}
                            alt={item.title}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            loading="eager"
                            decoding="async"
                          />
                          <div className="absolute inset-0 bg-[#0B1221]/25 group-hover:bg-[#0B1221]/10 transition-colors flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-white text-[#EB008B] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                              <Play className="w-5 h-5 ml-0.5 fill-current" />
                            </div>
                          </div>
                        </div>

                        <div className="p-6">
                          <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider mb-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full ${
                                isPink
                                  ? 'bg-[#FDF2F8] text-[#EB008B]'
                                  : 'bg-[#E6F6FD] text-[#007BB5]'
                              }`}
                            >
                              {item.type}
                            </span>
                            {item.duration && (
                              <span className="text-[#162238] font-mono">{item.duration}</span>
                            )}
                          </div>
                          <h3 className="text-base font-extrabold text-[#0B1221] line-clamp-2 mb-2 group-hover:text-[#EB008B] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#162238] line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-5 text-[11px] font-bold text-[#007BB5]">
                        {item.source}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 4. PRESS FEATURES */}
      <section className="py-16 lg:py-22 bg-gradient-to-b from-[#EDF6FD]/60 to-[#F5F6F8]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="mb-10">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FDF2F8] text-[#EB008B] text-[11px] font-extrabold uppercase tracking-[0.2em] mb-3">
              Press &amp; National Honors
            </span>
            <h2 className="text-3xl font-extrabold text-[#0B1221]">Press &amp; Editorial Features</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pressItems.map((press, i) => {
              const isPink = i % 2 === 0;
              return (
                <a
                  key={i}
                  href={press.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group rounded-2xl p-7 bg-white border shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all flex flex-col justify-between ${
                    isPink
                      ? 'border-[#EB008B]/25 hover:border-[#EB008B]'
                      : 'border-[#009FE3]/30 hover:border-[#009FE3]'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest mb-3 ${
                        isPink ? 'bg-[#FDF2F8] text-[#EB008B]' : 'bg-[#E6F6FD] text-[#007BB5]'
                      }`}
                    >
                      {press.type} · {press.publication}
                    </span>
                    <h3 className="text-lg font-extrabold text-[#0B1221] group-hover:text-[#EB008B] transition-colors mb-2">
                      {press.title}
                    </h3>
                    <p className="text-sm text-[#162238] leading-relaxed mb-5">
                      {press.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#007BB5] group-hover:text-[#EB008B]">
                    <span>Read Feature</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <VideoModal item={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
};

export default MediaPage;
