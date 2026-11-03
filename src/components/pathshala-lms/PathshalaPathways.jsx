import React from 'react';
import { BookOpen, Landmark, Award, Laptop, ArrowRight } from 'lucide-react';
import { pathshalaLmsData } from '../../data/pathshalaLmsData';

export default function PathshalaPathways({ onSelectCategory }) {
  const { pathways } = pathshalaLmsData;

  const icons = [
    <BookOpen size={24} className="text-blue-700" />,
    <Landmark size={24} className="text-emerald-700" />,
    <Award size={24} className="text-amber-700" />,
    <Laptop size={24} className="text-purple-700" />
  ];

  const bgColors = ['bg-blue-50', 'bg-emerald-50', 'bg-amber-50', 'bg-purple-50'];

  return (
    <section className="py-14 sm:py-16 bg-[#F8FAFC] border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif tracking-tight">
            Explore Pathways
          </h3>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Discover diverse learning opportunities tailored for your growth
          </p>
          <div className="w-14 h-1 bg-[#00897B] mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pathways.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => onSelectCategory && onSelectCategory(item.category)}
              className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-emerald-700 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className={`w-14 h-14 rounded-2xl ${bgColors[idx % bgColors.length]} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}>
                  {icons[idx % icons.length]}
                </div>

                <h4 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-2 leading-snug">
                  {item.title}
                </h4>

                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-800">
                <span>Explore Modules</span>
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
