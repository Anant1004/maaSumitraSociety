import React, { useState } from 'react';
import { X, CheckCircle2, BookOpen } from 'lucide-react';

export default function PathshalaCourseDetailModal({ course, onClose, onEnroll }) {
  const [enrolled, setEnrolled] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [studentContact, setStudentContact] = useState('');

  if (!course) return null;

  const handleEnrollSubmit = (e) => {
    e.preventDefault();
    setEnrolled(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 shadow-2xl rounded-3xl relative max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition-colors cursor-pointer border-0 bg-transparent"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="flex items-start gap-4 mb-5 pb-4 border-b border-slate-100">
          <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100 shadow-sm">
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/assets/img/school_building.jpeg";
              }}
            />
          </div>
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase tracking-wider mb-1">
              {course.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-serif leading-tight">
              {course.title}
            </h3>
            <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
              <span>{course.instructor}</span>
              <span>•</span>
              <span>{course.duration}</span>
              <span>•</span>
              <span className="text-emerald-700 font-bold">100% Free Access</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="space-y-5 text-slate-700 text-sm leading-relaxed">
          <div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900 uppercase tracking-wider mb-1">
              Course Description
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{course.desc}</p>
          </div>

          {/* Syllabus Items */}
          {course.syllabus && (
            <div>
              <h4 className="font-bold text-xs sm:text-sm text-slate-900 uppercase tracking-wider mb-2">
                Detailed Curriculum &amp; Modules
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                {course.syllabus.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Enrollment Section */}
          <div className="pt-4 border-t border-slate-200">
            {!enrolled ? (
              <form onSubmit={handleEnrollSubmit} className="space-y-3 bg-emerald-50/70 p-5 rounded-2xl border border-emerald-200/70">
                <h4 className="font-bold text-sm text-emerald-950">
                  Instant Free Registration for this Course
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:border-emerald-600 font-medium"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp / Mobile Number"
                    value={studentContact}
                    onChange={(e) => setStudentContact(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:border-emerald-600 font-medium"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider shadow cursor-pointer transition-all border-0"
                >
                  Confirm Free Enrollment &amp; Unlock Material
                </button>
              </form>
            ) : (
              <div className="p-5 rounded-2xl bg-emerald-100/70 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 size={32} className="mx-auto text-emerald-700" />
                <h4 className="font-bold text-emerald-950 text-sm">Enrollment Successful!</h4>
                <p className="text-xs text-emerald-800">
                  Congratulations {studentName || 'Student'}! You have been granted access to {course.title}.
                </p>
                <button
                  onClick={onClose}
                  className="mt-2 px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-bold border-0 cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
