import React from 'react';
import { X, Calendar, FileText, FileDown } from 'lucide-react';

export default function PathshalaNoticeModal({ notice, onClose }) {
  if (!notice) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 shadow-2xl rounded-3xl relative max-w-lg w-full p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition-colors cursor-pointer border-0 bg-transparent"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-2 mb-3">
          <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold uppercase tracking-wider">
            {notice.category || 'Official Circular'}
          </span>
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <Calendar size={13} className="text-slate-400" />
            <span>{notice.date}</span>
          </span>
        </div>

        <h3 className="text-xl font-bold text-slate-900 font-serif leading-snug mb-3">
          {notice.title}
        </h3>

        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-slate-700 text-xs sm:text-sm leading-relaxed mb-5">
          {notice.desc}
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <FileText size={20} />
            </div>
            <div className="min-w-0">
              <div className="font-bold truncate">{notice.attachment || 'District_Notice_Circular.pdf'}</div>
              <div className="text-slate-500 text-[11px]">Official Signed Document • Verified</div>
            </div>
          </div>

          <button
            onClick={() => {
              alert(`Downloading verified circular document "${notice.attachment || 'Notice.pdf'}"...`);
            }}
            className="px-3 py-2 rounded-xl bg-[#0f432b] hover:bg-[#0b3321] text-white font-bold text-xs shadow transition-all cursor-pointer border-0 shrink-0 flex items-center gap-1.5"
          >
            <FileDown size={14} />
            <span>Download PDF</span>
          </button>
        </div>

        <div className="mt-5 pt-3 border-t border-slate-100 text-center">
          <button
            onClick={onClose}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer border-0 bg-transparent"
          >
            ← Back to Announcements
          </button>
        </div>
      </div>
    </div>
  );
}
