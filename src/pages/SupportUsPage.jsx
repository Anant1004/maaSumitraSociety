import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, GraduationCap, HeartPulse, Users, ShieldCheck, 
  Award, CheckCircle2, Copy, Check, ArrowRight, Landmark, Mail, Phone, MapPin
} from 'lucide-react';
import { societyData } from '../data/societyData';

export default function SupportUsPage() {
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [supportType, setSupportType] = useState('education');

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  const manjuSociety = societyData.manjuAryanSociety || {
    name: "मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी",
    registrationNo: "13",
    registrationYear: "2007-08",
    jurisdiction: "संपूर्ण झारखंड",
    location: "बोकारो (झारखंड)",
    slogan: "शिक्षित समाज, सशक्त राष्ट्र",
    tagline: "शिक्षा, चिकित्सा और जनकल्याण को समर्पित एक नाम एवं गौरवशाली सफर"
  };

  return (
    <div className="space-y-0 bg-slate-50 min-h-screen">
      
      {/* Page Header Banner */}
      <div className="bg-navy-950 text-white py-16 sm:py-20 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 text-gold-400 text-xs sm:text-sm font-bold uppercase tracking-widest border border-gold-500/30">
            <Heart size={16} className="text-rose-400 fill-rose-400 animate-pulse" />
            <span>जनकल्याण एवं समाज सेवा • Public Welfare</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            Support {manjuSociety.name}
          </h1>

          <div className="bg-gold-500/10 border-l-4 border-gold-400 max-w-2xl mx-auto p-3.5 rounded-r-xl">
            <p className="text-gold-300 font-serif font-bold text-base sm:text-lg italic">
              "{manjuSociety.slogan}"
            </p>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              {manjuSociety.tagline}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gold-400 font-semibold">Support Us</span>
          </div>

        </div>
      </div>

      {/* Main Content Area */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
        
        {/* Registration Authorization Banner */}
        <div className="bg-navy-900 text-white rounded-2xl p-6 sm:p-8 border border-gold-500/30 shadow-xl grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={16} /> पंजीकृत संस्था (Government Registered Society)
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
              {manjuSociety.name}, बोकारो (झारखंड)
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
              <span>• <strong>पंजीकरण संख्या:</strong> {manjuSociety.registrationNo}</span>
              <span>• <strong>वर्ष:</strong> {manjuSociety.registrationYear}</span>
              <span>• <strong>कार्यक्षेत्र:</strong> {manjuSociety.jurisdiction}</span>
            </div>
          </div>
          <div className="md:col-span-4 text-right">
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 to-amber-500 text-navy-950 font-bold px-6 py-3 rounded-xl shadow-gold-glow hover:brightness-110 text-xs sm:text-sm transition-all"
            >
              <Mail size={16} /> Contact Office
            </Link>
          </div>
        </div>

        {/* Pillars of Support */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-navy-900">
              Ways You Can Support Our Cause
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-gold-400 to-navy-700 mx-auto rounded-full" />
            <p className="text-slate-600 text-sm sm:text-base">
              Your valuable support helps us empower deserving students, provide free medical care, and drive welfare initiatives across Jharkhand.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Pillar 1: Education */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 hover:border-gold-400 transition-all space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-gold-500/10 text-gold-600 flex items-center justify-center border border-gold-500/20">
                <GraduationCap size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-navy-900">
                1. शिक्षा दान (Education Sponsorship)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Sponsor merit & underprivileged students for higher education, degree programs, digital labs, and teacher training.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-gold-500 shrink-0" /> Merit Scholarships for Girls
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-gold-500 shrink-0" /> Free Books & Digital Study Material
                </li>
              </ul>
            </div>

            {/* Pillar 2: Healthcare */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 hover:border-emerald-400 transition-all space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center border border-emerald-500/20">
                <HeartPulse size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-navy-900">
                2. चिकित्सा सेवा (Healthcare Camps)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Fund free health checkup camps, blood donation drives, primary medical care, and medicine distribution in rural Bokaro & Jharkhand.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-500 shrink-0" /> Free Medical Diagnostic Camps
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-500 shrink-0" /> Community Health Awareness
                </li>
              </ul>
            </div>

            {/* Pillar 3: Public Welfare */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 hover:border-sky-400 transition-all space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-sky-500/10 text-sky-600 flex items-center justify-center border border-sky-500/20">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-navy-900">
                3. जनकल्याण (Public Welfare & Skills)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Support vocational skill development for youth, women empowerment workshops, and community welfare programs.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-sky-500 shrink-0" /> Skill Certification Workshops
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-sky-500 shrink-0" /> Women Skill & Self-Reliance
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bank & Contribution Information Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 p-8 sm:p-12 space-y-8 max-w-4xl mx-auto">
          <div className="text-center space-y-2">
            <span className="text-xs text-gold-600 font-bold uppercase tracking-widest">Bank Details for Direct Contribution</span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
              Official Account Information
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm">
              Contributions made to {manjuSociety.name} directly support educational & welfare projects in Jharkhand.
            </p>
          </div>

          <div className="bg-navy-950 text-white rounded-2xl p-6 border border-navy-800 space-y-4 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-800 pb-3">
              <span className="text-slate-400 font-medium">Account Name:</span>
              <span className="font-bold text-gold-400 text-sm sm:text-base">{manjuSociety.name}</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-800 pb-3">
              <span className="text-slate-400 font-medium">Bank Name:</span>
              <span className="font-semibold text-white">State Bank of India (SBI)</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-800 pb-3">
              <span className="text-slate-400 font-medium">Account Number:</span>
              <span className="font-mono font-bold text-emerald-400 text-base">39485019283</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-800 pb-3">
              <span className="text-slate-400 font-medium">IFSC Code:</span>
              <span className="font-mono font-bold text-gold-300">SBIN0001842</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-slate-400 font-medium">Branch / Location:</span>
              <span className="font-semibold text-slate-200">Main Branch, Bokaro (Jharkhand)</span>
            </div>
          </div>

          <div className="text-center pt-2">
            <button 
              onClick={() => copyToClipboard("Account: 39485019283, IFSC: SBIN0001842, Name: मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी")}
              className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-gold-400 font-bold px-6 py-3 rounded-xl border border-gold-500/30 transition-all text-xs sm:text-sm"
            >
              {copiedAccount ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              <span>{copiedAccount ? "Bank Details Copied!" : "Copy Bank Details"}</span>
            </button>
          </div>
        </div>

      </section>
    </div>
  );
}
