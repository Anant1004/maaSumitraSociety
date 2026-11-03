import React from 'react';
import { 
  GraduationCap, FileCheck, Phone, CheckCircle2, 
  HelpCircle, Download, Clock
} from 'lucide-react';

// Inlined contact phone
const interCollegeData = {
  contact: {
  "phone": "+91 94150 12345",
  "altPhone": "+91 98390 67890",
  "email": "cnic.bokaro@gmail.com",
  "address": "Chhotanagpur Inter College Campus, Dugda, Bokaro, Jharkhand - 828404"
}
};

export default function InterAdmissions({ onOpenApplyModal }) {
  const steps = [
    {
      num: "01",
      title: "Online / Offline Registration",
      desc: "Submit your Class 11 application with 10th Board (JAC/CBSE/ICSE) marksheet details and stream preference."
    },
    {
      num: "02",
      title: "Stream Allotment & Merit List",
      desc: "Stream confirmation based on 10th score criteria: Science (50%+ Maths/Sci), Commerce (45%+), Arts (Passed)."
    },
    {
      num: "03",
      title: "Document Verification",
      desc: "Submit original Transfer Certificate (SLC/CLC), Migration Certificate (if CBSE/ICSE), and Aadhaar copy at the counter."
    },
    {
      num: "04",
      title: "Fee Deposit & JAC Registration",
      desc: "Complete the nominal semester admission fees to obtain official college ID card and JAC Council roll registration."
    }
  ];

  return (
    <section id="admissions" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
            <GraduationCap size={14} className="text-emerald-600" />
            <span>Admissions 2026-27 (नामांकन प्रक्रिया)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            How to Enroll in Class 11 at Chhotanagpur Inter College
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Admissions for Intermediate Science (I.Sc.), Commerce (I.Com.), and Arts (I.A.) are open for session 2026-27 for 10th board passed students.
          </p>
        </div>

        {/* Steps Grid */}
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

        {/* Action Helpdesk Banner */}
        <div className="bg-[#071126] text-white rounded-3xl p-8 sm:p-10 border border-amber-500/30 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">
              Admission Helpline 2026-27
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
              Need assistance with intermediate subject choices?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Our academic counselors are available on campus from 10:00 AM to 4:00 PM (Monday to Saturday).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={onOpenApplyModal}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider shadow flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-105"
            >
              <GraduationCap size={16} /> Fill Online Admission Form
            </button>
            <a
              href={`tel:${interCollegeData.contact.phone.replace(/[^0-9+]/g, '')}`}
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-xl text-xs flex items-center justify-center gap-2 border border-white/20 transition-colors"
            >
              <Phone size={15} /> {interCollegeData.contact.phone}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
