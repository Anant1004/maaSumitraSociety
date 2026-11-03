import React, { useState } from 'react';
import {
  Bell, Calendar, Download, FileText, Search, AlertTriangle,
  ExternalLink, ChevronRight, X
} from 'lucide-react';

// Inlined notices data
const collegeData = {
  notices: [
  {
    "id": "n-101",
    "title": "Admission Notification 2026-27: Online Applications Open for UG & PG Courses",
    "date": "July 24, 2026",
    "category": "Admissions",
    "isUrgent": true,
    "summary": "Online application forms for admission to B.A., B.Sc., B.Com., B.Ed., M.A., M.Sc., and M.Com. for the session 2026-27 are now open. Interested candidates can apply online or visit the campus admission desk.",
    "pdfUrl": "#"
  },
  {
    "id": "n-102",
    "title": "Semester Examination Schedule & Form Submission Notice - Even Semester 2026",
    "date": "July 18, 2026",
    "category": "Examinations",
    "isUrgent": true,
    "summary": "All regular and ex-students are informed that the university online exam forms must be submitted by August 10, 2026 without late fee. Admit cards will be issued through student portal.",
    "pdfUrl": "#"
  },
  {
    "id": "n-103",
    "title": "National Seminar on 'Emerging Trends in Artificial Intelligence & Scientific Research'",
    "date": "July 10, 2026",
    "category": "Events",
    "isUrgent": false,
    "summary": "Department of Computer Science & Physics is organizing a 2-Day National Seminar on August 20-21, 2026. Submissions of research abstracts invited till August 05.",
    "pdfUrl": "#"
  },
  {
    "id": "n-104",
    "title": "NSS Special 7-Day Rural Awareness & Cleanliness Camp Registration",
    "date": "June 28, 2026",
    "category": "NSS & Sports",
    "isUrgent": false,
    "summary": "Enrollment for NSS Volunteers for the upcoming 7-day residential camp is active. Interested undergraduate students can submit their names to NSS Program Coordinator.",
    "pdfUrl": "#"
  },
  {
    "id": "n-105",
    "title": "Merit Scholarship Scheme 2026-27 for Meritorious & Sports Achievers",
    "date": "June 15, 2026",
    "category": "Scholarship",
    "isUrgent": false,
    "summary": "Maa Sumitra Educational Society announces up to 50% tuition fee waiver for students scoring 85%+ in 10+2 board exams and state-level sports medalists.",
    "pdfUrl": "#"
  }
]
};

export default function NoticeBoard() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Admissions', 'Examinations', 'Events', 'NSS & Sports', 'Scholarship'];

  const filteredNotices = collegeData.notices.filter(notice => {
    const matchesCategory = activeCategory === 'All' || notice.category === activeCategory;
    const matchesSearch = notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="notices" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

      

        {/* Filter Bar & Search */}
        <div className="bg-white p-5 rounded-2xl shadow-md border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${activeCategory === cat ? 'bg-navy-800 text-gold-400 shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search circulars..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-navy-700"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                <X size={14} />
              </button>
            )}
          </div>

        </div>

        {/* Notices List */}
        <div className="space-y-4">
          {filteredNotices.map((notice) => (
            <div
              key={notice.id}
              className={`bg-white p-6 rounded-2xl border transition-all duration-300 shadow-sm hover:shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4 ${notice.isUrgent ? 'border-l-4 border-l-red-500 border-slate-200' : 'border-slate-200'}`}
            >
              <div className="space-y-2 flex-1">

                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-navy-100 text-navy-800 font-bold text-[10px] uppercase px-2.5 py-0.5 rounded">
                    {notice.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                    <Calendar size={13} /> {notice.date}
                  </span>
                  {notice.isUrgent && (
                    <span className="bg-red-100 text-red-700 font-bold text-[10px] uppercase px-2 py-0.5 rounded flex items-center gap-1 animate-pulse">
                      <AlertTriangle size={12} /> Urgent Notice
                    </span>
                  )}
                </div>

                <h3 className="font-serif font-bold text-lg text-navy-900 hover:text-navy-700 transition-colors">
                  {notice.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed max-w-4xl">
                  {notice.summary}
                </p>

              </div>

              {/* PDF Action */}
              <div className="shrink-0 pt-2 md:pt-0">
                <button
                  onClick={() => alert(`Downloading Official Notice PDF: ${notice.title}`)}
                  className="bg-navy-800 hover:bg-navy-700 text-gold-400 font-semibold px-4 py-2 rounded-xl text-xs flex items-center gap-2 border border-navy-700 shadow transition-all"
                >
                  <FileText size={14} /> Download Notice PDF
                </button>
              </div>

            </div>
          ))}

          {filteredNotices.length === 0 && (
            <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-2">
              <Bell size={32} className="text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-navy-900">No circulars match your search</h3>
              <p className="text-xs text-slate-500">Try adjusting your query or category filter.</p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
