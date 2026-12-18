import React from 'react';

export default function PathshalaGuidelinesView({ setActiveTab }) {
  return (
    <div className="bg-white">
      {/* 1. Page Title Header */}
      <section className="py-8 sm:py-12 bg-gradient-to-r from-emerald-50 via-teal-50 to-slate-50 border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1b5e20] mb-2 font-serif tracking-tight">
            Library &amp; LMS Guidelines
          </h1>
          <nav aria-label="breadcrumb">
            <ol className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 m-0 p-0 list-none">
              <li>
                <button
                  onClick={() => setActiveTab('home')}
                  className="text-emerald-700 hover:underline border-0 bg-transparent cursor-pointer p-0 font-medium"
                >
                  Home
                </button>
              </li>
              <li className="text-slate-400">/</li>
              <li className="text-slate-700 font-bold">
                User Guidelines
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* 2. Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif tracking-tight">
            Welcome to Maa Sumitra Ki Pathshala Guidelines
          </h2>
          <div className="w-14 h-1 bg-[#00897B] mt-2 rounded-full"></div>
        </div>

        <p className="text-slate-700 leading-relaxed text-sm sm:text-base mb-8 text-justify">
          To ensure a productive and comfortable learning environment for everyone, we have established the following basic guidelines for evaluating and utilizing our resources effectively.
        </p>

        <div className="space-y-6">
          {/* Rule 1 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-sm shrink-0">
                1
              </span>
              <h3 className="font-bold text-base sm:text-lg text-slate-900 m-0 font-serif">General Rules &amp; Conduct</h3>
            </div>
            <ul className="list-disc pl-6 space-y-2 text-slate-600 text-xs sm:text-sm leading-relaxed">
              <li>Users are expected to maintain a respectful tone while interacting with library staff, educators, and other student members.</li>
              <li>Account credentials (student ID and LMS password) should never be shared with unauthorized individuals or third-party platforms.</li>
              <li>Please adhere to download limits, if any, to ensure fair server usage and equal digital material access for all district youth.</li>
              <li>Silence and study discipline must be strictly preserved inside physical digital study center premises.</li>
            </ul>
          </div>

          {/* Rule 2 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-sm shrink-0">
                2
              </span>
              <h3 className="font-bold text-base sm:text-lg text-slate-900 m-0 font-serif">Accessing Digital Resources</h3>
            </div>
            <ul className="list-disc pl-6 space-y-2 text-slate-600 text-xs sm:text-sm leading-relaxed">
              <li>Materials available on the platform—including videos, test papers, and notes—are strictly for personal educational and non-commercial use.</li>
              <li>Users must ensure their personal devices have adequate internet connectivity and updated browser software to view interactive lecture content.</li>
              <li>Do not use web crawlers, scrapers, or automated bulk download tools that might disrupt portal performance.</li>
            </ul>
          </div>

          {/* Rule 3 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-sm shrink-0">
                3
              </span>
              <h3 className="font-bold text-base sm:text-lg text-slate-900 m-0 font-serif">Equipment &amp; Facility Care</h3>
            </div>
            <ul className="list-disc pl-6 space-y-2 text-slate-600 text-xs sm:text-sm leading-relaxed">
              <li>Handle all computer terminals, audio equipment, and study desks with extreme care. Report any technical malfunctions immediately.</li>
              <li>No external flash drives or unauthorized software installations are permitted on library workstations without staff verification.</li>
              <li>Food and beverages (except sealed water bottles) are strictly restricted within computer labs and dedicated digital study halls.</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
