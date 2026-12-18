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
  const [isExpanded, setIsExpanded] = useState(false);

  const paragraphsEnglish = [
    "At Chhotanagpur Inter College, Dugda, we bridge the most decisive academic transition of a student's life — Class 11 and 12 (+2 Intermediate). Recognized by Jharkhand Academic Council (JAC), Ranchi, our institution has been providing disciplined, concept-driven schooling since 2008.",
    "Whether you choose Science (I.Sc. with Physics, Chemistry, Maths/Biology), Commerce (I.Com. with Accountancy, Business Studies), or Humanities (I.A.), our seasoned post-graduate faculty conducts regular lectures, compulsory practical laboratory sessions, and chapter-wise model test series.",
    "With a stellar 97%+ board pass rate, numerous state-rank holders, and specialized coaching for JEE, NEET, and CUET foundation, we ensure that every student transitions seamlessly into top degree universities and professional careers."
  ];

  const currentParagraphs = paragraphsEnglish;
  const displayedParagraphs = isExpanded ? currentParagraphs : currentParagraphs.slice(0, 2);

  return (
    <section id="principal" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
              <Compass size={14} className="text-[#161F4C]" />
              <span>Principal's Welcome Address</span>
            </div>
            <h2 className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
              Transforming Intermediate Education into Life-Changing Success
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-sans">
              Academic guidance from the Principal of Chhotanagpur Inter College (+2 JAC)
            </p>
          </div>
        </div>

        {/* Principal Welcome Section */}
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
                    Principal-in-Charge
                  </span>
                  <h3 className="font-extrabold text-xl sm:text-2xl text-white">
                    {interCollegeData.principal.name}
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
                <p className="text-xs text-white font-bold italic leading-relaxed">
                  "Guiding the crucial bridge between school and higher career goals."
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
                    <h4 className="font-bold text-base text-slate-900">
                      Dear Intermediate Students and Caring Parents,
                    </h4>
                    <span className="text-[11px] text-slate-500 font-medium">
                      Warm Welcome from the Principal | JAC Examination Centre
                    </span>
                  </div>
                </div>

                {/* Paragraphs */}
                <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-normal text-justify">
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
                    <span>{isExpanded ? 'Show Less' : 'Expand Full Address'}</span>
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
                    Wishing you highest honors in JAC Board examinations,
                  </p>
                  <p className="font-bold text-base text-slate-900 mt-0.5">
                    {interCollegeData.principal.name}
                  </p>
                  <p className="text-xs text-blue-700 font-semibold">
                    Principal-in-Charge, Chhotanagpur Inter College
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
