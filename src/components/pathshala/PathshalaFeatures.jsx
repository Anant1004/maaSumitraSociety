import React from 'react';
import { BookOpen, Monitor, HeartHandshake, Clock, CheckCircle, ArrowRight } from 'lucide-react';

const pathshalaData = {
  programs: [
    {
      id: "foundational-literacy",
      title: "Foundational Literacy & Numeracy (FLN)",
      grades: "Nursery to Class 5",
      icon: "BookOpen",
      description: "Strengthening early Hindi, English, and basic arithmetic using playful phonics, interactive story cards, and abacus counting.",
      highlights: ["Phonics-based reading modules", "Mental arithmetic worksheets", "Bilingual activity charts"]
    },
    {
      id: "smart-digital-class",
      title: "Smart Digital e-Learning Sessions",
      grades: "Age 6 to 12 Years",
      icon: "Monitor",
      description: "Introducing children from disadvantaged backgrounds to digital tablets, educational animated video series, and foundational computer awareness.",
      highlights: ["Educational cartoon-based learning", "Touchscreen spelling games", "Basic typing and digital hygiene"]
    },
    {
      id: "values-cultural",
      title: "Value Education, Arts & Life Skills",
      grades: "All Students",
      icon: "HeartHandshake",
      description: "Instilling deep respect for elders, civic sanitation habits, yoga, dance, drama, and patriotic values through experiential morning assemblies.",
      highlights: ["Daily yoga & physical PT", "Hand-washing & personal hygiene drills", "Traditional festivals & practical arts"]
    },
    {
      id: "remedial-support",
      title: "Evening Remedial & Homework Clinic",
      grades: "Class 1 to 8",
      icon: "Clock",
      description: "Free after-school tutoring for first-generation learners whose parents cannot assist with daily school homework or exam revisions.",
      highlights: ["1-on-1 tutor assistance", "Zero tuition fees", "Safe study environment with solar lighting"]
    }
  ]
};

export default function PathshalaFeatures({ onOpenApplyModal }) {
  const icons = {
    "foundational-literacy": <BookOpen size={26} className="text-blue-500" />,
    "smart-digital-class": <Monitor size={26} className="text-emerald-500" />,
    "values-cultural": <HeartHandshake size={26} className="text-amber-500" />,
    "remedial-support": <Clock size={26} className="text-purple-500" />
  };

  return (
    <section id="programs" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
            <BookOpen size={14} className="text-emerald-600" />
            <span>Learning Modules (शैक्षणिक कार्यक्रम)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            Integrated Primary &amp; Smart Digital Learning
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Every learning module at Maa Sumitra Ki Pathshala is customized to make reading, mathematics, and digital literacy intuitive and completely free of exam pressure.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {pathshalaData.programs.map((prog) => (
            <div
              key={prog.id}
              className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all space-y-5 flex flex-col justify-between group hover:border-emerald-500"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    {icons[prog.id]}
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/50">
                    {prog.grades}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-serif font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {prog.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {prog.description}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                    Key Highlights:
                  </div>
                  <div className="space-y-1.5">
                    {prog.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3">
                <button
                  onClick={() => onOpenApplyModal(prog.title)}
                  className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Enroll in {prog.title}</span>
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
