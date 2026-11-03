import React, { useState } from 'react';
import { 
  BookOpen, Clock, Users, Award, CheckCircle2, 
  ChevronRight, X, GraduationCap, ArrowUpRight, DollarSign, Info
} from 'lucide-react';

// Inlined courses
const collegeData = {
  courses: [
  {
    "id": "ba",
    "code": "UG-BA-01",
    "title": "Bachelor of Arts (B.A.)",
    "level": "Undergraduate",
    "stream": "Arts",
    "duration": "3 Years (6 Semesters)",
    "eligibility": "10+2 passed in any stream from recognized Board with minimum 45% marks.",
    "annualFee": "₹ 8,500 / year",
    "seats": 420,
    "description": "A comprehensive humanities program encouraging analytical thinking, cultural awareness, and literary proficiency. Choose major/minor combinations in Literature, History, Political Science, Economics, and Sociology.",
    "subjects": [
      "Hindi Literature",
      "English Literature",
      "Political Science",
      "History",
      "Sociology",
      "Economics",
      "Geography",
      "Psychology"
    ],
    "careerOptions": [
      "Civil Services / State Administrative Services",
      "Education & Teaching",
      "Journalism & Content Writing",
      "Public Administration & Social Sector Organizations",
      "Higher Studies (M.A., B.Ed., LL.B.)"
    ]
  },
  {
    "id": "bsc-maths",
    "code": "UG-BSC-02",
    "title": "Bachelor of Science (B.Sc. PCM / CS)",
    "level": "Undergraduate",
    "stream": "Science",
    "duration": "3 Years (6 Semesters)",
    "eligibility": "10+2 passed with Physics, Chemistry & Mathematics (PCM) with minimum 50% aggregate.",
    "annualFee": "₹ 14,500 / year",
    "seats": 240,
    "description": "Rigorous scientific training with state-of-the-art Physics labs, Advanced Mathematics modules, and Computer Programming courses. Designed for research and tech aspirations.",
    "subjects": [
      "Physics",
      "Chemistry",
      "Mathematics",
      "Computer Science",
      "Industrial Electronics"
    ],
    "careerOptions": [
      "Software Engineering & Data Analysis",
      "Scientific Research Labs",
      "Defense & Railway Services",
      "Banking & Actuarial Sciences",
      "Higher Studies (M.Sc., M.C.A., B.Ed.)"
    ]
  },
  {
    "id": "bsc-bio",
    "code": "UG-BSC-03",
    "title": "Bachelor of Science (B.Sc. ZBC)",
    "level": "Undergraduate",
    "stream": "Science",
    "duration": "3 Years (6 Semesters)",
    "eligibility": "10+2 passed with Physics, Chemistry & Biology (PCB) with minimum 50% aggregate.",
    "annualFee": "₹ 14,500 / year",
    "seats": 180,
    "description": "In-depth study of biological sciences including Zoology, Botany, and Bio-Chemistry. Features specialized botanical gardens, tissue culture labs, and zoological specimen collections.",
    "subjects": [
      "Zoology",
      "Botany",
      "Chemistry",
      "Environmental Science",
      "Biotechnology Fundamentals"
    ],
    "careerOptions": [
      "Pharmaceutical Industry",
      "Environmental Consulting",
      "Agricultural & Forest Services",
      "Medical Lab Technology",
      "Higher Studies (M.Sc. Life Sciences, Biotechnology)"
    ]
  },
  {
    "id": "bcom",
    "code": "UG-BCOM-04",
    "title": "Bachelor of Commerce (B.Com. Hons / Gen)",
    "level": "Undergraduate",
    "stream": "Commerce",
    "duration": "3 Years (6 Semesters)",
    "eligibility": "10+2 passed in Commerce or Science with minimum 48% marks.",
    "annualFee": "₹ 11,000 / year",
    "seats": 240,
    "description": "Comprehensive business degree focusing on Corporate Accounting, Financial Management, Taxation, Business Law, and Tally ERP training.",
    "subjects": [
      "Financial Accounting",
      "Corporate Law",
      "Income Tax & GST",
      "Cost Accounting",
      "Business Economics",
      "Banking & Insurance",
      "E-Commerce"
    ],
    "careerOptions": [
      "Chartered Accountancy (CA) / CS Pathway",
      "Banking & Investment Firms",
      "Tax Consultancy & Auditing",
      "Corporate Finance & Risk Analysis",
      "Higher Studies (M.Com., M.B.A.)"
    ]
  },
  {
    "id": "bed",
    "code": "UG-BED-05",
    "title": "Bachelor of Education (B.Ed.)",
    "level": "Professional",
    "stream": "Education",
    "duration": "2 Years (4 Semesters)",
    "eligibility": "Graduation (B.A./B.Sc./B.Com.) or Post-Graduation with minimum 50% marks (State CET Qualified).",
    "annualFee": "₹ 32,000 / year",
    "seats": 100,
    "description": "NCTE approved premier teacher preparation program incorporating modern micro-teaching techniques, digital pedagogy, educational psychology, and school internship.",
    "subjects": [
      "Childhood & Growing Up",
      "Contemporary India & Education",
      "Learning & Teaching",
      "Pedagogy of School Subjects",
      "ICT in Education",
      "School Internship Project"
    ],
    "careerOptions": [
      "Senior Secondary School Teacher (TGT/PGT)",
      "Educational Administrator",
      "Curriculum Designer",
      "Instructional Coordinator",
      "Competitive Exam Coaching Educator"
    ]
  },
  {
    "id": "ma-hindi",
    "code": "PG-MA-06",
    "title": "Master of Arts in Hindi (M.A.)",
    "level": "Postgraduate",
    "stream": "Arts",
    "duration": "2 Years (4 Semesters)",
    "eligibility": "Bachelor's Degree with Hindi as a major subject with minimum 50% marks.",
    "annualFee": "₹ 10,500 / year",
    "seats": 60,
    "description": "Advanced study of Classical & Modern Hindi Literature, Literary Criticism, Linguistics, and Translation Studies.",
    "subjects": [
      "Hindi Sahitya ka Itihas",
      "Aadhunik Kavya",
      "Bhasha Vigyan",
      "Kavyashastra",
      "Prayojanmoolak Hindi"
    ],
    "careerOptions": [
      "College Assistant Professorship (NET/SET)",
      "Official Language Officer (Rajbhasha Adhikari)",
      "Translation & Media Sector"
    ]
  },
  {
    "id": "ma-polsci",
    "code": "PG-MA-07",
    "title": "Master of Arts in Political Science (M.A.)",
    "level": "Postgraduate",
    "stream": "Arts",
    "duration": "2 Years (4 Semesters)",
    "eligibility": "Bachelor's Degree in any stream with minimum 50% aggregate.",
    "annualFee": "₹ 10,500 / year",
    "seats": 60,
    "description": "In-depth political analysis, International Relations, Indian Constitution, Political Thought, and Public Policy studies.",
    "subjects": [
      "Western & Indian Political Thought",
      "International Politics",
      "Indian Government & Politics",
      "Public Administration"
    ],
    "careerOptions": [
      "Political Analyst & Policy Researcher",
      "Civil Services",
      "Academic & College Teaching"
    ]
  },
  {
    "id": "msc-chem",
    "code": "PG-MSC-08",
    "title": "Master of Science in Chemistry (M.Sc.)",
    "level": "Postgraduate",
    "stream": "Science",
    "duration": "2 Years (4 Semesters)",
    "eligibility": "B.Sc. with Chemistry as major subject with minimum 55% marks.",
    "annualFee": "₹ 18,000 / year",
    "seats": 40,
    "description": "Advanced post-graduate research in Organic, Inorganic, and Physical Chemistry with specialized instrumental analysis labs.",
    "subjects": [
      "Organic Chemistry",
      "Inorganic Synthesis",
      "Physical & Spectroscopy",
      "Analytical Chemistry"
    ],
    "careerOptions": [
      "R&D Chemical & Pharma Laboratories",
      "Quality Assurance Analyst",
      "Academic Research & Teaching"
    ]
  },
  {
    "id": "mcom",
    "code": "PG-MCOM-09",
    "title": "Master of Commerce (M.Com.)",
    "level": "Postgraduate",
    "stream": "Commerce",
    "duration": "2 Years (4 Semesters)",
    "eligibility": "B.Com / B.B.A. with minimum 50% aggregate.",
    "annualFee": "₹ 14,000 / year",
    "seats": 60,
    "description": "Advanced master degree in Business Economics, Corporate Governance, Strategic Financial Management, and Quantitative Techniques.",
    "subjects": [
      "Advanced Financial Management",
      "Strategic Cost Accounting",
      "Managerial Economics",
      "Research Methodology"
    ],
    "careerOptions": [
      "Financial Consultant",
      "Corporate Auditor",
      "Bank Officer",
      "Assistant Professor (NET Qualified)"
    ]
  }
]
};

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
