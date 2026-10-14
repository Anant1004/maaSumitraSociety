import React, { useState } from 'react';
import { 
  BookOpen, Clock, Users, Award, CheckCircle2, 
  ChevronRight, X, GraduationCap, ArrowUpRight, DollarSign, Info
} from 'lucide-react';
import { collegeData } from '../../data/collegeData';

export default function CourseCatalog({ onOpenApplyModal }) {
  const [selectedCourseModal, setSelectedCourseModal] = useState(null);

  const courses = collegeData.courses;

  return (
    <section id="courses" className="py-20 bg-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-800 text-gold-400 text-xs font-bold uppercase tracking-wider">
            <BookOpen size={14} /> Academic Excellence &amp; Curriculum
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
            Academic Programs &amp; Degree Courses
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-400 to-navy-700 mx-auto rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base">
            Maa Sumitra Degree College offers UGC-recognized 3-Year Undergraduate, 2-Year Postgraduate, and NCTE-approved 2-Year B.Ed. degree programs.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div 
              key={course.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
            >
              <div className="p-6 space-y-4">
                
                {/* Course Header Badges */}
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-navy-100 text-navy-800 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-navy-200">
                    {course.code}
                  </span>
                  <span className="bg-gold-100 text-gold-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                    {course.annualFee}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider block">{course.stream} • {course.level}</span>
                  <h3 className="font-serif font-bold text-xl text-navy-900 group-hover:text-navy-700 transition-colors mt-0.5">
                    {course.title}
                  </h3>
                </div>

                <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed">
                  {course.description}
                </p>

                {/* Duration & Seats stats */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} className="text-navy-700 shrink-0" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users size={14} className="text-navy-700 shrink-0" />
                    <span>{course.seats} Seats</span>
                  </div>
                </div>

                {/* Key Subjects Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {course.subjects.slice(0, 4).map((sub, i) => (
                    <span key={i} className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded font-medium">
                      {sub}
                    </span>
                  ))}
                  {course.subjects.length > 4 && (
                    <span className="text-[10px] text-slate-400 font-semibold self-center">
                      +{course.subjects.length - 4} more
                    </span>
                  )}
                </div>

              </div>

              {/* Card Footer Actions */}
              <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedCourseModal(course)}
                  className="text-navy-800 hover:text-navy-600 font-bold text-xs flex items-center gap-1 transition-colors"
                >
                  <Info size={14} /> Course Details & Syllabus
                </button>
                <button
                  onClick={() => onOpenApplyModal(course.title)}
                  className="bg-navy-800 hover:bg-navy-700 text-gold-400 font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 shadow transition-all"
                >
                  <span>Apply</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Course Detail Modal */}
      {selectedCourseModal && (
        <div className="fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white max-w-2xl w-full rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-slide-up">
            
            {/* Modal Header */}
            <div className="bg-navy-900 text-white p-6 relative">
              <button 
                onClick={() => setSelectedCourseModal(null)}
                className="absolute right-4 top-4 text-slate-300 hover:text-white p-1 rounded-full bg-navy-800"
              >
                <X size={20} />
              </button>
              <div className="space-y-1">
                <span className="bg-gold-500 text-navy-950 font-bold text-[10px] px-2.5 py-0.5 rounded uppercase">
                  {selectedCourseModal.code} • {selectedCourseModal.level}
                </span>
                <h3 className="font-serif font-bold text-2xl text-white pt-1">
                  {selectedCourseModal.title}
                </h3>
                <p className="text-xs text-slate-300">Degree Program offered by Maa Sumitra Degree College</p>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              
              {/* Highlights bar */}
              <div className="grid grid-cols-3 gap-3 bg-navy-50 p-3 rounded-xl border border-navy-100 text-center text-xs">
                <div>
                  <span className="text-slate-500 text-[10px] block font-semibold uppercase">Duration</span>
                  <span className="font-bold text-navy-900">{selectedCourseModal.duration}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block font-semibold uppercase">Total Seats</span>
                  <span className="font-bold text-navy-900">{selectedCourseModal.seats} Seats</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block font-semibold uppercase">Annual Fee</span>
                  <span className="font-bold text-gold-600">{selectedCourseModal.annualFee}</span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-navy-900 text-sm">Program Overview</h4>
                <p className="text-xs text-slate-700 leading-relaxed">{selectedCourseModal.description}</p>
              </div>

              {/* Eligibility */}
              <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 space-y-1">
                <h4 className="font-serif font-bold text-amber-900 text-xs uppercase flex items-center gap-1">
                  <CheckCircle2 size={14} className="text-amber-700" /> Eligibility Criteria
                </h4>
                <p className="text-xs text-amber-950 font-medium">{selectedCourseModal.eligibility}</p>
              </div>

              {/* Subjects */}
              <div className="space-y-2">
                <h4 className="font-serif font-bold text-navy-900 text-sm">Core Subjects & Specializations</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCourseModal.subjects.map((sub, i) => (
                    <span key={i} className="bg-navy-800 text-slate-100 text-xs px-3 py-1 rounded-lg font-medium">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              {/* Career Scope */}
              <div className="space-y-2">
                <h4 className="font-serif font-bold text-navy-900 text-sm">Career Opportunities & Progression</h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {selectedCourseModal.careerOptions.map((opt, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <ChevronRight size={14} className="text-gold-500 shrink-0" />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-100 p-4 border-t border-slate-200 flex items-center justify-between">
              <button 
                onClick={() => setSelectedCourseModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200"
              >
                Close Window
              </button>

              <button 
                onClick={() => {
                  const courseTitle = selectedCourseModal.title;
                  setSelectedCourseModal(null);
                  onOpenApplyModal(courseTitle);
                }}
                className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-6 py-2.5 rounded-xl text-xs shadow flex items-center gap-2"
              >
                <GraduationCap size={16} /> Proceed to Apply
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
