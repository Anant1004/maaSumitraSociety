import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight, FaTag } from 'react-icons/fa';

export default function LightboxModal({ isOpen, onClose, imageItem, onNext, onPrev }) {
  if (!isOpen || !imageItem) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
        onClick={onClose}
      >
        <div 
          className="relative max-w-5xl w-full bg-[#0F172A] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0F172A]/80">
            <div className="flex items-center space-x-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30">
                <FaTag className="mr-1.5" /> {imageItem.category}
              </span>
              <h3 className="text-lg font-heading font-semibold text-white truncate max-w-md">
                {imageItem.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <FaTimes className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image Container */}
          <div className="relative flex items-center justify-center bg-black/50 min-h-[400px] max-h-[70vh] p-4">
            <img
              src={imageItem.image}
              alt={imageItem.title}
              className="max-h-[65vh] w-auto object-contain rounded-xl shadow-2xl"
            />

            {/* Previous Button */}
            {onPrev && (
              <button
                onClick={onPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 text-white hover:bg-[#F59E0B] hover:text-[#0F172A] transition-all transform hover:scale-110 shadow-lg"
              >
                <FaChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* Next Button */}
            {onNext && (
              <button
                onClick={onNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 text-white hover:bg-[#F59E0B] hover:text-[#0F172A] transition-all transform hover:scale-110 shadow-lg"
              >
                <FaChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Footer Caption */}
          <div className="px-6 py-4 bg-[#0F172A] border-t border-white/10 text-slate-300 text-sm flex justify-between items-center">
            <span>Manju Aryan Educational & Welfare Society Official Gallery</span>
            <span className="text-xs text-slate-500">Press ESC or click outside to close</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
