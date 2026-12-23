import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, Compass, Briefcase, BookOpen, Presentation } from 'lucide-react';
import { SERVICE_PILLARS, WORKSHOP_TOPICS, CASE_STUDIES, BLOG_POSTS } from '../data/siteData';

interface CommandSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Practice' | 'Workshop' | 'Case Study' | 'Insight' | 'Action';
  route: string;
}

export const CommandSearch: React.FC<CommandSearchProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const navigate = useNavigate();

  const allItems = useMemo<SearchItem[]>(() => {
    const practices: SearchItem[] = SERVICE_PILLARS.map((p) => ({
      id: `practice-${p.id}`,
      title: p.title,
      subtitle: p.badge,
      category: 'Practice',
      route: p.link,
    }));

    const workshops: SearchItem[] = WORKSHOP_TOPICS.map((w) => ({
      id: `topic-${w.id}`,
      title: w.title,
      subtitle: w.category,
      category: 'Workshop',
      route: `/topics`,
    }));

    const cases: SearchItem[] = CASE_STUDIES.map((c) => ({
      id: `case-${c.id}`,
      title: c.title,
      subtitle: `${c.category} · ${c.clientType}`,
      category: 'Case Study',
      route: `/case-studies`,
    }));

    const blogs: SearchItem[] = BLOG_POSTS.map((b) => ({
      id: `blog-${b.id}`,
      title: b.title,
      subtitle: `${b.category} · ${b.readTime}`,
      category: 'Insight',
      route: `/blogs`,
    }));

    const actions: SearchItem[] = [
      {
        id: 'act-book',
        title: 'Schedule an Executive Consultation',
        subtitle: '30-minute online advisory session with Celia Sandhya Daniels',
        category: 'Action',
        route: '/book-online',
      },
      {
        id: 'act-policies',
        title: 'TGI Policy & Transition Guidelines',
        subtitle: 'Best practices, restroom access, and HR compliance',
        category: 'Practice',
        route: '/policies',
      },
      {
        id: 'act-resources',
        title: 'Community & Crisis Support Resources',
        subtitle: '24/7 helplines & economic empowerment partners',
        category: 'Action',
        route: '/resources',
      },
    ];

    return [...actions, ...practices, ...workshops, ...cases, ...blogs];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [query, allItems]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setActiveIdx(0);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        onClose();
        navigate(filtered[activeIdx].route);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose, filtered, activeIdx, navigate]);

  const handleSelect = (route: string) => {
    onClose();
    navigate(route);
  };

  const getIcon = (cat: SearchItem['category']) => {
    switch (cat) {
      case 'Practice':
        return <Compass className="w-4 h-4 text-[#007BB5]" />;
      case 'Workshop':
        return <Presentation className="w-4 h-4 text-[#EB008B]" />;
      case 'Case Study':
        return <Briefcase className="w-4 h-4 text-[#007BB5]" />;
      case 'Insight':
        return <BookOpen className="w-4 h-4 text-[#EB008B]" />;
      default:
        return <ArrowRight className="w-4 h-4 text-[#EB008B]" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          data-lenis-prevent
          className="fixed inset-0 z-[90] flex items-start justify-center pt-20 sm:pt-24 px-4 bg-[#0B1221]/75 backdrop-blur-sm overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200">
              <Search className="w-5 h-5 text-[#007BB5] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search practice areas, AI/ML workshops, case studies, insights..."
                className="w-full text-sm sm:text-base text-[#0B1221] placeholder:text-[#162238]/65 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded text-[#007BB5] hover:text-[#0B1221] hover:bg-slate-100 cursor-pointer"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="max-h-[60vh] overflow-y-auto overscroll-contain divide-y divide-slate-100"
            >
              {filtered.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#162238]">
                  No matching Rebekon topics found for “{query}”.
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => handleSelect(item.route)}
                    className={`w-full px-5 py-3.5 text-left transition-colors flex items-center justify-between gap-4 group cursor-pointer ${
                      idx === activeIdx ? 'bg-[#F8FAFC]' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-8 h-8 rounded-md bg-slate-100 flex items-center justify-center shrink-0">
                        {getIcon(item.category)}
                      </div>
                      <div className="min-w-0">
                        <div
                          className={`text-sm font-bold truncate transition-colors ${
                            idx === activeIdx ? 'text-[#EB008B]' : 'text-[#0B1221] group-hover:text-[#EB008B]'
                          }`}
                        >
                          {item.title}
                        </div>
                        <div className="text-xs text-[#162238] truncate">{item.subtitle}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-[#162238] shrink-0">
                      {item.category}
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Footer hint */}
            <div className="px-5 py-2.5 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between text-[11px] text-[#162238]">
              <span>Use ↑↓ to navigate · Enter to open</span>
              <span>Press Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandSearch;
