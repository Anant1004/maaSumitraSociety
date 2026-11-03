import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, CheckCircle2, User, BookOpen, GraduationCap, Phone, 
  MapPin, FileText, Printer, ArrowRight, ArrowLeft, Award, Sparkles
} from 'lucide-react';

// Inlined admissions metadata
const collegeData = {
  name: "Maa Sumitra Degree College",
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
const societyData = {
  name: "Manju Aryan Educational & Welfare Society",
  headquarters: "Main Office Campus, Bokaro, Jharkhand - 827001"
};

export default function AdmissionWizard({ isOpen, onClose, initialCourse = '' }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    course: initialCourse || collegeData.courses[0]?.title || '',
    fullName: '',
    fatherName: '',
    motherName: '',
    gender: 'Male',
    dob: '',
    category: 'General',
    tenthMarks: '',
    twelfthMarks: '',
    twelfthStream: 'Science (PCM)',
    passingYear: '2026',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: 'Uttar Pradesh',
    pincode: ''
  });

  const [submittedRegNo, setSubmittedRegNo] = useState(null);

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomRegNo = 'MSDC-2026-' + Math.floor(1000 + Math.random() * 9000);
    setSubmittedRegNo(randomRegNo);
    setStep(4); // Receipt View
  };

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <div 
      className="fixed inset-0 z-[99999] bg-navy-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      
      {/* Modal Container */}
      <div 
        className="bg-white max-w-3xl w-full rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 relative animate-slide-up z-10"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-5 top-5 z-10 text-slate-300 hover:text-white p-1.5 rounded-full bg-navy-900/80 border border-navy-700"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 text-white p-6 sm:p-8 relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500 text-navy-950 flex items-center justify-center font-bold">
              <GraduationCap size={24} />
            </div>
            <div>
              <span className="text-xs text-gold-400 font-bold uppercase tracking-widest block">Academic Session 2026-27</span>
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-white">
                Online Admission Application Portal
              </h2>
              <p className="text-xs text-slate-300">Maa Sumitra Educational Society • {collegeData.name}</p>
            </div>
          </div>

          {/* Step Progress Bar (Only before final receipt) */}
          {step <= 3 && (
            <div className="mt-6 flex items-center justify-between gap-1.5 text-xs">
              <div className={`flex items-center gap-1 font-semibold ${step >= 1 ? 'text-gold-400' : 'text-slate-500'}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 ${step >= 1 ? 'bg-gold-500 text-navy-950 font-bold' : 'bg-navy-700 text-slate-400'}`}>1</span>
                <span className="hidden sm:inline">Personal & Course</span>
                <span className="sm:hidden text-[10px]">Personal</span>
              </div>
              <div className="flex-1 h-1 bg-navy-700 rounded-full overflow-hidden mx-1">
                <div className={`h-full bg-gold-400 transition-all duration-300 ${step >= 2 ? 'w-full' : 'w-0'}`} />
              </div>
              <div className={`flex items-center gap-1 font-semibold ${step >= 2 ? 'text-gold-400' : 'text-slate-500'}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 ${step >= 2 ? 'bg-gold-500 text-navy-950 font-bold' : 'bg-navy-700 text-slate-400'}`}>2</span>
                <span className="hidden sm:inline">Academic Record</span>
                <span className="sm:hidden text-[10px]">Academic</span>
              </div>
              <div className="flex-1 h-1 bg-navy-700 rounded-full overflow-hidden mx-1">
                <div className={`h-full bg-gold-400 transition-all duration-300 ${step >= 3 ? 'w-full' : 'w-0'}`} />
              </div>
              <div className={`flex items-center gap-1 font-semibold ${step >= 3 ? 'text-gold-400' : 'text-slate-500'}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 ${step >= 3 ? 'bg-gold-500 text-navy-950 font-bold' : 'bg-navy-700 text-slate-400'}`}>3</span>
                <span className="hidden sm:inline">Contact & Review</span>
                <span className="sm:hidden text-[10px]">Review</span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Form Body */}
        <div className="p-6 sm:p-8">
          
          {/* STEP 1: Personal & Course Selection */}
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <h3 className="font-serif font-bold text-navy-900 text-lg flex items-center gap-2">
                  <BookOpen size={18} className="text-gold-600" /> Step 1: Select Program & Personal Information
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">Select Degree Program *</label>
                  <select 
                    name="course" 
                    value={formData.course} 
                    onChange={handleChange}
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-navy-700 text-navy-900"
                  >
                    {collegeData.courses.map((c) => (
                      <option key={c.id} value={c.title}>{c.title} ({c.annualFee})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">Applicant's Full Name *</label>
                  <input 
                    type="text" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter name as per 10th marksheet"
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">Father's Name *</label>
                  <input 
                    type="text" 
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleChange}
                    placeholder="Enter father's name"
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">Mother's Name</label>
                  <input 
                    type="text" 
                    name="motherName"
                    value={formData.motherName}
                    onChange={handleChange}
                    placeholder="Enter mother's name"
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">Gender *</label>
                  <select 
                    name="gender" 
                    value={formData.gender} 
                    onChange={handleChange}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">Date of Birth *</label>
                  <input 
                    type="date" 
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">Category *</label>
                  <select 
                    name="category" 
                    value={formData.category} 
                    onChange={handleChange}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  >
                    <option value="General">General</option>
                    <option value="OBC">OBC (Non-Creamy)</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="EWS">EWS</option>
                  </select>
                </div>

              </div>

              <div className="pt-4 flex justify-end">
                <button 
                  type="submit"
                  className="bg-navy-800 hover:bg-navy-700 text-gold-400 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow"
                >
                  <span>Proceed to Step 2</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: Academic Record */}
          {step === 2 && (
            <form onSubmit={handleNext} className="space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <h3 className="font-serif font-bold text-navy-900 text-lg flex items-center gap-2">
                  <Award size={18} className="text-gold-600" /> Step 2: Educational Qualifications
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">10th Board Marks (%) *</label>
                  <input 
                    type="number" 
                    name="tenthMarks"
                    value={formData.tenthMarks}
                    onChange={handleChange}
                    placeholder="e.g. 78.5"
                    min="33"
                    max="100"
                    step="0.1"
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">12th Board Marks (%) *</label>
                  <input 
                    type="number" 
                    name="twelfthMarks"
                    value={formData.twelfthMarks}
                    onChange={handleChange}
                    placeholder="e.g. 82.0"
                    min="33"
                    max="100"
                    step="0.1"
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">12th Stream / Group *</label>
                  <select 
                    name="twelfthStream" 
                    value={formData.twelfthStream} 
                    onChange={handleChange}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  >
                    <option value="Science (PCM)">Science (Physics, Chemistry, Maths)</option>
                    <option value="Science (PCB)">Science (Physics, Chemistry, Biology)</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Arts / Humanities">Arts / Humanities</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">12th Passing Year *</label>
                  <select 
                    name="passingYear" 
                    value={formData.passingYear} 
                    onChange={handleChange}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  >
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="Earlier">Earlier</option>
                  </select>
                </div>

              </div>

              <div className="pt-4 flex items-center justify-between">
                <button 
                  type="button"
                  onClick={handlePrev}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 flex items-center gap-1"
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <button 
                  type="submit"
                  className="bg-navy-800 hover:bg-navy-700 text-gold-400 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow"
                >
                  <span>Proceed to Step 3</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Contact & Final Review */}
          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <h3 className="font-serif font-bold text-navy-900 text-lg flex items-center gap-2">
                  <Phone size={18} className="text-gold-600" /> Step 3: Contact Info & Final Submission
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">Mobile Number (WhatsApp) *</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    pattern="[0-9]{10}"
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">Email Address *</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="candidate@example.com"
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">Permanent Address *</label>
                  <textarea 
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="2"
                    placeholder="House No, Village/Locality, Post Office"
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">City / District *</label>
                  <input 
                    type="text" 
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="District name"
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">Pincode *</label>
                  <input 
                    type="text" 
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                    pattern="[0-9]{6}"
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>

              </div>

              {/* Review summary box */}
              <div className="bg-navy-50 p-4 rounded-xl border border-navy-200 text-xs space-y-2">
                <div className="font-bold text-navy-900 flex items-center justify-between">
                  <span>Application Summary Review</span>
                  <span className="text-gold-600 font-semibold">{formData.course}</span>
                </div>
                <div className="text-slate-600 grid grid-cols-2 gap-1">
                  <div>Candidate: <strong className="text-slate-800">{formData.fullName}</strong></div>
                  <div>Father: <strong className="text-slate-800">{formData.fatherName}</strong></div>
                  <div>12th Marks: <strong className="text-slate-800">{formData.twelfthMarks}%</strong></div>
                  <div>Category: <strong className="text-slate-800">{formData.category}</strong></div>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button 
                  type="button"
                  onClick={handlePrev}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 flex items-center gap-1"
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <button 
                  type="submit"
                  className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-3 rounded-xl text-xs flex items-center gap-2 shadow-gold-glow"
                >
                  <CheckCircle2 size={16} /> Submit Application
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: Printable Receipt / Acknowledgment */}
          {step === 4 && (
            <div id="printable-receipt" className="space-y-6">
              
              {/* Receipt Header Banner */}
              <div className="text-center space-y-2 pb-4 border-b-2 border-navy-900">
                <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold">
                  <CheckCircle2 size={14} /> Application Successfully Registered
                </div>
                <h2 className="font-serif font-extrabold text-2xl text-navy-900">
                  {societyData.name}
                </h2>
                <h3 className="font-serif font-bold text-lg text-navy-800">
                  {collegeData.name}
                </h3>
                <p className="text-xs text-slate-500">{societyData.headquarters}</p>
                <div className="mt-2 inline-block bg-navy-900 text-gold-400 font-mono font-bold px-4 py-1.5 rounded-lg text-sm">
                  Registration No: {submittedRegNo}
                </div>
              </div>

              {/* Data Table Receipt */}
              <div className="border border-slate-300 rounded-xl overflow-hidden text-xs">
                <table className="w-full text-left">
                  <tbody>
                    <tr className="border-b bg-slate-50">
                      <td className="p-3 font-bold text-slate-600 w-1/3">Applied Course:</td>
                      <td className="p-3 font-bold text-navy-900">{formData.course}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-bold text-slate-600">Candidate Name:</td>
                      <td className="p-3 font-semibold text-slate-800">{formData.fullName}</td>
                    </tr>
                    <tr className="border-b bg-slate-50">
                      <td className="p-3 font-bold text-slate-600">Father's Name:</td>
                      <td className="p-3 text-slate-800">{formData.fatherName}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-bold text-slate-600">Gender & Category:</td>
                      <td className="p-3 text-slate-800">{formData.gender} • {formData.category}</td>
                    </tr>
                    <tr className="border-b bg-slate-50">
                      <td className="p-3 font-bold text-slate-600">12th Board Marks (%):</td>
                      <td className="p-3 font-bold text-navy-900">{formData.twelfthMarks}% ({formData.twelfthStream})</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-bold text-slate-600">Contact Number:</td>
                      <td className="p-3 text-slate-800">{formData.phone}</td>
                    </tr>
                    <tr className="border-b bg-slate-50">
                      <td className="p-3 font-bold text-slate-600">Email ID:</td>
                      <td className="p-3 text-slate-800">{formData.email}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-slate-600">Residential Address:</td>
                      <td className="p-3 text-slate-800">{formData.address}, {formData.city}, {formData.pincode}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Instructions notice */}
              <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-xs text-amber-950 space-y-1">
                <span className="font-bold block">Important Instructions for Next Steps:</span>
                <p>1. Please print or save this acknowledgment slip for physical counseling verification.</p>
                <p>2. Bring original marksheets, Aadhaar card, and 4 passport photographs to the College Admission Desk.</p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2">
                <button 
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Close Window
                </button>
                <button 
                  onClick={handlePrint}
                  className="bg-navy-900 hover:bg-navy-800 text-white font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow"
                >
                  <Printer size={16} className="text-gold-400" /> Print Acknowledgment Slip
                </button>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>,
    document.body
  );
}
