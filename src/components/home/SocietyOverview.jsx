import React, { useState } from 'react';
import {
  Award, Users, Zap, ShieldCheck, CheckCircle2, ChevronRight,
  Quote, Calendar, Landmark, BookOpen, HeartPulse, Leaf, Home,
  Stethoscope, Activity, Sparkles, MapPin, FileText, Heart, GraduationCap, Video, Globe
} from 'lucide-react';

// Inlined society overview metadata
const societyData = {
  tagline: "Education and Healthcare are the true foundations of lasting social transformation.",
  presidentMessage: { mottoEnglish: "Empowered Education, Prosperous Nation." },
  secretaryMessage: { mottoEnglish: "Empowered Education, Prosperous Society." },
  milestones: [
  {
    "year": "2007–08",
    "title": "Society Registration & Foundation",
    "desc": "Establishment and official registration of Manju Aryan Educational & Welfare Society (Reg. No. 13) in Jharkhand."
  },
  {
    "year": "2010",
    "title": "Secondary Education Initiative",
    "desc": "Expanding educational accessibility and secondary learning for students in rural and semi-urban Bokaro."
  },
  {
    "year": "2015",
    "title": "Higher Education & Distance Learning Expansion",
    "desc": "Initiated higher learning and recognized state open university distance learning modules close to home."
  },
  {
    "year": "2018",
    "title": "Public Healthcare & Environment Drives",
    "desc": "Initiated statewide awareness and support campaigns for AIDS, TB, Cancer, Leprosy, and tree plantation conservation."
  },
  {
    "year": "2021",
    "title": "Digital Literacy & Community Learning Drive",
    "desc": "Launched dedicated digital learning initiatives offering smart classes, video lectures, and digital materials under 'Education at Every Doorstep'."
  },
  {
    "year": "2025–26",
    "title": "Proposed Social Welfare Projects",
    "desc": "Proposed establishment of Orphanages, Old-Age Homes, Cow Shelters (Gaushalas), and Healthcare Facilities for marginalized communities."
  }
]
};

export default function SocietyOverview() {
  const [activeLeader, setActiveLeader] = useState(0);
  const [activeDesk, setActiveDesk] = useState('secretary'); // Default Secretary Desk as Page 1
  const [msgLang, setMsgLang] = useState('hi'); // 'hi' or 'en'

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Award': return <Award className="text-gold-500" size={24} />;
      case 'Users': return <Users className="text-gold-500" size={24} />;
      case 'Zap': return <Zap className="text-gold-500" size={24} />;
      case 'ShieldCheck': return <ShieldCheck className="text-gold-500" size={24} />;
      case 'Home': return <Home className="text-amber-500" size={24} />;
      case 'HeartPulse': return <HeartPulse className="text-rose-500" size={24} />;
      case 'Heart': return <Heart className="text-red-500" size={24} />;
      case 'GraduationCap': return <GraduationCap className="text-navy-700" size={24} />;
      default: return <Award className="text-gold-500" size={24} />;
    }
  };

  const { introduction, welfareAndHealthcare } = societyData;

  return (
    <section id="society" className="py-16 sm:py-20 bg-slate-50 relative overflow-hidden">

      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0B2545_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-full mx-auto px-4 sm:px-8 lg:px-12 relative z-10 space-y-16">

        {/* --- SOCIETY INTRODUCTION & REGISTRATION HEADER --- */}
        <div className="space-y-8">
          
          {/* Top Badges */}
          <div className="text-center space-y-3">
            {/* <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-navy-100 text-navy-900 text-xs font-bold uppercase tracking-wider border border-navy-200 shadow-sm">
              <Landmark size={14} className="text-gold-600 shrink-0" />
              <span>Registered Society (Registration No. 13 • Reg. Year: 2007–08)</span>
              <span>•</span>
              <MapPin size={14} className="text-rose-600 shrink-0" />
              <span>Bokaro, Jharkhand</span>
            </div> */}
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-navy-950 tracking-tight">
              Manju Aryan Educational & Welfare Society
            </h2>
            <p className="text-gold-600 font-serif font-bold text-lg sm:text-xl">
              मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी
            </p>
            
            <div className="w-24 h-1.5 bg-gradient-to-r from-gold-400 via-amber-500 to-navy-800 mx-auto rounded-full" />
          </div>

          {/* Featured Motto Card */}
          <div className="bg-gradient-to-r from-navy-950 via-navy-700 to-navy-900 text-white p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-3">
              <span className="text-gold-400 font-serif font-bold text-xs uppercase tracking-widest block">
                Foundational Vision & Motto • हमारा संकल्प
              </span>
              <p className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold italic text-gold-300 leading-relaxed">
                "{introduction?.motto || societyData.tagline}"
              </p>
              <div className="flex items-center justify-center gap-2 text-slate-400 text-xs font-medium pt-1">
                <Sparkles size={14} className="text-gold-400" />
                <span>"शिक्षित समाज, सशक्त राष्ट्र" • An Educated Society, An Empowered Nation</span>
              </div>
            </div>
          </div>

          {/* Full Narrative Paragraphs Grid */}
          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-lg hover:shadow-xl transition-all space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="p-3 bg-navy-900 text-gold-400 rounded-xl shadow-md border border-navy-800">
                    <Landmark size={22} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-navy-950">About the Society & Legacy</h3>
                    <p className="text-xs text-gold-600 font-semibold uppercase tracking-wider">15+ Years of Dedicated Service</p>
                  </div>
                </div>
                
                <p className="text-slate-700 text-sm leading-relaxed">
                  {introduction?.paragraphs[0]}
                </p>
                <p className="text-slate-700 text-sm leading-relaxed">
                  {introduction?.paragraphs[1]}
                </p>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-lg hover:shadow-xl transition-all space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="p-3 bg-gold-500 text-navy-950 rounded-xl shadow-md">
                    <HeartPulse size={22} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-navy-950">Healthcare & Social Welfare</h3>
                    <p className="text-xs text-gold-600 font-semibold uppercase tracking-wider">Holistic Community Care</p>
                  </div>
                </div>

                <p className="text-slate-700 text-sm leading-relaxed">
                  {introduction?.paragraphs[2]}
                </p>
                <p className="text-slate-700 text-sm leading-relaxed">
                  {introduction?.paragraphs[3]}
                </p>
              </div>
            </div>

          </div>

        </div>


        {/* --- PUBLIC HEALTHCARE & ENVIRONMENTAL CONSERVATION --- */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200/90 space-y-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
              <Leaf size={14} className="text-emerald-600" /> Beyond Education • Social Welfare
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy-950">
              Environmental Conservation & Healthcare Campaigns
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm">
              We work actively towards environmental protection and public health support, organizing awareness drives and relief initiatives across critical diseases.
            </p>
          </div>

          {/* Healthcare Critical Disease Support Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {welfareAndHealthcare?.healthDiseases?.map((dis, idx) => (
              <div key={idx} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 hover:border-emerald-500/40 hover:bg-emerald-50/20 transition-all space-y-2.5 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                  <Activity size={20} />
                </div>
                <h4 className="font-serif font-bold text-navy-950 text-base">{dis.name}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{dis.desc}</p>
              </div>
            ))}
          </div>

          {/* Proposed Social Welfare Initiatives Sub-section */}
          <div className="pt-6 border-t border-slate-200/80 space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-gold-600 uppercase tracking-widest block">Upcoming Vision Projects</span>
                <h4 className="text-xl font-serif font-bold text-navy-950">Proposed Social Initiatives</h4>
              </div>
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                To be dedicated soon with public support
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {welfareAndHealthcare?.proposedProjects?.map((proj) => (
                <div key={proj.id} className="bg-navy-950 text-white p-6 rounded-2xl border border-navy-800 space-y-3 relative overflow-hidden group hover:border-gold-500/50 transition-all">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/10 rounded-full blur-xl group-hover:scale-150 transition-transform" />
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-navy-800 text-gold-400 rounded-xl border border-navy-700">
                      {getIcon(proj.icon)}
                    </div>
                    <h5 className="font-serif font-bold text-lg text-white">{proj.title}</h5>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed relative z-10">{proj.desc}</p>
                  <div className="pt-2 flex items-center gap-1.5 text-[11px] text-gold-400 font-semibold">
                    <CheckCircle2 size={13} /> Proposed Welfare Project
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>


        {/* --- EXECUTIVE MESSAGES (PRESIDENT & SECRETARY DESK BILINGUAL) --- */}
        {/* <div id="executive-desk" className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-200/90 relative overflow-hidden space-y-8">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                <Award size={14} className="text-yellow-400" /> Executive Desk Messages
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy-950">
                {activeDesk === 'secretary'
                  ? (msgLang === 'hi' ? 'सचिव का संदेश (Secretary’s Message)' : 'Secretary’s Message')
                  : (msgLang === 'hi' ? 'अध्यक्ष का संदेश (President’s Message)' : 'President’s Message')}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
                <button
                  onClick={() => setActiveDesk('secretary')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${activeDesk === 'secretary'
                      ? 'bg-navy-950 text-gold-400 shadow-md border border-gold-500/40'
                      : 'text-slate-600 hover:text-navy-950'
                    }`}
                >
                  <Award size={14} /> Secretary's Desk
                </button>
                <button
                  onClick={() => setActiveDesk('president')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${activeDesk === 'president'
                      ? 'bg-navy-950 text-gold-400 shadow-md border border-gold-500/40'
                      : 'text-slate-600 hover:text-navy-950'
                    }`}
                >
                  <Award size={14} /> President's Desk
                </button>
              </div>

              <div className="flex items-center gap-1 bg-navy-900 text-white p-1 rounded-xl border border-navy-700 text-xs font-semibold">
                <button
                  onClick={() => setMsgLang('hi')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${msgLang === 'hi' ? 'bg-gold-500 text-navy-950 font-bold' : 'text-slate-300 hover:text-white'}`}
                >
                  हिंदी
                </button>
                <button
                  onClick={() => setMsgLang('en')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${msgLang === 'en' ? 'bg-gold-500 text-navy-950 font-bold' : 'text-slate-300 hover:text-white'}`}
                >
                  English
                </button>
              </div>
            </div>
          </div>

          {(() => {
            const currentMsg = activeDesk === 'secretary' ? societyData.secretaryMessage : societyData.presidentMessage;
            if (!currentMsg) return null;

            const isHindi = msgLang === 'hi';
            const paragraphs = isHindi ? (currentMsg.paragraphsHindi || currentMsg.paragraphs) : (currentMsg.paragraphsEnglish || currentMsg.paragraphs);
            const salutation = isHindi ? (currentMsg.salutationHindi || currentMsg.salutation) : currentMsg.salutation;
            const greetings = isHindi ? (currentMsg.greetingsHindi || currentMsg.greetings) : currentMsg.greetings;
            const motto = isHindi ? (currentMsg.mottoHindi || currentMsg.motto) : (currentMsg.mottoEnglish || currentMsg.motto);
            const valediction = isHindi ? (currentMsg.valedictionHindi || currentMsg.valediction) : currentMsg.valediction;
            const author = isHindi ? (currentMsg.authorHindi || currentMsg.author) : currentMsg.author;

            return (
              <div key={`${activeDesk}-${msgLang}`} className="grid lg:grid-cols-12 gap-8 items-start animate-fade-in">

                <div className="lg:col-span-4 bg-navy-950 text-white p-6 sm:p-8 rounded-2xl border border-navy-800 space-y-5 text-center shadow-lg">
                  <div className="relative inline-block w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border-2 border-gold-400 shadow-xl mx-auto">
                    <img
                      src={currentMsg.image}
                      alt={author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-xl text-white">{author}</h4>
                    <p className="text-gold-400 font-semibold text-xs">{currentMsg.designation}</p>
                    <p className="text-slate-300 text-xs font-medium pt-1">{currentMsg.organization}</p>
                  </div>
                  <div className="pt-2 border-t border-navy-800 text-[11px] text-slate-400 flex items-center justify-center gap-1.5 font-medium">
                    <CheckCircle2 size={14} className="text-emerald-400" /> Verified Executive Message
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-5 relative text-slate-700">
                  <Quote size={56} className="text-gold-500/15 absolute -top-4 -left-2 pointer-events-none" />

                  <div className="space-y-1 relative z-10">
                    <p className="font-serif font-bold text-navy-950 text-base sm:text-lg">
                      {salutation}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-gold-600 tracking-wide uppercase">
                      {greetings}
                    </p>
                  </div>

                  <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-700 font-sans relative z-10">
                    {paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {motto && (
                    <div className="bg-gradient-to-r from-gold-500/20 via-amber-500/10 to-transparent p-4 rounded-xl border-l-4 border-gold-500 text-navy-950 font-serif font-bold text-base italic flex items-center gap-3">
                      <Quote size={20} className="text-gold-600 shrink-0 rotate-180" />
                      <span>"{motto}"</span>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-200/80 space-y-1">
                    <p className="text-xs text-slate-500 italic">{valediction}</p>
                    <p className="font-serif font-bold text-navy-950 text-base">[{author}]</p>
                    <p className="text-xs text-slate-600 font-medium">{currentMsg.designation}, {currentMsg.organization}</p>
                  </div>

                </div>

              </div>
            );
          })()}

        </div> */}


        {/* --- MILESTONES TIMELINE --- */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-gold-600 uppercase tracking-widest block">Heritage of Dedicated Service</span>
            <h3 className="text-2xl font-serif font-bold text-navy-950">Key Society Milestones</h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {societyData.milestones.map((m, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow hover:shadow-lg transition-all flex items-start gap-4">
                <div className="px-3 py-2 bg-navy-950 text-gold-400 rounded-xl font-display font-extrabold text-xs shrink-0 border border-gold-500/30">
                  {m.year}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-navy-950 text-sm">{m.title}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
