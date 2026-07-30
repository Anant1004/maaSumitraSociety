import React from 'react';
import { motion } from 'framer-motion';
import { FaChalkboard, FaBookOpen, FaGraduationCap, FaLaptop, FaCheckCircle } from 'react-icons/fa';
import { INITIATIVES } from '../../constants/societyData';
import { fadeUp, staggerContainer } from '../../animations/variants';

export default function EducationalInitiativesSection() {
  return (
    <section className="py-32 bg-[#0F172A] bg-grid-pattern text-white relative overflow-hidden">
      {/* Glow orb */}
      <div className="absolute top-10 left-1/3 w-[500px] h-[500px] bg-[#1E40AF]/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-20">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="inline-flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-extrabold bg-[#60A5FA]/20 text-[#60A5FA] border border-[#60A5FA]/30 uppercase tracking-wider shadow-lg">
              <FaLaptop className="text-sm" /> <span>Digital & Rural Learning Drives</span>
            </span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight"
          >
            Educational <span className="text-gradient-blue">Initiatives</span>
          </motion.h2>

          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-base sm:text-lg text-slate-300 font-sans font-light"
          >
            Democratizing access to modern digital education and smart learning tools in rural schools.
          </motion.p>
        </div>

        {/* 3 Grid Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {INITIATIVES.education.map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              custom={idx}
              className="p-10 rounded-3xl glass-card-dark-premium border border-white/15 hover:border-[#60A5FA] transition-all duration-500 shadow-2xl group card-shine flex flex-col justify-between"
            >
              <div>
                <div className="w-16 h-16 rounded-2xl bg-[#1E40AF] text-white flex items-center justify-center text-3xl shadow-xl mb-8 group-hover:scale-110 transition-transform">
                  {item.icon === 'FaChalkboard' && <FaChalkboard />}
                  {item.icon === 'FaBookOpen' && <FaBookOpen />}
                  {item.icon === 'FaGraduationCap' && <FaGraduationCap />}
                </div>

                <h3 className="font-heading font-extrabold text-2xl text-white mb-4 group-hover:text-[#60A5FA] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex items-center space-x-2 text-xs font-semibold text-[#60A5FA]">
                <FaCheckCircle /> <span>Active Social Project</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
