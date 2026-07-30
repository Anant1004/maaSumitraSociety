import React from 'react';
import { motion } from 'framer-motion';
import { FaStethoscope, FaAmbulance, FaBaby, FaHeartbeat, FaCheckCircle } from 'react-icons/fa';
import { INITIATIVES } from '../../constants/societyData';
import { fadeUp, staggerContainer } from '../../animations/variants';

export default function HealthcareSection() {
  return (
    <section className="py-32 bg-[#FFF8F8] text-[#111827] relative overflow-hidden">
      {/* Rose Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-20">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="inline-flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-extrabold bg-red-500/10 text-red-600 border border-red-500/20 uppercase tracking-wider shadow-sm">
              <FaHeartbeat className="text-sm" /> <span>Rural Medical Outreach</span>
            </span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#0F172A] tracking-tight leading-tight"
          >
            Healthcare <span className="text-red-600">Missions</span>
          </motion.h2>

          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-base sm:text-lg text-slate-600 font-sans font-light"
          >
            Extending free emergency diagnostics, doctor consultations, and essential medicine to remote hamlets.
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
          {INITIATIVES.healthcare.map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              custom={idx}
              className="p-10 rounded-3xl bg-white border border-red-100 hover:border-red-500 shadow-xl hover:shadow-2xl hover:-translate-y-2.5 transition-all duration-500 group card-shine flex flex-col justify-between"
            >
              <div>
                <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white flex items-center justify-center text-3xl shadow-md mb-8 transition-colors">
                  {item.icon === 'FaStethoscope' && <FaStethoscope />}
                  {item.icon === 'FaAmbulance' && <FaAmbulance />}
                  {item.icon === 'FaBaby' && <FaBaby />}
                </div>

                <h3 className="font-heading font-extrabold text-2xl text-[#0F172A] mb-4 group-hover:text-red-600 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center space-x-2 text-xs font-semibold text-red-600">
                <FaCheckCircle /> <span>Free Healthcare Mission</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
