import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Search, X, BookOpen, Bell, Building, ArrowRight } from 'lucide-react';

const collegeData = {
  courses: [
    {
      id: "ba",
      title: "Bachelor of Arts (B.A.)",
      annualFee: "₹ 8,500 / year",
      duration: "3 Years (6 Semesters)",
      subjects: ["Hindi Literature", "English Literature", "Political Science", "History", "Sociology", "Economics", "Geography", "Psychology"]
    },
    {
      id: "bsc-maths",
      title: "Bachelor of Science (B.Sc. PCM / CS)",
      annualFee: "₹ 14,500 / year",
      duration: "3 Years (6 Semesters)",
      subjects: ["Physics", "Chemistry", "Mathematics", "Computer Science", "Industrial Electronics"]
    },
    {
      id: "bsc-bio",
      title: "Bachelor of Science (B.Sc. ZBC)",
      annualFee: "₹ 14,500 / year",
      duration: "3 Years (6 Semesters)",
      subjects: ["Zoology", "Botany", "Chemistry", "Environmental Science", "Biotechnology Fundamentals"]
    },
    {
      id: "bcom",
      title: "Bachelor of Commerce (B.Com. Hons / Gen)",
      annualFee: "₹ 11,000 / year",
      duration: "3 Years (6 Semesters)",
      subjects: ["Financial Accounting", "Corporate Law", "Income Tax & GST", "Business Economics", "Auditing & Cost Accounting", "Banking & Finance"]
    },
    {
      id: "bed",
      title: "Bachelor of Education (B.Ed.)",
      annualFee: "₹ 45,000 / year",
      duration: "2 Years (4 Semesters)",
      subjects: ["Childhood & Growing Up", "Contemporary India & Education", "Learning & Teaching", "Pedagogy of School Subjects", "Assessment for Learning"]
    },
    {
      id: "pg-courses",
      title: "Master of Arts / Science / Commerce (M.A. / M.Sc. / M.Com.)",
      annualFee: "₹ 16,000 / year",
      duration: "2 Years (4 Semesters)",
      subjects: ["M.A. History", "M.A. Political Science", "M.A. Hindi", "M.Sc. Mathematics", "M.Com. Advanced Accounting"]
    }
  ],
  notices: [
    {
      id: "n-101",
      title: "Online Admission Open for Academic Session 2026-27 (UG & PG)",
      date: "August 01, 2026",
      category: "Admissions",
      summary: "Direct applications invited for B.A., B.Sc., B.Com., and B.Ed. programs. Merit list will be announced on August 15, 2026."
    },
    {
      id: "n-102",
      title: "Semester Examination Form Submission Schedule - Even Semesters",
      date: "July 24, 2026",
      category: "Examinations",
      summary: "All regular and ex-students are informed that the university online exam forms must be submitted by August 10, 2026 without late fee."
    },
    {
      id: "n-103",
      title: "National Seminar on Emerging Trends in AI & Scientific Research",
      date: "July 10, 2026",
      category: "Events",
      summary: "Department of Computer Science & Physics is organizing a 2-Day National Seminar on August 20-21, 2026."
    }
  ],
  facilities: [
    {
      id: "labs",
      title: "State-of-the-Art Laboratories",
      category: "Academic",
      description: "Fully equipped Physics, Chemistry, Botany, Zoology, and Language laboratories adhering to safety standards."
    },
    {
      id: "computer-center",
      title: "Hi-Tech Digital Computer Center",
      category: "Technology",
      description: "Over 60 high-performance computer systems with Intel processors and fiber-optic Wi-Fi."
    },
    {
      id: "library",
      title: "Central Digital Library & Reading Hall",
      category: "Academic",
      description: "More than 25,000 textbooks, journals, reference encyclopedias, and DELNET digital subscription."
    }
  ]
};

export default function SearchModal({ isOpen, onClose, onScrollToSection, onOpenApplyModal }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchedCourses = collegeData.courses.filter(c => 
    c.title.toLowerCase().includes(query.toLowerCase()) || 
    c.subjects.some(s => s.toLowerCase().includes(query.toLowerCase()))
  );

  const matchedNotices = collegeData.notices.filter(n => 
    n.title.toLowerCase().includes(query.toLowerCase()) || 
    n.summary.toLowerCase().includes(query.toLowerCase())
  );

  const matchedFacilities = collegeData.facilities.filter(f => 
    f.title.toLowerCase().includes(query.toLowerCase()) || 
    f.description.toLowerCase().includes(query.toLowerCase())
  );

  return createPortal(
    <div 
      className="fixed inset-0 z-[99999] bg-navy-950/85 backdrop-blur-md flex items-start justify-center p-3 sm:p-4 pt-6 sm:pt-20"
      onClick={onClose}
    >
      <div 
        className="bg-white max-w-2xl w-full rounded-3xl shadow-2xl border border-slate-200 overflow-hidden relative animate-slide-up z-10"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Search Header Input */}
        <div className="p-4 bg-navy-900 border-b border-navy-700 flex items-center gap-3">
          <Search size={20} className="text-gold-400 shrink-0" />
          <input 
            type="text"
            autoFocus
            placeholder="Quick search courses, notices, facilities..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-white text-sm focus:outline-none placeholder:text-slate-400"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-slate-400 hover:text-white">
              <X size={18} />
            </button>
          )}
          <button onClick={onClose} className="text-xs bg-navy-800 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg">
            Esc
          </button>
        </div>

        {/* Search Results list */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-5">
          {!query ? (
            <div className="text-center text-xs text-slate-500 py-6 space-y-2">
              <p className="font-semibold text-slate-700">Try searching for:</p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button onClick={() => setQuery('B.Sc')} className="bg-slate-100 px-2.5 py-1 rounded-lg hover:bg-slate-200">B.Sc. PCM</button>
                <button onClick={() => setQuery('B.Ed')} className="bg-slate-100 px-2.5 py-1 rounded-lg hover:bg-slate-200">B.Ed. NCTE</button>
                <button onClick={() => setQuery('Fee')} className="bg-slate-100 px-2.5 py-1 rounded-lg hover:bg-slate-200">Fee Structure</button>
                <button onClick={() => setQuery('Library')} className="bg-slate-100 px-2.5 py-1 rounded-lg hover:bg-slate-200">Central Library</button>
              </div>
            </div>
          ) : (
            <>
              {/* Courses results */}
              {matchedCourses.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-serif font-bold text-xs uppercase text-gold-600 flex items-center gap-1">
                    <BookOpen size={14} /> Degree Courses ({matchedCourses.length})
                  </h4>
                  <div className="space-y-1.5">
                    {matchedCourses.map(c => (
                      <div 
                        key={c.id} 
                        onClick={() => { onClose(); onScrollToSection('courses'); }}
                        className="p-3 bg-slate-50 rounded-xl hover:bg-navy-50 cursor-pointer flex items-center justify-between border border-slate-200"
                      >
                        <div>
                          <h5 className="font-bold text-xs text-navy-900">{c.title}</h5>
                          <p className="text-[11px] text-slate-500">{c.annualFee} • {c.duration}</p>
                        </div>
                        <ArrowRight size={14} className="text-gold-600" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notices results */}
              {matchedNotices.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h4 className="font-serif font-bold text-xs uppercase text-navy-700 flex items-center gap-1">
                    <Bell size={14} /> Bulletins & Circulars ({matchedNotices.length})
                  </h4>
                  <div className="space-y-1.5">
                    {matchedNotices.map(n => (
                      <div 
                        key={n.id} 
                        onClick={() => { onClose(); onScrollToSection('notices'); }}
                        className="p-3 bg-slate-50 rounded-xl hover:bg-navy-50 cursor-pointer flex items-center justify-between border border-slate-200"
                      >
                        <div>
                          <h5 className="font-bold text-xs text-navy-900">{n.title}</h5>
                          <p className="text-[11px] text-slate-500">{n.date} • {n.category}</p>
                        </div>
                        <ArrowRight size={14} className="text-navy-700" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Facilities results */}
              {matchedFacilities.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h4 className="font-serif font-bold text-xs uppercase text-emerald-700 flex items-center gap-1">
                    <Building size={14} /> Campus Infrastructure ({matchedFacilities.length})
                  </h4>
                  <div className="space-y-1.5">
                    {matchedFacilities.map(f => (
                      <div 
                        key={f.id} 
                        onClick={() => { onClose(); onScrollToSection('facilities'); }}
                        className="p-3 bg-slate-50 rounded-xl hover:bg-navy-50 cursor-pointer flex items-center justify-between border border-slate-200"
                      >
                        <div>
                          <h5 className="font-bold text-xs text-navy-900">{f.title}</h5>
                          <p className="text-[11px] text-slate-500">{f.category}</p>
                        </div>
                        <ArrowRight size={14} className="text-emerald-700" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchedCourses.length === 0 && matchedNotices.length === 0 && matchedFacilities.length === 0 && (
                <div className="text-center py-8 text-xs text-slate-500">
                  No matching results for "{query}".
                </div>
              )}
            </>
          )}
        </div>

      </div>
    </div>,
    document.body
  );
}
