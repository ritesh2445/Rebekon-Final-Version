import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ExternalLink } from 'lucide-react';
import { YoutubeIcon } from '../components/SocialIcons';
import { MEDIA_ITEMS, SITE_CONFIG } from '../data/siteData';
import { VideoModal } from '../components/VideoModal';

export const MediaPage: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<(typeof MEDIA_ITEMS)[0] | null>(null);
  const [filterType, setFilterType] = useState<string>('all');

  const pressItems = [
    {
      title: 'Endpoints News: Top 20 LGBTQ+ Leaders in the Biopharma Industry',
      publication: 'Endpoints News',
      type: 'Editorial Feature',
      link: 'https://endpts.com/biopharma-leaders-paving-the-way-for-lgbtq-scientists-patients-entrepreneurs-and-c-suites/',
      description: 'Honoring Celia Sandhya Daniels among biopharma leaders advancing representation for LGBTQ+ scientists, patients, entrepreneurs, and executives.'
    },
    {
      title: 'LinkedIn Top Voices: LGBTQ+ Leadership in the U.S. and Canada',
      publication: 'LinkedIn',
      type: 'Top Voice',
      link: 'https://www.linkedin.com/in/celiasdaniels',
      description: 'Recognized among the Top 10 LGBTQ+ Voices on LinkedIn in the U.S. and Canada.'
    },
    {
      title: 'Top 100 Trailblazing LGBTQ+ Women Making a Difference in DEI',
      publication: 'myGwork Global Recognition',
      type: 'Global Honors',
      link: 'https://www.mygwork.com/en/my-g-news/pride-month-2023-celebrating-100-trailblazing-lgbtq-women',
      description: 'Celebrated globally alongside fellow trailblazing women advancing Diversity, Equity, and Inclusion.'
    },
    {
      title: 'HuffPost: Job Searching While Trans Has Risks Most People Don’t Realize',
      publication: 'HuffPost',
      type: 'Press Feature',
      link: 'https://www.huffpost.com/entry/trans-job-seekers_l_649c8170e4b08853f0761586',
      description: 'Candid insights on background checks, Self-ID privacy, and hiring barriers facing transgender job seekers.'
    }
  ];

  const filteredMedia =
    filterType === 'all'
      ? MEDIA_ITEMS
      : MEDIA_ITEMS.filter((item) => item.type.toLowerCase() === filterType.toLowerCase());

  const featuredVideo = MEDIA_ITEMS[0];

  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-white pt-14 pb-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5]">
                <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
                <span>Media, Broadcasts &amp; Keynotes</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
                Media &amp; Publications
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
                Listen to “Celia Sandhya Daniels” or “Celia Daniels” on Apple Podcasts, Spotify, Google, Amazon, and YouTube.
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pink"
                >
                  <YoutubeIcon className="w-4 h-4" />
                  <span>Visit YouTube Channel</span>
                </a>
                <Link to="/book-online" className="btn-outline-ink">
                  <span>Request Media / Keynote</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="editorial-card p-5 flex items-center gap-4">
                <img
                  src="/images/real/celia_founder_avatar.jpg?v=10"
                  alt="Celia Sandhya Daniels"
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#EB008B]"
                />
                <div>
                  <div className="font-bold text-[#0B1221] text-sm">{SITE_CONFIG.founder}</div>
                  <div className="text-xs text-[#007BB5] font-semibold">Keynote Speaker &amp; Host</div>
                  <div className="text-[11px] text-slate-500">Syneos Health Advisory Council</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPOTLIGHT FEATURED VIDEO + PODCAST PLATFORMS */}
      {featuredVideo && (
        <section className="bg-[#F8FAFC] py-14 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="rounded-lg bg-[#0B1221] text-white p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div
                    onClick={() => setActiveVideo(featuredVideo)}
                    className="relative aspect-video rounded-md overflow-hidden cursor-pointer group bg-black"
                  >
                    <img
                      src={featuredVideo.thumbnailUrl}
                      alt={featuredVideo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white text-[#EB008B] flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
                        <Play className="w-7 h-7 ml-1 fill-current" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <span className="px-2.5 py-1 rounded bg-[#EB008B] text-white text-[11px] font-bold uppercase tracking-wider inline-block">
                    Featured Keynote Reel
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {featuredVideo.title}
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {featuredVideo.description}
                  </p>
                  <div className="text-xs text-slate-400">
                    Source: <strong className="text-white">{featuredVideo.source}</strong> · {featuredVideo.duration}
                  </div>
                </div>
              </div>
            </div>

            {/* Podcast Syndication Bar */}
            <div className="editorial-card px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0B1221]">
                Syndicated Podcast Platforms
              </span>
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-slate-600">
                <span className="px-3 py-1 rounded bg-[#F8FAFC] border border-slate-200">Apple Podcasts</span>
                <span className="px-3 py-1 rounded bg-[#F8FAFC] border border-slate-200">Spotify</span>
                <span className="px-3 py-1 rounded bg-[#F8FAFC] border border-slate-200">Amazon Music</span>
                <span className="px-3 py-1 rounded bg-[#F8FAFC] border border-slate-200">YouTube</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. VIDEO LIBRARY */}
      <section className="bg-white py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-2">
                Broadcast Library
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1221]">
                Interviews, Podcasts &amp; Keynotes
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['all', 'keynote', 'podcast', 'webcast'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFilterType(type)}
                  className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                    filterType === type
                      ? 'bg-[#0B1221] text-white border-[#0B1221]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#009FE3]'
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
                className="editorial-card overflow-hidden cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video overflow-hidden bg-slate-900">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white text-[#EB008B] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        <Play className="w-5 h-5 ml-0.5 fill-current" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider mb-2">
                      <span className="text-[#EB008B]">{item.type}</span>
                      {item.duration && <span className="text-slate-500 tabular-nums">{item.duration}</span>}
                    </div>
                    <h3 className="text-base font-extrabold text-[#0B1221] line-clamp-2 mb-2 group-hover:text-[#007BB5] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 text-[11px] font-semibold text-slate-500">
                  {item.source}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRESS FEATURES */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#EB008B] mb-2">
              Press &amp; National Honors
            </div>
            <h2 className="text-3xl font-extrabold text-[#0B1221]">Press &amp; Editorial Features</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pressItems.map((press, i) => (
              <div key={i} className="editorial-card p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#007BB5] block mb-2">
                    {press.type} · {press.publication}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0B1221] mb-2">{press.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {press.description}
                  </p>
                </div>
                <a
                  href={press.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EB008B] hover:text-[#C70074]"
                >
                  <span>Read Feature</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VideoModal item={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
};

export default MediaPage;
