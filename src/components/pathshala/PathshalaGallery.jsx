import React, { useState } from 'react';
import { Camera, ZoomIn, X, HeartHandshake, Sparkles, BookOpen } from 'lucide-react';

// Inlined pathshala gallery
const pathshalaData = {
  shortName: 'MSKP',
  gallery: [
  {
    "id": 201,
    "title": "Interactive Smart Digital Learning Class",
    "category": "Digital",
    "image": "/assets/gallery-01.jpeg"
  },
  {
    "id": 202,
    "title": "Joyful Phonics & Story Reading Session",
    "category": "Activities",
    "image": "/assets/gallery-02.jpeg"
  },
  {
    "id": 203,
    "title": "Free School Bags & Book Kit Distribution",
    "category": "Welfare",
    "image": "/assets/gallery-07.jpeg"
  },
  {
    "id": 204,
    "title": "Daily Healthy Fruits & Nutrition Time",
    "category": "Welfare",
    "image": "/assets/gallery-12.jpeg"
  },
  {
    "id": 205,
    "title": "Children Creative Clay & Art Activity",
    "category": "Activities",
    "image": "/assets/gallery-17.jpeg"
  },
  {
    "id": 206,
    "title": "Republic Day Patriotic Assembly",
    "category": "Events",
    "image": "/assets/gallery-18.jpeg"
  }
]
};

export default function PathshalaGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = ['All', 'Digital', 'Activities', 'Welfare', 'Events'];

  const filtered = (pathshalaData.gallery || []).filter(item => 
    activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="gallery" className="py-16 sm:py-20 bg-emerald-50/40 border-t border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-[#047857] border border-emerald-300 text-xs font-bold uppercase tracking-wider">
            <Camera size={14} className="text-[#047857]" />
            <span>Pathshala Gallery (पाठशाला छायाचित्र)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            Moments of Joy &amp; Learning at Pathshala
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Witness how smart digital tablets, cheerful reading hours, free school kit distributions, and nutritional snacks brighten young futures.
          </p>

          {/* Filter Pills */}
          <div className="flex items-center justify-center flex-wrap gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#047857] text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-emerald-50 border border-emerald-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl cursor-pointer aspect-video bg-slate-900 border border-emerald-200 transition-all"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                loading="lazy"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn size={16} />
              </div>

              <div className="absolute bottom-0 inset-x-0 p-5 space-y-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-400 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider">
                  {item.category}
                </span>
                <h4 className="text-white font-bold text-sm leading-snug line-clamp-2">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxImage && (
          <div 
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <div 
              className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-700"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              <img 
                src={lightboxImage.image} 
                alt={lightboxImage.title} 
                className="w-full max-h-[75vh] object-contain bg-black"
              />

              <div className="p-6 bg-slate-900 border-t border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-400 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider mb-1">
                    {lightboxImage.category}
                  </span>
                  <h3 className="text-white font-serif font-bold text-lg">
                    {lightboxImage.title}
                  </h3>
                </div>
                <span className="text-xs text-slate-400 shrink-0">
                  {pathshalaData.shortName} Learning Initiative
                </span>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
