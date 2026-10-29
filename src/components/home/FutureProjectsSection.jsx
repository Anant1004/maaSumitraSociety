import React from 'react';
import { motion } from 'framer-motion';
import { FaRocket, FaBuilding, FaTag, FaCalendarAlt } from 'react-icons/fa';
import { FUTURE_PROJECTS } from '../../constants/societyData';
import { fadeUp, staggerContainer } from '../../animations/variants';

export default function FutureProjectsSection() {
  return (
    <section className="py-32 bg-[#050B14] bg-grid-pattern text-white relative overflow-hidden">
      {/* Blue Ambient Glow */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-[#1E40AF]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-20">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="inline-flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-extrabold bg-[#1E40AF]/20 text-[#60A5FA] border border-[#1E40AF]/30 uppercase tracking-wider shadow-lg">
              <FaRocket className="text-sm text-[#F59E0B]" /> <span>Blueprint 2026–2030 Roadmap</span>
            </span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight"
          >
            Future <span className="text-gradient-blue">Projects & Expansion</span>
          </motion.h2>

          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-base sm:text-lg text-slate-300 font-sans font-light"
          >
            Pioneering next-generation smart campus expansions, AI research labs, auditorium, and multi-specialty hospital.
          </motion.p>
        </div>

        {/* 3 Grid Blueprint Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {FUTURE_PROJECTS.map((project, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              custom={idx}
              className="rounded-3xl glass-card-dark-premium border border-white/15 overflow-hidden group hover:shadow-2xl hover:-translate-y-2.5 transition-all duration-500 flex flex-col justify-between card-shine"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/40 to-transparent" />

                <span className="absolute top-4 right-4 px-4 py-1.5 rounded-full text-xs font-extrabold bg-[#0F172A] text-[#F59E0B] shadow-xl border border-[#F59E0B]/40 flex items-center space-x-1.5">
                  <FaCalendarAlt className="text-xs" />
                  <span>{project.year}</span>
                </span>

                <span className="absolute bottom-4 left-6 text-xs font-bold text-[#60A5FA] uppercase tracking-wider">
                  {project.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-8 space-y-5 flex-grow flex flex-col justify-between">
                <h3 className="font-heading font-extrabold text-2xl text-white group-hover:text-[#60A5FA] transition-colors leading-snug">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  {project.desc}
                </p>

                {project.category === "Community Healthcare" && (
                  <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300 leading-tight">
                    <strong>Statutory Notice:</strong> Proposed healthcare facility under planning. Subject to State Essentiality Certification &amp; NMC regulatory approvals.
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[11px] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 font-semibold">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
