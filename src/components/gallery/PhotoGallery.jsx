import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Image, X, ZoomIn, Camera, Landmark, Award, GraduationCap, BookOpen, Layers } from 'lucide-react';
import { collegeData } from '../../data/collegeData';
import { interCollegeData } from '../../data/interCollegeData';
import { pathshalaData } from '../../data/pathshalaData';

export default function PhotoGallery() {
  const [activeInstitution, setActiveInstitution] = useState('all');
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    if (lightboxImage) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setLightboxImage(null);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [lightboxImage]);

  // Combine gallery items from all 3 institutions with clear branding metadata
  const degreeItems = (collegeData.gallery || []).map(item => ({
    ...item,
    institution: 'degree',
    institutionName: 'Maa Sumitra Thakur Degree College',
    shortInst: 'Degree College',
    badgeColor: 'bg-amber-500 text-slate-950',
    borderHover: 'hover:border-amber-400'
  }));

  const interItems = (interCollegeData.gallery || []).map(item => ({
    ...item,
    institution: 'inter',
    institutionName: 'Chhotanagpur Inter College',
    shortInst: 'Inter College (+2)',
    badgeColor: 'bg-blue-600 text-white',
    borderHover: 'hover:border-blue-400'
  }));

  const pathshalaItems = (pathshalaData.gallery || []).map(item => ({
    ...item,
    institution: 'pathshala',
    institutionName: 'Maa Sumitra Ki Pathshala',
    shortInst: 'Pathshala (Primary)',
    badgeColor: 'bg-emerald-600 text-white',
    borderHover: 'hover:border-emerald-400'
  }));

  const allGalleryItems = [...degreeItems, ...interItems, ...pathshalaItems];

  // Filter based on selected institution
  const institutionFiltered = activeInstitution === 'all'
    ? allGalleryItems
    : allGalleryItems.filter(item => item.institution === activeInstitution);

  // Available categories for the currently active institution
  const availableCategories = ['All', ...new Set(institutionFiltered.map(item => item.category))];

  // Final filtered list
  const finalFiltered = institutionFiltered.filter(item => 
    activeCategory === 'All' || item.category === activeCategory
  );

  const institutionTabs = [
    { id: 'all', label: 'All Campuses & Society', icon: Landmark, count: allGalleryItems.length },
    { id: 'degree', label: 'Degree College', icon: Award, count: degreeItems.length },
    { id: 'inter', label: 'Chhotanagpur Inter College', icon: GraduationCap, count: interItems.length },
    { id: 'pathshala', label: 'Maa Sumitra Ki Pathshala', icon: BookOpen, count: pathshalaItems.length },
  ];

  return (
    <section id="gallery" className="py-16 sm:py-20 bg-slate-50 relative min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
            <Camera size={14} className="text-[#161F4C]" />
            <span>Institution Photo Archives (छायाचित्र दीर्घा)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-slate-900 tracking-tight">
            Campus Galleries of All Institutions
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Browse through distinct photographic archives for Maa Sumitra Thakur Degree College, Chhotanagpur Inter College, and Maa Sumitra Ki Pathshala.
          </p>
        </div>

        {/* --- 1. Top Level Institution Selector Tabs --- */}
        <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {institutionTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeInstitution === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveInstitution(tab.id);
                    setActiveCategory('All');
                  }}
                  className={`px-3 py-3 rounded-xl text-xs font-bold transition-all flex flex-col sm:flex-row items-center justify-center gap-2 text-center cursor-pointer ${
                    isActive
                      ? 'bg-[#161F4C] text-white shadow-md'
                      : 'bg-transparent text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-amber-400' : 'text-slate-500'} />
                  <span className="truncate">{tab.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* --- 2. Category Filter Pills --- */}
        <div className="flex items-center justify-center flex-wrap gap-2">
          {availableCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-amber-500 text-slate-950 font-bold shadow'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* --- 3. Gallery Grid --- */}
        {finalFiltered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 space-y-3">
            <Camera size={40} className="text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800 font-serif">No Photos Available in this category</h3>
            <p className="text-xs text-slate-500">Please select "All" or choose another institution above.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {finalFiltered.map((item) => (
              <div
                key={`${item.institution}-${item.id}`}
                onClick={() => setLightboxImage(item)}
                className={`group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl cursor-pointer aspect-square bg-slate-900 border border-slate-200 transition-all ${item.borderHover}`}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                  loading="lazy"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                {/* Top Badges */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-xs ${item.badgeColor}`}>
                    {item.shortInst}
                  </span>
                  <span className="bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded-md">
                    {item.category}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-3 inset-x-3 text-white space-y-1">
                  <h3 className="font-serif font-bold text-xs sm:text-sm leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1 text-[10px] text-amber-300 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn size={12} /> Click to expand
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && createPortal(
        <div 
          className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
          onClick={() => setLightboxImage(null)}
        >
          <div 
            className="max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden border border-white/15 shadow-2xl relative z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            <img 
              src={lightboxImage.image} 
              alt={lightboxImage.title} 
              className="w-full max-h-[72vh] object-contain bg-black/60 select-none"
            />

            <div className="p-5 sm:p-6 bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${lightboxImage.badgeColor}`}>
                    {lightboxImage.institutionName}
                  </span>
                  <span className="text-xs text-amber-400 font-bold uppercase">{lightboxImage.category}</span>
                </div>
                <h3 className="font-serif font-bold text-base sm:text-lg text-white">{lightboxImage.title}</h3>
              </div>
              <button 
                onClick={() => setLightboxImage(null)}
                className="px-4 py-2 bg-slate-800 text-slate-200 text-xs font-semibold rounded-xl hover:bg-slate-700 shrink-0 cursor-pointer"
              >
                Close View
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
