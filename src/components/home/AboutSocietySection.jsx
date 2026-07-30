import React from 'react';
import { motion } from 'framer-motion';
import {
  FaBookReader, FaUsers, FaLaptopCode, FaHeartbeat, FaCheckCircle,
  FaHistory, FaShieldAlt, FaAward, FaBuilding, FaRibbon
} from 'react-icons/fa';
import { ABOUT_SOCIETY, SOCIETY_INFO } from '../../constants/societyData';
import { fadeUp, slideLeft, slideRight, staggerContainer } from '../../animations/variants';

export default function AboutSocietySection() {
  return (
    <section id="about-section" className="py-36 bg-mesh-light bg-dot-grid-dark bg-[#090D16]/5 text-[#111827] relative overflow-hidden">
      {/* Ambient Radial Spotlights */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#1E40AF]/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#F59E0B]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-20">
          {/* <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="inline-flex items-center space-x-2.5 px-5 py-2 rounded-full text-xs font-semibold bg-[#1E40AF]/10 text-[#1E40AF] border border-[#1E40AF]/20 uppercase tracking-widest shadow-sm">
              <FaShieldAlt className="text-xs text-[#F59E0B]" />
              <span>About Manju Aryan Society</span>
            </span>
          </motion.div> */}

          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[#0F172A] tracking-tight leading-[1.12]"
          >
            A Quarter Century of <span className="text-gradient-red">Academic Leadership</span> & Welfare
          </motion.h2>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-base sm:text-xl text-slate-600 leading-relaxed font-sans font-light tracking-wide"
          >
            {ABOUT_SOCIETY.subtitle}
          </motion.p>
        </div>

        {/* Asymmetrical Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Narrative Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideRight}
            className="lg:col-span-7 space-y-8"
          >
            <div className="p-9 md:p-12 rounded-3xl card-apple-glass border border-white shadow-2xl space-y-8 relative overflow-hidden card-apple-shine">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#F59E0B]/20 to-transparent rounded-bl-full pointer-events-none" />

              <div className="flex items-center space-x-3.5">
                <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center text-xl font-extrabold shadow-lg">
                  <FaRibbon />
                </div>
                <h3 className="font-heading font-extrabold text-2xl md:text-3xl text-[#0F172A] tracking-tight">
                  {ABOUT_SOCIETY.title}
                </h3>
              </div>

              <p className="text-sm md:text-base text-slate-600 leading-relaxed font-light">
                {ABOUT_SOCIETY.description}
              </p>

              {/* Highlights Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200/80">
                <div className="flex items-center space-x-3 text-xs sm:text-sm font-semibold text-[#0F172A] p-3 rounded-2xl bg-slate-50 border border-slate-200/60 shadow-xs">
                  <FaCheckCircle className="text-[#F59E0B] text-lg shrink-0" />
                  <span>UGC & University Affiliated Degrees</span>
                </div>
                <div className="flex items-center space-x-3 text-xs sm:text-sm font-semibold text-[#0F172A] p-3 rounded-2xl bg-slate-50 border border-slate-200/60 shadow-xs">
                  <FaCheckCircle className="text-[#F59E0B] text-lg shrink-0" />
                  <span>80G Tax Exemption NGO Certified</span>
                </div>
                <div className="flex items-center space-x-3 text-xs sm:text-sm font-semibold text-[#0F172A] p-3 rounded-2xl bg-slate-50 border border-slate-200/60 shadow-xs">
                  <FaCheckCircle className="text-[#F59E0B] text-lg shrink-0" />
                  <span>50+ Adopted Rural Villages</span>
                </div>
                <div className="flex items-center space-x-3 text-xs sm:text-sm font-semibold text-[#0F172A] p-3 rounded-2xl bg-slate-50 border border-slate-200/60 shadow-xs">
                  <FaCheckCircle className="text-[#F59E0B] text-lg shrink-0" />
                  <span>100% Merit & Gender Scholarships</span>
                </div>
              </div>
            </div>

            {/* Historical Timeline Strip */}
            <div className="p-8 rounded-3xl bg-[#0F172A] text-white shadow-2xl space-y-5 border border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-[#F59E0B] font-heading font-extrabold text-xs uppercase tracking-widest">
                  <FaHistory /> <span>Historical Growth Milestones</span>
                </div>
                <span className="text-xs text-slate-400 font-mono">1999 – 2026</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                {ABOUT_SOCIETY.milestones.slice(0, 3).map((m, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:border-[#F59E0B]/40 transition-colors">
                    <span className="font-heading font-extrabold text-[#F59E0B] text-lg block">{m.year}</span>
                    <span className="text-slate-300 font-light mt-1 block">{m.event}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Core Value Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="lg:col-span-5 space-y-5"
          >
            {ABOUT_SOCIETY.coreValues.map((val, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                custom={idx}
                className="p-7 rounded-3xl card-apple-glass border border-white/90 shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group card-apple-shine"
              >
                <div className="flex items-start space-x-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#1E40AF]/10 group-hover:bg-[#1E40AF] text-[#1E40AF] group-hover:text-white flex items-center justify-center text-2xl shrink-0 transition-all duration-300 shadow-md">
                    {val.icon === 'FaBookReader' && <FaBookReader />}
                    {val.icon === 'FaUsers' && <FaUsers />}
                    {val.icon === 'FaLaptopCode' && <FaLaptopCode />}
                    {val.icon === 'FaHeartbeat' && <FaHeartbeat />}
                  </div>
                  <div>
                    <h4 className="font-heading font-extrabold text-xl text-[#0F172A] group-hover:text-[#1E40AF] transition-colors">
                      {val.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed font-light">
                      {val.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
