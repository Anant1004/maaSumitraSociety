import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, CheckCircle2, 
  ShieldCheck, HelpCircle, MessageSquare
} from 'lucide-react';
import { societyData } from '../../data/societyData';
import { collegeData } from '../../data/collegeData';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'Degree College Admissions',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', department: 'Degree College Admissions', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-navy-800 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-wider">
            <MapPin size={14} /> Get in Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Contact Society & Degree College
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-400 to-navy-600 mx-auto rounded-full" />
          <p className="text-slate-300 text-sm sm:text-base">
            Have questions regarding admissions, course syllabi, fee payment, or campus visits? Our administrative office is ready to assist you.
          </p>
        </div>

        {/* Contact Info & Inquiry Form Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Directories */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Society HQ Card */}
            <div className="bg-navy-800/90 p-6 rounded-3xl border border-gold-500/30 shadow-xl space-y-4">
              <div className="border-b border-navy-700 pb-3">
                <span className="text-[10px] text-gold-400 font-bold uppercase tracking-widest block">Administrative Body</span>
                <h3 className="font-serif font-bold text-xl text-white">{societyData.name}</h3>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-gold-400 shrink-0 mt-0.5" />
                  <span>{societyData.headquarters}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-gold-400 shrink-0" />
                  <span>{societyData.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-gold-400 shrink-0" />
                  <span>{societyData.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-gold-400 shrink-0" />
                  <span>Office Hours: Mon - Sat (9:00 AM - 5:00 PM)</span>
                </div>
              </div>
            </div>

            {/* Degree College Office Card */}
            <div className="bg-navy-800/90 p-6 rounded-3xl border border-navy-700 shadow-xl space-y-4">
              <div className="border-b border-navy-700 pb-3">
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest block">Admission & Student Desk</span>
                <h3 className="font-serif font-bold text-xl text-white">{collegeData.name}</h3>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-emerald-400 shrink-0" />
                  <span>Admission Helpline: {societyData.helpline}</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
                  <span>Anti-Ragging Helpline: 1800-180-5522 (Toll Free)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Submission Form */}
          <div className="lg:col-span-7 bg-navy-800/90 p-6 sm:p-8 rounded-3xl border border-navy-700 shadow-xl space-y-6">
            <div className="border-b border-navy-700 pb-3">
              <h3 className="font-serif font-bold text-xl text-white flex items-center gap-2">
                <MessageSquare size={20} className="text-gold-400" /> Online Inquiry & Feedback Form
              </h3>
              <p className="text-xs text-slate-300">Send us a direct message and our counselor will respond within 24 hours.</p>
            </div>

            {submitted ? (
              <div className="bg-emerald-950/80 p-8 rounded-2xl border border-emerald-500/40 text-center space-y-3 animate-fade-in">
                <CheckCircle2 size={42} className="text-emerald-400 mx-auto" />
                <h4 className="font-serif font-bold text-xl text-white">Inquiry Received Successfully!</h4>
                <p className="text-xs text-slate-300 max-w-md mx-auto">
                  Thank you for contacting Maa Sumitra Educational Society. Our administrative office has recorded your message.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 uppercase">Your Name *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Full Name"
                      className="w-full p-2.5 bg-navy-950 border border-navy-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-gold-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 uppercase">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@domain.com"
                      className="w-full p-2.5 bg-navy-950 border border-navy-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-gold-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 uppercase">Phone Number *</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="10-digit mobile number"
                      className="w-full p-2.5 bg-navy-950 border border-navy-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-gold-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 uppercase">Department / Topic *</label>
                    <select 
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full p-2.5 bg-navy-950 border border-navy-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-gold-500"
                    >
                      <option value="Degree College Admissions">Maa Sumitra Degree College Admissions</option>
                      <option value="Fee & Account Section">Fee & Scholarship Section</option>
                      <option value="Teacher Education B.Ed.">Teacher Training B.Ed.</option>
                      <option value="General Query">General Society Query</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300 uppercase">Your Message / Query *</label>
                  <textarea 
                    rows="3"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Type your inquiry message here..."
                    className="w-full p-2.5 bg-navy-950 border border-navy-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-gold-500"
                  />
                </div>

                <button 
                  type="submit"
                  className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-3 rounded-xl text-xs flex items-center gap-2 shadow-gold-glow transition-all"
                >
                  <Send size={15} /> Send Inquiry Message
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Map Location Placeholder UI */}
        <div className="bg-navy-800 p-6 rounded-3xl border border-navy-700 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-lg text-white flex items-center gap-2">
              <MapPin size={18} className="text-gold-400" /> Campus Location Map
            </h3>
            <span className="text-xs text-gold-400 font-semibold">Easy Connectivity via Highways & Rail</span>
          </div>

          <div className="w-full h-64 rounded-2xl bg-navy-950 border border-navy-700 overflow-hidden relative flex items-center justify-center text-center p-6">
            <div className="space-y-2 max-w-md">
              <MapPin size={36} className="text-gold-500 mx-auto animate-bounce" />
              <h4 className="font-serif font-bold text-base text-white">Maa Sumitra Educational Campus</h4>
              <p className="text-xs text-slate-400">{societyData.headquarters}</p>
              <span className="inline-block bg-navy-800 text-gold-400 text-[11px] font-semibold px-3 py-1 rounded-full border border-navy-600">
                GPS Coordinates: 25.4484° N, 78.5685° E
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
