import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaHandHoldingHeart, FaShieldAlt, FaCheckCircle, FaLock, FaHeart } from 'react-icons/fa';
import { DONATION_CAUSES, SOCIETY_INFO } from '../../constants/societyData';
import { fadeUp, zoomIn } from '../../animations/variants';

export default function DonationSection() {
  const [selectedCause, setSelectedCause] = useState(DONATION_CAUSES[0].id);
  const [customAmount, setCustomAmount] = useState(DONATION_CAUSES[0].amount);
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPan, setDonorPan] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const cause = DONATION_CAUSES.find((c) => c.id === selectedCause) || DONATION_CAUSES[0];

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  return (
    <section className="py-32 bg-[#0A1128] bg-grid-pattern text-white relative overflow-hidden">
      {/* Glow orb */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-[#F59E0B]/18 rounded-full blur-3xl pointer-events-none" />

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
              <FaHandHoldingHeart className="text-sm" /> <span>80G Tax-Exempt Contribution Portal</span>
            </span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight"
          >
            Support Our <span className="text-gradient-gold">Social Missions</span>
          </motion.h2>

          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-base sm:text-lg text-slate-300 font-sans font-light"
          >
            Your contribution directly empowers underprivileged rural students, women, and health missions.
          </motion.p>
        </div>

        {/* Donation Portal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Causes Selection Cards (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-heading font-extrabold text-2xl text-white">
              Select a Transformation Cause:
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {DONATION_CAUSES.map((c) => (
                <div
                  key={c.id}
                  onClick={() => {
                    setSelectedCause(c.id);
                    setCustomAmount(c.amount);
                  }}
                  className={`p-7 rounded-3xl cursor-pointer transition-all duration-300 border ${
                    selectedCause === c.id
                      ? 'bg-[#1E40AF]/40 border-[#F59E0B] shadow-2xl scale-[1.03]'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] px-3 py-1 rounded-full bg-[#F59E0B]/20 text-[#F59E0B] font-extrabold shadow-sm">
                      {c.badge}
                    </span>
                    <span className="font-heading font-extrabold text-xl text-white">
                      ₹{c.amount.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-lg text-white mb-2">
                    {c.title}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* 80G Tax Exemption Card */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4 shadow-xl">
              <div className="flex items-center space-x-2 text-[#F59E0B] font-heading font-extrabold text-base">
                <FaShieldAlt className="text-lg" /> <span>50% Tax Exemption (Section 80G Certified)</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Manju Aryan Educational & Welfare Society is a registered non-profit. All monetary contributions qualify for 50% Tax Exemption under Section 80G of the Income Tax Act. Instant tax receipts are generated for all online contributions.
              </p>
              <span className="text-xs text-slate-400 font-semibold block">Registration No: {SOCIETY_INFO.taxExemptionNo}</span>
            </div>
          </div>

          {/* Right Column: Interactive Glass Form (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="p-8 md:p-10 rounded-3xl glass-card-dark-gold border border-[#F59E0B]/40 shadow-2xl space-y-6 card-shine">
              {!isSuccess ? (
                <form onSubmit={handleDonateSubmit} className="space-y-4">
                  <div className="text-center pb-3 border-b border-white/10">
                    <span className="text-xs text-slate-400 font-medium">Selected Cause</span>
                    <h4 className="font-heading font-extrabold text-xl text-[#F59E0B] pt-0.5">
                      {cause.title}
                    </h4>
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold block mb-1.5">Contribution Amount (INR)</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white font-bold text-lg">₹</span>
                      <input
                        type="number"
                        required
                        value={customAmount}
                        onChange={(e) => setCustomAmount(Number(e.target.value))}
                        className="w-full bg-white/10 text-white pl-9 pr-4 py-3.5 rounded-2xl text-lg font-extrabold focus:outline-none focus:ring-2 focus:ring-[#F59E0B] border border-white/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold block mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full bg-white/10 text-white placeholder-slate-400 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-1 focus:ring-[#F59E0B] border border-white/10"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold block mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="For instant 80G tax receipt"
                      className="w-full bg-white/10 text-white placeholder-slate-400 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-1 focus:ring-[#F59E0B] border border-white/10"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold block mb-1.5">PAN Card Number (Optional for 80G)</label>
                    <input
                      type="text"
                      value={donorPan}
                      onChange={(e) => setDonorPan(e.target.value.toUpperCase())}
                      placeholder="ABCDE1234F"
                      className="w-full bg-white/10 text-white placeholder-slate-400 px-4 py-3.5 rounded-2xl text-xs focus:outline-none focus:ring-1 focus:ring-[#F59E0B] border border-white/10"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4.5 rounded-2xl btn-accent-gradient text-[#0F172A] font-extrabold text-base shadow-2xl flex items-center justify-center space-x-2 mt-4 hover:scale-[1.02] transition-all"
                  >
                    <FaLock className="text-xs" />
                    <span>Proceed to Secure Payment</span>
                  </button>

                  <p className="text-[11px] text-slate-400 text-center flex items-center justify-center space-x-1.5">
                    <FaLock /> <span>256-Bit Encrypted Payment Gateway</span>
                  </p>
                </form>
              ) : (
                <div className="text-center space-y-4 py-8">
                  <div className="w-18 h-18 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-4xl mx-auto border border-emerald-500/30">
                    <FaCheckCircle />
                  </div>
                  <h4 className="font-heading font-extrabold text-2xl text-white">
                    Thank You, {donorName}!
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Your contribution of <strong className="text-[#F59E0B]">₹{customAmount.toLocaleString('en-IN')}</strong> towards <strong className="text-white">{cause.title}</strong> has been received.
                  </p>
                  <p className="text-xs text-slate-400">
                    An official Section 80G tax exemption receipt has been dispatched to <strong>{donorEmail}</strong>.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="py-3 px-6 rounded-2xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20"
                  >
                    Make Another Contribution
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
