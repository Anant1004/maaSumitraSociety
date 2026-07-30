import React from 'react';
import { motion } from 'framer-motion';
import { FaEye, FaBullseye, FaCheckCircle, FaStar, FaShieldAlt } from 'react-icons/fa';
import { VISION_MISSION } from '../../constants/societyData';
import { fadeUp, zoomIn } from '../../animations/variants';

export default function VisionMissionSection() {
  return (
    <section className="py-32 bg-[#0B1329] text-white relative overflow-hidden">
      {/* Multi-layer glowing rings */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#1E40AF]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#F59E0B]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-20">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="inline-flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-extrabold bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30 uppercase tracking-wider shadow-lg">
              <FaStar className="text-xs" /> <span>Strategic Compass & Mandate</span>
            </span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight"
          >
            Our Vision & <span className="text-gradient-gold">Institutional Mission</span>
          </motion.h2>

          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-base sm:text-lg text-slate-300 font-sans font-light"
          >
            Guiding every student, professor, and community project towards transformational growth.
          </motion.p>
        </div>

        {/* Dual 3D-Like Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Card 1: Our Vision */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={zoomIn}
            custom={0}
            className="p-10 md:p-12 rounded-3xl glass-card-dark-premium border border-white/20 relative overflow-hidden shadow-2xl group hover:border-[#1E40AF] transition-all duration-500 card-shine"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#1E40AF]/25 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform duration-700" />
            
            <div className="w-16 h-16 rounded-2xl bg-[#1E40AF] text-white flex items-center justify-center text-3xl shadow-xl mb-8 group-hover:rotate-6 transition-transform">
              <FaEye />
            </div>

            <h3 className="font-heading font-extrabold text-3xl text-white mb-4">
              {VISION_MISSION.vision.title}
            </h3>

            <p className="text-slate-200 text-base leading-relaxed mb-8 font-light">
              "{VISION_MISSION.vision.statement}"
            </p>

            <div className="space-y-4 pt-6 border-t border-white/10">
              {VISION_MISSION.vision.points.map((pt, idx) => (
                <div key={idx} className="flex items-start space-x-3 text-sm text-slate-200">
                  <FaCheckCircle className="text-[#60A5FA] text-lg shrink-0 mt-0.5" />
                  <span className="font-light">{pt}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Our Mission */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={zoomIn}
            custom={1}
            className="p-10 md:p-12 rounded-3xl glass-card-dark-gold border border-[#F59E0B]/40 relative overflow-hidden shadow-2xl group hover:border-[#F59E0B] transition-all duration-500 card-shine"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#F59E0B]/25 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform duration-700" />
            
            <div className="w-16 h-16 rounded-2xl bg-[#F59E0B] text-[#0F172A] flex items-center justify-center text-3xl shadow-xl mb-8 group-hover:rotate-6 transition-transform">
              <FaBullseye />
            </div>

            <h3 className="font-heading font-extrabold text-3xl text-white mb-4">
              {VISION_MISSION.mission.title}
            </h3>

            <p className="text-slate-200 text-base leading-relaxed mb-8 font-light">
              "{VISION_MISSION.mission.statement}"
            </p>

            <div className="space-y-4 pt-6 border-t border-white/10">
              {VISION_MISSION.mission.points.map((pt, idx) => (
                <div key={idx} className="flex items-start space-x-3 text-sm text-slate-200">
                  <FaCheckCircle className="text-[#F59E0B] text-lg shrink-0 mt-0.5" />
                  <span className="font-light">{pt}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
