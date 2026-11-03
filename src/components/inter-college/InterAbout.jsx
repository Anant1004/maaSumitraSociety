import React, { useState } from 'react';
import { 
  Award, Compass, CheckCircle2, BookOpen, Users, 
  Trophy, Quote, ChevronDown, ChevronUp 
} from 'lucide-react';

// Inlined principal data
const interCollegeData = {
  principal: {
  "name": "Dr. B. K. Sharma",
  "designation": "Principal-in-Charge, Chhotanagpur Inter College",
  "qualification": "M.Sc., M.Ed., Ph.D.",
  "experience": "22+ Years in Intermediate Education & Board Examination Moderation",
  "image": "/assets/teacher-t1.jpeg",
  "welcomeText": "At Chhotanagpur Inter College, we bridge the crucial transition between school and university. Our focused guidance in Arts, Science, and Commerce prepares students not just to top the JAC state board exams, but also to excel in JEE, NEET, CUET, and NDA competitive tests."
}
};

export default function InterAbout() {
  const [lang, setLang] = useState('en');
  const [isExpanded, setIsExpanded] = useState(false);

  const paragraphsEnglish = [
    "At Chhotanagpur Inter College, Dugda, we bridge the most decisive academic transition of a student's life — Class 11 and 12 (+2 Intermediate). Recognized by Jharkhand Academic Council (JAC), Ranchi, our institution has been providing disciplined, concept-driven schooling since 2008.",
    "Whether you choose Science (I.Sc. with Physics, Chemistry, Maths/Biology), Commerce (I.Com. with Accountancy, Business Studies), or Humanities (I.A.), our seasoned post-graduate faculty conducts regular lectures, compulsory practical laboratory sessions, and chapter-wise model test series.",
    "With a stellar 97%+ board pass rate, numerous state-rank holders, and specialized coaching for JEE, NEET, and CUET foundation, we ensure that every student transitions seamlessly into top degree universities and professional careers."
  ];

  const paragraphsHindi = [
    "छोटानागपुर इंटर कॉलेज, दुगदा में आप सभी का हार्दिक स्वागत है। विद्यालय से उच्च शिक्षा की ओर संक्रमण काल यानी 11वीं और 12वीं (+2 इंटरमीडिएट) किसी भी छात्र के जीवन का सबसे महत्वपूर्ण मोड़ होता है। झारखंड एकेडमिक काउंसिल (JAC) रांची से मान्यता प्राप्त यह संस्थान 2008 से अनुशासित व संस्कारवान शिक्षा दे रहा है।",
    "विज्ञान (I.Sc.), वाणिज्य (I.Com.) और कला (I.A.) तीनों संकायों में नियमित कक्षाएं, सुसज्जित प्रयोगशाला अभ्यास और अध्यायवार टेस्ट सीरीज आयोजित की जाती हैं। इसके साथ ही JEE, NEET, CUET एवं NDA की आधारभूत तैयारी भी कराई जाती है।",
    "हमारे 97%+ बोर्ड परीक्षा परिणाम और जिला व राज्य स्तर पर टॉप करने वाले मेधावी छात्र हमारे समर्पित अध्यापन का प्रमाण हैं। हम हर छात्र को उसकी पूरी क्षमता से खिलने का अवसर प्रदान करते हैं।"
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
                ? 'इंटरमीडिएट शिक्षा: स्वर्णिम भविष्य की ठोस आधारशिला' 
                : 'Transforming Intermediate Education into Life-Changing Success'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-sans">
              {lang === 'hi' 
                ? 'छोटानागपुर इंटर कॉलेज (JAC Code: CNIC-BK) के प्राचार्य का प्रेरणादायी संदेश' 
                : 'Academic guidance from the Principal of Chhotanagpur Inter College (+2 JAC)'}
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
                    src={interCollegeData.principal.image}
                    alt={interCollegeData.principal.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-60" />
                </div>

                <div className="text-center space-y-1.5">
                  <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold bg-[#1D4ED8] text-white uppercase tracking-wider shadow">
                    {lang === 'hi' ? 'प्रभारी प्राचार्य' : 'Principal-in-Charge'}
                  </span>
                  <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-white">
                    {lang === 'hi' ? 'डॉ. बी. के. शर्मा' : interCollegeData.principal.name}
                  </h3>
                  <p className="text-[11px] text-amber-400 font-semibold uppercase tracking-wider">
                    {interCollegeData.principal.qualification}
                  </p>
                  <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                    {interCollegeData.principal.experience}
                  </p>
                </div>
              </div>

              {/* Motto Badge */}
              <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 text-center space-y-1">
                <span className="text-[9px] text-amber-400 uppercase font-bold tracking-widest block">Core Motto</span>
                <p className="text-xs text-white font-serif font-bold italic leading-relaxed">
                  {lang === 'hi'
                    ? '"इंटरमीडिएट (+2) शिक्षा को उच्च प्रतियोगी सफलताओं का मजबूत आधार बनाना।"'
                    : '"Guiding the crucial bridge between school and higher career goals."'}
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
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-[#1D4ED8] flex items-center justify-center text-lg shrink-0">
                    <Quote className="rotate-180" size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-slate-900">
                      {lang === 'hi' 
                        ? 'प्रिय इंटरमीडिएट छात्र-छात्राओं एवं आदरणीय अभिभावकों,' 
                        : 'Dear Intermediate Students and Caring Parents,'}
                    </h4>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {lang === 'hi'
                        ? 'प्राचार्य की ओर से स्नेहिल शुभकामनाएं | जैक परीक्षा केंद्र'
                        : "Warm Welcome from the Principal | JAC Examination Centre"}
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
                    <span>Specialized JAC Board Syllabus &amp; Model Test Series</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-800">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>Competitive Foundation for JEE, NEET &amp; CUET</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-800">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>97%+ Consistent Board Examination Pass Record</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-800">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>Subsidized Fee Structure &amp; e-Kalyan State Scholarships</span>
                  </div>
                </div>
              </div>

              {/* Signature Valediction Block */}
              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
                <div>
                  <p className="text-xs text-slate-500 italic">
                    {lang === 'hi' ? 'बोर्ड परीक्षा में उत्कृष्ट सफलता की शुभकामनाओं सहित,' : 'Wishing you highest honors in JAC Board examinations,'}
                  </p>
                  <p className="font-serif font-bold text-base text-slate-900 mt-0.5">
                    {lang === 'hi' ? 'डॉ. बी. के. शर्मा' : interCollegeData.principal.name}
                  </p>
                  <p className="text-xs text-blue-700 font-semibold">
                    {lang === 'hi' ? 'प्रभारी प्राचार्य, छोटानागपुर इंटर कॉलेज' : 'Principal-in-Charge, Chhotanagpur Inter College'}
                  </p>
                </div>

                <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 shadow-sm">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  <span>Recognized by JAC Ranchi (Code: CNIC-BK)</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
