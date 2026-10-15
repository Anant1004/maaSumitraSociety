import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight, FaTag } from 'react-icons/fa';

export default function LightboxModal({ isOpen, onClose, imageItem, onNext, onPrev }) {
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || !imageItem) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 bg-black/95 backdrop-blur-xl"
        onClick={onClose}
      >
        <div 
          className="relative max-w-5xl w-full bg-[#0F172A] border border-white/15 rounded-3xl overflow-hidden shadow-2xl z-10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/10 bg-[#0F172A]/90">
            <div className="flex items-center space-x-3 min-w-0 pr-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30 shrink-0">
                <FaTag className="mr-1.5" /> {imageItem.category}
              </span>
              <h3 className="text-sm sm:text-base md:text-lg font-heading font-semibold text-white truncate">
                {imageItem.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 hover:scale-105 transition-all cursor-pointer shrink-0"
              aria-label="Close dialog"
            >
              <FaTimes className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image Container */}
          <div className="relative flex items-center justify-center bg-black/70 min-h-[350px] sm:min-h-[420px] max-h-[72vh] p-2 sm:p-4">
            <img
              src={imageItem.image}
              alt={imageItem.title}
              className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-2xl select-none"
            />

            {/* Previous Button */}
            {onPrev && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onPrev();
                }}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 rounded-full bg-black/70 text-white hover:bg-[#F59E0B] hover:text-[#0F172A] transition-all transform hover:scale-110 shadow-xl cursor-pointer border border-white/10"
                aria-label="Previous photo"
              >
                <FaChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}

            {/* Next Button */}
            {onNext && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNext();
                }}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 rounded-full bg-black/70 text-white hover:bg-[#F59E0B] hover:text-[#0F172A] transition-all transform hover:scale-110 shadow-xl cursor-pointer border border-white/10"
                aria-label="Next photo"
              >
                <FaChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}
          </div>

          {/* Footer Caption */}
          <div className="px-5 sm:px-6 py-3.5 bg-[#0F172A] border-t border-white/10 text-slate-300 text-xs sm:text-sm flex flex-col sm:flex-row justify-between items-center gap-2">
            <span className="font-medium text-slate-400">Manju Aryan Educational & Welfare Society Official Gallery</span>
            <span className="text-[11px] sm:text-xs text-slate-500">Press ESC or click outside to close</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}
