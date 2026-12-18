import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart, GraduationCap, HeartPulse, Users, ShieldCheck,
  CheckCircle2, Copy, Check, ArrowRight, Landmark, Mail,
  Phone, QrCode, ChevronDown, Sparkles, Receipt, Printer, RefreshCw
} from 'lucide-react';

const CAUSES = [
  {
    id: 'education',
    title: 'Education & Scholarships',
    subtitle: 'Free books, tuition & digital learning',
    icon: GraduationCap,
    accent: 'border-[#161F4C] bg-blue-50/70 text-[#161F4C]',
    badge: 'bg-blue-100 text-[#161F4C]',
    impact: 'Supports rural students with textbooks, school uniforms, digital labs, and merit scholarships.'
  },
  {
    id: 'healthcare',
    title: 'Medical & Health Camps',
    subtitle: 'Diagnostics, relief & awareness drives',
    icon: HeartPulse,
    accent: 'border-[#8e0604] bg-red-50/70 text-[#8e0604]',
    badge: 'bg-red-100 text-[#8e0604]',
    impact: 'Funds free rural health checkup camps, medicines, and awareness programs for critical illnesses.'
  },
  {
    id: 'welfare',
    title: 'Orphanage, Old Age & Gaushala',
    subtitle: 'Shelter, nutrition & dignified care',
    icon: Users,
    accent: 'border-amber-600 bg-amber-50/70 text-amber-800',
    badge: 'bg-amber-100 text-amber-900',
    impact: 'Supports community welfare shelters for orphaned children, senior citizens, and cattle care.'
  },
  {
    id: 'general',
    title: 'General Society Fund',
    subtitle: 'Where the need is most urgent',
    icon: Heart,
    accent: 'border-emerald-700 bg-emerald-50/70 text-emerald-800',
    badge: 'bg-emerald-100 text-emerald-900',
    impact: 'Allocated transparently across urgent educational, healthcare, and social relief initiatives.'
  }
];

const PRESET_AMOUNTS = [500, 1000, 2500, 5000, 10000];

const IMPACT_BY_AMOUNT = [
  { min: 10000, text: 'Sponsors a full academic scholarship, digital learning kit, and medical camp support.' },
  { min: 5000, text: 'Helps fund a community health screening camp or full-semester college tuition aid.' },
  { min: 2500, text: 'Supports monthly educational tuition and digital study access for rural students.' },
  { min: 1000, text: 'Provides essential study books, exam fees support, or medical supplies for a family.' },
  { min: 100, text: 'Contributes school notebooks, stationery kits, and nutritional aid to children in need.' }
];

const BANK_DETAILS = {
  accountName: 'Manju Aryan Educational & Welfare Society',
  bankName: 'State Bank of India (SBI)',
  accountNumber: '39820194812',
  ifscCode: 'SBIN0001234',
  branch: 'Main Branch, Bokaro, Jharkhand - 827001',
  upiId: 'manjuaryan@sbi'
};

const DONATION_FAQS = [
  {
    q: 'How will my donation be utilized by the Society?',
    a: 'Every contribution made to Manju Aryan Educational & Welfare Society is dedicated directly to our charitable mandates across Jharkhand: subsidizing higher and primary education, organizing free medical checkup and awareness camps, and building community welfare facilities including orphanages, senior citizen homes, and cow shelters.'
  },
  {
    q: 'How do I receive an official donation receipt?',
    a: 'After completing your UPI or bank transfer and submitting the donor details form on this page, please share your transaction reference ID with our secretariat at info@maasumitrasociety.edu.in or +91 94311 25482. Our office verifies the transfer and issues an official signed receipt.'
  },
  {
    q: 'Can I donate via Bank Transfer (NEFT / RTGS / IMPS) or Cheque?',
    a: 'Yes. You can transfer directly to our State Bank of India account using the account number and IFSC code listed on this page, or visit our administrative office in Dugda, Bokaro to contribute via account-payee cheque or demand draft.'
  },
  {
    q: 'Are institutional and CSR partnerships accepted?',
    a: 'Yes. Corporate sponsors, alumni groups, and philanthropic foundations looking to sponsor scholarships, laboratory infrastructure, or rural medical camps may reach out through our Contact desk to coordinate structured CSR grants.'
  }
];

function getImpactNote(amount) {
  const numeric = Number(amount) || 0;
  const match = IMPACT_BY_AMOUNT.find((tier) => numeric >= tier.min);
  return match ? match.text : 'Every rupee empowers underserved students and families across Jharkhand.';
}

export default function DonationPage() {
  const [selectedCause, setSelectedCause] = useState(CAUSES[0].id);
  const [frequency, setFrequency] = useState('one-time');
  const [amount, setAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState('');
  const [paymentTab, setPaymentTab] = useState('upi');
  const [copiedKey, setCopiedKey] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [submittedPledge, setSubmittedPledge] = useState(null);
  const [formError, setFormError] = useState('');

  const [donor, setDonor] = useState({
    fullName: '',
    email: '',
    phone: '',
    pan: '',
    city: '',
    transactionRef: '',
    note: ''
  });

  const activeCause = CAUSES.find((c) => c.id === selectedCause) || CAUSES[0];
  const effectiveAmount = customAmount ? Math.max(0, Number(customAmount) || 0) : amount;

  const upiParams = new URLSearchParams({
    pa: BANK_DETAILS.upiId,
    pn: BANK_DETAILS.accountName,
    cu: 'INR',
    tn: `${activeCause.title} (${frequency === 'monthly' ? 'Monthly' : 'One-Time'})`
  });
  if (effectiveAmount > 0) {
    upiParams.set('am', String(effectiveAmount));
  }
  const upiUri = `upi://pay?${upiParams.toString()}`;
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(upiUri)}`;

  const handleCopy = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2500);
  };

  const handlePresetClick = (val) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    setCustomAmount(raw);
    if (raw) {
      setAmount(Number(raw));
    }
  };

  const handleDonorChange = (e) => {
    const { name, value } = e.target;
    setDonor((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!effectiveAmount || effectiveAmount < 100) {
      setFormError('Please select or enter a donation amount of at least Rs. 100.');
      return;
    }
    if (!donor.fullName.trim() || !donor.email.trim() || !donor.phone.trim()) {
      setFormError('Please fill in your full name, email address, and mobile number.');
      return;
    }

    const referenceId = `MAEWS-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedPledge({
      referenceId,
      amount: effectiveAmount,
      frequency,
      cause: activeCause.title,
      paymentMode: paymentTab === 'upi' ? 'UPI / QR Scan' : 'Bank Transfer (NEFT/IMPS)',
      timestamp: new Date().toLocaleString('en-IN'),
      ...donor
    });
  };

  const handleReset = () => {
    setSubmittedPledge(null);
    setFormError('');
    setDonor({
      fullName: '',
      email: '',
      phone: '',
      pan: '',
      city: '',
      transactionRef: '',
      note: ''
    });
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 1. Hero Header Banner */}
      <div className="bg-[#091122] text-white py-14 sm:py-20 px-4 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-wider border border-amber-500/30">
            <Heart size={15} className="text-rose-400 fill-rose-400" />
            <span>Donate &amp; Empower Communities</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Support <span className="text-amber-400">Education &amp; Welfare</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Your generosity directly uplifts rural students, funds free healthcare camps, and strengthens compassionate social care initiatives run by Manju Aryan Educational &amp; Welfare Society.
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300 pt-1">
            <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              <ShieldCheck size={14} className="text-emerald-400" /> Govt. Registered Society
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              <Landmark size={14} className="text-amber-400" /> Regd. No. 13 (2007–08) • Act-21, 1860
            </span>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-amber-400 font-semibold">Donate</span>
          </div>
        </div>
      </div>

      {/* 2. Interactive Donation Workbench */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Interactive Cause, Amount & Donor Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 lg:p-10 space-y-8">
            {submittedPledge ? (
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
                    <CheckCircle2 size={26} />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                      Donation Pledge Recorded
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      Thank You, {submittedPledge.fullName}!
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                      Your pledge summary has been generated below. If you have not already completed the transfer, kindly use the UPI QR code or bank details on the right to send your contribution and keep your Reference ID for receipt verification.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                      <Receipt size={18} className="text-[#8e0604]" />
                      <span>Contribution Summary</span>
                    </div>
                    <span className="font-mono text-xs font-bold bg-slate-900 text-amber-400 px-3 py-1 rounded-full">
                      {submittedPledge.referenceId}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div>
                      <span className="text-slate-500 block">Donation Amount</span>
                      <span className="font-extrabold text-lg text-[#091122]">
                        Rs. {submittedPledge.amount.toLocaleString('en-IN')} ({submittedPledge.frequency === 'monthly' ? 'Monthly' : 'One-Time'})
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Designated Fund</span>
                      <span className="font-bold text-slate-900">{submittedPledge.cause}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Donor Name</span>
                      <span className="font-semibold text-slate-800">{submittedPledge.fullName}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Contact &amp; Email</span>
                      <span className="font-semibold text-slate-800">{submittedPledge.phone} • {submittedPledge.email}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Preferred Mode</span>
                      <span className="font-semibold text-slate-800">{submittedPledge.paymentMode}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Date &amp; Time</span>
                      <span className="font-semibold text-slate-800">{submittedPledge.timestamp}</span>
                    </div>
                    {submittedPledge.transactionRef && (
                      <div className="sm:col-span-2">
                        <span className="text-slate-500 block">UTR / Transaction Reference</span>
                        <span className="font-mono font-bold text-slate-900">{submittedPledge.transactionRef}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-5 py-3 rounded-xl bg-[#091122] hover:bg-[#161F4C] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <Printer size={16} /> Print Summary
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <RefreshCw size={16} /> Make Another Contribution
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">

                {/* Step 3: Donor Details */}
                <div className="space-y-4">
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#091122]">
                    3. Donor Details (For Official Receipt)
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={donor.fullName}
                        onChange={handleDonorChange}
                        required
                        placeholder="Enter your full name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#161F4C] focus:ring-2 focus:ring-[#161F4C]/20 outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={donor.phone}
                        onChange={handleDonorChange}
                        required
                        placeholder="+91 98XXXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#161F4C] focus:ring-2 focus:ring-[#161F4C]/20 outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={donor.email}
                        onChange={handleDonorChange}
                        required
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#161F4C] focus:ring-2 focus:ring-[#161F4C]/20 outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        City / District
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={donor.city}
                        onChange={handleDonorChange}
                        placeholder="e.g. Bokaro, Ranchi"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#161F4C] focus:ring-2 focus:ring-[#161F4C]/20 outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        PAN Number (Optional)
                      </label>
                      <input
                        type="text"
                        name="pan"
                        value={donor.pan}
                        onChange={handleDonorChange}
                        placeholder="ABCDE1234F"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#161F4C] focus:ring-2 focus:ring-[#161F4C]/20 outline-none text-sm uppercase"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        UPI / Bank Ref ID (If already paid)
                      </label>
                      <input
                        type="text"
                        name="transactionRef"
                        value={donor.transactionRef}
                        onChange={handleDonorChange}
                        placeholder="Optional UTR / Reference No."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#161F4C] focus:ring-2 focus:ring-[#161F4C]/20 outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Message / Dedication Note (Optional)
                    </label>
                    <textarea
                      name="note"
                      rows="2"
                      value={donor.note}
                      onChange={handleDonorChange}
                      placeholder="Write a note or specific scholarship/initiative preference..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#161F4C] focus:ring-2 focus:ring-[#161F4C]/20 outline-none text-sm resize-none"
                    />
                  </div>
                </div>

                {formError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                    {formError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#8e0604] to-[#B91C1C] hover:brightness-110 active:scale-[0.99] text-white font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Heart size={18} className="fill-white" />
                  <span>
                    Confirm Rs. {effectiveAmount.toLocaleString('en-IN')} Donation Details
                  </span>
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Official UPI QR & Bank Account Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="bg-[#091122] text-white p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400 block">
                      Official Payment Channels
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                      Direct Society Transfer
                    </h3>
                  </div>
                  <div className="bg-amber-500/15 border border-amber-400/30 text-amber-300 px-3 py-1 rounded-xl text-xs font-extrabold">
                    Rs. {effectiveAmount.toLocaleString('en-IN')}
                  </div>
                </div>

                {/* Method Switcher Tabs */}
                <div className="grid grid-cols-2 gap-2 mt-4 bg-white/10 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setPaymentTab('upi')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      paymentTab === 'upi'
                        ? 'bg-amber-400 text-slate-950 shadow-sm'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    <QrCode size={15} /> Instant UPI / QR
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentTab('bank')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      paymentTab === 'bank'
                        ? 'bg-amber-400 text-slate-950 shadow-sm'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    <Landmark size={15} /> Bank Account
                  </button>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-5">
                {paymentTab === 'upi' ? (
                  <div className="text-center space-y-4">
                    <p className="text-xs text-slate-600">
                      Scan with <strong>GPay, PhonePe, Paytm, BHIM</strong> or any UPI app for <strong className="text-[#091122]">{activeCause.title}</strong>
                    </p>

                    <div className="bg-slate-50 p-4 rounded-2xl max-w-[230px] mx-auto border-2 border-slate-200 shadow-inner">
                      <img
                        src={qrImageUrl}
                        alt="Manju Aryan Educational & Welfare Society UPI QR Code"
                        className="w-full h-auto rounded-lg bg-white p-1.5"
                      />
                      <div className="pt-2 text-[11px] font-extrabold text-slate-800 uppercase tracking-wider">
                        {effectiveAmount > 0 ? `Pay Rs. ${effectiveAmount.toLocaleString('en-IN')}` : 'MAEWS Official UPI'}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
                      <div className="text-left min-w-0">
                        <span className="text-[10px] font-bold uppercase text-slate-500 block">Official UPI ID</span>
                        <span className="font-mono font-extrabold text-sm text-slate-900 truncate block">{BANK_DETAILS.upiId}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy('upi', BANK_DETAILS.upiId)}
                        className="px-3 py-1.5 rounded-lg bg-[#091122] hover:bg-[#161F4C] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        {copiedKey === 'upi' ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                        <span>{copiedKey === 'upi' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <a
                      href={upiUri}
                      className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                    >
                      <QrCode size={16} />
                      <span>Open in Mobile UPI App</span>
                    </a>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-3 text-xs sm:text-sm">
                      <div className="border-b border-slate-100 pb-2.5">
                        <span className="text-slate-500 text-xs block">Account Name</span>
                        <span className="font-bold text-slate-900">{BANK_DETAILS.accountName}</span>
                      </div>
                      <div className="border-b border-slate-100 pb-2.5">
                        <span className="text-slate-500 text-xs block">Bank Name</span>
                        <span className="font-semibold text-slate-800">{BANK_DETAILS.bankName}</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 gap-2">
                        <div>
                          <span className="text-slate-500 text-xs block">Account Number</span>
                          <span className="font-mono font-extrabold text-base text-slate-900">{BANK_DETAILS.accountNumber}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy('ac', BANK_DETAILS.accountNumber)}
                          className="text-xs font-bold text-[#161F4C] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedKey === 'ac' ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                          {copiedKey === 'ac' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 gap-2">
                        <div>
                          <span className="text-slate-500 text-xs block">IFSC Code</span>
                          <span className="font-mono font-extrabold text-sm text-slate-900">{BANK_DETAILS.ifscCode}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy('ifsc', BANK_DETAILS.ifscCode)}
                          className="text-xs font-bold text-[#161F4C] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedKey === 'ifsc' ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                          {copiedKey === 'ifsc' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <div>
                        <span className="text-slate-500 text-xs block">Branch Address</span>
                        <span className="font-medium text-slate-800">{BANK_DETAILS.branch}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(
                        'all',
                        `Account Name: ${BANK_DETAILS.accountName}\nBank Name: ${BANK_DETAILS.bankName}\nAccount Number: ${BANK_DETAILS.accountNumber}\nIFSC Code: ${BANK_DETAILS.ifscCode}\nBranch: ${BANK_DETAILS.branch}`
                      )}
                      className="w-full py-3 px-4 rounded-xl bg-[#091122] hover:bg-[#161F4C] text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      {copiedKey === 'all' ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                      <span>{copiedKey === 'all' ? 'Full Bank Details Copied!' : 'Copy Full Bank Details'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Direct Help Card */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 space-y-3 shadow-lg">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck size={15} /> Receipt &amp; CSR Assistance
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-justify">
                Need help with bank transfers, cheque donations, or institutional sponsorships? Reach out directly to our secretariat office in Dugda, Bokaro.
              </p>
              <div className="space-y-2 pt-1 text-xs">
                <a href="tel:+919431125482" className="flex items-center gap-2 text-slate-200 hover:text-amber-400 transition-colors">
                  <Phone size={14} className="text-amber-400 shrink-0" />
                  <span>+91 94311 25482</span>
                </a>
                <a href="mailto:info@maasumitrasociety.edu.in" className="flex items-center gap-2 text-slate-200 hover:text-amber-400 transition-colors">
                  <Mail size={14} className="text-amber-400 shrink-0" />
                  <span>info@maasumitrasociety.edu.in</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Where Your Donation Goes */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-extrabold text-[#8e0604] uppercase tracking-widest block">
              Transparent Impact
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#091122]">
              How Your Contribution Helps
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#8e0604] via-amber-500 to-[#161F4C] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CAUSES.slice(0, 3).map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-7 border border-slate-200 shadow-lg hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.badge}`}>
                      <IconComp size={24} />
                    </div>
                    <h3 className="font-extrabold text-xl text-[#091122]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                      {item.impact}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCause(item.id);
                      window.scrollTo({ top: 220, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8e0604] hover:text-[#091122] transition-colors pt-2 border-t border-slate-100 cursor-pointer"
                  >
                    <span>Support This Initiative</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Donor FAQ Accordion */}
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091122]">
              Donation Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Helpful information about contributing to Manju Aryan Educational &amp; Welfare Society
            </p>
          </div>

          <div className="space-y-3">
            {DONATION_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={18} className={`shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed text-justify border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
