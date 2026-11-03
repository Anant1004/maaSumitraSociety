import React from 'react';
import { Quote } from 'lucide-react';
import { pathshalaLmsData } from '../../data/pathshalaLmsData';

export default function PathshalaLeadership() {
  const { leadership } = pathshalaLmsData;

  return (
    <section className="mb-10 bg-white">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-900 font-serif tracking-tight">
          Leadership Spotlight
        </h3>
        <div className="w-14 h-1 bg-[#00897B] mt-2 rounded-full"></div>
      </div>

      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
        {/* Photo with Quote Badge */}
        <div className="relative shrink-0">
          <img
            src={leadership.image}
            alt={leadership.name}
            className="w-40 sm:w-44 h-48 sm:h-52 object-cover rounded-xl shadow-md border-2 border-white"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/profileHero2.jfif";
            }}
          />
          <div className="absolute -bottom-3 -right-3 w-11 h-11 rounded-full bg-[#00897B] text-white flex items-center justify-center shadow-lg border-2 border-white">
            <Quote size={20} className="fill-current" />
          </div>
        </div>

        {/* Message & Title */}
        <div className="flex-1 text-center sm:text-left flex flex-col justify-between self-stretch">
          <p className="text-base sm:text-lg italic text-slate-700 leading-relaxed font-serif">
            "{leadership.quote.replace(/^"|"$/g, '')}"
          </p>

          <div className="mt-5 pt-4 border-t border-slate-200">
            <h4 className="font-extrabold text-slate-900 text-base sm:text-lg">
              {leadership.name}
            </h4>
            <p className="text-xs sm:text-sm font-bold text-[#00897b] mt-0.5">
              {leadership.designation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
