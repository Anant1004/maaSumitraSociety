import React from 'react';
import { 
  GraduationCap, FileCheck, Phone, CheckCircle2, 
  HelpCircle, Download, Clock
} from 'lucide-react';
import { collegeData } from '../../data/collegeData';

export default function DegreeAdmissionsSection({ onOpenApplyModal }) {
  const steps = [
    {
      num: "01",
      title: "Online Application",
      desc: "Submit your online admission form via the student portal with candidate details, stream preference, and academic records."
    },
    {
      num: "02",
      title: "Merit Verification",
      desc: "University merit criteria and reservation quotas are applied. Selected students receive SMS/email confirmation."
    },
    {
      num: "03",
      title: "Document Scrutiny",
      desc: "Visit the college admission cell with original marksheets, transfer certificate, character certificate, and passport photos."
    },
    {
      num: "04",
      title: "Fee Payment & Enrollment",
      desc: "Complete semester fee payment online or via SBI bank challan to receive permanent University Roll No. & College ID."
    }
  ];

  return (
    <section id="admissions" className="py-16 sm:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
            <GraduationCap size={14} className="text-emerald-600" />
            <span>Admissions 2026-27 (प्रवेश प्रक्रिया)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            Seamless &amp; Transparent Admission Process
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Admissions to undergraduate (B.A., B.Sc., B.Com.), professional (B.Ed.), and postgraduate programs are conducted strictly as per BBMKU regulations and merit norms.
          </p>
        </div>

        {/* 4 Step Process Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden space-y-3 group hover:border-[#161F4C] transition-colors"
            >
              <div className="text-3xl font-black text-amber-500/30 group-hover:text-amber-500 font-sans transition-colors">
                {step.num}
              </div>
              <h3 className="font-serif font-bold text-base text-slate-900">
                {step.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Big Action Card */}
        <div className="bg-[#07132B] text-white rounded-3xl p-8 sm:p-12 border border-amber-500/30 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <span className="text-amber-400 text-xs font-extrabold uppercase tracking-widest block">
                Session 2026-27 • Limited Seats in Honors Courses
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                Take the First Step Toward Your Professional Career
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Need guidance choosing between Science, Arts, or Commerce streams? Connect with our senior academic counselors or submit the online registration form.
              </p>

              <div className="flex flex-wrap gap-4 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-400" />
                  <span>Scholarships for Meritorious Girls</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-400" />
                  <span>Installment Fee Facilities Available</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                onClick={() => onOpenApplyModal && onOpenApplyModal()}
                className="w-full py-3.5 bg-[#FF4500] hover:bg-[#E03D00] text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 uppercase tracking-wider cursor-pointer"
              >
                <GraduationCap size={18} />
                <span>Fill Online Admission Form</span>
              </button>

              <a
                href="tel:+919415012345"
                className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <Phone size={15} className="text-amber-400" />
                <span>Helpline: +91 94150 12345</span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
