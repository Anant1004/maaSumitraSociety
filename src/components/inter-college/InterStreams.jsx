import React, { useState } from 'react';
import { 
  Atom, TrendingUp, BookOpen, Clock, Users, CheckCircle2, ArrowRight
} from 'lucide-react';

// Inlined streams data
const interCollegeData = {
  streams: [
  {
    "id": "science",
    "title": "Intermediate of Science (I.Sc.)",
    "shortTitle": "I.Sc. (Class 11 & 12)",
    "icon": "Atom",
    "seats": 240,
    "duration": "2 Years",
    "eligibility": "10th / Matriculation passed from JAC / CBSE / ICSE with min 50% in Science & Maths.",
    "compulsorySubjects": [
      "Core Language (English / Hindi)",
      "Physics",
      "Chemistry"
    ],
    "optionalSubjects": [
      "Mathematics",
      "Biology",
      "Computer Science / Economics"
    ],
    "description": "Rigorous scientific coaching with intensive practical experiments in dedicated physics, chemistry, and biology labs. Includes specialized foundation mentoring for NEET and JEE aspirants."
  },
  {
    "id": "commerce",
    "title": "Intermediate of Commerce (I.Com.)",
    "shortTitle": "I.Com. (Class 11 & 12)",
    "icon": "TrendingUp",
    "seats": 180,
    "duration": "2 Years",
    "eligibility": "10th / Matriculation passed from recognized board with min 45% marks.",
    "compulsorySubjects": [
      "Core Language (English / Hindi)",
      "Accountancy",
      "Business Studies"
    ],
    "optionalSubjects": [
      "Commercial Arithmetic (CA)",
      "Economics",
      "Entrepreneurship / Computer Science"
    ],
    "description": "Comprehensive foundation in corporate accounting, financial analysis, business laws, and GST essentials. Ideal groundwork for CA Foundation, CS, CMA, and B.Com. careers."
  },
  {
    "id": "arts",
    "title": "Intermediate of Arts (I.A.)",
    "shortTitle": "I.A. (Class 11 & 12)",
    "icon": "BookOpen",
    "seats": 300,
    "duration": "2 Years",
    "eligibility": "10th / Matriculation passed from JAC or any recognized board.",
    "compulsorySubjects": [
      "Core Language (Hindi / English)",
      "History",
      "Political Science"
    ],
    "optionalSubjects": [
      "Economics",
      "Geography",
      "Sociology",
      "Psychology",
      "Philosophy"
    ],
    "description": "A wide-ranging humanities curriculum fostering critical thinking, national socio-political awareness, and historical perspectives. Designed to build the foundation for Civil Services, Law, and Teaching."
  }
]
};

export default function InterStreams({ onOpenApplyModal }) {
  const [activeTab, setActiveTab] = useState('all');

  const streamIcons = {
    science: <Atom size={26} className="text-blue-500" />,
    commerce: <TrendingUp size={26} className="text-amber-500" />,
    arts: <BookOpen size={26} className="text-emerald-500" />
  };

  const filtered = activeTab === 'all' 
    ? interCollegeData.streams 
    : interCollegeData.streams.filter(s => s.id === activeTab);

  return (
    <section id="streams" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
            <BookOpen size={14} className="text-[#161F4C]" />
            <span>Intermediate Streams (कक्षा 11वीं एवं 12वीं)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            Science, Commerce &amp; Arts Academic Streams
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Approved curriculum as per Jharkhand Academic Council (JAC) Ranchi guidelines, enriched with expert faculty guidance, practical laboratory tests, and continuous evaluation.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#161F4C] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All Streams
            </button>
            <button
              onClick={() => setActiveTab('science')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'science'
                  ? 'bg-[#161F4C] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              I.Sc. (Science)
            </button>
            <button
              onClick={() => setActiveTab('commerce')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'commerce'
                  ? 'bg-[#161F4C] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              I.Com. (Commerce)
            </button>
            <button
              onClick={() => setActiveTab('arts')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'arts'
                  ? 'bg-[#161F4C] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              I.A. (Arts)
            </button>
          </div>
        </div>

        {/* Streams Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {filtered.map((stream) => (
            <div
              key={stream.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:border-[#161F4C]"
            >
              <div className="p-6 sm:p-7 space-y-5">
                
                {/* Header Icon & Seats */}
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-xs">
                    {streamIcons[stream.id]}
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                    {stream.seats} Approved Seats
                  </span>
                </div>

                {/* Title & Level */}
                <div className="space-y-1">
                  <div className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">
                    {stream.shortTitle} • {stream.duration}
                  </div>
                  <h3 className="text-xl font-serif font-bold text-slate-900 group-hover:text-[#161F4C] transition-colors">
                    {stream.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {stream.description}
                </p>

                {/* Compulsory Subjects */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">
                    Core Subjects:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {stream.compulsorySubjects.map((sub, i) => (
                      <span key={i} className="text-[11px] bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md font-medium">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Optional / Electives */}
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">
                    Electives / Optionals:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {stream.optionalSubjects.map((sub, i) => (
                      <span key={i} className="text-[11px] bg-amber-50 text-amber-800 px-2.5 py-0.5 rounded-md font-medium border border-amber-200/50">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Eligibility */}
                <div className="bg-slate-50 p-3 rounded-xl text-[11px] text-slate-600 border border-slate-200/60">
                  <span className="font-bold text-slate-800">Eligibility: </span>
                  {stream.eligibility}
                </div>

              </div>

              {/* Card Footer Button */}
              <div className="p-5 bg-slate-50 border-t border-slate-100">
                <button
                  onClick={() => onOpenApplyModal(stream.title)}
                  className="w-full py-2.5 bg-[#161F4C] hover:bg-[#202B6D] text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Apply for {stream.shortTitle}</span>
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
