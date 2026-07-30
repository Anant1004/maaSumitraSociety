import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, 
  FaPaperPlane, FaCheckCircle, FaUniversity 
} from 'react-icons/fa';
import { SOCIETY_INFO } from '../../constants/societyData';
import { fadeUp, slideLeft, slideRight } from '../../animations/variants';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
    }, 5000);
  };

  return (
    <section className="py-32 bg-mesh-light bg-grid-pattern-dark text-[#111827] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-20">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="inline-flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-extrabold bg-[#1E40AF]/10 text-[#1E40AF] border border-[#1E40AF]/20 uppercase tracking-wider shadow-sm">
              <FaEnvelope className="text-[#F59E0B]" /> <span>Official Desk Contact</span>
            </span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#0F172A] tracking-tight leading-tight"
          >
            Contact <span className="text-gradient-blue">The Society</span>
          </motion.h2>

          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-base sm:text-lg text-slate-600 font-sans font-light"
          >
            Have questions regarding admissions, society affiliations, or community welfare programs?
          </motion.p>
        </div>

        {/* 2-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Location Info & Details (5 Cols) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideRight}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-8 md:p-10 rounded-3xl bg-[#0F172A] text-white shadow-2xl space-y-8 relative overflow-hidden card-shine">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#F59E0B]/10 rounded-bl-full pointer-events-none" />

              <h3 className="font-heading font-extrabold text-2xl md:text-3xl text-white">
                Central Society Office
              </h3>

              <div className="space-y-5 text-sm text-slate-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#F59E0B] flex items-center justify-center text-xl shrink-0 shadow-inner">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h5 className="font-heading font-bold text-white text-xs uppercase tracking-wider">Official Address</h5>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed font-light">{SOCIETY_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#F59E0B] flex items-center justify-center text-xl shrink-0 shadow-inner">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <h5 className="font-heading font-bold text-white text-xs uppercase tracking-wider">Helpline & Admissions</h5>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 font-light">{SOCIETY_INFO.helpline}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#F59E0B] flex items-center justify-center text-xl shrink-0 shadow-inner">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h5 className="font-heading font-bold text-white text-xs uppercase tracking-wider">Official Email</h5>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 font-light">{SOCIETY_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#F59E0B] flex items-center justify-center text-xl shrink-0 shadow-inner">
                    <FaClock />
                  </div>
                  <div>
                    <h5 className="font-heading font-bold text-white text-xs uppercase tracking-wider">Working Hours</h5>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 font-light">{SOCIETY_INFO.workingHours}</p>
                  </div>
                </div>
              </div>

              {/* Status pill */}
              <div className="p-4 rounded-2xl bg-emerald-950/70 border border-emerald-800 flex items-center space-x-3 text-xs text-emerald-400 font-semibold shadow-inner">
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                <span>Central Campus Office Open & Accepting Visitors Today</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Glass Inquiry Form (7 Cols) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideLeft}
            className="lg:col-span-7"
          >
            <div className="p-8 md:p-12 rounded-3xl glass-card-premium border border-white/90 shadow-2xl space-y-8 card-shine">
              <h3 className="font-heading font-extrabold text-2xl md:text-3xl text-[#0F172A]">
                Send Us a Direct Inquiry
              </h3>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 space-y-3 text-center">
                  <FaCheckCircle className="text-4xl text-emerald-600 mx-auto" />
                  <h4 className="font-heading font-bold text-xl">Message Sent Successfully!</h4>
                  <p className="text-xs sm:text-sm">Our administrative desk will get back to you within 24 business hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1.5">Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full bg-slate-50 text-slate-900 border border-slate-200 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1.5">Email Address</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="yourname@gmail.com"
                        className="w-full bg-slate-50 text-slate-900 border border-slate-200 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full bg-slate-50 text-slate-900 border border-slate-200 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1.5">Inquiry Subject</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-slate-50 text-slate-900 border border-slate-200 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Maa Sumitra Degree College Admission">Maa Sumitra Degree College Admission</option>
                        <option value="Paramedical & Nursing Admission">Paramedical & Nursing Admission</option>
                        <option value="School Admissions">School Admissions</option>
                        <option value="Donations & 80G Receipts">Donations & 80G Receipts</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5">Your Message</label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message or admission questions here..."
                      className="w-full bg-slate-50 text-slate-900 border border-slate-200 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4.5 rounded-2xl btn-primary-gradient text-white font-extrabold text-sm shadow-xl flex items-center justify-center space-x-2 hover:scale-[1.01] transition-all"
                  >
                    <FaPaperPlane className="text-xs" />
                    <span>Submit Direct Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
