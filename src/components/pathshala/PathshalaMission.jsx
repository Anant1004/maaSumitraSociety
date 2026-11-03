import React, { useState } from 'react';
import { 
  Heart, Compass, CheckCircle2, ShieldCheck, 
  Sparkles, Quote, ChevronDown, ChevronUp 
} from 'lucide-react';

// Inlined head coordinator metadata
const pathshalaData = {
  headCoordinator: {
  "name": "Smt. Shanti Devi & Social Welfare Wing",
  "designation": "Program Director, Early Child Education & Literacy Drive",
  "experience": "15+ Years in Community Education & Child Development",
  "image": "/assets/about.jpeg",
  "welcomeText": "Every child, regardless of social or economic background, deserves access to clean classrooms, inspiring teachers, and modern digital learning tools. Maa Sumitra Ki Pathshala is our heart project to eradicate foundational learning poverty in rural Bokaro."
}
};

export default function PathshalaMission() {
  const [lang, setLang] = useState('en');
  const [isExpanded, setIsExpanded] = useState(false);

  const paragraphsEnglish = [
    "Maa Sumitra Ki Pathshala is the compassionate heartbeat of Manju Aryan Educational & Welfare Society. Our sole objective is ensuring that economic poverty never becomes an obstacle to a child's foundational right to education.",
    "Operating smart digital classrooms, audio-visual phonics learning, and foundational numeracy workshops, we provide 100% free textbooks, stationery, uniform kits, and nutritional mid-day refreshments to over 450 rural and underprivileged children in Bokaro.",
    "Beyond academic alphabets, we impart life values, hygiene practices, and joyful creative arts. When a first-generation child learns to read and operate a tablet computer with confidence, an entire family steps into the light of progress."
  ];

  const paragraphsHindi = [
    "माँ सुमित्रा की पाठशाला मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी का एक अत्यंत पावन और सेवाभावी प्रकल्प है। हमारा एक ही संकल्प है — कोई भी बच्चा गरीबी अथवा अभाव के कारण बुनियादी शिक्षा से वंचित न रहे।",
    "स्मार्ट डिजिटल कक्षाओं, दृश्य-श्रव्य बाल शिक्षण, पाठ्यपुस्तकों, स्कूल बैग, यूनिफॉर्म और पौष्टिक मध्याह्न आहार के माध्यम से हम बोकारो के 450+ वंचित बच्चों को प्राथमिक शिक्षा की मुख्यधारा से जोड़ रहे हैं।",
    "अक्षरों के ज्ञान के साथ-साथ हम बच्चों में नैतिक संस्कार, स्वच्छता और आत्मविश्वास भरते हैं। जब एक श्रमिक परिवार का बच्चा डिजिटल टैबलेट चलाकर अपनी पढ़ाई करता है, तो पूरे समाज का सिर गर्व से ऊँचा होता है।"
  ];

  const currentParagraphs = lang === 'hi' ? paragraphsHindi : paragraphsEnglish;
  const displayedParagraphs = isExpanded ? currentParagraphs : currentParagraphs.slice(0, 2);

  return (
    <section id="mission" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header with Bilingual Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
              <Heart size={14} className="text-emerald-600" />
              <span>{lang === 'hi' ? 'समन्वयक संदेश' : "Coordinator's Sacred Mission"}</span>
            </div>
            <h2 className="font-serif font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
              {lang === 'hi' 
                ? 'कोई भी बच्चा शिक्षा से वंचित न रहे: समग्र बाल साक्षरता' 
                : 'No Child Left Behind: Bridging Rural Literacy with Digital Technology'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-sans">
              {lang === 'hi' 
                ? 'माँ सुमित्रा की पाठशाला की मुख्य समन्वयक का सामाजिक संदेश एवं बाल संकल्प' 
                : 'Child literacy vision and grassroots community drive from the Head Coordinator'}
            </p>
          </div>

          {/* Language Switcher Toggle */}
          <div className="flex items-center bg-slate-200/80 p-1.5 rounded-2xl shrink-0 self-start md:self-auto border border-slate-300">
            <button
              onClick={() => setLang('hi')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
                lang === 'hi'
                  ? 'bg-emerald-950 text-amber-300 shadow-md'
                  : 'text-slate-700 hover:text-slate-900 font-semibold'
              }`}
            >
              <span>हिंदी संदेश</span>
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
                lang === 'en'
                  ? 'bg-emerald-950 text-amber-300 shadow-md'
                  : 'text-slate-700 hover:text-slate-900 font-semibold'
              }`}
            >
              <span>English Message</span>
            </button>
          </div>
        </div>

        {/* Mission Leader Welcome Section (Rich Layout) */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Image & Executive Card */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="p-6 md:p-7 rounded-3xl bg-gradient-to-br from-[#064E3B] via-[#022C22] to-[#064E3B] text-white shadow-xl border border-white/10 relative overflow-hidden flex flex-col justify-between h-full space-y-5">
              
              <div className="space-y-4">
                <div className="relative mx-auto w-full h-64 sm:h-80 rounded-2xl overflow-hidden border-4 border-amber-400 shadow-xl group shrink-0 bg-slate-800">
                  <img
                    src={pathshalaData.headCoordinator.image}
                    alt={pathshalaData.headCoordinator.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#022C22] via-transparent to-transparent opacity-60" />
                </div>

                <div className="text-center space-y-1.5">
                  <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400 text-slate-950 uppercase tracking-wider shadow">
                    {lang === 'hi' ? 'निदेशक एवं मुख्य समन्वयक' : 'Director & Head Coordinator'}
                  </span>
                  <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-white">
                    {lang === 'hi' ? 'श्रीमती प्रतिभा सिंह' : pathshalaData.headCoordinator.name}
                  </h3>
                  <p className="text-[11px] text-amber-300 font-semibold uppercase tracking-wider">
                    {pathshalaData.headCoordinator.designation}
                  </p>
                  <p className="text-[11px] text-emerald-200/80 font-sans pt-0.5">
                    {pathshalaData.headCoordinator.experience}
                  </p>
                </div>
              </div>

              {/* Motto Badge */}
              <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 text-center space-y-1">
                <span className="text-[9px] text-amber-300 uppercase font-bold tracking-widest block">Sacred Mission</span>
                <p className="text-xs text-white font-serif font-bold italic leading-relaxed">
                  {lang === 'hi'
                    ? '"कोई भी बच्चा शिक्षा से वंचित न रहे: प्राथमिक साक्षरता ही उज्ज्वल भविष्य की नींव है।"'
                    : '"No child left behind: Foundational literacy and digital empowerment from the roots."'}
                </p>
              </div>

            </div>
          </div>

          {/* Message Content Body */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="p-6 sm:p-8 md:p-9 flex-1 flex flex-col justify-between space-y-5 bg-slate-50/80 rounded-3xl border border-slate-200/80 shadow-sm">
              <div className="space-y-4">
                
                {/* Salutation Header */}
                <div className="flex items-start space-x-3 border-b border-slate-200/80 pb-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-[#047857] flex items-center justify-center text-lg shrink-0">
                    <Quote className="rotate-180" size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-slate-900">
                      {lang === 'hi' 
                        ? 'स्नेही स्वयंसेवकों, समाजसेवियों एवं सम्मानित अभिभावकों,' 
                        : 'Dear Volunteers, Benefactors, and Community Families,'}
                    </h4>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {lang === 'hi'
                        ? 'पाठशाला बाल साक्षरता अभियान से सप्रेम प्रणाम'
                        : "Warm Blessings from the Pathshala Mission Desk"}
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
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#047857] hover:text-[#065F46] transition-colors cursor-pointer"
                  >
                    <span>{isExpanded ? (lang === 'hi' ? 'संक्षिप्त करें' : 'Show Less') : (lang === 'hi' ? 'पूरा संदेश पढ़ें' : 'Expand Full Message')}</span>
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>

                {/* Pathshala Pillars */}
                <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-slate-200/80">
                  <div className="flex items-start gap-2 text-xs text-slate-800">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>100% Free Primary Education for Underprivileged Children</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-800">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>Smart Audio-Visual Digital Classrooms &amp; Tablets</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-800">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>Free School Bags, Notebooks, Uniforms &amp; Nutrition</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-800">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>Child Health Check-ups, Vision Camps &amp; Hygiene Care</span>
                  </div>
                </div>
              </div>

              {/* Signature Valediction Block */}
              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
                <div>
                  <p className="text-xs text-slate-500 italic">
                    {lang === 'hi' ? 'बाल कल्याण एवं सेवा भावना के साथ,' : 'With boundless love and commitment to child welfare,'}
                  </p>
                  <p className="font-serif font-bold text-base text-slate-900 mt-0.5">
                    {lang === 'hi' ? 'श्रीमती प्रतिभा सिंह' : pathshalaData.headCoordinator.name}
                  </p>
                  <p className="text-xs text-emerald-700 font-semibold">
                    {lang === 'hi' ? 'निदेशक, माँ सुमित्रा की पाठशाला' : 'Director, Maa Sumitra Ki Pathshala'}
                  </p>
                </div>

                <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 shadow-sm">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  <span>Verified Child Literacy Mission Head</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
