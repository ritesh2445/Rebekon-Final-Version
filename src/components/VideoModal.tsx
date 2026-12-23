import React, { useEffect } from 'react';
import { X, Play } from 'lucide-react';
import { MediaItem } from '../data/siteData';

interface VideoModalProps {
  item: MediaItem | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1221]/85 backdrop-blur-sm overscroll-contain"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#0B1221] text-white rounded-lg overflow-hidden shadow-2xl border border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0B1221]">
          <div className="pr-4">
            <span className="text-[11px] font-bold text-[#EB008B] uppercase tracking-widest block">
              {item.type}
            </span>
            <h3 className="text-white font-semibold text-base sm:text-lg line-clamp-1">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 text-white/75 hover:text-white hover:bg-[#F00090] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Close video player"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative aspect-video bg-black flex items-center justify-center">
          {item.embedUrl ? (
            <iframe
              src={`${item.embedUrl}?autoplay=1`}
              title={item.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <div className="text-center p-8 text-white/80">
              <div className="w-16 h-16 rounded-full bg-[#F00090] flex items-center justify-center mx-auto mb-4 text-white shadow-xl shadow-[#F00090]/35">
                <Play className="w-8 h-8 ml-1" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
              <p className="text-sm text-white/70 max-w-md mx-auto">{item.description}</p>
            </div>
          )}
        </div>

        <div className="p-6 bg-[#0B1221] text-white/75 border-t border-white/10">
          <p className="text-sm leading-relaxed">{item.description}</p>
          <div className="mt-3 flex items-center justify-between text-xs text-white/55">
            <span>
              Source: <strong className="text-white">{item.source}</strong>
            </span>
            {item.duration && <span>Duration: {item.duration}</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
