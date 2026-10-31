import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, ZoomIn, Camera, BookOpen, Layers, Users, HeartPulse, HeartHandshake, Award 
} from 'lucide-react';

export default function PhotoGallery() {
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

  // Curated Society Gallery Items - Completely dedicated to Manju Aryan Educational & Welfare Society initiatives
  const societyGalleryItems = [
    {
      id: 1,
      title: "Interactive Science & Practical Laboratory Session",
      category: "Education",
      subCategory: "Labs",
      image: "/assets/gallery-15.jpeg",
      badgeColor: "bg-blue-600 text-white",
      borderHover: "hover:border-blue-400"
    },
    {
      id: 2,
      title: "Smart Digital Classroom & Academic Session",
      category: "Education",
      subCategory: "Campus",
      image: "/assets/campus-class-1.jpeg",
      badgeColor: "bg-blue-600 text-white",
      borderHover: "hover:border-blue-400"
    },
    {
      id: 3,
      title: "Annual Sports Meet & Volleyball Championship",
      category: "Events",
      subCategory: "Sports",
      image: "/assets/gallery-04.jpeg",
      badgeColor: "bg-amber-600 text-white",
      borderHover: "hover:border-amber-400"
    },
    {
      id: 4,
      title: "Academic Reference Library & Knowledge Resource Center",
      category: "Education",
      subCategory: "Library",
      image: "/assets/campus-class-2.jpeg",
      badgeColor: "bg-blue-600 text-white",
      borderHover: "hover:border-blue-400"
    },
    {
      id: 5,
      title: "Educational Seminar on Child Labour & Importance of Education",
      category: "Education",
      subCategory: "Awareness Seminar",
      image: "/assets/seminar.png",
      badgeColor: "bg-amber-600 text-white",
      borderHover: "hover:border-amber-400"
    },
    {
      id: 6,
      title: "Independence Day Cultural Festival Performance",
      category: "Events",
      subCategory: "Cultural",
      image: "/assets/programme-2.jpeg",
      badgeColor: "bg-amber-600 text-white",
      borderHover: "hover:border-amber-400"
    },
    {
      id: 7,
      title: "Society Annual Academic Felicitation & Convocation",
      category: "Events",
      subCategory: "Convocation",
      image: "/assets/programme.jpg",
      badgeColor: "bg-amber-600 text-white",
      borderHover: "hover:border-amber-400"
    },
    {
      id: 8,
      title: "Environmental Conservation & Green Tree Plantation Drive",
      category: "Welfare",
      subCategory: "Environment",
      image: "/assets/gallery-11.jpeg",
      badgeColor: "bg-emerald-600 text-white",
      borderHover: "hover:border-emerald-400"
    },
    {
      id: 9,
      title: "Free Rural Health Checkup & Medical Diagnostic Camp",
      category: "Healthcare",
      subCategory: "Health Camp",
      image: "/assets/gallery-08.jpeg",
      badgeColor: "bg-rose-600 text-white",
      borderHover: "hover:border-rose-400"
    },
    {
      id: 10,
      title: "Interactive Smart Digital Learning Class",
      category: "Education",
      subCategory: "Digital",
      image: "/assets/gallery-01.jpeg",
      badgeColor: "bg-blue-600 text-white",
      borderHover: "hover:border-blue-400"
    },
    {
      id: 11,
      title: "Joyful Phonics & Foundational Literacy Drive",
      category: "Education",
      subCategory: "Literacy",
      image: "/assets/gallery-02.jpeg",
      badgeColor: "bg-blue-600 text-white",
      borderHover: "hover:border-blue-400"
    },
    {
      id: 12,
      title: "Free School Bags & Book Kit Distribution for Underprivileged Children",
      category: "Welfare",
      subCategory: "Child Welfare",
      image: "/assets/gallery-07.jpeg",
      badgeColor: "bg-emerald-600 text-white",
      borderHover: "hover:border-emerald-400"
    },
    {
      id: 13,
      title: "Daily Nutrition & Healthy Meal Distribution",
      category: "Welfare",
      subCategory: "Nutrition",
      image: "/assets/gallery-12.jpeg",
      badgeColor: "bg-emerald-600 text-white",
      borderHover: "hover:border-emerald-400"
    },
    {
      id: 14,
      title: "Women Skill Development & Handicrafts Training Workshop",
      category: "Empowerment",
      subCategory: "Skill Training",
      image: "/assets/gallery-17.jpeg",
      badgeColor: "bg-purple-600 text-white",
      borderHover: "hover:border-purple-400"
    },
    {
      id: 15,
      title: "Republic Day Patriotic Cultural Gathering",
      category: "Events",
      subCategory: "Patriotic",
      image: "/assets/gallery-18.jpeg",
      badgeColor: "bg-amber-600 text-white",
      borderHover: "hover:border-amber-400"
    },
    {
      id: 16,
      title: "Rural Health Awareness Drive for Disease Prevention",
      category: "Healthcare",
      subCategory: "Prevention",
      image: "/assets/about.jpeg",
      badgeColor: "bg-rose-600 text-white",
      borderHover: "hover:border-rose-400"
    },
    {
      id: 17,
      title: "Community Outreach & Social Welfare Planning Meeting",
      category: "Welfare",
      subCategory: "Community",
      image: "/assets/aboutRight.jpeg",
      badgeColor: "bg-emerald-600 text-white",
      borderHover: "hover:border-emerald-400"
    },
    {
      id: 18,
      title: "Women Self-Help Group Leadership & Empowerment Forum",
      category: "Empowerment",
      subCategory: "Self Help",
      image: "/assets/meeting.jpeg",
      badgeColor: "bg-purple-600 text-white",
      borderHover: "hover:border-purple-400"
    }
  ];

  // Thematic Society Categories
  const categoryTabs = [
    { id: 'All', label: 'All Photos', labelHindi: 'सभी छायाचित्र', icon: Layers, count: societyGalleryItems.length },
    { id: 'Education', label: 'Education', labelHindi: 'शिक्षा एवं शिक्षण', icon: BookOpen, count: societyGalleryItems.filter(i => i.category === 'Education').length },
    { id: 'Healthcare', label: 'Healthcare Camps', labelHindi: 'चिकित्सा शिविर', icon: HeartPulse, count: societyGalleryItems.filter(i => i.category === 'Healthcare').length },
    { id: 'Welfare', label: 'Social Welfare', labelHindi: 'जनकल्याण एवं सेवा', icon: HeartHandshake, count: societyGalleryItems.filter(i => i.category === 'Welfare').length },
    { id: 'Empowerment', label: 'Women Empowerment', labelHindi: 'महिला सशक्तिकरण', icon: Users, count: societyGalleryItems.filter(i => i.category === 'Empowerment').length },
    { id: 'Events', label: 'Events & Sports', labelHindi: 'कार्यक्रम व खेलकूद', icon: Award, count: societyGalleryItems.filter(i => i.category === 'Events').length }
  ];

  // Filter items based on active category
  const filteredItems = activeCategory === 'All'
    ? societyGalleryItems
    : societyGalleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-16 sm:py-20 bg-slate-50 relative min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
            <Camera size={14} className="text-[#161F4C]" />
            <span>Society Photo Archives • छायाचित्र दीर्घा</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-slate-900 tracking-tight">
            Moments &amp; Initiatives Gallery
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
            Capturing the journey of Manju Aryan Educational &amp; Welfare Society across education, healthcare relief, women self-reliance, and community welfare programs.
          </p>
        </div>

        {/* Thematic Category Filter Tabs */}
        <div className="bg-white p-2.5 rounded-2xl border border-slate-200 shadow-sm max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {categoryTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-1.5 text-center cursor-pointer ${
                    isActive
                      ? 'bg-[#161F4C] text-white shadow-md'
                      : 'bg-transparent text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Icon size={14} className={isActive ? 'text-amber-400' : 'text-slate-500'} />
                    <span className="truncate">{tab.label}</span>
                  </div>
                  <span className={`text-[10px] px-2 py-0.2 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 space-y-3">
            <Camera size={40} className="text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800 font-serif">No Photos Available</h3>
            <p className="text-xs text-slate-500">Please select "All Photos" to view all images.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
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
                    {item.category}
                  </span>
                  <span className="bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded-md">
                    {item.subCategory}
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
                    {lightboxImage.category}
                  </span>
                  <span className="text-xs text-amber-400 font-bold uppercase">{lightboxImage.subCategory}</span>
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
