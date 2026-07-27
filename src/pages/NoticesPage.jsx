import React from 'react';
import { Link } from 'react-router-dom';
import { Bell } from 'lucide-react';
import NoticeBoard from '../components/notices/NoticeBoard';

export default function NoticesPage() {
  return (
    <div className="space-y-0">
      {/* Page Header Banner */}
      <div className="bg-navy-950 text-white py-16 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-widest border border-gold-500/30">
            <Bell size={14} /> Official Bulletins & Circulars
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            Notices & Announcements
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Stay updated with official academic schedules, university exam forms, event notices, and admission alerts.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <span className="text-gold-400 font-semibold">Notices & Bulletins</span>
          </div>
        </div>
      </div>

      {/* Main Notice Board Component */}
      <NoticeBoard />
    </div>
  );
}
