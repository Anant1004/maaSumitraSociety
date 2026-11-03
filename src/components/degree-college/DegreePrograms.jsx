import React, { useState } from 'react';
import { 
  GraduationCap, BookOpen, Clock, Calendar, CheckCircle2, ArrowRight
} from 'lucide-react';

// Inlined degree courses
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
                  className="px-4 py-2 bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-bold rounded-lg shadow transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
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
