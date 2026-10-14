import React from 'react';
import { 
  Building2, FlaskConical, Monitor, BookOpen, 
  HelpCircle, Shield, Bus, Award
} from 'lucide-react';
import { interCollegeData } from '../../data/interCollegeData';

export default function InterFacilities() {
  const icons = [
    <FlaskConical size={24} className="text-blue-500" />,
    <Monitor size={24} className="text-amber-500" />,
    <BookOpen size={24} className="text-emerald-500" />,
    <HelpCircle size={24} className="text-indigo-500" />,
    <Award size={24} className="text-red-500" />,
    <Bus size={24} className="text-purple-500" />
  ];

  return (
    <section id="facilities" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
            <Building2 size={14} className="text-[#161F4C]" />
            <span>Campus Infrastructure &amp; Amenities</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            Facilities Designed for Board &amp; Career Success
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Chhotanagpur Inter College offers a well-resourced learning campus equipped with practical laboratories, a specialized board exam library, and supportive extracurricular amenities.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {interCollegeData.facilities.map((fac, idx) => (
            <div
              key={idx}
              className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 hover:bg-white hover:shadow-lg transition-all space-y-3 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                {icons[idx % icons.length]}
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
