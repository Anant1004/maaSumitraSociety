import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, CheckCircle2, 
  ShieldCheck, HelpCircle, MessageSquare, Users, Award, Landmark, UserCheck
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
            <MapPin size={14} /> Get in Touch • PAGE 5: CONTACT US
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-white tracking-tight">
            Contact Manju Aryan Educational & Welfare Society
          </h2>
          <p className="text-gold-400 font-serif font-bold text-lg">
            मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी — संपर्क करें
          </p>
          <div className="w-24 h-1.5 bg-gradient-to-r from-gold-400 via-amber-500 to-navy-600 mx-auto rounded-full" />
        </div>

        {/* --- GOVERNING BODY EXECUTIVE COMMITTEE CARD SHOWCASE --- */}
        <div className="bg-navy-950 rounded-3xl p-8 sm:p-10 border border-gold-500/40 shadow-2xl space-y-6">
          <div className="border-b border-navy-800 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <span className="text-gold-400 text-xs font-bold uppercase tracking-widest block">Executive Governance</span>
              <h3 className="text-2xl font-serif font-bold text-white">
                संस्था की कार्यकारिणी समिति (Governing Body Executive Committee)
              </h3>
            </div>
            <span className="bg-gold-500/20 text-gold-300 text-xs px-3 py-1 rounded-full border border-gold-500/30 font-semibold">
              Reg No. 13 (2007–08) • Bokaro
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {societyData.governingBody?.map((member, idx) => (
              <div key={idx} className="bg-navy-900/90 p-6 rounded-2xl border border-navy-800 space-y-3 shadow-md hover:border-gold-500/40 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gold-500 text-navy-950 font-bold flex items-center justify-center shadow">
                  <UserCheck size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg text-white">{member.name}</h4>
                  <p className="text-gold-400 text-xs font-semibold">{member.nameHindi}</p>
                </div>
                <div className="inline-block bg-navy-800 text-slate-200 text-xs font-semibold px-3 py-1 rounded-md border border-navy-700">
                  {member.role} ({member.roleHindi})
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info & Inquiry Form Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Directories & Working Hours */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Head Office Card */}
            <div className="bg-navy-800/90 p-6 rounded-3xl border border-gold-500/30 shadow-xl space-y-4">
              <div className="border-b border-navy-700 pb-3">
                <span className="text-[10px] text-gold-400 font-bold uppercase tracking-widest block">Headquarters / मुख्य कार्यालय</span>
                <h3 className="font-serif font-bold text-xl text-white">{societyData.name}</h3>
              </div>

              <div className="space-y-3.5 text-xs text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Head Office Address:</strong>
                    <span>{societyData.headquarters}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-gold-400 shrink-0" />
                  <div>
                    <strong className="text-white block">Contact Phone:</strong>
                    <span>{societyData.phone}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-gold-400 shrink-0" />
                  <div>
                    <strong className="text-white block">Official Email:</strong>
                    <span>{societyData.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-navy-950 p-3 rounded-xl border border-navy-700 text-gold-300 font-medium">
                  <Clock size={18} className="text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block text-xs">कार्य का समय (Office Hours):</strong>
                    <span>सुबह 10:00 बजे से शाम 05:00 बजे तक (सोमवार से शनिवार)</span>
                    <span className="block text-[11px] text-slate-400">10:00 AM to 05:00 PM (Monday to Saturday)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Helpline & Support Card */}
            <div className="bg-navy-800/90 p-6 rounded-3xl border border-navy-700 shadow-xl space-y-4">
              <div className="border-b border-navy-700 pb-3">
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest block">Helpline & Desk</span>
                <h3 className="font-serif font-bold text-xl text-white">Admissions & Public Contact Desk</h3>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-emerald-400 shrink-0" />
                  <span>Helpline: {societyData.helpline}</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
                  <span>Student Guidance Desk: Available 10 AM to 5 PM</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Submission Form */}
          <div className="lg:col-span-7 bg-navy-800/90 p-6 sm:p-8 rounded-3xl border border-navy-700 shadow-xl space-y-6">
            <div className="border-b border-navy-700 pb-3">
              <h3 className="font-serif font-bold text-xl text-white flex items-center gap-2">
                <MessageSquare size={20} className="text-gold-400" /> Online Inquiry & Message Form (पूछताछ फॉर्म)
              </h3>
              <p className="text-xs text-slate-300">Send us a direct message and our administrative team will get back to you.</p>
            </div>

            {submitted ? (
              <div className="bg-emerald-950/80 p-8 rounded-2xl border border-emerald-500/40 text-center space-y-3 animate-fade-in">
                <CheckCircle2 size={42} className="text-emerald-400 mx-auto" />
                <h4 className="font-serif font-bold text-xl text-white">संदेश सफलतापूर्वक प्राप्त हुआ! (Inquiry Sent)</h4>
                <p className="text-xs text-slate-300 max-w-md mx-auto">
                  Thank you for contacting Manju Aryan Educational & Welfare Society.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 uppercase">Your Name (आपका नाम) *</label>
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
                    <label className="text-xs font-bold text-slate-300 uppercase">Phone Number (मोबाइल नंबर) *</label>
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
                    <label className="text-xs font-bold text-slate-300 uppercase">Topic / Subject *</label>
                    <select 
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full p-2.5 bg-navy-950 border border-navy-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-gold-500"
                    >
                      <option value="Degree College Admissions">Maa Sumitra Degree College & JSOU Query</option>
                      <option value="Chhotanagpur Inter College">Chhotanagpur Inter College Query</option>
                      <option value="Maa Sumitra Pathshala">Maa Sumitra Ki Pathshala Online Query</option>
                      <option value="Donations & Welfare">Donation & Welfare Support</option>
                      <option value="General Query">General Society Inquiry</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300 uppercase">Your Message (संदेश लिखें) *</label>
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
                  <Send size={15} /> Submit Inquiry Message
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}

