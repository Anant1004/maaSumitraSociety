import React, { useState } from 'react';
import { 
  Award, ShieldCheck, BookOpen, Users, Compass, 
  CheckCircle2, Quote, ChevronDown, ChevronUp 
} from 'lucide-react';

// Inlined principal data
const collegeData = {
  principal: {
  "name": "Prof. (Dr.) Harish Chandra Tripathi",
  "designation": "Principal, Maa Sumitra Degree College",
  "qualification": "M.Sc., Ph.D., Post-Doc (CSIR Fellow)",
  "experience": "26+ Years in Higher Education & Academic Governance",
  "image": "/assets/teacher-t1.jpeg",
  "welcomeText": "Welcome to Maa Sumitra Degree College. Our goal is to provide a transformative educational experience that combines rigorous academic learning, state-of-the-art laboratory practice, and vibrant co-curricular growth. We nurture our students to become confident professionals, ethical thinkers, and dynamic global citizens."
}
};

export default function DegreeAbout() {
  const [lang, setLang] = useState('en');
  const [isExpanded, setIsExpanded] = useState(false);

  const paragraphsEnglish = [
    "Welcome to Maa Sumitra Thakur Degree College, Dugda. Under the visionary stewardship of Manju Aryan Educational & Welfare Society, our institution stands as a premier seat of higher learning affiliated to Binod Bihari Mahto Koyalanchal University (BBMKU) and recognized under UGC Section 2(f) & 12(B).",
    "We offer comprehensive undergraduate degree programs across Humanities (B.A.), Pure Sciences (B.Sc.), Commerce & Taxation (B.Com.), and Professional Teacher Training (B.Ed.). With high-speed digital computing labs, advanced Physics and Chemistry laboratories, and a central library housing over 25,000 volumes, we prepare students for university academic excellence as well as competitive examinations like UPSC, JPSC, SSC, and Banking.",
    "Our continuous mentorship cells, active placement training, and zero-tolerance ragging-free campus ensure that every student flourishes into a self-reliant professional and conscientious citizen. I welcome you to embark on this transformative academic journey with us."
  ];

  const paragraphsHindi = [
    "माँ सुमित्रा ठाकुर डिग्री कॉलेज, दुगदा में आप सभी का हार्दिक अभिनंदन है। मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी के मार्गदर्शन में यह महाविद्यालय बिनोद बिहारी महतो कोयलांचल विश्वविद्यालय (BBMKU) से संबद्ध एवं यूजीसी 2(f) और 12(B) द्वारा मान्यता प्राप्त उच्च शिक्षा का एक उत्कृष्ट केंद्र है।",
    "यहाँ कला (B.A.), विज्ञान (B.Sc.), वाणिज्य (B.Com.) और शिक्षक प्रशिक्षण (B.Ed.) के स्नातक पाठ्यक्रमों में गुणवत्तापूर्ण शिक्षा दी जाती है। आधुनिक भौतिकी, रसायन, प्राणीशास्त्र और कंप्यूटर प्रयोगशालाओं के साथ 25,000+ पुस्तकों का केंद्रीय पुस्तकालय विद्यार्थियों के अनुसंधान व अध्ययन को सशक्त बनाता है।",
    "विश्वविद्यालय परीक्षाओं में उत्कृष्ट परिणामों के साथ-साथ यहाँ विद्यार्थियों को प्रतियोगी परीक्षाओं (UPSC, JPSC, Banking, SSC) एवं रोजगारोन्मुखी कौशलों की विशेष तैयारी कराई जाती है। मैं सभी नवप्रवेशी छात्र-छात्राओं को इस विद्या मंदिर से जुड़कर अपना भविष्य संवारने के लिए आमंत्रित करता हूँ।"
  ];

  const currentParagraphs = lang === 'hi' ? paragraphsHindi : paragraphsEnglish;
  const displayedParagraphs = isExpanded ? currentParagraphs : currentParagraphs.slice(0, 2);

  return (
    <section id="principal" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header with Bilingual Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
              <Compass size={14} className="text-[#161F4C]" />
              <span>{lang === 'hi' ? 'प्राचार्य का संदेश' : "Principal's Welcome Address"}</span>
            </div>
            <h2 className="font-serif font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
              {lang === 'hi' 
                ? 'अकादमिक उत्कृष्टता, चरित्र निर्माण एवं सर्वांगीण विकास' 
                : 'Nurturing Academic Rigor, Character & Research Excellence'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-sans">
              {lang === 'hi' 
                ? 'माँ सुमित्रा ठाकुर डिग्री कॉलेज (BBMKU संबद्ध) के प्राचार्य का संदेश' 
                : 'Leadership message from the Principal of Maa Sumitra Thakur Degree College'}
            </p>
          </div>

          {/* Language Switcher Toggle */}
          <div className="flex items-center bg-slate-200/80 p-1.5 rounded-2xl shrink-0 self-start md:self-auto border border-slate-300">
            <button
              onClick={() => setLang('hi')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
                lang === 'hi'
                  ? 'bg-[#161F4C] text-amber-400 shadow-md'
                  : 'text-slate-700 hover:text-slate-900 font-semibold'
              }`}
            >
              <span>हिंदी संदेश</span>
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#161F4C] text-amber-400 shadow-md'
                  : 'text-slate-700 hover:text-slate-900 font-semibold'
              }`}
            >
              <span>English Message</span>
            </button>
          </div>
        </div>

        {/* Principal Welcome Section (Rich Layout) */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Principal Image & Executive Card */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="p-6 md:p-7 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white shadow-xl border border-white/10 relative overflow-hidden flex flex-col justify-between h-full space-y-5">
              
              <div className="space-y-4">
                <div className="relative mx-auto w-full h-64 sm:h-80 rounded-2xl overflow-hidden border-4 border-[#F59E0B] shadow-xl group shrink-0 bg-slate-800">
                  <img
                    src={collegeData.principal.image}
                    alt={collegeData.principal.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-60" />
                </div>

                <div className="text-center space-y-1.5">
                  <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F59E0B] text-slate-950 uppercase tracking-wider shadow">
                    {lang === 'hi' ? 'प्राचार्य एवं अकादमिक प्रमुख' : 'Principal & Academic Head'}
                  </span>
                  <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-white">
                    {lang === 'hi' ? 'प्रो. (डॉ.) हरीश चंद्र त्रिपाठी' : collegeData.principal.name}
                  </h3>
                  <p className="text-[11px] text-amber-400 font-semibold uppercase tracking-wider">
                    {collegeData.principal.qualification}
                  </p>
                  <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                    {collegeData.principal.experience}
                  </p>
                </div>
              </div>

              {/* Motto Badge */}
              <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 text-center space-y-1">
                <span className="text-[9px] text-amber-400 uppercase font-bold tracking-widest block">Academic Motto</span>
                <p className="text-xs text-white font-serif font-bold italic leading-relaxed">
                  {lang === 'hi'
                    ? '"उत्कृष्ट अकादमिक शिक्षा, अनुसंधान और नैतिक चरित्र का निर्माण ही हमारा ध्येय है।"'
                    : '"Nurturing academic rigor, scientific innovation, and ethical leadership for nation-building."'}
                </p>
              </div>

            </div>
          </div>

          {/* Principal Message Content Body */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="p-6 sm:p-8 md:p-9 flex-1 flex flex-col justify-between space-y-5 bg-slate-50/80 rounded-3xl border border-slate-200/80 shadow-sm">
              <div className="space-y-4">
                
                {/* Salutation Header */}
                <div className="flex items-start space-x-3 border-b border-slate-200/80 pb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-[#D97706] flex items-center justify-center text-lg shrink-0">
                    <Quote className="rotate-180" size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-slate-900">
                      {lang === 'hi' 
                        ? 'प्रिय छात्र-छात्राओं, सम्मानित अभिभावकों एवं प्राध्यापक बंधुओं,' 
                        : 'Respected Students, Guardians, and Esteemed Faculty,'}
                    </h4>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {lang === 'hi'
                        ? 'प्राचार्य कक्ष से हार्दिक शुभकामनाएं | BBMKU परिसर दुगदा'
                        : "Greetings from the Principal's Desk | BBMKU Campus Dugda"}
                    </span>
                  </div>
                </div>

                {/* Paragraphs */}
                <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-normal">
                  {displayedParagraphs.map((para, idx) => (
                    <p key={idx} className="leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                {/* Expand / Collapse Button */}
                <div className="pt-2">
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#161F4C] hover:text-[#B91C1C] transition-colors cursor-pointer"
                  >
                    <span>{isExpanded ? (lang === 'hi' ? 'संक्षिप्त करें' : 'Show Less') : (lang === 'hi' ? 'पूरा संदेश पढ़ें' : 'Expand Full Address')}</span>
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>

                {/* Academic Highlights */}
                <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-slate-200/80">
                  <div className="flex items-start gap-2 text-xs text-slate-800">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>Affiliated to Binod Bihari Mahto Koyalanchal University (BBMKU)</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-800">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>UGC Recognised Institution under 2(f) &amp; 12(B)</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-800">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>Continuous Mentorship &amp; Placement Support</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-800">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>Modern Science &amp; Digital Computer Labs</span>
                  </div>
                </div>
              </div>

              {/* Signature Valediction Block */}
              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
                <div>
                  <p className="text-xs text-slate-500 italic">
                    {lang === 'hi' ? 'सस्नेह आशीर्वाद एवं उज्ज्वल भविष्य की मंगलकामनाओं सहित,' : 'With warm regards & blessings for your academic success,'}
                  </p>
                  <p className="font-serif font-bold text-base text-slate-900 mt-0.5">
                    {lang === 'hi' ? 'प्रो. (डॉ.) हरीश चंद्र त्रिपाठी' : collegeData.principal.name}
                  </p>
                  <p className="text-xs text-amber-700 font-semibold">
                    {lang === 'hi' ? 'प्राचार्य, माँ सुमित्रा ठाकुर डिग्री कॉलेज' : 'Principal, Maa Sumitra Thakur Degree College'}
                  </p>
                </div>

                <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 shadow-sm">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  <span>Verified BBMKU Principal Office</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* College Core Pillars */}
        <div className="grid md:grid-cols-4 gap-6 pt-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#161F4C] flex items-center justify-center font-bold">
              <BookOpen size={24} />
            </div>
            <h4 className="font-serif font-bold text-base text-slate-900">Academic Rigor</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Regular university lectures, tutorial discussions, periodic internal assessments, and comprehensive syllabus coverage.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Award size={24} />
            </div>
            <h4 className="font-serif font-bold text-base text-slate-900">Merit &amp; Scholarships</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Generous merit awards for university toppers and government fee assistance for reserved &amp; economically weaker students.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <ShieldCheck size={24} />
            </div>
            <h4 className="font-serif font-bold text-base text-slate-900">Safe &amp; Ragging-Free</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Strict discipline guidelines, active anti-ragging squad, 24/7 CCTV vigilance, and dedicated women grievance cell.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <Users size={24} />
            </div>
            <h4 className="font-serif font-bold text-base text-slate-900">Holistic Personality</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Active National Service Scheme (NSS), youth festivals, sports tournaments, debating clubs, and cultural celebrations.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
