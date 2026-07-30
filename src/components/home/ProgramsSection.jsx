import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaBook, FaAtom, FaCalculator, FaChalkboardTeacher, FaUniversity, 
  FaMicroscope, FaChartLine, FaUserNurse, FaHospitalUser, FaPills, 
  FaLaptop, FaChargingStation, FaCut, FaGraduationCap, FaChevronRight 
} from 'react-icons/fa';
import { PROGRAMS } from '../../constants/societyData';
import { fadeUp } from '../../animations/variants';

export default function ProgramsSection({ onOpenApplyModal }) {
  const [activeTab, setActiveTab] = useState(PROGRAMS[0].id);

  const currentCategory = PROGRAMS.find((p) => p.id === activeTab) || PROGRAMS[0];

  return (
    <section className="py-32 bg-mesh-light bg-grid-pattern-dark text-[#111827] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-16">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="inline-flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-extrabold bg-[#1E40AF]/10 text-[#1E40AF] border border-[#1E40AF]/20 uppercase tracking-wider shadow-sm">
              <FaGraduationCap className="text-[#F59E0B]" /> <span>Academic Courses Explorer</span>
            </span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#0F172A] tracking-tight leading-tight"
          >
            Programs & <span className="text-gradient-blue">Curriculum</span>
          </motion.h2>

          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-base sm:text-lg text-slate-600 font-sans font-light"
          >
            Explore UGC-recognized undergraduate, postgraduate, paramedical, and vocational skill certifications.
          </motion.p>
        </div>

        {/* Category Tabs Pill Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-16">
          {PROGRAMS.map((prog) => (
            <button
              key={prog.id}
              onClick={() => setActiveTab(prog.id)}
              className={`px-7 py-3.5 rounded-2xl text-xs md:text-sm font-heading font-bold transition-all duration-300 shadow-md ${
                activeTab === prog.id
                  ? 'bg-[#1E40AF] text-white shadow-xl scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {prog.category}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {currentCategory.courses.map((course, idx) => (
              <div
                key={idx}
                className="p-7 rounded-3xl glass-card-premium border border-white/90 shadow-xl hover:shadow-2xl hover:-translate-y-2.5 transition-all duration-300 flex flex-col justify-between group card-shine"
              >
                <div className="space-y-4">
                  {/* Icon & Code Badge */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-[#1E40AF]/10 group-hover:bg-[#1E40AF] text-[#1E40AF] group-hover:text-white flex items-center justify-center text-2xl transition-all duration-300 shadow-sm">
                      {course.icon === 'FaBook' && <FaBook />}
                      {course.icon === 'FaAtom' && <FaAtom />}
                      {course.icon === 'FaCalculator' && <FaCalculator />}
                      {course.icon === 'FaChalkboardTeacher' && <FaChalkboardTeacher />}
                      {course.icon === 'FaUniversity' && <FaUniversity />}
                      {course.icon === 'FaMicroscope' && <FaMicroscope />}
                      {course.icon === 'FaChartLine' && <FaChartLine />}
                      {course.icon === 'FaUserNurse' && <FaUserNurse />}
                      {course.icon === 'FaHospitalUser' && <FaHospitalUser />}
                      {course.icon === 'FaPills' && <FaPills />}
                      {course.icon === 'FaLaptop' && <FaLaptop />}
                      {course.icon === 'FaChargingStation' && <FaChargingStation />}
                      {course.icon === 'FaCut' && <FaCut />}
                    </div>
                    <span className="px-3.5 py-1 rounded-full text-xs font-extrabold bg-[#F59E0B]/20 text-[#D97706] shadow-sm">
                      {course.code}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-xl text-[#0F172A] group-hover:text-[#1E40AF] transition-colors pt-1">
                    {course.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                    {course.desc}
                  </p>

                  <div className="pt-3 space-y-1.5 text-xs font-semibold text-slate-500 border-t border-slate-100">
                    <p>• Duration: <span className="text-[#0F172A] font-bold">{course.duration}</span></p>
                    <p>• Eligibility: <span className="text-[#0F172A] font-bold">{course.eligibility}</span></p>
                  </div>
                </div>

                <button
                  onClick={() => onOpenApplyModal(course.title)}
                  className="mt-8 w-full py-3.5 rounded-2xl bg-[#0F172A] hover:bg-[#1E40AF] text-white font-semibold text-xs transition-all shadow-md flex items-center justify-center space-x-1"
                >
                  <span>Apply Online</span>
                  <FaChevronRight className="text-[10px]" />
                </button>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
