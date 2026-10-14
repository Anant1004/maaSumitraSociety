import React from 'react';
import { Heart, Compass, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { pathshalaData } from '../../data/pathshalaData';

export default function PathshalaMission() {
  return (
    <section id="mission" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Leadership & Mission Card */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-slate-50 p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-md">
          
          <div className="lg:col-span-5 flex flex-col items-center text-center space-y-4">
            <div className="relative group">
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                <img
                  src={pathshalaData.headCoordinator.image}
                  alt={pathshalaData.headCoordinator.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-3 bg-emerald-600 text-white font-extrabold text-[11px] uppercase tracking-wider py-1 px-4 rounded-full shadow-md">
                Child Literacy Mission Head
              </div>
            </div>

            <div className="space-y-1 pt-2">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">
                {pathshalaData.headCoordinator.name}
              </h3>
              <p className="text-xs font-semibold text-emerald-700">
                {pathshalaData.headCoordinator.designation}
              </p>
              <p className="text-xs text-slate-500">
                {pathshalaData.headCoordinator.experience}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
              <Heart size={14} className="text-emerald-600" />
              <span>Our Sacred Mission (हमारा सामाजिक संकल्प)</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-slate-900 tracking-tight leading-snug">
              &ldquo;No Child Left Behind: Bridging Rural Literacy with Digital Technology&rdquo;
            </h2>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic border-l-4 border-emerald-500 pl-4 py-1">
              &ldquo;{pathshalaData.headCoordinator.welcomeText}&rdquo;
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Maa Sumitra Ki Pathshala was founded to eliminate learning hurdles for first-generation school-goers, slum children, and disadvantaged families across Bokaro. Combining holistic activity-based pedagogy with smart digital devices, our volunteer educators ensure that foundational literacy, numeracy, and strong moral values are instilled right from early childhood.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {pathshalaData.pillars.map((pillar, idx) => (
                <div key={idx} className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                    <span>{pillar.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 pl-5 leading-normal">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
