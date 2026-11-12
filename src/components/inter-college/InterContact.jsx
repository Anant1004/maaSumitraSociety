import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, CheckCircle2, 
  GraduationCap, Award, ShieldCheck, UserCheck, BookOpen
} from 'lucide-react';

const interCollegeData = {
  name: "Chhotanagpur Inter College",
  shortName: "CNIC",
  jacCode: "CNIC-BK",
  contact: {
    phone: "+91 94150 12345",
    altPhone: "+91 98390 67890",
    email: "cnic.bokaro@gmail.com",
    address: "Chhotanagpur Inter College Campus, Dugda, Bokaro, Jharkhand - 828404"
  }
};

export default function InterContact({ onOpenApplyModal }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    stream: 'Science (I.Sc)',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', stream: 'Science (I.Sc)', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
            <MapPin size={14} className="text-[#161F4C]" />
            <span>Inter College Contact &amp; Helpdesk</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            Connect with Chhotanagpur Inter College
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Reach out to our Class 11 admission counseling desk, JAC board registration cell, and faculty coordinators for student and parent inquiries.
          </p>
        </div>

        {/* Contact Info & Form */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct College Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 p-6 sm:p-7 rounded-3xl border border-slate-200 space-y-5">
              <h3 className="font-serif font-bold text-lg text-slate-900 border-b border-slate-200 pb-3">
                Inter College Helpdesk Details
              </h3>

              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#161F4C] text-amber-400 flex items-center justify-center shrink-0 shadow-xs">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Campus Address</h4>
                    <p className="text-slate-600 leading-relaxed">{interCollegeData.contact.address}</p>
                    <span className="text-[11px] font-semibold text-blue-700">JAC Code: {interCollegeData.jacCode}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-xs">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Admissions Helpline</h4>
                    <p className="text-slate-600">
                      <a href={`tel:${interCollegeData.contact.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-blue-700 font-bold">
                        {interCollegeData.contact.phone}
                      </a>
                    </p>
                    <p className="text-slate-500">Alt: {interCollegeData.contact.altPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center shrink-0 shadow-xs">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Academic &amp; Board Inquiries</h4>
                    <a href={`mailto:${interCollegeData.contact.email}`} className="text-blue-700 hover:underline">
                      {interCollegeData.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 shadow-xs">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Office Working Hours</h4>
                    <p className="text-slate-600">Monday – Saturday: 08:30 AM – 03:30 PM</p>
                    <p className="text-slate-500">Closed on Sundays &amp; Public Holidays</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Box */}
            <div className="bg-gradient-to-br from-[#161F4C] to-[#0D1333] text-white p-6 rounded-3xl space-y-4 shadow-xl border border-white/10">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                <GraduationCap size={16} />
                <span>Class 11 Admissions 2026-27</span>
              </div>
              <h4 className="font-serif font-bold text-lg text-white">
                Applying for Science, Commerce, or Arts?
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Direct spot admission counter is open at our Dugda campus. Bring your Matric (10th) mark sheet and transfer certificate.
              </p>
              <button
                onClick={onOpenApplyModal}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Send size={14} /> Open Online Admission Form
              </button>
            </div>
          </div>

          {/* Right Column: Direct College Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-9 rounded-3xl border border-slate-200 shadow-xl space-y-6">
            <div>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-slate-900">
                Send an Admission or Stream Inquiry
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Fill out the details below. Our academic counseling department will call you back within 24 hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 size={48} className="text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900 font-serif">Inquiry Submitted Successfully!</h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you for reaching out to Chhotanagpur Inter College. Our team has received your message and will get in touch with you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Student / Parent Name *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Mobile Phone Number *</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Email Address</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="student@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Stream of Interest *</label>
                    <select
                      value={formData.stream}
                      onChange={(e) => setFormData({...formData, stream: e.target.value})}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none bg-white"
                    >
                      <option value="Science (I.Sc)">Intermediate of Science (I.Sc.)</option>
                      <option value="Commerce (I.Com)">Intermediate of Commerce (I.Com.)</option>
                      <option value="Arts (I.A)">Intermediate of Arts (I.A.)</option>
                      <option value="General Admission Info">General Admission Query</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Your Message or Specific Question</label>
                  <textarea 
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Ask about subject combinations, hostel facility, bus transport routes, JAC board syllabus, or scholarship details..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#161F4C] hover:bg-[#0F1638] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={15} /> Submit College Inquiry
                </button>
              </form>
            )}

            {/* Guarantees */}
            <div className="pt-4 border-t border-slate-200 grid sm:grid-cols-3 gap-3 text-center text-[11px] text-slate-600">
              <div className="flex items-center justify-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-600" />
                <span>100% JAC Recognized</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <BookOpen size={14} className="text-blue-600" />
                <span>Free Study Modules</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <UserCheck size={14} className="text-amber-600" />
                <span>Experienced Faculty</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
