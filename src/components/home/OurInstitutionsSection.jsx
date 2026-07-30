import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaUniversity, FaSchool, FaHeartbeat, FaRegLightbulb, 
  FaGraduationCap, FaUserTie, FaBook, FaChevronRight, FaStar 
} from 'react-icons/fa';
import { INSTITUTIONS } from '../../constants/societyData';
import { fadeUp, staggerContainer } from '../../animations/variants';

export default function OurInstitutionsSection({ onOpenApplyModal }) {
  return (
    <section className="py-32 bg-mesh-light bg-grid-pattern-dark text-[#111827] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-20">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="inline-flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-extrabold bg-[#1E40AF]/10 text-[#1E40AF] border border-[#1E40AF]/20 uppercase tracking-wider shadow-sm">
              <FaUniversity className="text-[#F59E0B]" /> <span>Academic Wings & Campuses</span>
            </span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#0F172A] tracking-tight leading-tight"
          >
            Our Premier <span className="text-gradient-blue">Institutions</span>
          </motion.h2>

          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-base sm:text-lg text-slate-600 font-sans font-light"
          >
            Managing top-tier higher education degree colleges, public schools, paramedical institutes, and vocational centers.
          </motion.p>
        </div>

        {/* 4 Institutions Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {INSTITUTIONS.map((inst, idx) => (
            <motion.div
              key={inst.id}
              variants={fadeUp}
              custom={idx}
              className="rounded-3xl glass-card-premium border border-white/90 shadow-2xl overflow-hidden group hover:shadow-2xl hover:-translate-y-2.5 transition-all duration-500 flex flex-col justify-between card-shine"
            >
              {/* Image Banner Container */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={inst.image}
                  alt={inst.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent" />
                
                {/* Badge */}
                <span className="absolute top-4 right-4 px-4 py-1.5 rounded-full text-xs font-extrabold bg-[#F59E0B] text-[#0F172A] shadow-xl">
                  {inst.badge}
                </span>

                {/* Institution Overlay */}
                <div className="absolute bottom-5 left-6 right-6 text-white space-y-1">
                  <span className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider block">{inst.category}</span>
                  <h3 className="font-heading font-extrabold text-2xl md:text-3xl text-white tracking-tight leading-snug">
                    {inst.name}
                  </h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-8 space-y-6 flex-grow flex flex-col justify-between">
                <p className="text-sm text-slate-600 leading-relaxed font-light">
                  {inst.shortDesc}
                </p>

                {/* Stats Pill */}
                <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
                  <div>
                    <span className="font-heading font-extrabold text-base text-[#0F172A] block">{inst.stats.students}</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Students</span>
                  </div>
                  <div>
                    <span className="font-heading font-extrabold text-base text-[#0F172A] block">{inst.stats.courses}</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Courses</span>
                  </div>
                  <div>
                    <span className="font-heading font-extrabold text-base text-[#0F172A] block">{inst.stats.faculty}</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Faculty</span>
                  </div>
                </div>

                {/* Features Tags */}
                <div className="flex flex-wrap gap-2">
                  {inst.features.map((f, fIdx) => (
                    <span key={fIdx} className="text-xs px-3 py-1.5 rounded-xl bg-[#1E40AF]/10 text-[#1E40AF] font-semibold border border-[#1E40AF]/20">
                      • {f}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-4 pt-3 border-t border-slate-100">
                  <Link
                    to={inst.link}
                    className="flex-1 text-center py-3.5 rounded-2xl bg-[#0F172A] hover:bg-[#1E40AF] text-white font-semibold text-xs shadow-md transition-colors flex items-center justify-center space-x-1"
                  >
                    <span>View Details</span>
                    <FaChevronRight className="text-[10px]" />
                  </Link>

                  <button
                    onClick={() => onOpenApplyModal(inst.name)}
                    className="flex-1 text-center py-3.5 rounded-2xl btn-accent-gradient text-[#0F172A] font-extrabold text-xs shadow-md hover:scale-105 transition-all"
                  >
                    <span>Apply Admission</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
