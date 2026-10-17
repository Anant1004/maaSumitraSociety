import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, 
  FaPaperPlane, FaCheckCircle 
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
    <section className="py-20 sm:py-28 bg-slate-50 text-[#111827] relative overflow-hidden border-t border-slate-200/80">
      {/* Background ambient radial glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-full mx-auto px-4 sm:px-8 lg:px-16 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-serif font-extrabold text-3xl sm:text-5xl lg:text-6xl text-navy-950 tracking-tight leading-tight"
          >
            Contact <span className="text-[#990000]">The Society</span>
          </motion.h2>

          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed"
          >
            Have questions regarding society initiatives, community welfare programs, or donations?
          </motion.p>
        </div>

        {/* 2-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Location Info & Details (5 Cols) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideRight}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-8 md:p-10 rounded-3xl bg-[#0B1727] text-white shadow-2xl space-y-8 relative overflow-hidden border border-navy-800">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#B91C1C]/10 rounded-bl-full pointer-events-none" />

              <h3 className="font-serif font-extrabold text-2xl md:text-3xl text-white">
                Central Society Office
              </h3>

              <div className="space-y-6 text-sm text-slate-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#B91C1C] flex items-center justify-center text-xl shrink-0 shadow-inner">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-white text-xs uppercase tracking-wider">Official Address</h5>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed font-light">{SOCIETY_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#B91C1C] flex items-center justify-center text-xl shrink-0 shadow-inner">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-white text-xs uppercase tracking-wider">Helpline &amp; Central Desk</h5>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 font-light">{SOCIETY_INFO.helpline}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#B91C1C] flex items-center justify-center text-xl shrink-0 shadow-inner">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-white text-xs uppercase tracking-wider">Official Email</h5>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 font-light">{SOCIETY_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#B91C1C] flex items-center justify-center text-xl shrink-0 shadow-inner">
                    <FaClock />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-white text-xs uppercase tracking-wider">Working Hours</h5>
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
            <div className="p-8 md:p-12 rounded-3xl bg-white border border-slate-200 shadow-2xl space-y-8">
              <h3 className="font-serif font-extrabold text-2xl md:text-3xl text-navy-950">
                Send Us a Direct Inquiry
              </h3>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 space-y-3 text-center">
                  <FaCheckCircle className="text-4xl text-emerald-600 mx-auto" />
                  <h4 className="font-serif font-bold text-xl">Message Sent Successfully!</h4>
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
                        className="w-full bg-slate-50 text-slate-900 border border-slate-200 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#990000]"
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
                        className="w-full bg-slate-50 text-slate-900 border border-slate-200 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#990000]"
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
                        className="w-full bg-slate-50 text-slate-900 border border-slate-200 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#990000]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1.5">Inquiry Subject</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-slate-50 text-slate-900 border border-slate-200 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#990000]"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Healthcare & Medical Relief">Healthcare &amp; Free Medical Relief</option>
                        <option value="Educational Aid & Scholarships">Educational Aid &amp; Scholarships</option>
                        <option value="Women Empowerment & Welfare">Women Empowerment &amp; Welfare</option>
                        <option value="Donations & 80G Receipts">Donations &amp; 80G Receipts</option>
                        <option value="Volunteering & Partnerships">Volunteering &amp; Partnerships</option>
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
                      placeholder="Write your message or inquiry here..."
                      className="w-full bg-slate-50 text-slate-900 border border-slate-200 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#990000]"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#990000] via-[#800000] to-[#990000] hover:from-red-700 hover:to-[#990000] text-white font-extrabold text-sm shadow-xl flex items-center justify-center space-x-2 transition-all cursor-pointer"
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
