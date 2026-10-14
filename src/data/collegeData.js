export const collegeData = {
  name: "Maa Sumitra Degree College",
  shortName: "MSDC",
  affiliation: "Affiliated to Bundelkhand University / State University",
  ugcStatus: "Recognized by UGC under Section 2(f) & 12(B)",
  naacGrade: "Accredited Grade 'A' Institution",
  collegeCode: "MSDC-104",

  contact: {
    phone: "+91 94311 25482",
    altPhone: "+91 94313 72005",
    email: "mstdc.bokaro@gmail.com",
    address: "Dugda, Bokaro, Jharkhand - 828404"
  },

  principal: {
    name: "Prof. (Dr.) Harish Chandra Tripathi",
    designation: "Principal, Maa Sumitra Degree College",
    qualification: "M.Sc., Ph.D., Post-Doc (CSIR Fellow)",
    experience: "26+ Years in Higher Education & Academic Governance",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    welcomeText: "Welcome to Maa Sumitra Degree College. Our goal is to provide a transformative educational experience that combines rigorous academic learning, state-of-the-art laboratory practice, and vibrant co-curricular growth. We nurture our students to become confident professionals, ethical thinkers, and dynamic global citizens."
  },

  stats: [
    { label: "Academic Programs", value: "15+", suffix: "Degree Courses" },
    { label: "Enrolled Students", value: "4,500+", suffix: "Active Learners" },
    { label: "Pass Percentage", value: "98.4%", suffix: "University Results" },
    { label: "Faculty Members", value: "120+", suffix: "Ph.D. & UGC-NET Qualified" },
    { label: "Campus Area", value: "15+", suffix: "Acres Lush Green" },
    { label: "Central Library Books", value: "25,000+", suffix: "Volumes & e-Resources" }
  ],

  courses: [
    {
      id: "ba",
      code: "UG-BA-01",
      title: "Bachelor of Arts (B.A.)",
      level: "Undergraduate",
      stream: "Arts",
      duration: "3 Years (6 Semesters)",
      eligibility: "10+2 passed in any stream from recognized Board with minimum 45% marks.",
      annualFee: "₹ 8,500 / year",
      seats: 420,
      description: "A comprehensive humanities program encouraging analytical thinking, cultural awareness, and literary proficiency. Choose major/minor combinations in Literature, History, Political Science, Economics, and Sociology.",
      subjects: ["Hindi Literature", "English Literature", "Political Science", "History", "Sociology", "Economics", "Geography", "Psychology"],
      careerOptions: ["Civil Services / State Administrative Services", "Education & Teaching", "Journalism & Content Writing", "Public Administration & NGOs", "Higher Studies (M.A., B.Ed., LL.B.)"]
    },
    {
      id: "bsc-maths",
      code: "UG-BSC-02",
      title: "Bachelor of Science (B.Sc. PCM / CS)",
      level: "Undergraduate",
      stream: "Science",
      duration: "3 Years (6 Semesters)",
      eligibility: "10+2 passed with Physics, Chemistry & Mathematics (PCM) with minimum 50% aggregate.",
      annualFee: "₹ 14,500 / year",
      seats: 240,
      description: "Rigorous scientific training with state-of-the-art Physics labs, Advanced Mathematics modules, and Computer Programming courses. Designed for research and tech aspirations.",
      subjects: ["Physics", "Chemistry", "Mathematics", "Computer Science", "Industrial Electronics"],
      careerOptions: ["Software Engineering & Data Analysis", "Scientific Research Labs", "Defense & Railway Services", "Banking & Actuarial Sciences", "Higher Studies (M.Sc., M.C.A., B.Ed.)"]
    },
    {
      id: "bsc-bio",
      code: "UG-BSC-03",
      title: "Bachelor of Science (B.Sc. ZBC)",
      level: "Undergraduate",
      stream: "Science",
      duration: "3 Years (6 Semesters)",
      eligibility: "10+2 passed with Physics, Chemistry & Biology (PCB) with minimum 50% aggregate.",
      annualFee: "₹ 14,500 / year",
      seats: 180,
      description: "In-depth study of biological sciences including Zoology, Botany, and Bio-Chemistry. Features specialized botanical gardens, tissue culture labs, and zoological specimen collections.",
      subjects: ["Zoology", "Botany", "Chemistry", "Environmental Science", "Biotechnology Fundamentals"],
      careerOptions: ["Pharmaceutical Industry", "Environmental Consulting", "Agricultural & Forest Services", "Medical Lab Technology", "Higher Studies (M.Sc. Life Sciences, Biotechnology)"]
    },
    {
      id: "bcom",
      code: "UG-BCOM-04",
      title: "Bachelor of Commerce (B.Com. Hons / Gen)",
      level: "Undergraduate",
      stream: "Commerce",
      duration: "3 Years (6 Semesters)",
      eligibility: "10+2 passed in Commerce or Science with minimum 48% marks.",
      annualFee: "₹ 11,000 / year",
      seats: 240,
      description: "Comprehensive business degree focusing on Corporate Accounting, Financial Management, Taxation, Business Law, and Tally ERP training.",
      subjects: ["Financial Accounting", "Corporate Law", "Income Tax & GST", "Cost Accounting", "Business Economics", "Banking & Insurance", "E-Commerce"],
      careerOptions: ["Chartered Accountancy (CA) / CS Pathway", "Banking & Investment Firms", "Tax Consultancy & Auditing", "Corporate Finance & Risk Analysis", "Higher Studies (M.Com., M.B.A.)"]
    },
    {
      id: "bed",
      code: "UG-BED-05",
      title: "Bachelor of Education (B.Ed.)",
      level: "Professional",
      stream: "Education",
      duration: "2 Years (4 Semesters)",
      eligibility: "Graduation (B.A./B.Sc./B.Com.) or Post-Graduation with minimum 50% marks (State CET Qualified).",
      annualFee: "₹ 32,000 / year",
      seats: 100,
      description: "NCTE approved premier teacher preparation program incorporating modern micro-teaching techniques, digital pedagogy, educational psychology, and school internship.",
      subjects: ["Childhood & Growing Up", "Contemporary India & Education", "Learning & Teaching", "Pedagogy of School Subjects", "ICT in Education", "School Internship Project"],
      careerOptions: ["Senior Secondary School Teacher (TGT/PGT)", "Educational Administrator", "Curriculum Designer", "Instructional Coordinator", "Competitive Exam Coaching Educator"]
    },
    {
      id: "ma-hindi",
      code: "PG-MA-06",
      title: "Master of Arts in Hindi (M.A.)",
      level: "Postgraduate",
      stream: "Arts",
      duration: "2 Years (4 Semesters)",
      eligibility: "Bachelor's Degree with Hindi as a major subject with minimum 50% marks.",
      annualFee: "₹ 10,500 / year",
      seats: 60,
      description: "Advanced study of Classical & Modern Hindi Literature, Literary Criticism, Linguistics, and Translation Studies.",
      subjects: ["Hindi Sahitya ka Itihas", "Aadhunik Kavya", "Bhasha Vigyan", "Kavyashastra", "Prayojanmoolak Hindi"],
      careerOptions: ["College Assistant Professorship (NET/SET)", "Official Language Officer (Rajbhasha Adhikari)", "Translation & Media Sector"]
    },
    {
      id: "ma-polsci",
      code: "PG-MA-07",
      title: "Master of Arts in Political Science (M.A.)",
      level: "Postgraduate",
      stream: "Arts",
      duration: "2 Years (4 Semesters)",
      eligibility: "Bachelor's Degree in any stream with minimum 50% aggregate.",
      annualFee: "₹ 10,500 / year",
      seats: 60,
      description: "In-depth political analysis, International Relations, Indian Constitution, Political Thought, and Public Policy studies.",
      subjects: ["Western & Indian Political Thought", "International Politics", "Indian Government & Politics", "Public Administration"],
      careerOptions: ["Political Analyst & Policy Researcher", "Civil Services", "Academic & College Teaching"]
    },
    {
      id: "msc-chem",
      code: "PG-MSC-08",
      title: "Master of Science in Chemistry (M.Sc.)",
      level: "Postgraduate",
      stream: "Science",
      duration: "2 Years (4 Semesters)",
      eligibility: "B.Sc. with Chemistry as major subject with minimum 55% marks.",
      annualFee: "₹ 18,000 / year",
      seats: 40,
      description: "Advanced post-graduate research in Organic, Inorganic, and Physical Chemistry with specialized instrumental analysis labs.",
      subjects: ["Organic Chemistry", "Inorganic Synthesis", "Physical & Spectroscopy", "Analytical Chemistry"],
      careerOptions: ["R&D Chemical & Pharma Laboratories", "Quality Assurance Analyst", "Academic Research & Teaching"]
    },
    {
      id: "mcom",
      code: "PG-MCOM-09",
      title: "Master of Commerce (M.Com.)",
      level: "Postgraduate",
      stream: "Commerce",
      duration: "2 Years (4 Semesters)",
      eligibility: "B.Com / B.B.A. with minimum 50% aggregate.",
      annualFee: "₹ 14,000 / year",
      seats: 60,
      description: "Advanced master degree in Business Economics, Corporate Governance, Strategic Financial Management, and Quantitative Techniques.",
      subjects: ["Advanced Financial Management", "Strategic Cost Accounting", "Managerial Economics", "Research Methodology"],
      careerOptions: ["Financial Consultant", "Corporate Auditor", "Bank Officer", "Assistant Professor (NET Qualified)"]
    }
  ],

  facilities: [
    {
      id: "labs",
      title: "State-of-the-Art Laboratories",
      category: "Academic",
      icon: "Microscope",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
      description: "Fully equipped Physics, Chemistry, Botany, Zoology, and Language laboratories adhering to international safety and experimental standards. Features high-resolution optical microscopes, spectrophotometers, and digital measuring devices."
    },
    {
      id: "computer-center",
      title: "Hi-Tech Digital Computer Center",
      category: "Technology",
      icon: "Laptop",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      description: "Over 60 high-performance computer systems with Intel i5 processors, high-speed fiber-optic Wi-Fi, licensed software packages, computer programming environments, and digital skills workstations."
    },
    {
      id: "library",
      title: "Central Digital Library & Reading Hall",
      category: "Academic",
      icon: "BookOpen",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
      description: "Home to over 25,000 reference books, text books, national/international research journals, e-journals subscription via N-LIST & DELNET, fully automated library management system, and quiet study reading rooms."
    },
    {
      id: "smart-classrooms",
      title: "Interactive Smart Classrooms",
      category: "Infrastructure",
      icon: "Tv",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      description: "Spacious, well-ventilated classrooms fitted with interactive smart boards, HD digital projectors, surround audio systems, and ergonomic seating furniture to enable dynamic multimedia learning."
    },
    {
      id: "sports-complex",
      title: "Sports Ground & Gymnasium",
      category: "Sports",
      icon: "Trophy",
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
      description: "Extensive outdoor sports grounds for Cricket, Football, Track & Field Athletics, Volleyball, plus indoor facilities for Badminton, Table Tennis, Chess, and a dedicated fitness gymnasium."
    },
    {
      id: "auditorium",
      title: "Grand Auditorium & Seminar Hall",
      category: "Infrastructure",
      icon: "Building",
      image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
      description: "Air-conditioned 350-seater multi-purpose auditorium equipped with modern acoustic panels, stage lighting, high-definition projection, and video conferencing capabilities for national seminars & cultural events."
    },
    {
      id: "transport",
      title: "Institutional Transport Fleet",
      category: "Facility",
      icon: "Bus",
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
      description: "Dedicated fleet of 12 safety-inspected college buses covering major city routes and surrounding rural corridors within a 45 km radius with GPS tracking and female conductor staff."
    },
    {
      id: "hostels",
      title: "Hostel Residence (Boys & Girls)",
      category: "Facility",
      icon: "Home",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80",
      description: "Secure, home-like residential accommodations with 24/7 CCTV surveillance, nutritious hygienic dining mess, Wi-Fi connectivity, hot water facility, study lounge, and resident warden supervision."
    }
  ],

  notices: [
    {
      id: "n-101",
      title: "Admission Notification 2026-27: Online Applications Open for UG & PG Courses",
      date: "July 24, 2026",
      category: "Admissions",
      isUrgent: true,
      summary: "Online application forms for admission to B.A., B.Sc., B.Com., B.Ed., M.A., M.Sc., and M.Com. for the session 2026-27 are now open. Interested candidates can apply online or visit the campus admission desk.",
      pdfUrl: "#"
    },
    {
      id: "n-102",
      title: "Semester Examination Schedule & Form Submission Notice - Even Semester 2026",
      date: "July 18, 2026",
      category: "Examinations",
      isUrgent: true,
      summary: "All regular and ex-students are informed that the university online exam forms must be submitted by August 10, 2026 without late fee. Admit cards will be issued through student portal.",
      pdfUrl: "#"
    },
    {
      id: "n-103",
      title: "National Seminar on 'Emerging Trends in Artificial Intelligence & Scientific Research'",
      date: "July 10, 2026",
      category: "Events",
      isUrgent: false,
      summary: "Department of Computer Science & Physics is organizing a 2-Day National Seminar on August 20-21, 2026. Submissions of research abstracts invited till August 05.",
      pdfUrl: "#"
    },
    {
      id: "n-104",
      title: "NSS Special 7-Day Rural Awareness & Cleanliness Camp Registration",
      date: "June 28, 2026",
      category: "NSS & Sports",
      isUrgent: false,
      summary: "Enrollment for NSS Volunteers for the upcoming 7-day residential camp is active. Interested undergraduate students can submit their names to NSS Program Coordinator.",
      pdfUrl: "#"
    },
    {
      id: "n-105",
      title: "Merit Scholarship Scheme 2026-27 for Meritorious & Sports Achievers",
      date: "June 15, 2026",
      category: "Scholarship",
      isUrgent: false,
      summary: "Maa Sumitra Educational Society announces up to 50% tuition fee waiver for students scoring 85%+ in 10+2 board exams and state-level sports medalists.",
      pdfUrl: "#"
    }
  ],

  gallery: [
    { id: 1, title: "Main Academic Block Building", category: "Campus", image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80" },
    { id: 2, title: "Chemistry Research Laboratory", category: "Labs", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80" },
    { id: 3, title: "Annual Convocation Ceremony", category: "Events", image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80" },
    { id: 4, title: "Central Library Quiet Reading Zone", category: "Campus", image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80" },
    { id: 5, title: "Inter-College Cricket Tournament Final", category: "Sports", image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80" },
    { id: 6, title: "NSS Green Campus Tree Plantation Drive", category: "Activities", image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80" },
    { id: 7, title: "Cultural Festival Dance Performance", category: "Events", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80" },
    { id: 8, title: "Computer Science Programming Lab", category: "Labs", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80" }
  ],

  testimonials: [
    {
      name: "Anjali Srivastava",
      course: "B.Sc. (Physics & Maths), Batch 2024",
      role: "M.Sc. Scholar & ISRO Project Intern",
      quote: "Maa Sumitra Degree College provided me a solid foundation in scientific reasoning. The professors in the Physics department guided me through extra lab work and competitive exams, helping me secure admission to a premier central university.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Vikramaditya Singh",
      course: "B.Ed., Batch 2023",
      role: "Government Secondary School Teacher",
      quote: "The teacher training environment at MSDC is second to none. Micro-teaching sessions, school internships, and regular personality grooming gave me the confidence to crack the State Teacher Eligibility Test in my first attempt.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Rohit Agarwal",
      course: "B.Com. (Hons), Batch 2025",
      role: "Tax Analyst at Top Consultancy",
      quote: "The Tally and GST practical workshops conducted by the Commerce department gave me a competitive edge during campus recruitment. The infrastructure and faculty support are truly top-notch.",
      image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80"
    }
  ],

  faqs: [
    {
      q: "Is Maa Sumitra Degree College recognized by the Government and UGC?",
      a: "Yes. Maa Sumitra Degree College is affiliated to the State Public University and recognized by the University Grants Commission (UGC) under Section 2(f) and 12(B). The B.Ed. program is officially approved by the National Council for Teacher Education (NCTE)."
    },
    {
      q: "How can I apply for online admission for the 2026-27 academic session?",
      a: "You can apply directly online by clicking the 'Apply Online 2026-27' button on this website and completing the 3-step application wizard. Alternatively, you can visit the Admission Cell at the college campus between 9:00 AM and 4:00 PM."
    },
    {
      q: "Are scholarships available for meritorious and needy students?",
      a: "Yes! Maa Sumitra Educational Society provides Merit Scholarships (up to 50% fee concession for 85%+ scorers in qualifying exams) and full assistance for Government Post-Matric Scholarships for SC/ST/OBC/EWS candidates."
    },
    {
      q: "What hosteller and transport facilities are provided?",
      a: "The college maintains separate, secure hostel accommodation for boys and girls with 24/7 security and mess facilities. College buses operate across 12 distinct routes covering major urban and rural locations within a 45 km radius."
    }
  ]
};
