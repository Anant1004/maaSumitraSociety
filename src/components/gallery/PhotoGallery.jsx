import React, { useState } from 'react';
import { Image, X, ZoomIn, Camera } from 'lucide-react';
import { collegeData } from '../../data/collegeData';

export default function PhotoGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = ['All', 'Campus', 'Labs', 'Events', 'Sports', 'Activities'];

  const filteredGallery = collegeData.gallery.filter(item => {
    return activeCategory === 'All' || item.category === activeCategory;
  });

  return (
    <section id="gallery" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-100 text-gold-800 text-xs font-bold uppercase tracking-wider">
            <Camera size={14} className="text-gold-600" /> Life at Campus
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
            Campus Photo & Media Gallery
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-400 to-navy-700 mx-auto rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base">
            Glimpses of academic life, modern laboratories, annual convocations, sports meets, and cultural festivals.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${activeCategory === cat ? 'bg-navy-800 text-gold-400 shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative rounded-2xl overflow-hidden shadow-md cursor-pointer aspect-video sm:aspect-square bg-slate-900 border border-slate-200"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              
              <div className="absolute top-3 left-3">
                <span className="bg-gold-500 text-navy-950 text-[10px] font-bold px-2.5 py-0.5 rounded shadow">
                  {item.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <h3 className="font-serif font-bold text-sm leading-snug group-hover:text-gold-300 transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1 text-[11px] text-slate-300 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn size={14} className="text-gold-400" /> Click to enlarge
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-4xl w-full bg-navy-900 rounded-3xl overflow-hidden border border-gold-500/30 shadow-2xl relative animate-slide-up">
            <button 
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-navy-950 text-white rounded-full hover:bg-gold-500 hover:text-navy-950 transition-colors border border-navy-700"
            >
              <X size={20} />
            </button>
            <div className="relative max-h-[70vh] bg-black flex items-center justify-center">
              <img 
                src={lightboxImage.image} 
                alt={lightboxImage.title} 
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="p-6 bg-navy-900 text-white flex items-center justify-between">
              <div>
                <span className="text-xs text-gold-400 font-bold uppercase">{lightboxImage.category}</span>
                <h3 className="font-serif font-bold text-xl text-white">{lightboxImage.title}</h3>
              </div>
              <button 
                onClick={() => setLightboxImage(null)}
                className="px-4 py-2 bg-navy-800 text-slate-200 text-xs font-semibold rounded-xl hover:bg-navy-700"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
