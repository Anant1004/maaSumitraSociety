import React from 'react';

export default function PathshalaPrivacyView({ setActiveTab }) {
  return (
    <div className="bg-white">
      {/* 1. Page Title Header */}
      <section className="py-8 sm:py-12 bg-gradient-to-r from-emerald-50 via-teal-50 to-slate-50 border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1b5e20] mb-2 font-serif tracking-tight">
            Privacy Policy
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
                Privacy Policy
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* 2. Privacy Policy Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif tracking-tight">
            Privacy Policy &amp; Data Protection
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">Last Updated: Academic Session 2026</p>
          <div className="w-14 h-1 bg-[#00897B] mt-2 rounded-full"></div>
        </div>

        <p className="text-slate-700 leading-relaxed text-sm sm:text-base mb-8 text-justify">
          Welcome to <strong>Maa Sumitra Ki Pathshala</strong>. Your privacy is paramount to us. This Privacy Policy details how we collect, utilize, and protect your student data when you access or interact with our learning management system.
        </p>

        <div className="space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed text-justify">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2 font-serif">1. Information We Collect</h3>
            <p className="text-slate-600 text-xs sm:text-sm mb-2">
              When registering for courses or digital library privileges, we may collect:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-xs sm:text-sm leading-relaxed">
              <li>Candidate Full Name, Date of Birth, and Gender</li>
              <li>Valid Email Address and Contact Mobile Number</li>
              <li>District Registration / Roll Number &amp; Current Educational Qualification</li>
              <li>Learning analytics, course progress, test scores, and attendance logs</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2 font-serif">2. How We Use Your Information</h3>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-600 text-xs sm:text-sm leading-relaxed">
              <li>To provide, personalize, and track your educational progress across modules.</li>
              <li>To communicate crucial examination circulars, timetable updates, and batch notifications.</li>
              <li>To compile non-identifiable district progress metrics for government educational reviews.</li>
              <li>We never sell, rent, or trade student personal records to commercial marketing agencies.</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2 font-serif">3. Information Security</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-0">
              We employ strict industry-standard encryption protocols and secure database hosting to guard your credentials against unauthorized electronic intrusion or loss.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
