import React from 'react';
import { 
  HeartHandshake, Phone, Mail, MapPin, 
  Sparkles, CheckCircle2, Gift
} from 'lucide-react';

// Inlined pathshala enrollment contact
const pathshalaData = {
  contact: {
  "phone": "+91 94150 12345",
  "altPhone": "+91 98390 67890",
  "email": "pathshala@maasumitrasociety.edu.in",
  "address": "Maa Sumitra Ki Pathshala Learning Center, Bokaro, Jharkhand - 827001"
}
};

export default function PathshalaEnrollment({ onOpenApplyModal }) {
  return (
    <section id="enrollment" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Helpdesk & Sponsorship Banner */}
        <div className="bg-[#071126] text-white rounded-3xl p-8 sm:p-12 border border-emerald-500/30 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-4 text-center lg:text-left relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-widest">
              <Sparkles size={14} className="text-emerald-400" /> Free Admission Open 2026-27
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-extrabold text-white leading-tight">
              Empower a Child’s Future Today
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Do you know a child who is out of school, facing financial hardship, or in need of digital learning support? Connect them to Maa Sumitra Ki Pathshala for 100% free education, daily healthy snacks, and study materials.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 text-xs text-slate-300">
              <span className="flex items-center gap-1.5"><Phone size={13} className="text-emerald-400" /> {pathshalaData.contact.phone}</span>
              <span className="flex items-center gap-1.5"><Mail size={13} className="text-emerald-400" /> {pathshalaData.contact.email}</span>
              <span className="flex items-center gap-1.5"><MapPin size={13} className="text-emerald-400" /> Bokaro, Jharkhand</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 relative z-10">
            <button
              onClick={onOpenApplyModal}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-105"
            >
              <HeartHandshake size={16} /> Free Child Enrollment Form
            </button>
            <a
              href={`tel:${pathshalaData.contact.phone.replace(/[^0-9+]/g, '')}`}
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 border border-white/20 transition-colors"
            >
              <Phone size={15} /> Talk to Coordinator
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
