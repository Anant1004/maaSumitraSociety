import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaQuoteLeft, FaCheckCircle, FaChevronDown, FaChevronUp
} from 'react-icons/fa';
import { FaArrowTrendUp } from 'react-icons/fa6';
import { fadeUp } from '../../animations/variants';

// Inlined secretary message in clean English (Google Translate handles dynamic translation)
const secretaryMessage = {
  title: "Secretary's Message",
  author: "Dhaneshwar Kumar Thakur",
  designation: "Secretary",
  organization: "Manju Aryan Educational & Welfare Society",
  salutation: "Dear Friends, Well-wishers, and Respected Members of the Society,",
  greetings: "Greetings.",
  paragraphs: [
    "It is a matter of immense pride and privilege for me to connect with you as the Secretary of the Manju Aryan Educational & Welfare Society. The core mission of our society is to provide quality education, accessible healthcare, and means of self-reliance to every section of society, especially the underprivileged and needy families.",
    "We firmly believe that education is not just about learning letters, but the most powerful medium for character building and driving positive social change. Guided by this vision, through our comprehensive educational programs and community initiatives, we are empowering the youth with quality education and skill development, preparing them for future challenges. Our Society is deeply committed to fostering an inclusive learning environment that ensures the holistic development of our students.",
    "This journey would not have been possible without the selfless support and dedication of our board members, faculty, volunteers, and donors. Your trust is our greatest strength. We stand fully committed to expanding our horizons and realizing this grand educational and social vision.",
    "Let us join hands to build an inclusive and prosperous society where every individual has an equal opportunity to thrive."
  ],
  motto: "Empowered Education, Prosperous Society.",
  valediction: "With warm regards and best wishes,",
  image: "/dhaneswarthakur.jpeg",
  targetPage: '/leadership-messages#secretary-message',
  targetPageLabel: 'Read Full Society Leadership Page',
  portalUrl: '/about-society',
  portalLabel: 'Learn More About Society →'
};

export default function SecretaryMessageSection() {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);

  const displayedParagraphs = isExpanded ? secretaryMessage.paragraphs : secretaryMessage.paragraphs.slice(0, 2);

  return (
    <section id="secretary-message-section" className="py-10 md:py-14 bg-white text-[#111827] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] bg-[#1E40AF]/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] bg-[#F59E0B]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-full mx-auto px-6 sm:px-10 lg:px-16 relative z-10 space-y-6">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-4 pt-2">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
              <span>Manju Aryan Educational &amp; Welfare Society</span>
            </div>
            <motion.h2
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-extrabold text-2xl sm:text-3xl lg:text-4xl text-navy-950 tracking-tight"
            >
              {secretaryMessage.title}
            </motion.h2>
            <p className="text-xs sm:text-sm text-slate-600 font-sans">
              Vision and message from the Secretary of Manju Aryan Educational &amp; Welfare Society
            </p>
          </div>
        </div>

        {/* Grid Content Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key="content-society"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
          >

            {/* Left Column: Leader Profile Card */}
            <div className="lg:col-span-4 flex flex-col">
              <div className="p-6 md:p-7 rounded-3xl bg-gradient-to-br from-[#1e233f] via-[#3e4d2e] to-[#021031] text-white shadow-xl border border-white/10 relative overflow-hidden flex flex-col justify-between h-full space-y-5">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#F59E0B]/15 rounded-full blur-2xl pointer-events-none" />

                <div className="space-y-4">
                  <div className="relative mx-auto w-full h-64 sm:h-80 rounded-2xl overflow-hidden border-4 border-[#B91C1C] shadow-xl group shrink-0 bg-slate-800">
                    <img
                      src={secretaryMessage.image}
                      alt={secretaryMessage.author}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-60" />
                  </div>

                  <div className="text-center space-y-1.5">
                    <h3 className="font-extrabold text-xl sm:text-2xl text-white">
                      {secretaryMessage.author}
                    </h3>
                    <p className="text-[17px] text-red-700 font-semibold uppercase tracking-wider">
                      {secretaryMessage.organization}
                    </p>
                    <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                      Social Reformer &amp; Managing Trustee
                    </p>
                  </div>
                </div>

                {/* Motto Badge */}
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 text-center space-y-1">
                  <span className="text-[9px] text-red-700 uppercase font-bold tracking-widest block">Philosophy</span>
                  <p className="text-xs text-white font-bold italic leading-relaxed">
                    "{secretaryMessage.motto}"
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Full Message Body */}
            <div className="lg:col-span-8 flex flex-col">
              <div className="p-6 sm:p-8 md:p-9 flex-1 flex flex-col justify-between space-y-4 bg-slate-50/70 rounded-3xl border border-slate-200/80 shadow-sm">
                <div className="space-y-4">

                  {/* Salutation & Quote Header */}
                  <div className="flex items-start space-x-3 border-b border-slate-200/80 pb-3">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-[#B91C1C] flex items-center justify-center text-lg shrink-0">
                      <FaQuoteLeft />
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-navy-950">
                        {secretaryMessage.salutation}
                      </h4>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {secretaryMessage.greetings}
                      </span>
                    </div>
                  </div>

                  {/* Paragraphs List */}
                  <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-normal">
                    {displayedParagraphs.map((para, idx) => (
                      <p key={idx} className="leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Read More / Read Less Toggle & Page Link */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    {secretaryMessage.paragraphs.length > 2 && (
                      <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy-900 hover:text-red-700 transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? 'Show Less' : 'Expand Message'}</span>
                        {isExpanded ? <FaChevronUp className="text-[10px]" /> : <FaChevronDown className="text-[10px]" />}
                      </button>
                    )}
                    <span className="text-slate-300 hidden sm:inline">•</span>
                    <button
                      onClick={() => navigate(secretaryMessage.targetPage)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy-900 hover:text-red-700 transition-colors cursor-pointer"
                    >
                      <span>{secretaryMessage.targetPageLabel}</span>
                      <FaArrowTrendUp className="text-[10px]" />
                    </button>
                    <span className="text-slate-300 hidden sm:inline">•</span>
                    <button
                      onClick={() => navigate(secretaryMessage.portalUrl)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#161F4C] hover:text-[#B91C1C] transition-colors cursor-pointer"
                    >
                      <span>{secretaryMessage.portalLabel}</span>
                    </button>
                  </div>
                </div>

                {/* Signature Valediction Block */}
                <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                  <div>
                    <p className="text-xs text-slate-500 italic">
                      {secretaryMessage.valediction}
                    </p>
                    <p className="font-bold text-base text-navy-950 mt-0.5">
                      {secretaryMessage.author}
                    </p>
                    <p className="text-xs text-red-700 font-semibold">
                      {secretaryMessage.designation}, {secretaryMessage.organization}
                    </p>
                  </div>

                  <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 shadow-sm">
                    <FaCheckCircle className="text-emerald-600" />
                    <span>Verified Executive &amp; Leadership Message</span>
                  </div>
                </div>

              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
