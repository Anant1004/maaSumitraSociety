import React from 'react';
import { Link } from 'react-router-dom';
import { Camera } from 'lucide-react';
import PhotoGallery from '../components/gallery/PhotoGallery';

export default function GalleryPage() {
  return (
    <div className="space-y-0">
      {/* Page Header Banner */}
      <div className="bg-navy-950 text-white py-16 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-widest border border-gold-500/30">
            <Camera size={14} /> Manju Aryan Educational & Welfare Society • Media Gallery
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            Photo & Media Gallery
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Visual highlights of educational initiatives, public healthcare camps, women empowerment workshops, and social welfare programs across Bokaro & Jharkhand.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <span className="text-gold-400 font-semibold">Photo Gallery</span>
          </div>
        </div>
      </div>

      {/* Main Photo Gallery Component */}
      <PhotoGallery />
    </div>
  );
}
