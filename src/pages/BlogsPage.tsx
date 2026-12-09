import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight, Share2, X, ExternalLink } from 'lucide-react';
import { BLOG_POSTS, BlogPost, SITE_CONFIG } from '../data/siteData';

export const BlogsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  const filteredPosts =
    selectedCategory === 'all'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 3000);
  };

  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-white pt-14 pb-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007BB5] mb-4">
                <span className="h-2 w-2 rounded-full bg-[#EB008B]" />
                <span>Insights &amp; Perspectives · Rebekon.com</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-[1.08]">
                Executive Insights &amp; Blogs
              </h1>
              <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl">
                Articles by {SITE_CONFIG.founder} on SOGI data erasure, AI/ML bias mitigation, health equity, and Bathroom-to-Boardroom DEIB.
              </p>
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
                  <div className="text-xs text-[#007BB5] font-semibold">Author &amp; Strategist</div>
                  <div className="text-[11px] text-slate-500">LinkedIn Top LGBTQ+ Voice</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARTICLES DIRECTORY */}
      <section className="bg-[#F8FAFC] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {[
              { id: 'all', label: 'All Articles' },
              { id: 'Health Equity', label: 'Health Equity' },
              { id: 'AI & Technology', label: 'AI & Technology' },
              { id: 'DEI', label: 'Workplace DEI' },
              { id: 'Trans Advocacy', label: 'Trans Advocacy' }
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-md text-xs font-bold border transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#0B1221] text-white border-[#0B1221]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#009FE3]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {filteredPosts.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Lead Essay */}
              <article className="lg:col-span-6 editorial-card p-8 sm:p-10 border-t-4 border-t-[#EB008B] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#FDF2F8] text-[#EB008B]">
                      Featured · {filteredPosts[0].category}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#007BB5]" />
                      {filteredPosts[0].readTime}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial font-bold text-2xl sm:text-3xl text-[#0B1221] mb-4 leading-snug">
                    {filteredPosts[0].title}
                  </h3>

                  <p className="text-base text-slate-600 leading-relaxed mb-6">
                    {filteredPosts[0].excerpt}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {filteredPosts[0].date}
                  </span>

                  <button
                    type="button"
                    onClick={() => setReadingPost(filteredPosts[0])}
                    className="btn-pink cursor-pointer"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>

              {/* Numbered Dispatches List */}
              {filteredPosts.length > 1 && (
                <div className="lg:col-span-6 bg-white rounded-lg border border-slate-200 divide-y divide-slate-200 px-6 sm:px-8">
                  {filteredPosts.slice(1).map((post, idx) => (
                    <article
                      key={post.id}
                      onClick={() => setReadingPost(post)}
                      className="py-6 group cursor-pointer flex items-start gap-5"
                    >
                      <span className="text-xl font-extrabold font-mono text-slate-300 group-hover:text-[#EB008B] transition-colors pt-0.5">
                        {String(idx + 2).padStart(2, '0')}
                      </span>
                      <div className="flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-wider">
                          <span className="text-[#007BB5]">{post.category}</span>
                          <span className="text-slate-300">·</span>
                          <span className="text-slate-500">{post.date}</span>
                          <span className="text-slate-300">·</span>
                          <span className="text-slate-500">{post.readTime}</span>
                        </div>
                        <h3 className="text-lg font-extrabold text-[#0B1221] group-hover:text-[#EB008B] transition-colors leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                          {post.excerpt}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#EB008B] shrink-0 mt-1" />
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ARTICLE READER MODAL */}
      {readingPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1221]/80 backdrop-blur-sm"
          onClick={() => setReadingPost(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-white text-[#0B1221] rounded-lg shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#F8FAFC]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EB008B]">
                {readingPost.category} · {readingPost.date}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-200 bg-white text-xs font-semibold text-[#0B1221] hover:border-[#009FE3] cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{copiedShare ? 'Link Copied' : 'Share'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReadingPost(null)}
                  className="w-8 h-8 rounded text-slate-500 hover:text-[#0B1221] hover:bg-slate-200/70 flex items-center justify-center cursor-pointer"
                  aria-label="Close article"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-10 overflow-y-auto space-y-5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1221] leading-tight">
                {readingPost.title}
              </h2>
              <div className="text-xs text-slate-500">
                By <strong className="text-[#0B1221]">{SITE_CONFIG.founder}</strong> · {readingPost.readTime}
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed pt-2">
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
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#007BB5] hover:text-[#EB008B]"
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
