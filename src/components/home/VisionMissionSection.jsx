import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaUsers, FaEye, FaBullseye, FaHandsHelping, FaCheckCircle, 
  FaArrowRight, FaGraduationCap, FaLandmark, FaHeart, FaCompass
} from 'react-icons/fa';
import { fadeUp, zoomIn } from '../../animations/variants';

export default function VisionMissionSection() {
  const navigate = useNavigate();

  return (
    <section id="vision-mission-section" className="py-14 md:py-20 bg-slate-50 text-[#111827] relative overflow-hidden">
      {/* Background subtle watermark & radial glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-full mx-auto px-4 sm:px-8 lg:px-16 relative z-10 space-y-12">

        {/* Header Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          
          {/* Title & Subtitle Left */}
          <div className="space-y-3">
            {/* Pill Badge */}
            {/* <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="inline-flex items-center space-x-2 px-4 py-1 rounded-full text-xs font-bold bg-red-50 text-[#990000] border border-red-200 uppercase tracking-wider"
            >
              <FaUsers className="text-[#990000] text-xs" />
              <span>हमारा संकल्प • OUR COMMITMENT</span>
            </motion.div> */}

            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="font-serif font-extrabold text-2xl sm:text-3xl lg:text-4xl text-navy-950 tracking-tight leading-none"
            >
              Our Vision & Mission:
              <span className="text-[#990000] font-sans font-bold">विज़न एवं लक्ष्य</span>
            </motion.h2>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-sm sm:text-base text-slate-600 font-sans max-w-xl pt-1"
            >
              Guiding higher education, medical expansion, and community welfare across Jharkhand.
            </motion.p>
          </div>

          {/* Top Right Action Button */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="shrink-0"
          >
            <button
              onClick={() => navigate('/vision-mission')}
              className="px-6 py-3.5 rounded-full bg-[#0B1727] text-white hover:bg-navy-900 font-bold text-xs shadow-xl transition-all flex items-center gap-3 border border-slate-800 group cursor-pointer"
            >
              <span>Read Full Details (विस्तार से पढ़ें)</span>
              <div className="w-7 h-7 rounded-full bg-[#F59E0B] text-navy-950 flex items-center justify-center text-xs group-hover:translate-x-1 transition-transform">
                <FaArrowRight />
              </div>
            </button>
          </motion.div>

        </div>

        {/* 3 Executive Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">

          {/* CARD 1: OUR VISION (NAVY & GOLD THEME) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={zoomIn}
            className="bg-white rounded-3xl p-8 border border-slate-200 border-b-4 border-b-[#1E40AF] shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden group hover:shadow-2xl transition-all"
          >
            {/* Watermark Icon */}
            <div className="absolute top-4 right-4 w-24 h-24 bg-blue-50/60 rounded-full flex items-center justify-center text-blue-200/50 pointer-events-none text-4xl">
              <FaCompass />
            </div>

            <div className="space-y-6 relative z-10">
              {/* Header */}
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full bg-navy-950 text-white flex items-center justify-center text-2xl shadow-md border-2 border-gold-400 shrink-0">
                  <FaEye className="text-[#F59E0B]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#1E40AF] uppercase tracking-widest block">
                    01 • FUTURE ROADMAP
                  </span>
                  <h3 className="font-serif font-extrabold text-2xl text-navy-950">
                    Our Vision
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                Equal opportunities in medical and technical education through establishing world-class campuses:
              </p>

              {/* Bullet Points */}
              <ul className="space-y-3 text-xs text-slate-800 font-semibold pt-1">
                <li className="flex items-start space-x-2.5">
                  <FaCheckCircle className="text-[#F59E0B] text-sm shrink-0 mt-0.5" />
                  <span>B.Sc. Nursing & ANM/GNM Colleges</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <FaCheckCircle className="text-[#F59E0B] text-sm shrink-0 mt-0.5" />
                  <span>Paramedical & Allied Health Sciences</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <FaCheckCircle className="text-[#F59E0B] text-sm shrink-0 mt-0.5" />
                  <span>Autonomous Research University</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => navigate('/vision-mission#vision')}
              className="text-xs font-bold text-[#1E40AF] hover:text-navy-950 transition-colors flex items-center gap-1.5 pt-4 border-t border-slate-100 group/link"
            >
              <span>Explore Vision Details</span>
              <FaArrowRight className="text-[10px] group-hover/link:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* CARD 2: OUR MISSION (CENTER HIGHLIGHT CARD - MIDNIGHT NAVY & GOLD THEME) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={zoomIn}
            className="bg-[#0B1727] text-white rounded-3xl p-8 border border-navy-800 border-b-4 border-b-[#F59E0B] shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden group hover:scale-[1.02] transition-all"
          >
            {/* Ambient Accent inside Center Card */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#F59E0B]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              {/* Header */}
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full bg-[#F59E0B] text-navy-950 flex items-center justify-center text-2xl shadow-md border-2 border-amber-300 shrink-0">
                  <FaBullseye className="text-[#990000]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
                    02 • CORE PURPOSE
                  </span>
                  <h3 className="font-serif font-extrabold text-2xl text-white">
                    Our Mission
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                Providing quality higher education in underserved regions of Jharkhand while empowering youth to become self-reliant, skilled, and socially responsible citizens.
              </p>

              {/* Bullet Points */}
              <ul className="space-y-3 text-xs text-slate-200 font-semibold pt-1">
                <li className="flex items-start space-x-2.5">
                  <FaCheckCircle className="text-[#F59E0B] text-sm shrink-0 mt-0.5" />
                  <span>Quality Higher & Vocational Education</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <FaCheckCircle className="text-[#F59E0B] text-sm shrink-0 mt-0.5" />
                  <span>Youth Skill & Self-Reliance Building</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <FaCheckCircle className="text-[#F59E0B] text-sm shrink-0 mt-0.5" />
                  <span>Inclusive Community Outreach</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => navigate('/vision-mission#mission')}
              className="text-xs font-bold text-amber-400 hover:text-white transition-colors flex items-center gap-1.5 pt-4 border-t border-white/10 group/link"
            >
              <span>Explore Mission Details</span>
              <FaArrowRight className="text-[10px] group-hover/link:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* CARD 3: SOCIAL PROJECTS (INSTITUTIONAL MAROON & GOLD THEME) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={zoomIn}
            className="bg-white rounded-3xl p-8 border border-slate-200 border-b-4 border-b-[#990000] shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden group hover:shadow-2xl transition-all"
          >
            {/* Watermark Icon */}
            <div className="absolute top-4 right-4 w-24 h-24 bg-red-50/60 rounded-full flex items-center justify-center text-red-200/50 pointer-events-none text-4xl">
              <FaHandsHelping />
            </div>

            <div className="space-y-6 relative z-10">
              {/* Header */}
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full bg-[#990000] text-white flex items-center justify-center text-2xl shadow-md border-2 border-gold-400 shrink-0">
                  <FaHandsHelping className="text-[#F59E0B]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#990000] uppercase tracking-widest block">
                    03 • SOCIAL INITIATIVES
                  </span>
                  <h3 className="font-serif font-extrabold text-2xl text-navy-950">
                    Social Projects
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                Extending our compassionate mission beyond education through long-term welfare projects:
              </p>

              {/* Bullet Points */}
              <ul className="space-y-3 text-xs text-slate-800 font-semibold pt-1">
                <li className="flex items-start space-x-2.5">
                  <FaCheckCircle className="text-[#990000] text-sm shrink-0 mt-0.5" />
                  <span>Orphanage for Abandoned Children</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <FaCheckCircle className="text-[#990000] text-sm shrink-0 mt-0.5" />
                  <span>Old Age Home for Senior Citizens</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <FaCheckCircle className="text-[#990000] text-sm shrink-0 mt-0.5" />
                  <span>Gaushala (Modern Cow Shelter)</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => navigate('/vision-mission#social-projects')}
              className="text-xs font-bold text-[#990000] hover:text-navy-950 transition-colors flex items-center gap-1.5 pt-4 border-t border-slate-100 group/link"
            >
              <span>Explore Social Projects</span>
              <FaArrowRight className="text-[10px] group-hover/link:translate-x-1 transition-transform" />
            </button>
          </motion.div>

        </div>

        {/* Bottom Metrics Counter Bar */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 lg:divide-x divide-slate-100"
        >
          {/* Stat 1 */}
          <div className="flex items-center space-x-4 pt-2 lg:pt-0 lg:px-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#D97706] flex items-center justify-center text-xl shrink-0">
              <FaGraduationCap />
            </div>
            <div>
              <div className="font-serif font-extrabold text-xl text-navy-950">15+ Years</div>
              <div className="text-[11px] text-slate-500 font-medium">Of Dedicated Service</div>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-center space-x-4 pt-2 lg:pt-0 lg:px-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#D97706] flex items-center justify-center text-xl shrink-0">
              <FaUsers />
            </div>
            <div>
              <div className="font-serif font-extrabold text-xl text-navy-950">Thousands</div>
              <div className="text-[11px] text-slate-500 font-medium">Of Lives Impacted</div>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex items-center space-x-4 pt-2 lg:pt-0 lg:px-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#D97706] flex items-center justify-center text-xl shrink-0">
              <FaLandmark />
            </div>
            <div>
              <div className="font-serif font-extrabold text-xl text-navy-950">World-Class</div>
              <div className="text-[11px] text-slate-500 font-medium">Institutions in Progress</div>
            </div>
          </div>

          {/* Stat 4 */}
          <div className="flex items-center space-x-4 pt-2 lg:pt-0 lg:px-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#D97706] flex items-center justify-center text-xl shrink-0">
              <FaHeart />
            </div>
            <div>
              <div className="font-serif font-extrabold text-xl text-navy-950">Community First</div>
              <div className="text-[11px] text-slate-500 font-medium">Always & Forever</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
