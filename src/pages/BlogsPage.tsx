import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, Calendar, Clock, ArrowRight, Share2, Plus, User, Tag, X, Check } from 'lucide-react';
import { BLOG_POSTS, SITE_CONFIG, BlogPost } from '../data/siteData';

export const BlogsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  const filteredPosts = selectedCategory === 'all'
    ? BLOG_POSTS
    : BLOG_POSTS.filter((post) => post.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 3000);
  };

  return (
    <div className="bg-[#FFFFFF] text-slate-900 font-sans">
      {/* =========================================================================
          1. HERO HEADER (ROYAL BLUE BACKDROP WITH CELIA'S AUTHOR SPOTLIGHT)
         ========================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-20 bg-[#001F4D] text-white border-b border-blue-900">
        <div className="absolute top-0 right-0 w-32 sm:w-64 h-2 bg-[#EC4899] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] block mb-3">
                Thought Leadership & Perspectives
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Executive Insights & Articles
              </h1>
              <p className="text-blue-100 text-base sm:text-lg mt-4 leading-relaxed max-w-2xl font-normal">
                Perspectives by Celia Sandhya Daniels on health equity, algorithmic bias in clinical research, trans workplace inclusion, and executive allyship.
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 flex items-center gap-4 shadow-xl">
                <img
                  src="/images/real/celia_about.jpg"
                  alt="Celia Sandhya Daniels"
                  className="w-16 h-16 rounded-full object-cover object-top border-2 border-[#EC4899] shadow"
                />
                <div>
                  <div className="font-bold text-white text-sm">Celia Sandhya Daniels</div>
                  <div className="text-[11px] text-[#EC4899] font-bold">Author & Thought Leader</div>
                  <div className="text-[10px] text-blue-200">LinkedIn Top Voice</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. ARTICLES DIRECTORY (CRISP WHITE BACKGROUND)
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-12">
            {[
              { id: 'all', label: 'All Articles' },
              { id: 'Health Equity', label: 'Health Equity' },
              { id: 'DEI', label: 'Workplace DEI' },
              { id: 'AI & Technology', label: 'AI & Clinical Tech' },
              { id: 'Trans Advocacy', label: 'Trans Advocacy' }
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#EC4899] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Blog Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="editorial-card-white p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded bg-[#0066FF]/10 text-[#0066FF] border border-[#0066FF]/20 font-mono">
                      {post.category}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#EC4899]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-xl text-slate-900 mb-3 leading-snug">
                    {post.title}
                  </h3>

                  <div className="text-xs text-slate-400 mb-4 flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.date}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 2).map((t, idx) => (
                      <span key={idx} className="text-[10px] text-slate-500 font-semibold">
                        #{t}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setReadingPost(post)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC4899] hover:underline cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* READING MODAL */}
      {readingPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setReadingPost(null)}
        >
          <div
            className="bg-[#FFFFFF] text-slate-900 rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-8 sm:p-12 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setReadingPost(null)}
              className="absolute top-6 right-6 p-2 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>

            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF] px-2.5 py-1 rounded bg-[#0066FF]/10 inline-block mb-3 font-mono">
              {readingPost.category}
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-4">
              {readingPost.title}
            </h2>

            <div className="flex items-center gap-3 text-xs text-slate-500 pb-6 border-b border-slate-200 mb-6">
              <img
                src="/images/real/celia_founder_avatar.jpg?v=10"
                alt="Celia Sandhya Daniels"
                className="w-8 h-8 rounded-full object-cover border border-[#EC4899]"
              />
              <span className="font-bold text-slate-900">By Celia Sandhya Daniels</span>
              <span>•</span>
              <span>{readingPost.date}</span>
              <span>•</span>
              <span>{readingPost.readTime}</span>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {readingPost.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {readingPost.tags.map((tag, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded bg-slate-100 text-slate-600 font-semibold">
                    #{tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="btn-outline-navy text-xs uppercase tracking-wider py-2 px-4 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 mr-1.5" />
                <span>{copiedShare ? 'Link Copied!' : 'Share Article'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogsPage;
