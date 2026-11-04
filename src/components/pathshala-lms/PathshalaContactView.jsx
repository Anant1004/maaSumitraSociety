import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send, CheckCircle2 } from 'lucide-react';
import { pathshalaLmsData } from '../../data/pathshalaLmsData';

export default function PathshalaContactView({ setActiveTab }) {
  const { portalInfo } = pathshalaLmsData;

  const [formData, setFormData] = useState({
    ContactName: '',
    ContactEmail: '',
    RegdNo: '',
    Subject: 'Course Inquiry',
    Message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.ContactName || !formData.ContactEmail || !formData.Message) {
      alert("Please fill in all required fields (Name, Email, Message).");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        ContactName: '',
        ContactEmail: '',
        RegdNo: '',
        Subject: 'Course Inquiry',
        Message: ''
      });
    }, 1200);
  };

  return (
    <div className="bg-white">
      {/* 1. Header & Breadcrumbs */}
      <section className="py-8 sm:py-12 bg-gradient-to-r from-emerald-50 via-teal-50 to-slate-50 border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1b5e20] mb-2 font-serif tracking-tight">
            Contact Society & Pathshala Administration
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
                Contact Us
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Official Contact Card */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#F1F8E9] border border-emerald-100 shadow-sm flex flex-col justify-between space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 font-serif">Get in Touch</h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                  Have questions about our digital learning initiatives, online classes, or course enrollments? Reach out to the Maa Sumitra Ki Pathshala support team.
                </p>

                <div className="space-y-4 mt-6">
                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-emerald-700">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 text-xs sm:text-sm">Our Address</h5>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-0.5">
                        {portalInfo.address}
                      </p>
                    </div>
                  </div>

                  {/* Email Support */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-emerald-700">
                      <Mail size={18} />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 text-xs sm:text-sm">Email Address</h5>
                      <a
                        href={`mailto:${portalInfo.email}`}
                        className="text-emerald-800 font-semibold text-xs sm:text-sm hover:underline mt-0.5 inline-block"
                      >
                        {portalInfo.email}
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-emerald-700">
                      <Phone size={18} />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 text-xs sm:text-sm">Helpdesk Contact</h5>
                      <a
                        href={`tel:${portalInfo.phone}`}
                        className="text-slate-700 font-semibold text-xs sm:text-sm hover:underline mt-0.5 inline-block"
                      >
                        {portalInfo.phone}
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-emerald-700">
                      <Clock size={18} />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 text-xs sm:text-sm">Working Hours</h5>
                      <p className="text-slate-600 text-xs sm:text-sm mt-0.5">
                        Mon – Sat: 09:00 AM – 06:00 PM (Closed Sundays &amp; Gazetted Holidays)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* District Notice Note */}
              <div className="p-4 rounded-2xl bg-white border border-emerald-200/60 text-xs text-slate-600 leading-relaxed shadow-sm">
                <span className="font-bold text-emerald-900 block mb-1">Official Inquiry Desk</span>
                Inquiries submitted via this portal are monitored directly by the Maa Sumitra Ki Pathshala Academic &amp; Digital Wing.
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Feedback Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900 font-serif mb-2">Send us a Message</h3>
              <p className="text-slate-500 text-xs sm:text-sm mb-6">
                Fill in the form below and our team will get back to you within 24–48 working hours.
              </p>

              {isSubmitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 size={42} className="mx-auto text-emerald-600" />
                  <h4 className="text-lg font-bold text-emerald-900 font-serif">Message Dispatched Successfully!</h4>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    Thank you for contacting Maa Sumitra Ki Pathshala. Your reference ticket has been logged and our academic team will respond shortly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-3 px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors cursor-pointer border-0"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="ContactName"
                        required
                        placeholder="e.g. Ramesh Kumar"
                        value={formData.ContactName}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600 font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="ContactEmail"
                        required
                        placeholder="e.g. ramesh@example.com"
                        value={formData.ContactEmail}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600 font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Student Registration No. (Optional)
                      </label>
                      <input
                        type="text"
                        name="RegdNo"
                        placeholder="e.g. REG-2026-001"
                        value={formData.RegdNo}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600 font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Subject / Topic
                      </label>
                      <select
                        name="Subject"
                        value={formData.Subject}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600 font-medium bg-white"
                      >
                        <option value="Course Inquiry">Course &amp; Batch Inquiry</option>
                        <option value="Library Hall Access">Digital Library Hall Access</option>
                        <option value="Technical Support">Technical Portal Support</option>
                        <option value="Grievance">Grievance &amp; Suggestions</option>
                        <option value="General">General Query</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Detailed Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="Message"
                      rows={5}
                      required
                      placeholder="Please elaborate on your query or requirement..."
                      value={formData.Message}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600 font-medium"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#0f432b] hover:bg-[#1b5e20] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 border-0 disabled:opacity-70"
                  >
                    <Send size={15} />
                    <span>{isSubmitting ? 'Transmitting Message...' : 'Submit Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
