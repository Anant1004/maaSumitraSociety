import React, { useState } from 'react';
import { Camera, ZoomIn, X, Award, Atom, BookOpen, Trophy } from 'lucide-react';

// Inlined gallery data
const interCollegeData = {
  shortName: 'CNIC',
  gallery: [
  {
    "id": 101,
    "title": "Physics Practical Laboratory Session",
    "category": "Labs",
    "image": "/assets/gallery-15.jpeg"
  },
  {
    "id": 102,
    "title": "Class 11 Science & Maths Classroom",
    "category": "Campus",
    "image": "/assets/campus-class-1.jpeg"
  },
  {
    "id": 103,
    "title": "Annual Sports Meet Volleyball Match",
    "category": "Sports",
    "image": "/assets/gallery-04.jpeg"
  },
  {
    "id": 104,
    "title": "JAC Board Solved Question Reference Bank",
    "category": "Library",
    "image": "/assets/campus-class-2.jpeg"
  },
  {
    "id": 105,
    "title": "Science Exhibition & Model Competition",
    "category": "Events",
    "image": "/assets/seminar.jpeg"
  },
  {
    "id": 106,
    "title": "Independence Day Cultural Program",
    "category": "Events",
    "image": "/assets/programme-2.jpeg"
  }
]
};

export default function InterGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = ['All', 'Labs', 'Campus', 'Sports', 'Library', 'Events'];

  const filtered = (interCollegeData.gallery || []).filter(item => 
    activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="gallery" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
            <Camera size={14} className="text-[#161F4C]" />
            <span>Campus Gallery (इंटर कॉलेज छायाचित्र)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            Life at Chhotanagpur Inter College
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            A glimpse into +2 Intermediate science experiments, interactive classrooms, library research, annual sports matches, and science exhibitions.
          </p>

          {/* Filter Pills */}
          <div className="flex items-center justify-center flex-wrap gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#161F4C] text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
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
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl cursor-pointer aspect-video bg-slate-900 border border-slate-200 transition-all"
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
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider">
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
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider mb-1">
                    {lightboxImage.category}
                  </span>
                  <h3 className="text-white font-serif font-bold text-lg">
                    {lightboxImage.title}
                  </h3>
                </div>
                <span className="text-xs text-slate-400 shrink-0">
                  {interCollegeData.shortName} Campus Archive
                </span>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
