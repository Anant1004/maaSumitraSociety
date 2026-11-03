import React from 'react';
import { 
  FileText, CheckCircle2, Calendar, Download, HelpCircle, 
  Sparkles, ArrowRight, ShieldCheck, DollarSign, GraduationCap, Clock
} from 'lucide-react';

// Inlined courses data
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

export default function AdmissionProcess({ onOpenApplyModal }) {
  const steps = [
    {
      num: "01",
      title: "Online / Offline Registration",
      desc: "Fill the application form online via this website or obtain the hardcopy form from the College Admission Cell.",
      status: "Active Now"
    },
    {
      num: "02",
      title: "Merit List Publication",
      desc: "Streamwise merit lists generated based on 10+2 marks (UG) or Graduation marks (PG) published on campus notice board.",
      status: "Weekly Rounds"
    },
    {
      num: "03",
      title: "Document Verification",
      desc: "Visit the college administrative office with original academic marksheets, transfer certificate, and Aadhaar card.",
      status: "Campus Desk"
    },
    {
      num: "04",
      title: "Fee Payment & Admission Receipt",
      desc: "Deposit tuition fee online or via bank challan/demand draft to secure your seat and receive official enrollment number.",
      status: "Seat Confirmed"
    }
  ];

  const importantDates = [
    { event: "Start of Online Applications (Session 2026-27)", date: "June 01, 2026", status: "Ongoing" },
    { event: "First Merit List Declaration (UG Courses)", date: "August 05, 2026", status: "Upcoming" },
    { event: "Counseling & Document Verification Round 1", date: "August 08 - 14, 2026", status: "Upcoming" },
    { event: "Commencement of Orientation & Regular Classes", date: "August 20, 2026", status: "Upcoming" }
  ];

  return (
    <section id="admissions" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-100 text-gold-800 text-xs font-bold uppercase tracking-wider">
            <GraduationCap size={14} className="text-gold-600" /> Admissions Session 2026-27
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
            Admission Process & Fee Structure
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-400 to-navy-700 mx-auto rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base">
            Transparent, merit-based admission procedure for all Undergraduate, Postgraduate, and Professional Degree courses.
          </p>
        </div>

        {/* 4-Step Process Roadmap Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all space-y-3 relative group overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-display font-extrabold text-gold-500 opacity-80 group-hover:scale-110 transition-transform">
                  {step.num}
                </span>
                <span className="bg-navy-100 text-navy-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  {step.status}
                </span>
              </div>
              <h3 className="font-serif font-bold text-lg text-navy-900">{step.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Main Content Grid: Fee Structure Table & Important Dates */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Fee Structure Table */}
          <div className="lg:col-span-7 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <span className="text-xs text-gold-600 font-bold uppercase tracking-wider block">Transparent Annual Fees</span>
                <h3 className="font-serif font-bold text-xl text-navy-900">Fee Structure Overview (2026-27)</h3>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                UGC Approved Rates
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="p-3 rounded-l-xl">Course Name</th>
                    <th className="p-3">Duration</th>
                    <th className="p-3">Annual Fee</th>
                    <th className="p-3 rounded-r-xl text-right">Fee Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {collegeData.courses.map((c) => (
                    <tr key={c.id} className="hover:bg-white transition-colors">
                      <td className="p-3 font-bold text-navy-900">{c.title}</td>
                      <td className="p-3">{c.duration.split(' ')[0]} {c.duration.split(' ')[1]}</td>
                      <td className="p-3 font-semibold text-gold-700">{c.annualFee}</td>
                      <td className="p-3 text-right">
                        <span className="bg-slate-200 text-slate-800 text-[10px] px-2 py-0.5 rounded font-medium">
                          Installment Eligible
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-navy-50 p-4 rounded-xl border border-navy-100 text-xs text-slate-700 space-y-1">
              <p className="font-bold text-navy-900">Scholarship & Fee Concession Notes:</p>
              <p>• Government Post-Matric Scholarship available for SC/ST/OBC/EWS candidates.</p>
              <p>• Up to 50% tuition fee waiver for state-level sports medalists & 90%+ board scorers.</p>
            </div>
          </div>

          {/* Important Dates Timeline & Downloads */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Timeline */}
            <div className="bg-navy-900 text-white p-6 sm:p-8 rounded-3xl border border-navy-700 shadow-xl space-y-5">
              <div className="flex items-center gap-2 border-b border-navy-700 pb-3">
                <Calendar className="text-gold-400" size={20} />
                <h3 className="font-serif font-bold text-lg text-white">Admission Schedule & Dates</h3>
              </div>

              <div className="space-y-4">
                {importantDates.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 bg-navy-800/80 p-3 rounded-xl border border-navy-700">
                    <div className="p-2 bg-gold-500/20 text-gold-400 rounded-lg shrink-0">
                      <Clock size={16} />
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] bg-gold-500 text-navy-950 px-2 py-0.2 rounded font-bold uppercase">{item.status}</span>
                        <span className="text-xs text-gold-400 font-semibold">{item.date}</span>
                      </div>
                      <h4 className="text-xs font-semibold text-white pt-0.5">{item.event}</h4>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={onOpenApplyModal}
                className="w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-gold-glow transition-all"
              >
                <GraduationCap size={16} /> Start Online Application Now
              </button>
            </div>

            {/* Downloads Prospectus Card */}
            <div className="bg-gold-50 p-6 rounded-2xl border border-gold-200 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-gold-500 text-navy-950 rounded-xl shadow">
                  <FileText size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-navy-900 text-sm">Download Official Prospectus</h4>
                  <p className="text-xs text-slate-600">Information Brochure 2026-27 (PDF Format)</p>
                </div>
              </div>
              <button 
                onClick={() => alert("Downloading official Maa Sumitra Educational Society Information Prospectus PDF...")}
                className="w-full bg-navy-900 hover:bg-navy-800 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow"
              >
                <Download size={15} className="text-gold-400" /> Download Prospectus (4.2 MB)
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
