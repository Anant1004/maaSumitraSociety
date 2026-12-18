import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaUserTie, FaGraduationCap, FaChevronDown, FaChevronUp, FaMedal } from 'react-icons/fa';
import { LEADERSHIP } from '../../constants/societyData';
import { fadeUp, slideLeft, slideRight } from '../../animations/variants';

export default function LeadershipMessagesSection() {
  const [expandedPresident, setExpandedPresident] = useState(false);
  const [expandedSecretary, setExpandedSecretary] = useState(false);

  return (
    <section className="py-32 bg-[#090E17] text-white relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-[#1E40AF]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[#F59E0B]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-20">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="inline-flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-extrabold bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30 uppercase tracking-wider shadow-lg">
              <FaUserTie /> <span>Executive Board Address</span>
            </span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight"
          >
            Leadership <span className="text-gradient-gold">Messages</span>
          </motion.h2>

          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-base sm:text-lg text-slate-300 font-sans font-light"
          >
            Words of vision and guidance from the leadership steering Manju Aryan Educational & Welfare Society.
          </motion.p>
        </div>

        {/* Side-by-Side Leadership Executive Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          
          {/* President Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideRight}
            className="p-8 md:p-12 rounded-3xl glass-card-dark-gold border border-[#F59E0B]/40 shadow-2xl relative flex flex-col justify-between card-shine"
          >
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="w-32 h-32 rounded-3xl overflow-hidden border-2 border-[#F59E0B] shadow-2xl shrink-0">
                  <img
                    src={LEADERSHIP.president.image}
                    alt={LEADERSHIP.president.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="text-center sm:text-left space-y-1.5">
                  <span className="px-4 py-1.5 rounded-full text-xs font-extrabold bg-[#F59E0B] text-[#0F172A] inline-block shadow-md">
                    {LEADERSHIP.president.title}
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl md:text-3xl text-white pt-1">
                    {LEADERSHIP.president.name}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-300 font-medium">
                    {LEADERSHIP.president.credentials}
                  </p>
                </div>
              </div>

              {/* Quote */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 italic text-slate-200 text-sm flex items-start space-x-3">
                <FaQuoteLeft className="text-[#F59E0B] text-2xl shrink-0" />
                <p className="font-light">"{LEADERSHIP.president.quote}"</p>
              </div>

              {/* Message */}
              <p className={`text-sm text-slate-300 leading-relaxed font-light text-justify ${expandedPresident ? '' : 'line-clamp-4'}`}>
                {LEADERSHIP.president.message}
              </p>
            </div>

            <button
              onClick={() => setExpandedPresident(!expandedPresident)}
              className="mt-6 text-xs text-[#F59E0B] font-extrabold hover:underline flex items-center space-x-1"
            >
              <span>{expandedPresident ? 'Read Less' : 'Read Full Address'}</span>
              {expandedPresident ? <FaChevronUp /> : <FaChevronDown />}
            </button>
          </motion.div>

          {/* Secretary Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideLeft}
            className="p-8 md:p-12 rounded-3xl glass-card-dark-premium border border-white/20 shadow-2xl relative flex flex-col justify-between card-shine"
          >
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="w-32 h-32 rounded-3xl overflow-hidden border-2 border-[#1E40AF] shadow-2xl shrink-0">
                  <img
                    src={LEADERSHIP.secretary.image}
                    alt={LEADERSHIP.secretary.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="text-center sm:text-left space-y-1.5">
                  <span className="px-4 py-1.5 rounded-full text-xs font-extrabold bg-[#1E40AF] text-white inline-block shadow-md">
                    {LEADERSHIP.secretary.title}
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl md:text-3xl text-white pt-1">
                    {LEADERSHIP.secretary.name}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-300 font-medium">
                    {LEADERSHIP.secretary.credentials}
                  </p>
                </div>
              </div>

              {/* Quote */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 italic text-slate-200 text-sm flex items-start space-x-3">
                <FaQuoteLeft className="text-[#60A5FA] text-2xl shrink-0" />
                <p className="font-light">"{LEADERSHIP.secretary.quote}"</p>
              </div>

              {/* Message */}
              <p className={`text-sm text-slate-300 leading-relaxed font-light text-justify ${expandedSecretary ? '' : 'line-clamp-4'}`}>
                {LEADERSHIP.secretary.message}
              </p>
            </div>

            <button
              onClick={() => setExpandedSecretary(!expandedSecretary)}
              className="mt-6 text-xs text-[#60A5FA] font-extrabold hover:underline flex items-center space-x-1"
            >
              <span>{expandedSecretary ? 'Read Less' : 'Read Full Address'}</span>
              {expandedSecretary ? <FaChevronUp /> : <FaChevronDown />}
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
