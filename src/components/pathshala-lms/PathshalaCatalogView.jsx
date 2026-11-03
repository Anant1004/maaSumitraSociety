import React, { useState } from 'react';
import { 
  UserPlus, FolderOpen, BarChart3, CheckCircle2, 
  FileDown, Search, User, Clock, ArrowRight, SearchX, BookOpen
} from 'lucide-react';
import { pathshalaLmsData } from '../../data/pathshalaLmsData';

export default function PathshalaCatalogView({ setActiveTab, onSelectCourse }) {
  const { courses } = pathshalaLmsData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Civil Services', 'School Prep', 'Competitive', 'IT & Skills'];

  const filteredCourses = courses.filter((c) => {
    const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-white">
      {/* 1. Page Title & Mission Section */}
      <section className="py-8 sm:py-12 bg-gradient-to-r from-emerald-50 via-teal-50 to-slate-50 border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1b5e20] mb-2 font-serif tracking-tight">
            LMS Catalog &amp; Initiatives
          </h1>
          <nav aria-label="breadcrumb">
            <ol className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 m-0 p-0 list-none">
              <li>
                <button
                  onClick={() => setActiveTab('home')}
                  className="text-emerald-700 hover:underline border-0 bg-transparent cursor-pointer p-0 font-medium"
                >
                  Home
                </button>
              </li>
              <li className="text-slate-400">/</li>
              <li className="text-slate-700 font-bold">
                LMS Initiatives &amp; Course Catalog
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* 2. Educational Mission Row */}
        <section className="mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="mb-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif tracking-tight">
                  Our Educational Mission
                </h2>
                <div className="w-14 h-1 bg-[#00897B] mt-2 rounded-full"></div>
              </div>

              <div className="space-y-3 text-slate-700 leading-relaxed text-base sm:text-lg">
                <p className="font-semibold text-slate-900 text-lg">
                  Empowering the youth of Sahibganj through accessible, high-quality digital learning resources.
                </p>
                <p>
                  The Sahibganj Digital Library Catalog is designed to provide a transparent view of all available educational pathways, from primary school support to advanced competitive exam preparation and vocational skill development.
                </p>
                <p>
                  Our platform aggregates the best local and national resources, ensuring that every student in the district has an equal opportunity to excel, regardless of their location.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                <img
                  src="/assets/img/school_building.jpeg"
                  alt="Sahibganj Learning Infrastructure"
                  className="w-full h-72 object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/about2.png";
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. How We Manage Learning (3 Pillars) */}
        <section className="mb-14 pt-8 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-bold text-slate-900 font-serif tracking-tight">
              How We Manage Learning
            </h3>
            <p className="text-slate-500 mt-1 text-sm">A streamlined ecosystem for students and administrators.</p>
            <div className="w-14 h-1 bg-[#00897B] mx-auto mt-2 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border border-slate-200 rounded-2xl bg-white shadow-sm flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                <UserPlus size={26} />
              </div>
              <h4 className="font-bold text-base sm:text-lg text-slate-900 mb-2 font-serif">Easy Enrollment</h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Seamless registration process for various batches and specialized courses across the district.
              </p>
            </div>

            <div className="p-6 border border-slate-200 rounded-2xl bg-white shadow-sm flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                <FolderOpen size={26} />
              </div>
              <h4 className="font-bold text-base sm:text-lg text-slate-900 mb-2 font-serif">Resource Repository</h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                A centralized digital library containing study materials, videos, and interactive modules.
              </p>
            </div>

            <div className="p-6 border border-slate-200 rounded-2xl bg-white shadow-sm flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
                <BarChart3 size={26} />
              </div>
              <h4 className="font-bold text-base sm:text-lg text-slate-900 mb-2 font-serif">Progress Analytics</h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Real-time tracking of student performance and engagement for effective monitoring.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Implementation Overview & Project Profile */}
        <section className="mb-14 p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h3 className="text-xl font-bold text-slate-900 mb-3 font-serif">Implementation Overview</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                The LMS implementation in Sahibganj follows a multi-phase approach, beginning with pilot programs in urban centers and gradually expanding to rural blocks. Our framework focuses on integration with existing school infrastructure and local community centers.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <span><strong>Phase 1:</strong> Teacher training and infrastructure readiness tracking.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <span><strong>Phase 2:</strong> Content localization and student onboarding.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <span><strong>Phase 3:</strong> District-wide rollout and feedback loops.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-[#0f432b] text-white text-center shadow-lg">
                <FileDown size={36} className="mx-auto mb-2 text-amber-400" />
                <h4 className="font-bold text-lg text-white mb-1">LMS Project Profile</h4>
                <p className="text-xs text-slate-200 mb-4 opacity-90 leading-relaxed">
                  Detailed overview of our digital framework, objectives, and district impact goals.
                </p>
                <button
                  onClick={() => alert("Downloading Sahibganj LMS Project Profile PDF...")}
                  className="bg-white text-emerald-900 hover:bg-slate-100 font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider w-full shadow cursor-pointer transition-all border-0"
                >
                  Download Project Brief (PDF)
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Complete Course Catalog with Search & Filter */}
        <section className="pt-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 font-serif tracking-tight">
                Explore Available Learning Modules
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">
                Browse our complete course repository designed for learners of Sahibganj.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search courses by keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-8 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600 bg-white shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs cursor-pointer bg-transparent border-0 p-0"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 border-b border-slate-100">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer border-0 ${
                  selectedCategory === cat
                    ? 'bg-[#0f432b] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Course Cards Grid */}
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  onClick={() => onSelectCourse && onSelectCourse(course)}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-emerald-700 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-48 w-full overflow-hidden bg-slate-100">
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

                    <div className="p-5">
                      <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider mb-1">
                        {course.category}
                      </div>
                      <h4 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2 leading-snug">
                        {course.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                        {course.desc}
                      </p>

                      <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <User size={14} className="text-emerald-700 shrink-0" />
                          <span className="truncate">{course.instructor}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-amber-600 shrink-0" />
                          <span>{course.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-800 group-hover:text-emerald-950 transition-colors">
                    <span>View Details &amp; Syllabus</span>
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-14 bg-slate-50 rounded-2xl border border-slate-200">
              <SearchX size={44} className="mx-auto text-slate-400 mb-3" />
              <h5 className="font-bold text-slate-800 text-base">No courses match your search criteria</h5>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">Try selecting another category or clearing your search query.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors cursor-pointer border-0"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
