import React from 'react';
import { Bell, HelpCircle, FileText, LifeBuoy, Mail, Calendar, Eye } from 'lucide-react';
import { pathshalaLmsData } from '../../data/pathshalaLmsData';

export default function PathshalaSidebar({ onSelectNotice, setActiveTab }) {
  const { notices } = pathshalaLmsData;

  return (
    <aside className="space-y-6">
      {/* 1. Notices & Circulars Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-50 px-5 py-4 border-b border-slate-200 flex items-center gap-2.5 font-bold text-slate-900 text-sm sm:text-base">
          <Bell size={18} className="text-amber-600" />
          <span>Notices &amp; Announcements</span>
        </div>

        <div className="divide-y divide-slate-100">
          {notices.map((notice) => (
            <div key={notice.id} className="p-4 sm:p-5 flex gap-3.5 hover:bg-slate-50 transition-colors">
              {/* Calendar Block */}
              <div className="w-16 h-18 bg-slate-100 border border-slate-200 rounded-xl flex flex-col items-center justify-center shrink-0">
                <span className="text-lg font-extrabold text-[#ff5722] leading-none">
                  {notice.day}
                </span>
                <span className="text-[11px] font-bold text-slate-600 uppercase my-0.5">
                  {notice.month}
                </span>
                <span className="text-[10px] font-extrabold text-[#ff5722] leading-none">
                  {notice.year}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h5
                  onClick={() => onSelectNotice && onSelectNotice(notice)}
                  className="text-xs sm:text-sm font-bold text-[#0f432b] hover:underline cursor-pointer line-clamp-2 leading-snug"
                >
                  {notice.title}
                </h5>

                <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  {notice.desc}
                </p>

                <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} className="text-amber-600" />
                    <span>{notice.date}</span>
                  </span>

                  <button
                    onClick={() => onSelectNotice && onSelectNotice(notice)}
                    className="font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0"
                  >
                    <Eye size={13} />
                    <span>View Circular</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Helpful Resources Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-50 px-5 py-4 border-b border-slate-200 flex items-center gap-2.5 font-bold text-slate-900 text-sm sm:text-base">
          <HelpCircle size={18} className="text-emerald-700" />
          <span>Helpful Resources</span>
        </div>

        <div className="p-2 space-y-1">
          <button
            onClick={() => setActiveTab && setActiveTab('guidelines')}
            className="w-full text-left p-3 rounded-xl hover:bg-emerald-50 transition-colors flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-700 hover:text-emerald-900 cursor-pointer border-0 bg-transparent"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-100/60 text-emerald-800 flex items-center justify-center shrink-0">
              <FileText size={16} />
            </div>
            <span>User Guidelines &amp; Code of Conduct</span>
          </button>

          <button
            onClick={() => setActiveTab && setActiveTab('contact')}
            className="w-full text-left p-3 rounded-xl hover:bg-blue-50 transition-colors flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-700 hover:text-blue-900 cursor-pointer border-0 bg-transparent"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-100/60 text-blue-800 flex items-center justify-center shrink-0">
              <LifeBuoy size={16} />
            </div>
            <span>Technical Support &amp; Helpdesk</span>
          </button>

          <button
            onClick={() => setActiveTab && setActiveTab('contact')}
            className="w-full text-left p-3 rounded-xl hover:bg-amber-50 transition-colors flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-700 hover:text-amber-900 cursor-pointer border-0 bg-transparent"
          >
            <div className="w-8 h-8 rounded-lg bg-amber-100/60 text-amber-800 flex items-center justify-center shrink-0">
              <Mail size={16} />
            </div>
            <span>Contact Pathshala Administration</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
