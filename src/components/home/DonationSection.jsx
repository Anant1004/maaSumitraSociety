import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaHandHoldingHeart, FaLandmark, FaQrcode, FaCopy, FaCheck, 
  FaShieldAlt, FaGraduationCap, FaHeartbeat, FaHandsHelping, FaCheckCircle
} from 'react-icons/fa';
import { fadeUp, zoomIn } from '../../animations/variants';

export default function DonationSection() {
  const [copiedBank, setCopiedBank] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);

  const bankDetails = {
    accountName: "Manju Aryan Educational & Welfare Society",
    bankName: "State Bank of India (SBI)",
    accountNumber: "39820194812",
    ifscCode: "SBIN0001234",
    branch: "Main Branch, Bokaro, Jharkhand - 827001",
    upiId: "manjuaryan@sbi"
  };

  const copyBankDetails = () => {
    const details = `Account Name: ${bankDetails.accountName}\nBank Name: ${bankDetails.bankName}\nAccount Number: ${bankDetails.accountNumber}\nIFSC Code: ${bankDetails.ifscCode}\nBranch: ${bankDetails.branch}`;
    navigator.clipboard.writeText(details);
    setCopiedBank(true);
    setTimeout(() => setCopiedBank(false), 2500);
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText(bankDetails.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  return (
    <section id="donate" className="py-16 sm:py-24 bg-slate-50 text-[#111827] relative overflow-hidden border-t border-slate-200/80">
      {/* Background ambient radial glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-full mx-auto px-4 sm:px-8 lg:px-16 relative z-10 space-y-14">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          {/* <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-bold bg-red-50 text-[#990000] border border-red-200 uppercase tracking-wider"
          >
            <FaHandHoldingHeart className="text-[#990000] text-xs" />
            <span>DONATE / SUPPORT US</span>
          </motion.div> */}

          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-extrabold text-3xl sm:text-5xl lg:text-6xl text-navy-950 tracking-tight leading-tight"
          >
            How You Can <span className="text-[#990000]">Help Us</span>
          </motion.h2>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed pt-2"
          >
            Your small contribution can make a meaningful difference in a child's education or transform the life of a family in need. Every donation made to <strong className="text-navy-950 font-bold">Manju Aryan Educational & Welfare Society</strong> is utilized transparently and responsibly for educational, healthcare, and social welfare initiatives that benefit underprivileged communities.
          </motion.p>
        </div>

        {/* 3 Pillars of Contribution */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          
          {/* Card 1: Education */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={zoomIn}
            className="bg-white p-7 rounded-3xl border border-slate-200 border-t-4 border-t-[#F59E0B] shadow-lg hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#D97706] flex items-center justify-center text-xl shadow-sm">
                <FaGraduationCap />
              </div>
              <h3 className="font-serif font-bold text-xl text-navy-950">1. Education Sponsorship</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                Sponsor underprivileged rural students with tuition fees, free digital study material, and scholarships.
              </p>
            </div>
            <div className="pt-2 text-xs font-semibold text-[#D97706] flex items-center gap-1.5 border-t border-slate-100">
              <FaCheckCircle className="text-xs" />
              <span>Direct Student Financial Aid</span>
            </div>
          </motion.div>

          {/* Card 2: Healthcare */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={zoomIn}
            className="bg-white p-7 rounded-3xl border border-slate-200 border-t-4 border-t-[#990000] shadow-lg hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#990000] flex items-center justify-center text-xl shadow-sm">
                <FaHeartbeat />
              </div>
              <h3 className="font-serif font-bold text-xl text-navy-950">2. Free Medical Camps</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                Fund free healthcare checkups, diagnostic screening tests, and medicine distribution across rural Jharkhand.
              </p>
            </div>
            <div className="pt-2 text-xs font-semibold text-[#990000] flex items-center gap-1.5 border-t border-slate-100">
              <FaCheckCircle className="text-xs" />
              <span>Healthcare Relief & Diagnostics</span>
            </div>
          </motion.div>

          {/* Card 3: Social Welfare */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={zoomIn}
            className="bg-white p-7 rounded-3xl border border-slate-200 border-t-4 border-t-navy-950 shadow-lg hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-navy-950 flex items-center justify-center text-xl shadow-sm">
                <FaHandsHelping />
              </div>
              <h3 className="font-serif font-bold text-xl text-navy-950">3. Social Welfare Projects</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                Support upcoming long-term community projects for Orphanages, Old Age Homes, and Cow Shelters (Gaushala).
              </p>
            </div>
            <div className="pt-2 text-xs font-semibold text-navy-950 flex items-center gap-1.5 border-t border-slate-100">
              <FaCheckCircle className="text-xs text-gold-500" />
              <span>Compassionate Care Mandates</span>
            </div>
          </motion.div>

        </div>

        <div className="text-center pt-2">
          <Link
            to="/donate"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#8e0604] to-[#B91C1C] hover:brightness-110 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all"
          >
            <FaHandHoldingHeart className="text-base" />
            <span>Donate Now &amp; Support Our Mission</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
