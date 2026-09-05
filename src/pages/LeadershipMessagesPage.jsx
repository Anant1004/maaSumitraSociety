import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUserTie, FaQuoteLeft, FaCheckCircle, FaChevronRight } from 'react-icons/fa';
import { societyData } from '../data/societyData';

export default function LeadershipMessagesPage() {
  const [lang, setLang] = useState('en');
  const { presidentMessage, secretaryMessage } = societyData;
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="bg-slate-50 min-h-screen text-[#111827]">
      
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-[#0F172A] to-navy-950 text-white py-16 sm:py-20 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-widest border border-gold-500/30">
            <FaUserTie /> <span>Executive Governance • संस्था का नेतृत्व</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            {lang === 'hi' ? 'अध्यक्ष एवं सचिव का संदेश' : 'Leadership Messages'}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed font-sans">
            {lang === 'hi'
              ? 'मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी के अध्यक्ष एवं सचिव का संपूर्ण विचार, विज़न एवं आधिकारिक संदेश'
              : 'Complete official addresses and vision statements from the President and General Secretary of Manju Aryan Educational & Welfare Society.'}
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-gold-400">Home</Link>
            <FaChevronRight className="text-[10px]" />
            <span className="text-gold-400 font-semibold">Leadership Messages</span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-full mx-auto px-6 sm:px-10 lg:px-16 py-12 md:py-16 space-y-16">
        
        {/* Language Switcher Bar */}
        <div className="flex justify-end">
          <div className="flex items-center bg-slate-200 p-1 rounded-2xl border border-slate-300 shadow-sm">
            <button
              onClick={() => setLang('hi')}
              className={`px-5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                lang === 'hi'
                  ? 'bg-navy-950 text-gold-400 shadow'
                  : 'text-slate-700 hover:text-navy-950'
              }`}
            >
              <span>हिंदी संदेश</span>
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                lang === 'en'
                  ? 'bg-navy-950 text-gold-400 shadow'
                  : 'text-slate-700 hover:text-navy-950'
              }`}
            >
              <span>English Messages</span>
            </button>
          </div>
        </div>

        {/* SECTION 1: PRESIDENT'S MESSAGE */}
        <section id="president-message" className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl relative overflow-hidden space-y-8">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-bold text-gold-600 uppercase tracking-widest block">Executive Address #1</span>
            <h2 className="font-serif font-extrabold text-2xl sm:text-4xl text-navy-950 mt-1">
              {lang === 'hi' ? presidentMessage.title : "President's Message (अध्यक्ष का संदेश)"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* President Profile */}
            <div className="lg:col-span-4 p-6 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white shadow-xl space-y-6">
              <div className="relative mx-auto w-full h-80 rounded-2xl overflow-hidden border-4 border-[#F59E0B] shadow-lg">
                <img
                  src={presidentMessage.image}
                  alt={presidentMessage.author}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center space-y-1.5">
                <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F59E0B] text-navy-950 uppercase tracking-wider">
                  {lang === 'hi' ? presidentMessage.designation : 'President'}
                </span>
                <h3 className="font-serif font-extrabold text-xl text-white">
                  {lang === 'hi' ? presidentMessage.authorHindi : presidentMessage.author}
                </h3>
                <p className="text-[11px] text-gold-400 font-semibold uppercase">
                  {presidentMessage.organization}
                </p>
                <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                  Eminent Educationist & Social Visionary
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 text-center text-xs text-white font-serif italic">
                "{lang === 'hi' ? presidentMessage.mottoHindi : presidentMessage.mottoEnglish}"
              </div>
            </div>

            {/* Message Body */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-start space-x-3 border-b border-slate-100 pb-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-[#D97706] flex items-center justify-center text-lg shrink-0">
                  <FaQuoteLeft />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-navy-950">
                    {lang === 'hi' ? presidentMessage.salutationHindi : presidentMessage.salutation}
                  </h4>
                  <span className="text-[11px] text-slate-500 font-medium">
                    {lang === 'hi' ? presidentMessage.greetingsHindi : presidentMessage.greetings}
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-normal">
                {(lang === 'hi' ? presidentMessage.paragraphsHindi : presidentMessage.paragraphsEnglish).map((para, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                <div>
                  <p className="text-xs text-slate-500 italic">
                    {lang === 'hi' ? presidentMessage.valedictionHindi : presidentMessage.valedictionEnglish}
                  </p>
                  <p className="font-serif font-bold text-base text-navy-950 mt-0.5">
                    [{lang === 'hi' ? presidentMessage.authorHindi : presidentMessage.author}]
                  </p>
                  <p className="text-xs text-gold-600 font-semibold">
                    {lang === 'hi' ? presidentMessage.designation : 'President'}, Manju Aryan Educational & Welfare Society
                  </p>
                </div>
                <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200">
                  <FaCheckCircle className="text-emerald-600" />
                  <span>Verified President Address</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: SECRETARY'S MESSAGE */}
        <section id="secretary-message" className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl relative overflow-hidden space-y-8">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-bold text-gold-600 uppercase tracking-widest block">Executive Address #2</span>
            <h2 className="font-serif font-extrabold text-2xl sm:text-4xl text-navy-950 mt-1">
              {lang === 'hi' ? secretaryMessage.title : "Secretary's Message (सचिव का संदेश)"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Secretary Profile */}
            <div className="lg:col-span-4 p-6 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white shadow-xl space-y-6">
              <div className="relative mx-auto w-full h-80 rounded-2xl overflow-hidden border-4 border-[#F59E0B] shadow-lg">
                <img
                  src={secretaryMessage.image}
                  alt={secretaryMessage.author}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center space-y-1.5">
                <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F59E0B] text-navy-950 uppercase tracking-wider">
                  {lang === 'hi' ? secretaryMessage.designation : 'General Secretary'}
                </span>
                <h3 className="font-serif font-extrabold text-xl text-white">
                  {lang === 'hi' ? secretaryMessage.authorHindi : secretaryMessage.author}
                </h3>
                <p className="text-[11px] text-gold-400 font-semibold uppercase">
                  {secretaryMessage.organization}
                </p>
                <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                  Social Reformer & Managing Trustee
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 text-center text-xs text-white font-serif italic">
                "{lang === 'hi' ? secretaryMessage.mottoHindi : secretaryMessage.mottoEnglish}"
              </div>
            </div>

            {/* Message Body */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-start space-x-3 border-b border-slate-100 pb-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-[#D97706] flex items-center justify-center text-lg shrink-0">
                  <FaQuoteLeft />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-navy-950">
                    {lang === 'hi' ? secretaryMessage.salutationHindi : secretaryMessage.salutation}
                  </h4>
                  <span className="text-[11px] text-slate-500 font-medium">
                    {lang === 'hi' ? secretaryMessage.greetingsHindi : secretaryMessage.greetings}
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-normal">
                {(lang === 'hi' ? secretaryMessage.paragraphsHindi : secretaryMessage.paragraphsEnglish).map((para, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                <div>
                  <p className="text-xs text-slate-500 italic">
                    {lang === 'hi' ? secretaryMessage.valedictionHindi : secretaryMessage.valedictionEnglish}
                  </p>
                  <p className="font-serif font-bold text-base text-navy-950 mt-0.5">
                    {lang === 'hi' ? secretaryMessage.authorHindi : secretaryMessage.author}
                  </p>
                  <p className="text-xs text-gold-600 font-semibold">
                    {lang === 'hi' ? secretaryMessage.designation : 'Secretary'}, Manju Aryan Educational & Welfare Society
                  </p>
                </div>
                <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200">
                  <FaCheckCircle className="text-emerald-600" />
                  <span>Verified Secretary Address</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
