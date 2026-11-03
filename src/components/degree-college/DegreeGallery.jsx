import React, { useState } from 'react';
import { Camera, ZoomIn, X, Award } from 'lucide-react';

// Inlined degree gallery
const collegeData = {
  name: "Maa Sumitra Degree College",
  gallery: [
  {
    "id": 1,
    "title": "Main Academic Block Building",
    "category": "Campus",
    "image": "/degree-clg.png"
  },
  {
    "id": 2,
    "title": "Chemistry Research Laboratory",
    "category": "Labs",
    "image": "/assets/gallery-15.jpeg"
  },
  {
    "id": 3,
    "title": "Annual Convocation Ceremony",
    "category": "Events",
    "image": "/assets/programme.jpg"
  },
  {
    "id": 4,
    "title": "Central Library Quiet Reading Zone",
    "category": "Campus",
    "image": "/assets/campus-class-2.jpeg"
  },
  {
    "id": 5,
    "title": "Inter-College Cricket Tournament Final",
    "category": "Sports",
    "image": "/assets/gallery-04.jpeg"
  },
  {
    "id": 6,
    "title": "NSS Green Campus Tree Plantation Drive",
    "category": "Activities",
    "image": "/assets/gallery-11.jpeg"
  },
  {
    "id": 7,
    "title": "Cultural Festival Dance Performance",
    "category": "Events",
    "image": "/assets/programme-2.jpeg"
  },
  {
    "id": 8,
    "title": "Computer Science Programming Lab",
    "category": "Labs",
    "image": "/assets/campus-class-1.jpeg"
  }
]
};

export default function DegreeGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = ['All', 'Campus', 'Labs', 'Events', 'Sports', 'Activities'];

  const filtered = collegeData.gallery.filter(item => 
    activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="gallery" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold uppercase tracking-wider">
            <Camera size={14} className="text-amber-600" />
            <span>Campus Gallery (महाविद्यालय छायाचित्र)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            Life at Maa Sumitra Thakur Degree College
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Visual glimpses of our university convocation, state-of-the-art science laboratories, campus seminars, athletic meets, and student cultural performances.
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl cursor-pointer aspect-video sm:aspect-square bg-slate-900 border border-slate-200 transition-all"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07132B]/95 via-[#07132B]/30 to-transparent opacity-75 group-hover:opacity-95 transition-opacity" />
              
              <div className="absolute top-3 left-3">
                <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-md shadow">
                  {item.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <h3 className="font-serif font-bold text-sm leading-snug group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1 text-[11px] text-slate-300 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn size={14} className="text-amber-400" /> Click to enlarge
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-white/20 shadow-2xl"
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <div className="max-h-[75vh] overflow-hidden flex items-center justify-center bg-black">
              <img 
                src={lightboxImage.image} 
                alt={lightboxImage.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 bg-[#07132B] text-white flex items-center justify-between">
              <div>
                <h4 className="font-serif font-bold text-base text-white">{lightboxImage.title}</h4>
                <p className="text-xs text-amber-400 font-medium">{collegeData.name} • {lightboxImage.category}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
