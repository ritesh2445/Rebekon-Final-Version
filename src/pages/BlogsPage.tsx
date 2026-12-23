import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ArrowRight, ArrowUpRight, Share2, X, ExternalLink } from 'lucide-react';
import { BLOG_POSTS, BlogPost, SITE_CONFIG } from '../data/siteData';
import { MaskedReveal, SpotlightCard } from '../components/MotionPrimitives';

export const BlogsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  const filteredPosts =
    selectedCategory === 'all'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) =>
          post.category.toLowerCase().includes(selectedCategory.toLowerCase())
        );

  useEffect(() => {
    if (!readingPost) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReadingPost(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [readingPost]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 3000);
  };

  return (
    <div className="bg-[#F5F6F8] text-[#0B1221] min-h-screen">
      {/* 1. VIBRANT COLOR-WASH HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EDF6FD] via-[#F7F6FA] to-[#FCEEF6] py-16 lg:py-22 border-b border-[#0B1221]/12">
        <div className="pointer-events-none absolute -top-24 right-[10%] w-[420px] h-[420px] rounded-full bg-[#009FE3]/16 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-[10%] w-[380px] h-[380px] rounded-full bg-[#EB008B]/14 blur-3xl" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/90 border border-[#EB008B]/30 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#EB008B]">
                Insights &amp; Perspectives · Rebekon.com
              </span>
              <MaskedReveal>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1221] leading-[1.06]">
                  Executive <span className="text-[#009FE3]">Insights</span> &amp;{' '}
                  <span className="text-[#EB008B]">Blogs</span>
                </h1>
              </MaskedReveal>
              <p className="text-[#162238] text-base sm:text-lg leading-relaxed max-w-2xl">
                Articles by {SITE_CONFIG.founder} on SOGI data erasure, AI/ML bias mitigation, health equity, and Bathroom-to-Boardroom DEIB.
              </p>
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
                  <div className="text-xs text-[#009FE3] font-bold">Author &amp; Strategist</div>
                  <div className="text-[11px] text-[#E2EEFA]">LinkedIn Top LGBTQ+ Voice</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTERABLE ARTICLES DIRECTORY */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-[#0B1221]/10">
            {[
              { id: 'all', label: 'All Articles' },
              { id: 'Health Equity', label: 'Health Equity' },
              { id: 'AI & Technology', label: 'AI & Technology' },
              { id: 'DEI', label: 'Workplace DEI' },
              { id: 'Trans Advocacy', label: 'Trans Advocacy' },
            ].map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-white text-[#0B1221] border border-[#0B1221]/12 hover:border-[#EB008B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="blogs-filter-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#009FE3] to-[#EB008B]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {filteredPosts.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Featured Lead Essay Card */}
              <motion.article
                key={filteredPosts[0].id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-6 rounded-2xl bg-[#0B1221] text-white p-8 sm:p-10 shadow-2xl flex flex-col justify-between relative overflow-hidden"
              >
                <div className="pointer-events-none absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#EB008B]/20 blur-3xl" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EB008B] text-white">
                      Featured · {filteredPosts[0].category}
                    </span>
                    <span className="text-xs text-[#009FE3] flex items-center gap-1.5 font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      {filteredPosts[0].readTime}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial font-bold text-2xl sm:text-3xl text-white mb-4 leading-snug">
                    {filteredPosts[0].title}
                  </h3>

                  <p className="text-base text-[#E2EEFA] leading-relaxed mb-8">
                    {filteredPosts[0].excerpt}
                  </p>
                </div>

                <div className="relative z-10 pt-5 border-t border-white/15 flex items-center justify-between">
                  <span className="text-xs text-[#E2EEFA] flex items-center gap-1.5 font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-[#009FE3]" />
                    {filteredPosts[0].date}
                  </span>

                  <button
                    type="button"
                    onClick={() => setReadingPost(filteredPosts[0])}
                    className="btn-pink rounded-full px-6 cursor-pointer"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>

              {/* Tactile Remaining Dispatches */}
              {filteredPosts.length > 1 && (
                <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
                  <AnimatePresence mode="popLayout">
                    {filteredPosts.slice(1).map((post, idx) => {
                      const isBlue = idx % 2 === 0;
                      return (
                        <SpotlightCard
                          key={post.id}
                          accent={isBlue ? 'blue' : 'pink'}
                          onClick={() => setReadingPost(post)}
                          className={`rounded-2xl bg-white border p-6 cursor-pointer flex items-center justify-between gap-5 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all ${
                            isBlue
                              ? 'border-[#009FE3]/30 hover:border-[#009FE3]'
                              : 'border-[#EB008B]/25 hover:border-[#EB008B]'
                          }`}
                        >
                          <div className="space-y-2 min-w-0">
                            <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-wider">
                              <span className="font-mono text-[#EB008B]">
                                {String(idx + 2).padStart(2, '0')}
                              </span>
                              <span
                                className={`px-2.5 py-0.5 rounded-full ${
                                  isBlue
                                    ? 'bg-[#E6F6FD] text-[#007BB5]'
                                    : 'bg-[#FDF2F8] text-[#EB008B]'
                                }`}
                              >
                                {post.category}
                              </span>
                              <span className="text-[#162238]">{post.readTime}</span>
                            </div>
                            <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[#0B1221] group-hover:text-[#EB008B] transition-colors leading-snug">
                              {post.title}
                            </h3>
                          </div>
                          <span className="w-10 h-10 rounded-full bg-[#F5F6F8] group-hover:bg-[#EB008B] text-[#0B1221] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </SpotlightCard>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ARTICLE READER MODAL */}
      {readingPost && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1221]/80 backdrop-blur-sm overscroll-contain"
          onClick={() => setReadingPost(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-white text-[#0B1221] rounded-2xl shadow-2xl border border-[#0B1221]/15 max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#F5F6F8]">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#EB008B]">
                {readingPost.category} · {readingPost.date}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-300 bg-white text-xs font-bold text-[#0B1221] hover:border-[#009FE3] cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{copiedShare ? 'Link Copied' : 'Share'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReadingPost(null)}
                  className="w-8 h-8 rounded-full text-[#0B1221] hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                  aria-label="Close article"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="p-6 sm:p-10 overflow-y-auto overscroll-contain space-y-5"
            >
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#0B1221] leading-tight">
                {readingPost.title}
              </h2>
              <div className="text-xs font-bold text-[#162238]">
                By {SITE_CONFIG.founder} · {readingPost.readTime}
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#162238] leading-relaxed pt-2">
                {readingPost.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {readingPost.sourceUrl && (
                <div className="pt-4 border-t border-slate-200">
                  <a
                    href={readingPost.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#007BB5] hover:text-[#EB008B]"
                  >
                    <span>View Original Publication on Rebekon.com</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogsPage;
