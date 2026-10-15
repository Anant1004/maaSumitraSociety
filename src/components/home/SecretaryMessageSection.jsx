import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaQuoteLeft, FaCheckCircle, FaChevronDown, FaChevronUp, 
  FaGraduationCap, FaAward, FaBookOpen, FaUserTie, FaBuilding
} from 'react-icons/fa';
import { FaArrowTrendUp } from 'react-icons/fa6';
import { societyData } from '../../data/societyData';
import { collegeData } from '../../data/collegeData';
import { interCollegeData } from '../../data/interCollegeData';
import { pathshalaData } from '../../data/pathshalaData';
import { fadeUp, slideLeft, slideRight } from '../../animations/variants';

export default function SecretaryMessageSection({ defaultInstitution = 'society' }) {
  const navigate = useNavigate();
  const [activeInst, setActiveInst] = useState(defaultInstitution);
  const [lang, setLang] = useState('en'); // 'en' for English, 'hi' for Hindi
  const [isExpanded, setIsExpanded] = useState(false);

  const institutionMessages = {
    society: {
      id: 'society',
      institutionName: 'Manju Aryan Educational & Welfare Society',
      institutionNameHindi: 'मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी',
      tabLabel: 'Society Secretary',
      tabSub: 'महासचिव संदेश',
      icon: FaUserTie,
      iconColor: 'text-amber-500',
      badge: 'MAEWS • Reg. No. 13 (2007-08)',
      badgeColor: 'bg-amber-500 text-navy-950',
      titleEnglish: "Secretary's Message",
      titleHindi: "सचिव का संदेश",
      subtitleEnglish: "Vision and message from the General Secretary of Manju Aryan Educational & Welfare Society",
      subtitleHindi: "मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी के सचिव का विचार एवं संदेश",
      author: societyData.secretaryMessage.author,
      authorHindi: societyData.secretaryMessage.authorHindi,
      designation: 'General Secretary',
      designationHindi: 'महासचिव',
      organization: societyData.secretaryMessage.organization,
      roleDesc: 'Social Reformer & Managing Trustee • समाज सुधारक एवं प्रबंध न्यासी',
      image: societyData.secretaryMessage.image || '/secertary.jpeg',
      mottoEnglish: societyData.secretaryMessage.mottoEnglish,
      mottoHindi: societyData.secretaryMessage.mottoHindi,
      salutation: societyData.secretaryMessage.salutation,
      salutationHindi: societyData.secretaryMessage.salutationHindi,
      greetings: societyData.secretaryMessage.greetings,
      greetingsHindi: societyData.secretaryMessage.greetingsHindi,
      paragraphsEnglish: societyData.secretaryMessage.paragraphsEnglish,
      paragraphsHindi: societyData.secretaryMessage.paragraphsHindi,
      valedictionEnglish: societyData.secretaryMessage.valedictionEnglish,
      valedictionHindi: societyData.secretaryMessage.valedictionHindi,
      targetPage: '/leadership-messages#secretary-message',
      targetPageLabel: 'Read Full Society Leadership Page',
      portalUrl: '/about-society',
      portalLabel: 'Visit Society Main Portal →'
    },
    degree: {
      id: 'degree',
      institutionName: 'Maa Sumitra Thakur Degree College',
      institutionNameHindi: 'माँ सुमित्रा ठाकुर डिग्री कॉलेज',
      tabLabel: 'Degree College',
      tabSub: 'Maa Sumitra Thakur Degree College',
      icon: FaAward,
      iconColor: 'text-[#F59E0B]',
      badge: 'BBMKU Code: MSDC-104 • NAAC Accredited',
      badgeColor: 'bg-amber-500 text-slate-950',
      titleEnglish: "Principal's Welcome Address — Degree College",
      titleHindi: "प्राचार्य संदेश — माँ सुमित्रा ठाकुर डिग्री कॉलेज",
      subtitleEnglish: "Academic guidance and vision from the Principal of Maa Sumitra Thakur Degree College (BBMKU Affiliated)",
      subtitleHindi: "माँ सुमित्रा ठाकुर डिग्री कॉलेज (BBMKU संबद्ध) के प्राचार्य का प्रेरणादायी संदेश",
      author: collegeData.principal.name,
      authorHindi: "प्रो. (डॉ.) हरीश चंद्र त्रिपाठी",
      designation: "Principal & Academic Head",
      designationHindi: "प्राचार्य एवं अकादमिक प्रमुख",
      organization: "Maa Sumitra Thakur Degree College",
      roleDesc: `${collegeData.principal.qualification} • ${collegeData.principal.experience}`,
      image: collegeData.principal.image,
      mottoEnglish: "Nurturing academic rigor, scientific innovation, and ethical leadership for nation-building.",
      mottoHindi: "उत्कृष्ट अकादमिक शिक्षा, वैज्ञानिक सोच और नैतिक नेतृत्व का निर्माण ही हमारा ध्येय है।",
      salutation: "Respected Students, Guardians, and Esteemed Faculty,",
      salutationHindi: "प्रिय छात्र-छात्राओं, सम्मानित अभिभावकों एवं प्राध्यापक बंधुओं,",
      greetings: "Greetings from the Principal's Desk | BBMKU Campus Dugda",
      greetingsHindi: "प्राचार्य कक्ष से हार्दिक शुभकामनाएं | BBMKU परिसर दुगदा",
      paragraphsEnglish: [
        "Welcome to Maa Sumitra Thakur Degree College, Dugda. Under the visionary stewardship of Manju Aryan Educational & Welfare Society, our institution stands as a premier seat of higher learning affiliated to Binod Bihari Mahto Koyalanchal University (BBMKU) and recognized under UGC Section 2(f) & 12(B).",
        "We offer comprehensive undergraduate degree programs across Humanities (B.A.), Pure Sciences (B.Sc.), Commerce & Taxation (B.Com.), and Professional Teacher Training (B.Ed.). With high-speed digital computing labs, advanced Physics and Chemistry laboratories, and a central library housing over 25,000 volumes, we prepare students for university academic excellence as well as competitive examinations like UPSC, JPSC, SSC, and Banking.",
        "Our continuous mentorship cells, active placement training, and zero-tolerance ragging-free campus ensure that every student flourishes into a self-reliant professional and conscientious citizen. I welcome you to embark on this transformative academic journey with us."
      ],
      paragraphsHindi: [
        "माँ सुमित्रा ठाकुर डिग्री कॉलेज, दुगदा में आप सभी का हार्दिक अभिनंदन है। मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी के मार्गदर्शन में यह महाविद्यालय बिनोद बिहारी महतो कोयलांचल विश्वविद्यालय (BBMKU) से संबद्ध एवं यूजीसी 2(f) और 12(B) द्वारा मान्यता प्राप्त उच्च शिक्षा का एक उत्कृष्ट केंद्र है।",
        "यहाँ कला (B.A.), विज्ञान (B.Sc.), वाणिज्य (B.Com.) और शिक्षक प्रशिक्षण (B.Ed.) के स्नातक पाठ्यक्रमों में गुणवत्तापूर्ण शिक्षा दी जाती है। आधुनिक भौतिकी, रसायन, प्राणीशास्त्र और कंप्यूटर प्रयोगशालाओं के साथ 25,000+ पुस्तकों का केंद्रीय पुस्तकालय विद्यार्थियों के अनुसंधान व अध्ययन को सशक्त बनाता है।",
        "विश्वविद्यालय परीक्षाओं में उत्कृष्ट परिणामों के साथ-साथ यहाँ विद्यार्थियों को प्रतियोगी परीक्षाओं (UPSC, JPSC, Banking, SSC) एवं रोजगारोन्मुखी कौशलों की विशेष तैयारी कराई जाती है। मैं सभी नवप्रवेशी छात्र-छात्राओं को इस विद्या मंदिर से जुड़कर अपना भविष्य संवारने के लिए आमंत्रित करता हूँ।"
      ],
      valedictionEnglish: "With warm regards & blessings for your academic success,",
      valedictionHindi: "सस्नेह आशीर्वाद एवं उज्ज्वल भविष्य की मंगलकामनाओं सहित,",
      targetPage: '/degree-college#principal',
      targetPageLabel: 'Explore Degree College Campus',
      portalUrl: '/degree-college',
      portalLabel: 'Visit Degree College Portal →'
    },
    inter: {
      id: 'inter',
      institutionName: 'Chhotanagpur Inter College',
      institutionNameHindi: 'छोटानागपुर इंटर कॉलेज',
      tabLabel: 'Chhotanagpur Inter College',
      tabSub: 'JAC Code: CNIC-BK • Intermediate',
      icon: FaGraduationCap,
      iconColor: 'text-blue-500',
      badge: 'JAC Code: CNIC-BK • Intermediate (+2)',
      badgeColor: 'bg-blue-600 text-white',
      titleEnglish: "Principal's Message — Chhotanagpur Inter College",
      titleHindi: "प्राचार्य संदेश — छोटानागपुर इंटर कॉलेज",
      subtitleEnglish: "Academic guidance and board exam roadmap from the Principal of Chhotanagpur Inter College (+2 JAC)",
      subtitleHindi: "छोटानागपुर इंटर कॉलेज (JAC मान्यता प्राप्त) के प्राचार्य का संदेश एवं मार्गदर्शन",
      author: interCollegeData.principal.name,
      authorHindi: "डॉ. बी. के. शर्मा",
      designation: "Principal-in-Charge",
      designationHindi: "प्रभारी प्राचार्य",
      organization: "Chhotanagpur Inter College, Dugda",
      roleDesc: `${interCollegeData.principal.qualification} • ${interCollegeData.principal.experience}`,
      image: interCollegeData.principal.image,
      mottoEnglish: "Transforming intermediate education into a launchpad for premier university and competitive exam success.",
      mottoHindi: "इंटरमीडिएट (+2) शिक्षा को उच्च प्रतियोगी सफलताओं का मजबूत आधार बनाना।",
      salutation: "Dear Intermediate Students and Caring Parents,",
      salutationHindi: "प्रिय इंटरमीडिएट छात्र-छात्राओं एवं आदरणीय अभिभावकों,",
      greetings: "Warm Welcome from the Principal | JAC Examination Centre",
      greetingsHindi: "प्राचार्य की ओर से स्नेहिल शुभकामनाएं | जैक परीक्षा केंद्र",
      paragraphsEnglish: [
        "At Chhotanagpur Inter College, Dugda, we bridge the most decisive academic transition of a student's life — Class 11 and 12 (+2 Intermediate). Recognized by Jharkhand Academic Council (JAC), Ranchi, our institution has been providing disciplined, concept-driven schooling since 2008.",
        "Whether you choose Science (I.Sc. with Physics, Chem, Maths/Bio), Commerce (I.Com. with Accountancy, Business Studies), or Humanities (I.A.), our seasoned post-graduate faculty conducts regular lectures, compulsory practical laboratory sessions, and chapter-wise model test series.",
        "With a stellar 97%+ board pass rate, numerous state-rank holders, and specialized coaching for JEE, NEET, and CUET foundation, we ensure that every student transitions seamlessly into top degree universities and professional careers."
      ],
      paragraphsHindi: [
        "छोटानागपुर इंटर कॉलेज, दुगदा में आप सभी का हार्दिक स्वागत है। विद्यालय से उच्च शिक्षा की ओर संक्रमण काल यानी 11वीं और 12वीं (+2 इंटरमीडिएट) किसी भी छात्र के जीवन का सबसे महत्वपूर्ण मोड़ होता है। झारखंड एकेडमिक काउंसिल (JAC) रांची से मान्यता प्राप्त यह संस्थान 2008 से अनुशासित व संस्कारवान शिक्षा दे रहा है।",
        "विज्ञान (I.Sc.), वाणिज्य (I.Com.) और कला (I.A.) तीनों संकायों में नियमित कक्षाएं, सुसज्जित प्रयोगशाला अभ्यास और अध्यायवार टेस्ट सीरीज आयोजित की जाती हैं। इसके साथ ही JEE, NEET, CUET एवं NDA की आधारभूत तैयारी भी कराई जाती है।",
        "हमारे 97%+ बोर्ड परीक्षा परिणाम और जिला व राज्य स्तर पर टॉप करने वाले मेधावी छात्र हमारे समर्पित अध्यापन का प्रमाण हैं। हम हर छात्र को उसकी पूरी क्षमता से खिलने का अवसर प्रदान करते हैं।"
      ],
      valedictionEnglish: "Wishing you highest honors in JAC Board examinations,",
      valedictionHindi: "बोर्ड परीक्षा में उत्कृष्ट सफलता की शुभकामनाओं सहित,",
      targetPage: '/inter-college#principal',
      targetPageLabel: 'Explore Inter College Streams',
      portalUrl: '/inter-college',
      portalLabel: 'Visit Inter College Portal →'
    },
    pathshala: {
      id: 'pathshala',
      institutionName: 'Maa Sumitra Ki Pathshala',
      institutionNameHindi: 'माँ सुमित्रा की पाठशाला',
      tabLabel: 'Maa Sumitra Ki Pathshala',
      tabSub: 'Code: MSKP • Primary School',
      icon: FaBookOpen,
      iconColor: 'text-emerald-500',
      badge: 'Code: MSKP • 100% Free Child Literacy',
      badgeColor: 'bg-emerald-600 text-white',
      titleEnglish: "Mission Coordinator's Message — Maa Sumitra Ki Pathshala",
      titleHindi: "समन्वयक संदेश — माँ सुमित्रा की पाठशाला",
      subtitleEnglish: "Child literacy vision and grassroots community drive from the Head Coordinator of Maa Sumitra Ki Pathshala",
      subtitleHindi: "माँ सुमित्रा की पाठशाला की मुख्य समन्वयक का सामाजिक संदेश एवं बाल साक्षरता संकल्प",
      author: pathshalaData.headCoordinator.name,
      authorHindi: "श्रीमती प्रतिभा सिंह",
      designation: "Director & Head Coordinator",
      designationHindi: "निदेशक एवं मुख्य समन्वयक",
      organization: "Maa Sumitra Ki Pathshala",
      roleDesc: `${pathshalaData.headCoordinator.qualification} • ${pathshalaData.headCoordinator.experience}`,
      image: pathshalaData.headCoordinator.image,
      mottoEnglish: "No child left behind: Foundational literacy and digital empowerment from the roots of society.",
      mottoHindi: "कोई भी बच्चा शिक्षा से वंचित न रहे: बुनियादी साक्षरता और डिजिटल ज्ञान हर बच्चे का अधिकार है।",
      salutation: "Dear Volunteers, Benefactors, and Community Families,",
      salutationHindi: "स्नेही स्वयंसेवकों, समाजसेवियों एवं सम्मानित अभिभावकों,",
      greetings: "Warm Blessings from the Pathshala Mission Desk",
      greetingsHindi: "पाठशाला बाल साक्षरता अभियान से सप्रेम प्रणाम",
      paragraphsEnglish: [
        "Maa Sumitra Ki Pathshala is the compassionate heartbeat of Manju Aryan Educational & Welfare Society. Our sole objective is ensuring that economic poverty never becomes an obstacle to a child's foundational right to education.",
        "Operating smart digital classrooms, audio-visual phonics learning, and foundational numeracy workshops, we provide 100% free textbooks, stationery, uniform kits, and nutritional mid-day refreshments to over 450 rural and underprivileged children in Bokaro.",
        "Beyond academic alphabets, we impart life values, hygiene practices, and joyful creative arts. When a first-generation child learns to read and operate a tablet computer with confidence, an entire family steps into the light of progress."
      ],
      paragraphsHindi: [
        "माँ सुमित्रा की पाठशाला मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी का एक अत्यंत पावन और सेवाभावी प्रकल्प है। हमारा एक ही संकल्प है — कोई भी बच्चा गरीबी अथवा अभाव के कारण बुनियादी शिक्षा से वंचित न रहे।",
        "स्मार्ट डिजिटल कक्षाओं, दृश्य-श्रव्य बाल शिक्षण, 100% निःशुल्क पाठ्यपुस्तकों, स्कूल बैग, यूनिफॉर्म और पौष्टिक मध्याह्न आहार के माध्यम से हम बोकारो के 450+ वंचित बच्चों को प्राथमिक शिक्षा की मुख्यधारा से जोड़ रहे हैं।",
        "अक्षरों के ज्ञान के साथ-साथ हम बच्चों में नैतिक संस्कार, स्वच्छता और आत्मविश्वास भरते हैं। जब एक श्रमिक परिवार का बच्चा डिजिटल टैबलेट चलाकर अपनी पढ़ाई करता है, तो पूरे समाज का सिर गर्व से ऊँचा होता है।"
      ],
      valedictionEnglish: "With boundless love and commitment to child welfare,",
      valedictionHindi: "बाल कल्याण एवं सेवा भावना के साथ,",
      targetPage: '/pathshala#mission',
      targetPageLabel: 'Explore Pathshala Welfare Modules',
      portalUrl: '/pathshala',
      portalLabel: 'Visit Pathshala Portal →'
    }
  };

  const activeData = institutionMessages[activeInst] || institutionMessages.society;
  const currentParagraphs = lang === 'hi' ? activeData.paragraphsHindi : activeData.paragraphsEnglish;
  const displayedParagraphs = isExpanded ? currentParagraphs : currentParagraphs.slice(0, 2);

  return (
    <section id="secretary-message-section" className="py-10 md:py-14 bg-white text-[#111827] relative overflow-hidden">
      {/* Ambient Radial Spotlights */}
      <div className="absolute top-0 right-0 w-[600px] bg-[#1E40AF]/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] bg-[#F59E0B]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-full mx-auto px-6 sm:px-10 lg:px-16 relative z-10 space-y-6">

        {/* 1. Institution Selector Tabs (All Institutions + Society Secretary) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Select Institutional Address / संस्थान चुनें:
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 bg-slate-100 p-2 rounded-2xl border border-slate-200">
            {Object.values(institutionMessages).map((inst) => {
              const IconComp = inst.icon;
              const isActive = activeInst === inst.id;
              return (
                <button
                  key={inst.id}
                  onClick={() => {
                    setActiveInst(inst.id);
                    setIsExpanded(false);
                  }}
                  className={`p-3 rounded-xl transition-all flex items-center gap-2.5 sm:gap-3 text-left cursor-pointer border ${
                    isActive
                      ? 'bg-[#161F4C] text-white border-[#161F4C] shadow-lg shadow-[#161F4C]/20 scale-[1.02]'
                      : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-slate-100 ' + inst.iconColor
                  }`}>
                    <IconComp size={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className={`font-serif font-bold text-xs truncate ${isActive ? 'text-white' : 'text-slate-900'}`}>
                      {inst.tabLabel}
                    </div>
                    <div className={`text-[10px] truncate ${isActive ? 'text-amber-300' : 'text-slate-500'}`}>
                      {inst.tabSub}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Section Header with Bilingual Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-4 pt-2">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
              <span>{lang === 'hi' ? activeData.institutionNameHindi : activeData.institutionName}</span>
            </div>
            <motion.h2
              key={`title-${activeInst}-${lang}`}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-serif font-extrabold text-2xl sm:text-3xl lg:text-4xl text-navy-950 tracking-tight"
            >
              {lang === 'hi' ? activeData.titleHindi : activeData.titleEnglish}
            </motion.h2>
            <p className="text-xs sm:text-sm text-slate-600 font-sans">
              {lang === 'hi' ? activeData.subtitleHindi : activeData.subtitleEnglish}
            </p>
          </div>

          {/* Language Switcher Toggle */}
          <div className="flex items-center bg-slate-200/80 p-1.5 rounded-2xl shrink-0 self-start md:self-auto border border-slate-300">
            <button
              onClick={() => setLang('hi')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
                lang === 'hi'
                  ? 'bg-navy-950 text-gold-400 shadow-md'
                  : 'text-slate-700 hover:text-navy-950 font-semibold'
              }`}
            >
              <span>हिंदी संदेश</span>
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
                lang === 'en'
                  ? 'bg-navy-950 text-gold-400 shadow-md'
                  : 'text-slate-700 hover:text-navy-950 font-semibold'
              }`}
            >
              <span>English Message</span>
            </button>
          </div>
        </div>

        {/* 3. Grid Content Layout (Animated on Switch) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${activeInst}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
          >

            {/* Left Column: Leader Profile Card */}
            <div className="lg:col-span-4 flex flex-col">
              <div className="p-6 md:p-7 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white shadow-xl border border-white/10 relative overflow-hidden flex flex-col justify-between h-full space-y-5">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#F59E0B]/15 rounded-full blur-2xl pointer-events-none" />

                <div className="space-y-4">
                  {/* Image / Avatar Container */}
                  <div className="relative mx-auto w-full h-64 sm:h-80 rounded-2xl overflow-hidden border-4 border-[#F59E0B] shadow-xl group shrink-0 bg-slate-800">
                    <img
                      src={activeData.image}
                      alt={activeData.author}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-60" />
                  </div>

                  <div className="text-center space-y-1.5">
                    <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow ${activeData.badgeColor}`}>
                      {lang === 'hi' ? activeData.designationHindi : activeData.designation}
                    </span>
                    <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-white">
                      {lang === 'hi' ? activeData.authorHindi : activeData.author}
                    </h3>
                    <p className="text-[11px] text-gold-400 font-semibold uppercase tracking-wider">
                      {activeData.organization}
                    </p>
                    <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                      {activeData.roleDesc}
                    </p>
                  </div>
                </div>

                {/* Motto Badge at bottom of profile */}
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 text-center space-y-1">
                  <span className="text-[9px] text-gold-400 uppercase font-bold tracking-widest block">Institutional Philosophy</span>
                  <p className="text-xs text-white font-serif font-bold italic leading-relaxed">
                    "{lang === 'hi' ? activeData.mottoHindi : activeData.mottoEnglish}"
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Full Message Body */}
            <div className="lg:col-span-8 flex flex-col">
              <div className="p-6 sm:p-8 md:p-9 flex-1 flex flex-col justify-between space-y-4 bg-slate-50/70 rounded-3xl border border-slate-200/80 shadow-sm">
                <div className="space-y-4">
                  
                  {/* Salutation & Quote Header */}
                  <div className="flex items-start space-x-3 border-b border-slate-200/80 pb-3">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-[#D97706] flex items-center justify-center text-lg shrink-0">
                      <FaQuoteLeft />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-base text-navy-950">
                        {lang === 'hi' ? activeData.salutationHindi : activeData.salutation}
                      </h4>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {lang === 'hi' ? activeData.greetingsHindi : activeData.greetings}
                      </span>
                    </div>
                  </div>

                  {/* Paragraphs List */}
                  <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-normal">
                    {displayedParagraphs.map((para, idx) => (
                      <p key={idx} className="leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Read More / Read Less Toggle & Page Link */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    {currentParagraphs.length > 2 && (
                      <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy-900 hover:text-gold-600 transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? (lang === 'hi' ? 'संक्षिप्त करें' : 'Show Less') : (lang === 'hi' ? 'पूरा संदेश पढ़ें' : 'Expand Message')}</span>
                        {isExpanded ? <FaChevronUp className="text-[10px]" /> : <FaChevronDown className="text-[10px]" />}
                      </button>
                    )}
                    <span className="text-slate-300 hidden sm:inline">•</span>
                    <button
                      onClick={() => navigate(activeData.targetPage)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-gold-600 hover:text-navy-950 transition-colors cursor-pointer"
                    >
                      <span>{lang === 'hi' ? `${activeData.authorHindi} का विस्तृत पृष्ठ` : activeData.targetPageLabel}</span>
                      <FaArrowTrendUp className="text-[10px]" />
                    </button>
                    <span className="text-slate-300 hidden sm:inline">•</span>
                    <button
                      onClick={() => navigate(activeData.portalUrl)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#161F4C] hover:text-[#B91C1C] transition-colors cursor-pointer"
                    >
                      <span>{activeData.portalLabel}</span>
                    </button>
                  </div>
                </div>

                {/* Signature Valediction Block */}
                <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                  <div>
                    <p className="text-xs text-slate-500 italic">
                      {lang === 'hi' ? activeData.valedictionHindi : activeData.valedictionEnglish}
                    </p>
                    <p className="font-serif font-bold text-base text-navy-950 mt-0.5">
                      {lang === 'hi' ? activeData.authorHindi : activeData.author}
                    </p>
                    <p className="text-xs text-gold-600 font-semibold">
                      {lang === 'hi' ? activeData.designationHindi : activeData.designation}, {activeData.organization}
                    </p>
                  </div>

                  <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 shadow-sm">
                    <FaCheckCircle className="text-emerald-600" />
                    <span>Verified Academic &amp; Leadership Message</span>
                  </div>
                </div>

              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
