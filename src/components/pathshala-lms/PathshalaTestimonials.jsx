import React from 'react';
import { Quote } from 'lucide-react';
import { pathshalaLmsData } from '../../data/pathshalaLmsData';

export default function PathshalaTestimonials() {
  const { testimonials } = pathshalaLmsData;

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif tracking-tight">
            Voices of Students & Learners
          </h3>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Hear from our students and learners who are shaping their future with us
          </p>
          <div className="w-14 h-1 bg-[#00897B] mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-7 sm:p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-emerald-700 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Quote size={32} className="text-[#00897b]/30 mb-4" />
                <p className="text-sm sm:text-base italic text-slate-700 leading-relaxed font-serif">
                  "{item.message}"
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-emerald-100 shadow-sm">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/assets/img/testimonial/user1.svg";
                    }}
                  />
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 text-sm">{item.name}</h5>
                  <p className="text-xs text-slate-500 font-medium">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
