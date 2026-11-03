import React from 'react';
import { User, Clock, ArrowRight } from 'lucide-react';
import { pathshalaLmsData } from '../../data/pathshalaLmsData';

export default function PathshalaCourses({ onSelectCourse }) {
  const { courses } = pathshalaLmsData;

  return (
    <section className="mb-10 bg-white">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-900 font-serif tracking-tight">
          Featured Learning Paths
        </h3>
        <div className="w-14 h-1 bg-[#00897B] mt-2 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.slice(0, 4).map((course) => (
          <div
            key={course.id}
            onClick={() => onSelectCourse && onSelectCourse(course)}
            className="flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-emerald-700 transition-all duration-300 overflow-hidden cursor-pointer group"
          >
            {/* Image Wrapper */}
            <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-100">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/assets/img/school_building.jpeg";
                }}
              />
              <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold text-white shadow bg-emerald-700">
                {course.badge}
              </span>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col">
              <span className="text-[11px] font-extrabold text-emerald-800 uppercase tracking-wider mb-1">
                {course.category}
              </span>

              <h4 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2 leading-snug">
                {course.title}
              </h4>

              <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                {course.desc}
              </p>

              <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1.5 font-medium truncate">
                  <User size={14} className="text-emerald-700 shrink-0" />
                  <span className="truncate">{course.instructor.split('&')[0]}</span>
                </span>
                <span className="flex items-center gap-1.5 shrink-0 text-slate-400">
                  <Clock size={14} />
                  <span>{course.duration.split('(')[0]}</span>
                </span>
              </div>
            </div>

            {/* Footer Action */}
            <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-800 group-hover:text-emerald-950 transition-colors">
              <span>Explore Course &amp; Syllabus</span>
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
