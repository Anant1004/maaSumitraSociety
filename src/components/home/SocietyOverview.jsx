import React, { useState } from 'react';
import {
  Award, Users, Zap, ShieldCheck, CheckCircle2, ChevronRight,
  Quote, Calendar, Landmark, BookOpen
} from 'lucide-react';
import { societyData } from '../../data/societyData';

export default function SocietyOverview() {
  const [activeLeader, setActiveLeader] = useState(0);
  const [activeDesk, setActiveDesk] = useState('president');

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Award': return <Award className="text-gold-500" size={24} />;
      case 'Users': return <Users className="text-gold-500" size={24} />;
      case 'Zap': return <Zap className="text-gold-500" size={24} />;
      case 'ShieldCheck': return <ShieldCheck className="text-gold-500" size={24} />;
      default: return <Award className="text-gold-500" size={24} />;
    }
  };

  return (
    <section id="society" className="py-20 bg-slate-50 relative overflow-hidden">

      {/* Decorative background grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0B2545_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-100 text-navy-800 text-xs font-bold uppercase tracking-wider">
            <Landmark size={14} className="text-gold-600" /> Registered Educational Body
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
            About Maa Sumitra Educational Society
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-400 to-navy-700 mx-auto rounded-full" />
          <p className="text-slate-600 text-base leading-relaxed">
            Established in {societyData.establishedYear}, Maa Sumitra Educational Society was born with a singular noble vision: to make quality higher education and professional skill development accessible to youth across the region.
          </p>
        </div>

        {/* Vision & Mission Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Society Vision */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200/80 hover:shadow-2xl transition-all relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-navy-800 text-gold-400 rounded-xl shadow">
                <Landmark size={24} />
              </div>
              <div>
                <span className="text-xs text-gold-600 font-bold uppercase tracking-wider block">Core Purpose</span>
                <h3 className="text-xl font-serif font-bold text-navy-900">Our Vision</h3>
              </div>
            </div>
            <p className="text-slate-700 leading-relaxed font-serif text-sm italic bg-navy-50/50 p-4 rounded-xl border-l-4 border-gold-500">
              "{societyData.vision}"
            </p>
          </div>

          {/* Society Mission */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200/80 hover:shadow-2xl transition-all relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-navy-800/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-gold-500 text-navy-950 rounded-xl shadow">
                <BookOpen size={24} />
              </div>
              <div>
                <span className="text-xs text-gold-600 font-bold uppercase tracking-wider block">Strategic Mandate</span>
                <h3 className="text-xl font-serif font-bold text-navy-900">Our Mission</h3>
              </div>
            </div>
            <ul className="space-y-2.5 text-slate-700 text-xs sm:text-sm">
              {societyData.mission.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-gold-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Core Values Grid */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-serif font-bold text-navy-900">Core Pillars & Institutional Ethics</h3>
            <p className="text-slate-600 text-sm">The foundational principles that guide every decision across our campuses.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {societyData.coreValues.map((val, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-md hover:-translate-y-1 transition-all space-y-3">
                <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center border border-navy-100">
                  {getIcon(val.icon)}
                </div>
                <h4 className="font-serif font-bold text-navy-900 text-base">{val.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Executive Messages (President & Secretary Desk) */}
        {(societyData.presidentMessage || societyData.secretaryMessage) && (
          <div id="executive-desk" className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-200/90 relative overflow-hidden space-y-8">
            <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Header & Desk Switcher Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                  <Award size={14} className="text-yellow-400" /> Executive Desk Messages
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy-950">
                  {activeDesk === 'president'
                    ? societyData.presidentMessage?.title || "President’s Message"
                    : societyData.secretaryMessage?.title || "Secretary’s Message"}
                </h3>
              </div>

              {/* Desk Toggle Buttons */}
              <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
                <button
                  onClick={() => setActiveDesk('president')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeDesk === 'president'
                      ? 'bg-navy-950 text-yellow-400 shadow-md border border-yellow-500/40'
                      : 'text-slate-600 hover:text-navy-950'
                    }`}
                >
                  <Award size={14} /> President's Desk
                </button>
                <button
                  onClick={() => setActiveDesk('secretary')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeDesk === 'secretary'
                      ? 'bg-navy-950 text-yellow-400 shadow-md border border-yellow-500/40'
                      : 'text-slate-600 hover:text-navy-950'
                    }`}
                >
                  <Award size={14} /> Secretary's Desk
                </button>
              </div>
            </div>

            {/* Active Message Content */}
            {(() => {
              const currentMsg = activeDesk === 'president'
                ? (societyData.presidentMessage || societyData.secretaryMessage)
                : (societyData.secretaryMessage || societyData.presidentMessage);

              if (!currentMsg) return null;

              return (
                <div key={activeDesk} className="grid lg:grid-cols-12 gap-8 items-start animate-fade-in">

                  {/* Executive Profile Sidebar */}
                  <div className="lg:col-span-4 bg-navy-900 text-white p-6 sm:p-8 rounded-2xl border border-navy-700 space-y-5 text-center shadow-lg">
                    <div className="relative inline-block w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border-2 border-gold-400 shadow-xl mx-auto">
                      <img
                        src={currentMsg.image}
                        alt={currentMsg.author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif font-bold text-xl text-white">{currentMsg.author}</h4>
                      <p className="text-gold-400 font-semibold text-xs">{currentMsg.designation}</p>
                      <p className="text-slate-300 text-xs font-medium pt-1">{currentMsg.organization}</p>
                    </div>
                    <div className="pt-2 border-t border-navy-800 text-[11px] text-slate-400 flex items-center justify-center gap-1.5 font-medium">
                      <CheckCircle2 size={14} className="text-emerald-400" /> Verified Executive Desk
                    </div>
                  </div>

                  {/* Message Body */}
                  <div className="lg:col-span-8 space-y-5 relative text-slate-700">
                    <Quote size={56} className="text-gold-500/15 absolute -top-4 -left-2 pointer-events-none" />

                    <div className="space-y-2 relative z-10">
                      <p className="font-serif font-bold text-navy-950 text-base sm:text-lg">
                        {currentMsg.salutation}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-gold-600 tracking-wide uppercase">
                        {currentMsg.greetings}
                      </p>
                    </div>

                    <div className="space-y-4 text-xs sm:text-sm sm:leading-relaxed text-slate-700 font-sans relative z-10">
                      {currentMsg.paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>

                    {/* Motto Card Highlight */}
                    {currentMsg.motto && (
                      <div className="bg-gradient-to-r from-yellow-500/20 via-red-500/10 to-transparent p-4 rounded-xl border-l-4 border-red-600 text-navy-950 font-serif font-bold text-base italic flex items-center gap-3">
                        <Quote size={20} className="text-red-600 shrink-0 rotate-180" />
                        <span>"{currentMsg.motto}"</span>
                      </div>
                    )}

                    {/* Valediction & Signoff */}
                    <div className="pt-4 border-t border-slate-200/80 space-y-1">
                      <p className="text-xs text-slate-500 italic">{currentMsg.valediction}</p>
                      <p className="font-serif font-bold text-navy-900 text-base">{currentMsg.author}</p>
                      <p className="text-xs text-slate-600 font-medium">{currentMsg.designation}, {currentMsg.organization}</p>
                    </div>

                  </div>

                </div>
              );
            })()}

          </div>
        )}

        {/* Leadership Showcase Section */}
        <div id="leadership" className="bg-navy-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-navy-700 space-y-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs text-gold-400 font-bold uppercase tracking-widest block">Governance & Guidance</span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">Society Leadership Messages</h3>
            <p className="text-slate-300 text-xs sm:text-sm">Visionary guidance from our patrons shaping the future of education.</p>
          </div>

          {/* Leader Selector Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {societyData.leadership.map((leader, index) => (
              <button
                key={index}
                onClick={() => setActiveLeader(index)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${activeLeader === index ? 'bg-gold-500 text-navy-950 shadow-gold-glow' : 'bg-navy-800 text-slate-300 hover:bg-navy-700 border border-navy-700'}`}
              >
                <span>{leader.name.split(' ')[0]} {leader.name.split(' ')[1]}</span>
                <span className="text-[10px] opacity-80">({leader.designation.split('&')[0]})</span>
              </button>
            ))}
          </div>

          {/* Active Leader Details */}
          <div className="bg-navy-950/80 rounded-2xl p-6 sm:p-8 border border-gold-500/20 grid lg:grid-cols-12 gap-8 items-center">

            <div className="lg:col-span-4 text-center lg:text-left space-y-4">
              <div className="relative inline-block w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border-2 border-gold-400 shadow-xl mx-auto">
                <img
                  src={societyData.leadership[activeLeader].image}
                  alt={societyData.leadership[activeLeader].name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xl text-white">{societyData.leadership[activeLeader].name}</h4>
                <p className="text-gold-400 font-medium text-xs">{societyData.leadership[activeLeader].designation}</p>
                <p className="text-slate-400 text-[11px] mt-1">{societyData.leadership[activeLeader].qualification}</p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4 relative">
              <Quote size={48} className="text-gold-500/20 absolute -top-4 -left-2 pointer-events-none" />
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-serif italic relative z-10">
                "{societyData.leadership[activeLeader].message}"
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs text-gold-400 font-semibold">
                <CheckCircle2 size={14} /> Signed by Executive Governance Council
              </div>
            </div>

          </div>
        </div>

        {/* Milestones Timeline */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-gold-600 uppercase tracking-widest">Heritage of Excellence</span>
            <h3 className="text-2xl font-serif font-bold text-navy-900">Key Society Milestones</h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {societyData.milestones.map((m, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow hover:shadow-lg transition-all flex items-start gap-4">
                <div className="px-3 py-2 bg-gold-500 text-navy-950 rounded-lg font-display font-extrabold text-sm shrink-0">
                  {m.year}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-navy-900 text-sm">{m.title}</h4>
                  <p className="text-xs text-slate-600 mt-1">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
