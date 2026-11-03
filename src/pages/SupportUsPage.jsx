import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart, GraduationCap, HeartPulse, Users, ShieldCheck,
  Award, CheckCircle2, Copy, Check, ArrowRight, Landmark, Mail, Phone, MapPin, QrCode, Sparkles
} from 'lucide-react';

// Inlined society bank & branding data
const societyData = {
  name: "Manju Aryan Educational & Welfare Society",
  nameHindi: "मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी",
  slogan: "An Educated Society, An Empowered Nation",
  sloganHindi: "शिक्षित समाज, सशक्त राष्ट्र",
  taglineHindi: "शिक्षा, चिकित्सा और जनकल्याण को समर्पित एक नाम एवं गौरवशाली सफर",
  bankDetails: {
  "accountName": "Manju Aryan Educational & Welfare Society",
  "accountNameHindi": "मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी",
  "bankName": "State Bank of India (SBI)",
  "accountNumber": "39820194812",
  "ifscCode": "SBIN0001234",
  "branch": "Main Branch, Bokaro, Jharkhand - 827001",
  "upiId": "manjuaryan@sbi",
  "qrTitle": "Scan to Donate via GPay / PhonePe / Paytm / BHIM"
}
};

export default function SupportUsPage() {
  const [copiedAccount, setCopiedAccount] = useState(false);

  const bank = societyData.bankDetails || {
    accountName: "Manju Aryan Educational & Welfare Society",
    bankName: "State Bank of India (SBI)",
    accountNumber: "39820194812",
    ifscCode: "SBIN0001234",
    branch: "Main Branch, Bokaro, Jharkhand - 827001",
    upiId: "manjuaryan@sbi"
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2500);
  };

  return (
    <div className="space-y-0 bg-slate-50 min-h-screen">

      {/* Page Header Banner */}
      <div className="bg-navy-950 text-white py-16 sm:py-20 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 text-gold-400 text-xs sm:text-sm font-bold uppercase tracking-widest border border-gold-500/30">
            <Heart size={16} className="text-rose-400 fill-rose-400 animate-pulse" />
            <span>PAGE 4: DONATE / SUPPORT US (योगदान दें)</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            Support {societyData.name}
          </h1>
          <p className="text-gold-400 font-serif font-bold text-lg">
            {societyData.nameHindi}
          </p>

          <div className="bg-gold-500/10 border-l-4 border-gold-400 max-w-2xl mx-auto p-3.5 rounded-r-xl">
            <p className="text-gold-300 font-serif font-bold text-base sm:text-lg italic">
              "{societyData.sloganHindi}" • "{societyData.slogan}"
            </p>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              {societyData.taglineHindi}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gold-400 font-semibold">Donate & Support</span>
          </div>

        </div>
      </div>

      {/* Main Content Area */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">

        {/* Society Registration Verification Banner */}
        <div className="bg-navy-900 text-white rounded-3xl p-6 sm:p-8 border border-gold-500/30 shadow-2xl grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={16} /> पंजीकृत संस्था (Government Registered Society)
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
              {societyData.name} ({societyData.nameHindi})
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
              <span>• <strong>पंजीकरण संख्या:</strong> 13</span>
              <span>• <strong>वर्ष:</strong> 2007-08</span>
              <span>• <strong>कार्यक्षेत्र:</strong> संपूर्ण भारत (Entire Jharkhand)</span>
              <span>• <strong>मुख्यालय:</strong> झारखंड</span>
            </div>
          </div>
          <div className="md:col-span-4 text-right">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 to-amber-500 text-navy-950 font-extrabold px-6 py-3 rounded-xl shadow-gold-glow hover:brightness-110 text-xs sm:text-sm transition-all"
            >
              <Mail size={16} /> Contact Office
            </Link>
          </div>
        </div>

        {/* How You Can Help Intro */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-bold uppercase tracking-wider">
            <Heart size={14} className="text-rose-600 fill-rose-600" /> Transparent Donation
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-950">
            आप हमारी मदद कैसे कर सकते हैं ?
            <br /> (How You Can Help Us)
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-gold-400 via-amber-500 to-navy-800 mx-auto rounded-full" />
          <p className="text-slate-700 lg:text-lg md:text-lg sm:text-base leading-relaxed">
            आपकी छोटी सी मदद किसी बच्चे की पढ़ाई या किसी परिवार का जीवन संवार सकती है। संस्था को दिया गया दान पूरी तरह से पारदर्शी तरीके से समाज सेवा में लगाया जाता है।
          </p>
        </div>

        {/* Pillars of Support */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Pillar 1: Education */}
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 hover:border-gold-400 transition-all space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-gold-500/10 text-gold-600 flex items-center justify-center border border-gold-500/20">
              <GraduationCap size={28} />
            </div>
            <h3 className="text-xl font-serif font-bold text-navy-950">
              1. शिक्षा दान (Education Sponsorship)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Sponsor merit & underprivileged students for higher education, degree programs, digital labs, and teacher training.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-gold-500 shrink-0" /> Merit Scholarships for Rural Girls & Boys
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-gold-500 shrink-0" /> Free Books & Digital Study Material
              </li>
            </ul>
          </div>

          {/* Pillar 2: Healthcare */}
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 hover:border-emerald-400 transition-all space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center border border-emerald-500/20">
              <HeartPulse size={28} />
            </div>
            <h3 className="text-xl font-serif font-bold text-navy-950">
              2. चिकित्सा सेवा (Healthcare Camps)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Fund free health checkup camps, HIV/AIDS, TB, Cancer awareness drives, and medicine distribution in rural Jharkhand.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-500 shrink-0" /> Free Medical Diagnostic Camps
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-500 shrink-0" /> Support for Incurable Diseases Relief
              </li>
            </ul>
          </div>

          {/* Pillar 3: Public Welfare */}
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 hover:border-sky-400 transition-all space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-sky-500/10 text-sky-600 flex items-center justify-center border border-sky-500/20">
              <Users size={28} />
            </div>
            <h3 className="text-xl font-serif font-bold text-navy-950">
              3. जनकल्याण (Public Welfare & Future Projects)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Support upcoming social projects for Orphanages (अनाथालय), Old Age Homes (वृद्धाश्रम), and Cow Shelters (गौशाला).
            </p>
            <ul className="space-y-2 text-xs text-slate-700 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-sky-500 shrink-0" /> Orphanage & Senior Citizen Care
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-sky-500 shrink-0" /> Bovine Welfare (Gaushala) Support
              </li>
            </ul>
          </div>

        </div>


        {/* --- BANK ACCOUNT DETAILS & UPI QR CODE CONTAINER --- */}
        <div className="bg-slate-50/70 rounded-3xl shadow-md border border-slate-200 p-6 sm:p-10 lg:p-12 space-y-8 max-w-5xl mx-auto">

          <div className="text-center space-y-2">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Official Direct Donation Channels</span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900">
              बैंक खाते का विवरण (Bank Account Details) & Instant UPI Scan
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm">
              All donations made to {societyData.name} are directly utilized for educational & welfare projects in Jharkhand.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">

            {/* Bank Details Table Card (Clean White) */}
            <div className="lg:col-span-7 bg-white text-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-4 text-xs sm:text-sm shadow-md flex flex-col justify-between">
              <div>
                <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                  <span className="text-slate-900 font-bold uppercase text-[11px] flex items-center gap-1.5">
                    <Landmark size={15} className="text-slate-700" /> Official Society Bank Account
                  </span>
                  <span className="bg-emerald-50 text-emerald-700 font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Verified Society Account
                  </span>
                </div>

                <div className="space-y-3 pt-3 text-xs sm:text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <span className="text-slate-500 font-medium">खाता धारक का नाम (Account Name):</span>
                    <span className="font-bold text-slate-900 text-sm sm:text-base">{bank.accountName}</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <span className="text-slate-500 font-medium">बैंक का नाम (Bank Name):</span>
                    <span className="font-semibold text-slate-800">{bank.bankName}</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <span className="text-slate-500 font-medium">खाता संख्या (Account Number):</span>
                    <span className="font-mono font-bold text-slate-900 text-base">{bank.accountNumber}</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <span className="text-slate-500 font-medium">आईएफएससी कोड (IFSC Code):</span>
                    <span className="font-mono font-bold text-slate-900">{bank.ifscCode}</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-slate-500 font-medium">शाखा (Branch):</span>
                    <span className="font-medium text-slate-800">{bank.branch}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 text-center">
                <button
                  onClick={() => copyToClipboard(`Name: ${bank.accountName}\nBank: ${bank.bankName}\nA/C: ${bank.accountNumber}\nIFSC: ${bank.ifscCode}\nBranch: ${bank.branch}`)}
                  className="w-full bg-[#0F172A] hover:bg-[#1E293B] active:scale-[0.99] text-white font-bold py-3 px-4 rounded-xl transition-all text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  {copiedAccount ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                  <span>{copiedAccount ? "Bank Details Copied!" : "Copy Full Bank Details"}</span>
                </button>
              </div>
            </div>

            {/* UPI QR Code Scanner Container Card (Clean White) */}
            <div className="lg:col-span-5 bg-white text-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 text-center space-y-4 shadow-md flex flex-col justify-between">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold uppercase tracking-wider border border-slate-200">
                  <QrCode size={13} className="text-slate-600" /> Mobile UPI Scan & Pay
                </div>
                <h4 className="font-serif font-bold text-lg sm:text-xl text-slate-900">Instant UPI Donation</h4>
                <p className="text-xs text-slate-500">Scan using GPay, PhonePe, Paytm, BHIM or any UPI app</p>
              </div>

              {/* QR Display Box */}
              <div className="bg-white p-3.5 rounded-2xl max-w-[210px] mx-auto shadow-sm border-2 border-slate-200 relative group">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=upi://pay?pa=manjuaryan@sbi&pn=Manju%20Aryan%20Educational%20and%20Welfare%20Society&cu=INR"
                  alt="Manju Aryan Society Donation UPI QR Code"
                  className="w-full h-full object-contain rounded-lg"
                />
                <div className="pt-2 text-center text-slate-800 font-bold text-[10px] uppercase tracking-wider">
                  Manju Aryan Society UPI
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <div className="font-mono font-bold text-slate-800 text-xs sm:text-sm bg-slate-50 border border-slate-200 py-1.5 px-3 rounded-xl inline-block">
                  UPI ID: <span className="text-slate-950 font-extrabold">{bank.upiId}</span>
                </div>
                <p className="text-[11px] text-slate-500">Direct mobile donation directly reaches society funds</p>
              </div>
            </div>

          </div>

        </div>

      </section>
    </div>
  );
}

