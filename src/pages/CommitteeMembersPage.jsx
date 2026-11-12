import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users, Award, ShieldCheck, CheckCircle2, BookOpen, Heart,
  Phone, Mail, MapPin, Building2, Scale, FileText, ChevronRight,
  GraduationCap, Sparkles, UserCheck, Briefcase, Eye, ArrowRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CommitteeMembersPage() {
  const { lang } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Bilingual Page Content
  const content = {
    hi: {
      badge: "प्रबंध एवं कार्यकारिणी समिति • Governing Committee",
      title: "संस्था की कार्यकारिणी समिति",
      subtitle: "मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी के आधिकारिक प्रबंध पदाधिकारी, कार्यकारिणी परिषद एवं सलाहकार सदस्य",
      regBadge: "पंजीकृत संस्था • Reg. No. 13 (2007–08) • सोसायटी पंजीकरण अधिनियम 21, 1860",
      officialDetails: [
        { label: "पंजीकरण नाम", value: "मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी" },
        { label: "पंजीकरण संख्या", value: "13 / 2007–08" },
        { label: "पंजीकृत कार्यालय", value: "दुगदा, बोकारो, झारखंड - 828404" },
        { label: "कार्यक्षेत्र", value: "झारखंड एवं संपूर्ण भारत" }
      ],
      coreLeadershipTitle: "मुख्य पदाधिकारी (Key Office Bearers)",
      coreLeadershipSubtitle: "सोसाइटी के विज़न, शैक्षणिक विकास और सामाजिक सेवा अभियानों का नेतृत्व करने वाले शीर्ष पदाधिकारी",
      execCommitteeTitle: "कार्यकारिणी परिषद एवं बोर्ड सदस्य (Executive Committee)",
      execCommitteeSubtitle: "संस्था के नीति-निर्धारण, वित्तीय पारदर्शिता और विभिन्न शैक्षणिक इकाइयों के सुचारू संचालन हेतु गठित परिषद",
      subCommitteesTitle: "विशिष्ट उप-समितियां (Specialized Governance Committees)",
      subCommitteesSubtitle: "महाविद्यालय, इंटर कॉलेज, प्राथमिक पाठशाला और सामाजिक कल्याण के स्वतंत्र एवं प्रभावी संचालन हेतु गठित समितियां",
      principlesTitle: "प्रशासनिक नियम एवं आचार संहिता (Governance Principles)",
      principlesSubtitle: "सोसाइटी पंजीकरण अधिनियम 21, 1860 के अंतर्गत पूर्ण पारदर्शिता, लोकतांत्रिक निर्णय और लोक-कल्याण के सिद्धांत",
      ctaTitle: "सोसाइटी प्रबंधन से संपर्क करें",
      ctaSubtitle: "प्रबंध समिति, शैक्षणिक परामर्श या सामाजिक सहयोग के लिए हमारे प्रशासनिक कार्यालय से संपर्क करें।"
    },
    en: {
      badge: "Executive Leadership & Board of Trustees",
      title: "Governing Body & Committee Members",
      subtitle: "Official executive office-bearers, managing committee members, and academic advisory stewards of Manju Aryan Educational & Welfare Society.",
      regBadge: "Registered Society • Reg. No. 13 (2007–08) • Societies Registration Act 21, 1860",
      officialDetails: [
        { label: "Registered Society Name", value: "Manju Aryan Educational & Welfare Society" },
        { label: "Registration Number", value: "13 / 2007–08" },
        { label: "Registered Headquarters", value: "Dugda, Bokaro, Jharkhand - 828404" },
        { label: "Area of Operation", value: "Jharkhand & Across India" }
      ],
      coreLeadershipTitle: "Key Office Bearers &   Leadership",
      coreLeadershipSubtitle: "Visionary leaders guiding our educational network, social welfare missions, and community empowerment initiatives.",
      execCommitteeTitle: "Executive Committee & Board Members",
      execCommitteeSubtitle: "Dedicated trustees and council leaders ensuring ethical governance, statutory compliance, and administrative excellence.",
      subCommitteesTitle: "Specialized Sub-Committees & Advisory Wings",
      subCommitteesSubtitle: "Dedicated oversight cells for higher education, JAC board intermediate schooling, primary child literacy, and social welfare.",
      principlesTitle: "Core Governance Principles & Code of Ethics",
      principlesSubtitle: "Strict adherence to the Societies Registration Act 21, 1860, democratic resolutions, and non-profit fiscal integrity.",
      ctaTitle: "Connect with Society Governance",
      ctaSubtitle: "For institutional governance inquiries, academic collaborations, or community welfare partnerships, reach out to our executive desk."
    }
  };

  const activeContent = content[lang] || content.en;

  // 1. Core Leadership (Key Office Bearers)
  const coreOfficeBearers = [
    {
      name: "Dr. Kamlesh Thakur",
      nameHindi: "डॉ. कमलेश ठाकुर",
      designation: "Founder & Chief Patron (संस्थापक एवं मुख्य संरक्षक)",
      designationHindi: "संस्थापक एवं मुख्य संरक्षक",
      role: "FOUNDER",
      roleHindi: "संस्थापक",
      image: "/kamleshthakur.jpeg",
      badgeColor: "bg-emerald-500/15 text-emerald-800 border-emerald-500/30"
    },
    {
      name: "Manish kumar Rishi",
      nameHindi: "मनीष कुमार ऋषि",
      designation: "DIRECTOR",
      designationHindi: "निदेशक (Director)",
      role: "DIRECTOR",
      roleHindi: "निदेशक",
      image: "/Mkrishi.jpeg",
      badgeColor: "bg-emerald-600/15 text-emerald-800 border-emerald-600/30"
    },
    {
      name: "Akhilanand Prasad",
      nameHindi: "अखिलानंद प्रसाद",
      designation: "PRESIDENT (अध्यक्ष)",
      designationHindi: "अध्यक्ष (President)",
      role: "CHAIRMAN",
      roleHindi: "चेयरमैन",
      image: "/akhilanadprasad.jpeg",
      badgeColor: "bg-amber-500/15 text-amber-800 border-amber-500/30"
    },
    {
      name: "Dhaneshwar Kumar Thakur",
      nameHindi: "धनेश्वर कुमार ठाकुर",
      designation: "SECRETARY (सचिव)",
      designationHindi: "सचिव (Secretary)",
      role: "SECRETARY",
      roleHindi: "सचिव",
      image: "/dhaneswarthakur.jpeg",
      badgeColor: "bg-blue-500/15 text-blue-800 border-blue-500/30"
    }
  ];

  // 2. Executive Committee Members (Portfolios)
  const executiveMembers = [
    {
      role: lang === 'hi' ? "उपाध्यक्ष (Vice President)" : "Vice President",
      portfolio: lang === 'hi' ? "संस्थागत समन्वय एवं जनसम्पर्क" : "Institutional Coordination & Public Affairs",
      focus: lang === 'hi'
        ? "अध्यक्ष की अनुपस्थिति में दायित्वों का निर्वहन एवं सामाजिक संस्थाओं के साथ सहभागिता का समन्वय।"
        : "Assisting the President in strategic planning and building partnerships with external social organizations.",
      icon: Users
    },
    {
      role: lang === 'hi' ? "कोषाध्यक्ष / वित्त सचिव (Treasurer)" : "Treasurer & Finance Secretary",
      portfolio: lang === 'hi' ? "वित्तीय प्रबंधन, ऑडिट एवं लेखा" : "Fiscal Stewardship & Annual Statutory Audit",
      focus: lang === 'hi'
        ? "सोसाइटी के समस्त आय-व्यय का व्यवस्थित रिकॉर्ड, बैंक खाता संचालन एवं चार्टर्ड एकाउंटेंट से वार्षिक ऑडिट।"
        : "Managing society accounts, institutional budgeting, scholarship disbursements, and statutory annual CA audits.",
      icon: Briefcase
    },
    {
      role: lang === 'hi' ? "संयुक्त सचिव (Joint Secretary)" : "Joint Secretary",
      portfolio: lang === 'hi' ? "प्रशासनिक सहयोग एवं युवा कल्याण" : "Administrative Support & Youth Welfare",
      focus: lang === 'hi'
        ? "सचिव के कार्यों में सहयोग, ग्रामीण युवा कल्याण कार्यक्रमों और खेलकूद गतिविधियों का आयोजन।"
        : "Collaborating with the Secretary on executive documentation, youth sports tournaments, and student mentorship.",
      icon: UserCheck
    },
    {
      role: lang === 'hi' ? "कार्यकारिणी सदस्य - उच्च शिक्षा (Member - Higher Education)" : "Executive Member - Higher Education",
      portfolio: lang === 'hi' ? "डिग्री कॉलेज शैक्षणिक निरीक्षण" : "Degree College Oversight & BBMKU Cell",
      focus: lang === 'hi'
        ? "माँ सुमित्रा ठाकुर डिग्री कॉलेज में स्नातक व स्नातकोत्तर पाठ्यक्रमों, प्रयोगशालाओं व संकाय विकास की समीक्षा।"
        : "Overseeing university affiliations, degree course curriculums, science lab infrastructure, and faculty recruitment.",
      icon: GraduationCap
    },
    {
      role: lang === 'hi' ? "कार्यकारिणी सदस्य - माध्यमिक शिक्षा (Member - Secondary Education)" : "Executive Member - Intermediate Education",
      portfolio: lang === 'hi' ? "छोटानागपुर इंटर कॉलेज एवं बोर्ड समन्वय" : "Inter College & JAC Ranchi Coordination",
      focus: lang === 'hi'
        ? "कक्षा 11 व 12 के विज्ञान, वाणिज्य व कला संकायों में झारखंड अधिविद्य परिषद (JAC) के मानकों का अनुपालन।"
        : "Ensuring JAC Ranchi board curriculum compliance, regular science practicals, and Class 11-12 board exams.",
      icon: BookOpen
    },
    {
      role: lang === 'hi' ? "कार्यकारिणी सदस्य - प्राथमिक व डिजिटल शिक्षा (Member - Primary Literacy)" : "Executive Member - Child Literacy Wing",
      portfolio: lang === 'hi' ? "माँ सुमित्रा की पाठशाला एवं पोषण वितरण" : "Maa Sumitra Ki Pathshala & Child Nutrition",
      focus: lang === 'hi'
        ? "वंचित वर्ग के बच्चों के लिए 100% निःशुल्क शिक्षा, डिजिटल क्लासरूम, स्कूल बैग, यूनिफॉर्म व पौष्टिक आहार का प्रबंध।"
        : "Managing 100% free elementary schooling, smart digital tablets, school bags, uniforms, and daily nutrition for needy kids.",
      icon: Heart
    },
    {
      role: lang === 'hi' ? "कार्यकारिणी सदस्य - महिला सशक्तिकरण (Member - Women Empowerment)" : "Executive Member - Women Empowerment",
      portfolio: lang === 'hi' ? "स्वयं सहायता समूह एवं सिलाई प्रशिक्षण" : "Self-Help Groups & Vocational Skills",
      focus: lang === 'hi'
        ? "ग्रामीण महिलाओं को सिलाई-कढ़ाई, हस्तशिल्प व डिजिटल साक्षरता का प्रशिक्षण देकर स्वावलंबी बनाना।"
        : "Leading vocational dressmaking workshops, micro-finance self-help groups, and women financial literacy drives.",
      icon: Sparkles
    },
    {
      role: lang === 'hi' ? "विधि एवं वैधानिक सलाहकार (Legal & Statutory Counsel)" : "Legal & Statutory Counsel",
      portfolio: lang === 'hi' ? "सोसाइटी उपनियम एवं वैधानिक अनुपालन" : "Societies Act By-laws & Regulatory Compliance",
      focus: lang === 'hi'
        ? "सोसायटी पंजीकरण अधिनियम 21, 1860 के उपनियमों, भूमि व भवन दस्तावेजों और प्रशासनिक नियमों की वैधानिक समीक्षा।"
        : "Ensuring legal adherence to the Societies Registration Act, land and infrastructure compliances, and governmental norms.",
      icon: Scale
    }
  ];

  // 3. Specialized Sub-Committees
  const subCommittees = [
    {
      title: lang === 'hi' ? "1. उच्च शिक्षा एवं विश्वविद्यालय समन्वय समिति" : "1. Higher Education & University Liaison Cell",
      scope: lang === 'hi' ? "माँ सुमित्रा ठाकुर डिग्री कॉलेज, दुगदा" : "Maa Sumitra Thakur Degree College, Dugda",
      mandate: lang === 'hi'
        ? "बिनोद बिहारी महतो कोयलांचल विश्वविद्यालय (BBMKU) से संबद्धता, यूजीसी 2(f) व 12(B) दिशा-निर्देशों के अनुपालन और उच्च स्तरीय प्रयोगशालाओं का विकास सुनिश्चित करना।"
        : "Maintains academic compliance with BBMKU Dhanbad, UGC guidelines, NAAC accreditation, and state-of-the-art laboratory maintenance.",
      tags: ["BBMKU Dhanbad", "UGC 2(f) & 12(B)", "NCTE B.Ed. Cell", "Science Labs"]
    },
    {
      title: lang === 'hi' ? "2. माध्यमिक एवं इंटरमीडिएट शिक्षा समिति" : "2. Intermediate Education & JAC Council Cell",
      scope: lang === 'hi' ? "छोटानागपुर इंटर कॉलेज, दुगदा" : "Chhotanagpur Inter College, Dugda",
      mandate: lang === 'hi'
        ? "झारखंड अधिविद्य परिषद (JAC Ranchi) द्वारा संचालित 11वीं और 12वीं की परीक्षा, नियमित प्रयोगात्मक कक्षाओं और जेईई/नीट जैसी प्रतियोगी परीक्षाओं की नींव तैयार करना।"
        : "Oversees Class 11-12 curriculum under JAC Ranchi, regular practical labs, student counseling, and competitive test coaching.",
      tags: ["JAC Ranchi (CNIC-BK)", "+2 Science/Arts/Commerce", "Remedial Coaching"]
    },
    {
      title: lang === 'hi' ? "3. प्राथमिक बाल साक्षरता एवं सामाजिक कल्याण समिति" : "3. Child Literacy & Social Welfare Committee",
      scope: lang === 'hi' ? "माँ सुमित्रा की पाठशाला, बोकारो" : "Maa Sumitra Ki Pathshala, Bokaro",
      mandate: lang === 'hi'
        ? "अनाथ, असहाय और आर्थिक रूप से कमजोर बच्चों को कक्षा 1 से 8 तक निःशुल्क आधुनिक शिक्षा, स्मार्ट डिजिटल लर्निंग और दैनिक पौष्टिक अल्पाहार उपलब्ध कराना।"
        : "Drives 100% free primary schooling, smart interactive classrooms, school kits distribution, and childhood malnutrition mitigation.",
      tags: ["100% Free Education", "Digital Smart Class", "Daily Nutrition", "Winter Clothes Drive"]
    },
    {
      title: lang === 'hi' ? "4. अनुशासन, महिला सुरक्षा एवं आंतरिक शिकायत निवारण समिति" : "4. Discipline, Ethics & Internal Complaints Committee",
      scope: lang === 'hi' ? "सोसाइटी एवं समस्त संबद्ध परिसर" : "Society Headquarters & All Institutions",
      mandate: lang === 'hi'
        ? "सभी परिसरों में रैगिंग-मुक्त वातावरण, छात्राओं व महिला कर्मचारियों की पूर्ण सुरक्षा, लिंग-संवेदीकरण और निष्पक्ष जन-शिकायत निवारण सुनिश्चित करना।"
        : "Maintains zero-tolerance anti-ragging policy, campus CCTV security, gender sensitization, and impartial grievance redressal.",
      tags: ["Zero Ragging Campus", "Women Safety Cell", "Grievance Redressal", "Code of Conduct"]
    }
  ];

  // 4. Core Governance Principles
  const governancePrinciples = [
    {
      title: lang === 'hi' ? "लोकतांत्रिक एवं पारदर्शी कार्यप्रणाली" : "Democratic & Transparent Resolutions",
      desc: lang === 'hi'
        ? "समिति के सभी प्रमुख नीतिगत निर्णय आम सभा एवं कार्यकारिणी के पूर्ण बहुमत और विधिक प्रक्रियाओं के अनुसार लिए जाते हैं।"
        : "All organizational resolutions, budget approvals, and expansions are ratified through democratic board meetings with full minute-keeping.",
      icon: Users
    },
    {
      title: lang === 'hi' ? "वार्षिक वित्तीय ऑडिट एवं विधिक अनुपालन" : "Statutory Annual CA Audits",
      desc: lang === 'hi'
        ? "सोसाइटी के समस्त वित्तीय लेन-देन मान्यता प्राप्त चार्टर्ड एकाउंटेंट द्वारा विधिवत ऑडिट होते हैं और वार्षिक रिपोर्ट रजिस्ट्रार को प्रस्तुत की जाती है।"
        : "Comprehensive annual financial audits conducted by certified Chartered Accountants and submitted to the regulatory authorities.",
      icon: ShieldCheck
    },
    {
      title: lang === 'hi' ? "निःस्वार्थ सेवा एवं गैर-लाभकारी सिद्धांत" : "Non-Profit & Welfare Ethos",
      desc: lang === 'hi'
        ? "संस्था का मुख्य ध्येय व्यावसायिक लाभ नहीं, बल्कि समाज के अंतिम व्यक्ति तक गुणवत्तापूर्ण शिक्षा और स्वास्थ्य सेवा पहुँचाना है।"
        : "Operated strictly as a non-profit entity dedicated to rural upliftment, fee waivers for meritorious students, and free community aid.",
      icon: Heart
    },
    {
      title: lang === 'hi' ? "नियमित बैठकें एवं संस्थागत निरीक्षण" : "Regular Review & Institutional Audits",
      desc: lang === 'hi'
        ? "प्रत्येक तिमाही में प्रबंध समिति द्वारा सभी शैक्षणिक संस्थानों के बुनियादी ढांचे, परीक्षा परिणामों और छात्र सुविधाओं की समीक्षा की जाती है।"
        : "Quarterly inspection tours and academic reviews of degree college, inter college, and pathshala to guarantee high instructional standards.",
      icon: CheckCircle2
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-[#030C1B]">

      {/* 1. Hero Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-[#030C1B] to-navy-950 text-white py-16 sm:py-24 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-5 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-wider border border-amber-500/30">
            <Users size={16} className="text-amber-400" />
            <span>{activeContent.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-white tracking-tight">
            {activeContent.title}
          </h1>

          <p className="text-slate-300 text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed font-sans font-light">
            {activeContent.subtitle}
          </p>

          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2 font-medium">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <ChevronRight size={14} className="text-slate-500" />
            <Link to="/about-society" className="hover:text-amber-400 transition-colors">About Society</Link>
            <ChevronRight size={14} className="text-slate-500" />
            <span className="text-amber-400 font-semibold">{lang === 'hi' ? 'कार्यकारिणी समिति' : 'Committee Members'}</span>
          </div>
        </div>
      </section>

      {/* 2. Official Registration Banner (Highlighting Bold Registration Credentials) */}

      {/* 3. Core Leadership / Key Office Bearers (3 Prominent Cards) */}
      <section className="py-16 sm:py-20 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 text-slate-900 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
              <Award size={14} className="text-amber-600" /> Key Office Bearers
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#030C1B] tracking-tight text-center">
              {activeContent.coreLeadershipTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center">
              {activeContent.coreLeadershipSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-stretch gap-6 sm:gap-8 max-w-7xl mx-auto">
            {coreOfficeBearers.map((leader, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(25%-1.5rem)] min-w-[260px] max-w-[320px] bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xl hover:shadow-2xl hover:border-amber-400/60 transition-all flex flex-col items-center justify-between text-center group relative overflow-hidden"
              >
                <div className="w-full space-y-4 flex flex-col items-center text-center">
                  {/* Photo & Badge */}
                  <div className="relative w-full flex justify-center items-center">
                    <div className="w-full h-72 sm:h-80 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200 group-hover:border-amber-400 transition-colors shadow-inner flex items-center justify-center">
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/profileHero1.jpg';
                        }}
                      />
                    </div>
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-full px-2 flex justify-center pointer-events-none">
                      <span className={`inline-flex items-center justify-center gap-1 px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-wider border backdrop-blur-md shadow-md text-center max-w-[95%] truncate ${leader.badgeColor}`}>
                        <ShieldCheck size={13} className="shrink-0" />
                        <span className="truncate">{lang === 'hi' ? leader.designationHindi : leader.designation}</span>
                      </span>
                    </div>
                  </div>

                  {/* Leader Info - Middle Centered */}
                  <div className="space-y-1.5 text-center flex flex-col items-center justify-center w-full pt-1">
                    <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-[#030C1B] leading-tight text-center">
                      {lang === 'hi' ? leader.nameHindi : leader.name}
                    </h3>
                    <p className="text-xs font-bold text-amber-700 tracking-wider uppercase text-center">
                      {lang === 'hi' ? leader.roleHindi : leader.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Executive Committee & Board of Trustees (Portfolio Grid) */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 text-blue-900 text-xs font-bold uppercase tracking-wider border border-blue-200">
              <Users size={14} className="text-blue-700" /> Board of Governance
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#030C1B] tracking-tight text-center">
              {activeContent.execCommitteeTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center">
              {activeContent.execCommitteeSubtitle}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center items-stretch">
            {executiveMembers.map((member, idx) => {
              const IconComp = member.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50/80 p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-amber-400/50 hover:bg-white transition-all flex flex-col items-center justify-between text-center group space-y-4"
                >
                  <div className="space-y-3 flex flex-col items-center text-center w-full">
                    <div className="w-12 h-12 rounded-2xl bg-[#030C1B] text-amber-400 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform border border-slate-800 mx-auto">
                      <IconComp size={22} />
                    </div>

                    <div className="space-y-1 text-center w-full">
                      <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block text-center">
                        {member.portfolio}
                      </span>
                      <h4 className="font-serif font-bold text-lg text-[#030C1B] leading-snug text-center">
                        {member.role}
                      </h4>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed pt-1 border-t border-slate-200 text-center">
                      {member.focus}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] font-bold text-emerald-700 mx-auto">
                    <ShieldCheck size={14} />
                    <span>{lang === 'hi' ? 'सक्रिय कार्यकारिणी सदस्य' : 'Active Council Portfolio'}</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. Specialized Governance Sub-Committees */}
      <section className="py-16 sm:py-20 bg-slate-100/70 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
              <Building2 size={14} className="text-emerald-700" /> Institutional Oversight Cells
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#030C1B] tracking-tight text-center">
              {activeContent.subCommitteesTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center">
              {activeContent.subCommitteesSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 justify-center items-stretch">
            {subCommittees.map((sub, idx) => (
              <div
                key={idx}
                className="bg-white p-7 sm:p-8 rounded-3xl border border-slate-200 shadow-md hover:shadow-xl hover:border-emerald-500/50 transition-all space-y-5 flex flex-col items-center justify-between text-center"
              >
                <div className="space-y-3 flex flex-col items-center text-center w-full">
                  <div className="flex flex-col items-center justify-center gap-2 text-center w-full">
                    <h3 className="font-serif font-bold text-xl text-[#030C1B] text-center">
                      {sub.title}
                    </h3>
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-500/10 text-amber-800 border border-amber-500/20 text-center">
                      {sub.scope}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 text-center">
                    {sub.mandate}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center gap-2 w-full">
                  {sub.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold border border-slate-200 flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 size={12} className="text-emerald-600" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Core Governance Principles */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 text-slate-900 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
              <Scale size={14} className="text-amber-700" /> Code of Ethics &amp; Standards
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#030C1B] tracking-tight text-center">
              {activeContent.principlesTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center">
              {activeContent.principlesSubtitle}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center items-stretch">
            {governancePrinciples.map((principle, idx) => {
              const IconComp = principle.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-xs hover:border-amber-400/50 hover:shadow-md transition-all space-y-3 flex flex-col items-center justify-between text-center"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#030C1B] text-amber-400 flex items-center justify-center shadow-xs mx-auto">
                    <IconComp size={20} />
                  </div>
                  <h4 className="font-serif font-bold text-base text-[#030C1B] text-center">
                    {principle.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed text-center">
                    {principle.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 7. Call To Action (Contact / Vision) */}
      <section className="bg-gradient-to-br from-[#07132B] via-[#030C1B] to-[#0A1633] text-white py-16 px-4 border-t border-white/10 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-400/30">
            <Mail size={14} /> <span>{lang === 'hi' ? 'सोसाइटी सचिवालय संपर्क' : 'Society Secretariat Desk'}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-white tracking-tight">
            {activeContent.ctaTitle}
          </h2>

          <p className="text-slate-300 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed">
            {activeContent.ctaSubtitle}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2"
            >
              <Phone size={15} />
              <span>{lang === 'hi' ? 'संपर्क करें (Contact Office)' : 'Contact Secretariat'}</span>
            </Link>

            <Link
              to="/vision-mission"
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all flex items-center gap-2"
            >
              <Eye size={15} className="text-amber-400" />
              <span>{lang === 'hi' ? 'उद्देश्य एवं विज़न देखें' : 'View Vision & Mission'}</span>
            </Link>

            <Link
              to="/leadership-messages"
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all flex items-center gap-2"
            >
              <Award size={15} className="text-amber-400" />
              <span>{lang === 'hi' ? 'अध्यक्ष व सचिव का संदेश' : 'Leadership Messages'}</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

