import React from 'react';
import { 
  Building2, Monitor, BookOpen, Trophy, 
  FlaskConical, Shield, Wifi, Coffee
} from 'lucide-react';

export default function DegreeFacilities() {
  const facilities = [
    {
      icon: <FlaskConical size={26} className="text-amber-500" />,
      title: "Science Laboratories",
      desc: "Fully equipped Physics, Chemistry, Zoology, and Botany laboratories conforming to modern university practical standards with advanced apparatus and safety gear."
    },
    {
      icon: <Monitor size={26} className="text-blue-500" />,
      title: "Modern Computer Center",
      desc: "Networked computing lab with 60+ workstations, high-speed fiber internet, educational programming IDEs, and Tally ERP software for commerce students."
    },
    {
      icon: <BookOpen size={26} className="text-emerald-500" />,
      title: "Central Library & Reading Room",
      desc: "A rich repository of over 25,000 textbooks, reference volumes, national journals, competitive magazines, and e-learning digital catalogs."
    },
    {
      icon: <Trophy size={26} className="text-amber-500" />,
      title: "Sports & Athletics Arena",
      desc: "Extensive playgrounds for Cricket, Football, Volleyball, and Badminton courts. Annual sports meets nurture state-level student athletes."
    },
    {
      icon: <Building2 size={26} className="text-purple-500" />,
      title: "Smart Seminar Hall",
      desc: "Acoustically treated multimedia auditorium with HD projectors, surround sound, and podium facilities for guest lectures, seminars, and debates."
    },
    {
      icon: <Shield size={26} className="text-red-500" />,
      title: "24/7 Campus Security & RO Water",
      desc: "CCTV surveillance throughout campus, fire safety measures, clean RO chilled water plants, and uninterrupted power backup generators."
    }
  ];

  return (
    <section id="facilities" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
            <Building2 size={14} className="text-[#161F4C]" />
            <span>Infrastructure &amp; Campus Ecosystem</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            World-Class Campus Facilities in Bokaro
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Maa Sumitra Thakur Degree College provides a stimulating, safe, and technologically enriched environment designed to support holistic student development.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((fac, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-slate-200/90 bg-slate-50 hover:bg-white hover:shadow-lg transition-all duration-300 space-y-3 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-slate-100 flex items-center justify-center shadow-sm border border-slate-200/60">
                {fac.icon}
              </div>
              <h3 className="font-serif font-bold text-base text-slate-900">
                {fac.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {fac.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
