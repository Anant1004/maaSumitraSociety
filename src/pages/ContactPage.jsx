import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import ContactSection from '../components/contact/ContactSection';

export default function ContactPage() {
  return (
    <div className="space-y-0">
      {/* Page Header Banner */}
      <div className="bg-navy-950 text-white py-16 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#B91C1C]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#B91C1C]/20 text-red-400 text-xs font-bold uppercase tracking-widest border border-[#B91C1C]/30">
            <MapPin size={14} /> Administrative Offices & Directory
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            Contact Society Headquarters &amp; Desks
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Get in touch with Manju Aryan Educational &amp; Welfare Society administrative offices, executive leadership, and community outreach desks.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-red-400">Home</Link>
            <span>/</span>
            <span className="text-red-400 font-semibold">Contact Us</span>
          </div>
        </div>
      </div>

      {/* Main Contact Component */}
      <ContactSection />
    </div>
  );
}
