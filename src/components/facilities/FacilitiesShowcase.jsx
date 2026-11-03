import React, { useState } from 'react';
import { 
  Building, Microscope, Laptop, BookOpen, Tv, Trophy, 
  Bus, Home, CheckCircle2, ShieldCheck, Sparkles
} from 'lucide-react';

// Inlined facilities
const collegeData = {
  facilities: [
  {
    "id": "labs",
    "title": "State-of-the-Art Laboratories",
    "category": "Academic",
    "icon": "Microscope",
    "image": "/assets/gallery-15.jpeg",
    "description": "Fully equipped Physics, Chemistry, Botany, Zoology, and Language laboratories adhering to international safety and experimental standards. Features high-resolution optical microscopes, spectrophotometers, and digital measuring devices."
  },
  {
    "id": "computer-center",
    "title": "Hi-Tech Digital Computer Center",
    "category": "Technology",
    "icon": "Laptop",
    "image": "/assets/campus-class-1.jpeg",
    "description": "Over 60 high-performance computer systems with Intel i5 processors, high-speed fiber-optic Wi-Fi, licensed software packages, computer programming environments, and digital skills workstations."
  },
  {
    "id": "library",
    "title": "Central Digital Library & Reading Hall",
    "category": "Academic",
    "icon": "BookOpen",
    "image": "/assets/campus-class-2.jpeg",
    "description": "Home to over 25,000 reference books, text books, national/international research journals, e-journals subscription via N-LIST & DELNET, fully automated library management system, and quiet study reading rooms."
  },
  {
    "id": "smart-classrooms",
    "title": "Interactive Smart Classrooms",
    "category": "Infrastructure",
    "icon": "Tv",
    "image": "/assets/seminar.jpeg",
    "description": "Spacious, well-ventilated classrooms fitted with interactive smart boards, HD digital projectors, surround audio systems, and ergonomic seating furniture to enable dynamic multimedia learning."
  },
  {
    "id": "sports-complex",
    "title": "Sports Ground & Gymnasium",
    "category": "Sports",
    "icon": "Trophy",
    "image": "/assets/gallery-04.jpeg",
    "description": "Extensive outdoor sports grounds for Cricket, Football, Track & Field Athletics, Volleyball, plus indoor facilities for Badminton, Table Tennis, Chess, and a dedicated fitness gymnasium."
  },
  {
    "id": "auditorium",
    "title": "Grand Auditorium & Seminar Hall",
    "category": "Infrastructure",
    "icon": "Building",
    "image": "/assets/programme.jpg",
    "description": "Air-conditioned 350-seater multi-purpose auditorium equipped with modern acoustic panels, stage lighting, high-definition projection, and video conferencing capabilities for national seminars & cultural events."
  },
  {
    "id": "transport",
    "title": "Institutional Transport Fleet",
    "category": "Facility",
    "icon": "Bus",
    "image": "/assets/gallery-10.jpeg",
    "description": "Dedicated fleet of 12 safety-inspected college buses covering major city routes and surrounding rural corridors within a 45 km radius with GPS tracking and female conductor staff."
  },
  {
    "id": "hostels",
    "title": "Hostel Residence (Boys & Girls)",
    "category": "Facility",
    "icon": "Home",
    "image": "/assets/campus-main.jpg",
    "description": "Secure, home-like residential accommodations with 24/7 CCTV surveillance, nutritious hygienic dining mess, Wi-Fi connectivity, hot water facility, study lounge, and resident warden supervision."
  }
]
};

export default function FacilitiesShowcase() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Academic', 'Technology', 'Infrastructure', 'Sports', 'Facility'];

  const filteredFacilities = collegeData.facilities.filter(f => {
    return activeCategory === 'All' || f.category === activeCategory;
  });

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Microscope': return <Microscope size={22} className="text-gold-400" />;
      case 'Laptop': return <Laptop size={22} className="text-emerald-400" />;
      case 'BookOpen': return <BookOpen size={22} className="text-gold-400" />;
      case 'Tv': return <Tv size={22} className="text-amber-400" />;
      case 'Trophy': return <Trophy size={22} className="text-gold-400" />;
      case 'Building': return <Building size={22} className="text-gold-400" />;
      case 'Bus': return <Bus size={22} className="text-emerald-400" />;
      case 'Home': return <Home size={22} className="text-gold-400" />;
      default: return <Building size={22} className="text-gold-400" />;
    }
  };

  return (
    <section id="facilities" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-navy-700/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
      

        {/* Category Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${activeCategory === cat ? 'bg-gold-500 text-navy-950 font-bold shadow-gold-glow' : 'bg-navy-800 text-slate-300 hover:bg-navy-700 border border-navy-700'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Facilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredFacilities.map((fac) => (
            <div 
              key={fac.id}
              className="bg-navy-800/80 rounded-2xl border border-navy-700/80 overflow-hidden hover:border-gold-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={fac.image} 
                    alt={fac.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-navy-950/80 text-gold-400 text-[10px] font-bold px-2.5 py-1 rounded-md border border-gold-500/20 backdrop-blur-md">
                    {fac.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-navy-950 rounded-lg border border-navy-700">
                      {getIcon(fac.icon)}
                    </div>
                    <h3 className="font-serif font-bold text-base text-white group-hover:text-gold-300 transition-colors">
                      {fac.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed pt-1">
                    {fac.description}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-navy-950/60 border-t border-navy-700/60 text-[11px] text-gold-400 font-semibold flex items-center justify-between">
                <span className="flex items-center gap-1"><CheckCircle2 size={13} /> Fully Operational</span>
                <span>Campus Wing A/B</span>
              </div>
            </div>
          ))}
        </div>

        {/* Safety & Amenities Bar */}
        <div className="bg-navy-950 p-6 rounded-2xl border border-gold-500/20 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-xs text-slate-300">
          <div className="space-y-1">
            <ShieldCheck size={24} className="text-gold-400 mx-auto" />
            <h4 className="font-bold text-white">24/7 CCTV Surveillance</h4>
            <p className="text-[11px] text-slate-400">Complete campus security coverage</p>
          </div>
          <div className="space-y-1">
            <Laptop size={24} className="text-emerald-400 mx-auto" />
            <h4 className="font-bold text-white">Optic Fiber Wi-Fi</h4>
            <p className="text-[11px] text-slate-400">High-speed internet in labs & library</p>
          </div>
          <div className="space-y-1">
            <Building size={24} className="text-gold-400 mx-auto" />
            <h4 className="font-bold text-white">Power Backup</h4>
            <p className="text-[11px] text-slate-400">Silent generator power backup</p>
          </div>
          <div className="space-y-1">
            <Trophy size={24} className="text-amber-400 mx-auto" />
            <h4 className="font-bold text-white">Medical First-Aid Desk</h4>
            <p className="text-[11px] text-slate-400">Resident nurse & doctor on call</p>
          </div>
        </div>

      </div>
    </section>
  );
}
