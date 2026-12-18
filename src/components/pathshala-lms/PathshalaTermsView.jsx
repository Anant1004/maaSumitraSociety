import React from 'react';

export default function PathshalaTermsView({ setActiveTab }) {
  return (
    <div className="bg-white">
      {/* 1. Page Title Header */}
      <section className="py-8 sm:py-12 bg-gradient-to-r from-emerald-50 via-teal-50 to-slate-50 border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1b5e20] mb-2 font-serif tracking-tight">
            Terms &amp; Conditions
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
                Terms &amp; Conditions
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* 2. Legal Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif tracking-tight">
            Terms of Use &amp; Service Agreement
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">Last Updated: Academic Session 2026</p>
          <div className="w-14 h-1 bg-[#00897B] mt-2 rounded-full"></div>
        </div>

        <p className="text-slate-700 leading-relaxed text-sm sm:text-base mb-8 text-justify">
          Welcome to <strong>Maa Sumitra Ki Pathshala</strong>. By accessing or using our website, you agree to comply with and be bound by the following Terms and Conditions. If you do not agree with these terms, please do not use this portal.
        </p>

        <div className="space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed text-justify">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2 font-serif">1. Introduction &amp; Scope</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-0">
              Maa Sumitra Ki Pathshala is an online platform that provides access to digital educational resources such as books, notes, study materials, and structured learning courses. The purpose of this portal is to support education, knowledge sharing, and academic empowerment for students and citizens across Jharkhand.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2 font-serif">2. Eligibility &amp; User Registration</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-0">
              Users may be required to register with valid identity credentials to access specific batches, course video modules, or mock test results. You agree to provide accurate and complete information and maintain the confidentiality of your student login credentials.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2 font-serif">3. Intellectual Property Rights</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-0">
              All content provided on this platform—including videos, logos, practice questionnaires, and software—is the property of Manju Aryan Educational & Welfare Society, associated educational partners, or used under permissible educational licenses. Unauthorized reproduction or commercial redistribution is strictly prohibited.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2 font-serif">4. Termination of Privileges</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-0">
              The administration reserves the right to suspend or terminate student account privileges without prior notice if fraudulent registration details or disruptive conduct are identified.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
