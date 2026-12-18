import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaCheckCircle, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { FaArrowTrendUp } from 'react-icons/fa6';
import { fadeUp, slideLeft, slideRight } from '../../animations/variants';

// Inlined president message in clean English (Google Translate handles dynamic translation)
const presidentMessage = {
  title: "President's Message",
  author: "Akhilanand Prasad",
  designation: "President",
  organization: "Manju Aryan Educational & Welfare Society",
  salutation: "Dear Students, Parents, and Esteemed Members of the Community,",
  greetings: "Greetings.",
  paragraphs: [
    "It gives me immense pleasure and a deep sense of pride to connect with you as the President of the Manju Aryan Educational & Welfare Society. Our society was founded with a noble vision to empower every section of the community and contribute meaningfully to building a progressive nation.",
    "We firmly believe that the foundation of a prosperous society rests upon a strong, accessible, and inclusive educational system. Guided by this core philosophy, our Society is constantly striving for academic and social excellence. Our initiatives do not just focus on formal education; we are deeply committed to instilling strong moral values, discipline, and leadership qualities in our youth to prepare them as responsible future citizens.",
    "This transformative journey would not have been possible without the unwavering support of our mentors, dedicated faculty, management members, and well-wishers. I extend my heartfelt gratitude to everyone and assure you that our society will remain steadfast on this sacred path of education and social welfare.",
    "Let us all join hands to keep the flame of knowledge burning bright."
  ],
  motto: "Empowered Education, Prosperous Nation.",
  valediction: "Wishing you all a bright and successful future ahead.",
  image: "/akihilnanprasad98.jpeg"
};

export default function PresidentMessageSection() {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);

  const currentParagraphs = presidentMessage.paragraphs;
  const displayedParagraphs = isExpanded ? currentParagraphs : currentParagraphs.slice(0, 2);

  return (
    <section id="president-message-section" className="py-10 md:py-14 bg-white text-[#111827] relative overflow-hidden border-t border-slate-100">
      <div className="absolute top-0 right-0 w-full bg-[#1E40AF]/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full bg-[#F59E0B]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-full mx-auto px-6 sm:px-10 lg:px-16 relative z-10 space-y-6">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div className="space-y-1.5">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-navy-950 tracking-tight"
            >
              {presidentMessage.title}
            </motion.h2>
            <p className="text-xs sm:text-sm text-slate-600 font-sans">
              Vision and guidance from the President of Manju Aryan Educational &amp; Welfare Society
            </p>
          </div>
        </div>

        {/* Grid Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

          {/* Left Column: President Profile Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideRight}
            className="lg:col-span-4 flex flex-col"
          >
            <div className="p-6 md:p-7 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white shadow-xl border border-white/10 relative overflow-hidden flex flex-col justify-between h-full space-y-5">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#B91C1C]/15 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-4">
                <div className="relative mx-auto w-full h-64 sm:h-80 rounded-2xl overflow-hidden border-4 border-[#B91C1C] shadow-xl group shrink-0">
                  <img
                    src={presidentMessage.image}
                    alt={presidentMessage.author}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-60" />
                </div>

                <div className="text-center space-y-1.5">
                  <h3 className="font-extrabold text-xl sm:text-2xl text-white">
                    {presidentMessage.author}
                  </h3>
                  <p className="text-[17px] text-yellow-400 font-extrabold uppercase tracking-wider">
                    {presidentMessage.designation}
                  </p>
                  <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                    {presidentMessage.organization}
                  </p>
                </div>
              </div>

              {/* Motto Badge */}
              <div className="p-3 rounded-xl bg-white/10 border border-white/15 text-center space-y-0.5">
                <span className="text-[9px] text-red-700 uppercase font-bold tracking-widest block">Core Philosophy</span>
                <p className="text-xs text-white font-bold italic">
                  "{presidentMessage.motto}"
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Full Message Body */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideLeft}
            className="lg:col-span-8 flex flex-col"
          >
            <div className="p-6 sm:p-8 md:p-9 flex-1 flex flex-col justify-between space-y-4">

              <div className="space-y-4">
                {/* Salutation & Quote Header */}
                <div className="flex items-start space-x-3 border-b border-slate-100 pb-3">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-[#B91C1C] flex items-center justify-center text-lg shrink-0">
                    <FaQuoteLeft />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-navy-950">
                      {presidentMessage.salutation}
                    </h4>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {presidentMessage.greetings}
                    </span>
                  </div>
                </div>

                {/* Paragraphs List */}
                <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-normal text-justify">
                  {displayedParagraphs.map((para, idx) => (
                    <p key={idx} className="leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                {/* Read More / Read Less Toggle & Page Link */}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {currentParagraphs.length > 2 && (
                    <button
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy-900 hover:text-red-700 transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? 'Show Less' : 'Expand'}</span>
                      {isExpanded ? <FaChevronUp className="text-[10px]" /> : <FaChevronDown className="text-[10px]" />}
                    </button>
                  )}
                  <span className="text-slate-300 hidden sm:inline">•</span>
                  <button
                    onClick={() => navigate('/leadership-messages#president-message')}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy-900 hover:text-red-700 transition-colors cursor-pointer"
                  >
                    {/* <span>Read Full Message Page</span> */}
                    {/* <FaArrowTrendUp className="text-[10px]" /> */}
                  </button>
                </div>
              </div>

              {/* Signature Valediction Block */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                <div>
                  <p className="text-xs text-slate-500 italic">
                    {presidentMessage.valediction}
                  </p>
                  <p className="font-bold text-base text-navy-950 mt-0.5">
                    [{presidentMessage.author}]
                  </p>
                  <p className="text-xs text-red-700 font-semibold">
                    {presidentMessage.designation}, Manju Aryan Educational &amp; Welfare Society
                  </p>
                </div>

                <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200">
                  <FaCheckCircle className="text-emerald-600" />
                  <span>Verified Executive Message</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
