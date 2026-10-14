import React, { useState } from 'react';
import { 
  GraduationCap, BookOpen, Clock, Calendar, CheckCircle2, ArrowRight
} from 'lucide-react';
import { collegeData } from '../../data/collegeData';

export default function DegreePrograms({ onOpenApplyModal }) {
  const [selectedStream, setSelectedStream] = useState('All');

  const streams = ['All', 'Arts', 'Science', 'Commerce', 'Education'];

  const filteredCourses = selectedStream === 'All'
    ? collegeData.courses
    : collegeData.courses.filter(c => c.stream.toLowerCase().includes(selectedStream.toLowerCase()));

  return (
    <section id="courses" className="py-16 sm:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold uppercase tracking-wider">
            <BookOpen size={14} className="text-amber-600" />
            <span>Academic Offerings (पाठ्यक्रम विवरण)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            Undergraduate &amp; Professional Degree Programs
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Curricula structured according to BBMKU university standards, combining academic core subjects, practical laboratory work, and skill enhancement courses.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {streams.map((stream) => (
              <button
                key={stream}
                onClick={() => setSelectedStream(stream)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedStream === stream
                    ? 'bg-[#161F4C] text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {stream}
              </button>
            ))}
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-6 space-y-4">
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200/60">
                    {course.stream}
                  </span>
                  <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                    <Clock size={13} className="text-slate-400" />
                    {course.duration}
                  </span>
                </div>

                {/* Course Title */}
                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-[#161F4C] transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2 line-clamp-3">
                    {course.description}
                  </p>
                </div>

                {/* Details Pills */}
                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                  <div className="flex items-center justify-between text-slate-700">
                    <span className="text-slate-500 font-medium">Eligibility:</span>
                    <span className="font-semibold text-right max-w-[200px] truncate" title={course.eligibility}>
                      {course.eligibility}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-700">
                    <span className="text-slate-500 font-medium">Seats Available:</span>
                    <span className="font-bold text-[#161F4C]">{course.seats} Seats</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-700">
                    <span className="text-slate-500 font-medium">Fee:</span>
                    <span className="font-extrabold text-emerald-700">{course.annualFee}</span>
                  </div>
                </div>

                {/* Key Subjects */}
                {course.subjects && (
                  <div className="pt-2">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                      Key Subjects / Papers:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {course.subjects.slice(0, 4).map((sub, i) => (
                        <span key={i} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
                          {sub}
                        </span>
                      ))}
                      {course.subjects.length > 4 && (
                        <span className="text-[10px] text-slate-400 self-center">
                          +{course.subjects.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Academic Year 2026-27
                </span>
                <button
                  onClick={() => onOpenApplyModal && onOpenApplyModal(course.title)}
                  className="px-4 py-2 bg-[#FF4500] hover:bg-[#E03D00] text-white text-xs font-bold rounded-lg shadow transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
                >
                  <span>Apply Now</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
