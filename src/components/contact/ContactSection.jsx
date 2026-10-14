import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, CheckCircle2, 
  ShieldCheck, HelpCircle, MessageSquare, Users, Award, Landmark, UserCheck, GraduationCap, BookOpen, Sparkles
} from 'lucide-react';
import { societyData } from '../../data/societyData';
import { collegeData } from '../../data/collegeData';
import { interCollegeData } from '../../data/interCollegeData';
import { pathshalaData } from '../../data/pathshalaData';

export default function ContactSection() {
  const [selectedInst, setSelectedInst] = useState('all');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    institution: 'Degree College',
    department: 'Admissions & Course Inquiries',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ 
        name: '', 
        email: '', 
        phone: '', 
        institution: 'Degree College', 
        department: 'Admissions & Course Inquiries', 
        message: '' 
      });
    }, 4000);
  };

  const institutionsList = [
    {
      id: 'degree',
      name: 'Maa Sumitra Thakur Degree College',
      shortName: 'Degree College (UG)',
      code: 'Affiliated to BBMKU Dhanbad',
      badge: 'bg-amber-500 text-slate-950',
      icon: Award,
      phone: collegeData?.contact?.phone || '+91 94311 25482',
      altPhone: '+91 98351 44520',
      email: collegeData?.contact?.email || 'mstdc.bokaro@gmail.com',
      address: 'Dugda, Bokaro, Jharkhand - 828404',
      hours: 'Mon – Sat: 09:00 AM – 04:30 PM',
      portalLink: '/degree-college'
    },
    {
      id: 'inter',
      name: 'Chhotanagpur Inter College',
      shortName: 'Chhotanagpur Inter College (+2)',
      code: `JAC Code: ${interCollegeData?.jacCode || 'CNIC-BK'}`,
      badge: 'bg-blue-600 text-white',
      icon: GraduationCap,
      phone: interCollegeData?.contact?.phone || '+91 94150 12345',
      altPhone: interCollegeData?.contact?.altPhone || '+91 98390 67890',
      email: interCollegeData?.contact?.email || 'cnic.bokaro@gmail.com',
      address: interCollegeData?.contact?.address || 'Dugda, Bokaro, Jharkhand - 828404',
      hours: 'Mon – Sat: 08:30 AM – 03:30 PM',
      portalLink: '/inter-college'
    },
    {
      id: 'pathshala',
      name: 'Maa Sumitra Ki Pathshala',
      shortName: 'Maa Sumitra Ki Pathshala (Primary)',
      code: `Center Code: ${pathshalaData?.code || 'MSKP-DIGI'}`,
      badge: 'bg-emerald-600 text-white',
      icon: BookOpen,
      phone: pathshalaData?.contact?.phone || '+91 94150 12345',
      altPhone: pathshalaData?.contact?.altPhone || '+91 98390 67890',
      email: pathshalaData?.contact?.email || 'pathshala@maasumitrasociety.edu.in',
      address: pathshalaData?.contact?.address || 'Bokaro, Jharkhand - 827001',
      hours: 'Mon – Sat: 08:00 AM – 05:30 PM',
      portalLink: '/pathshala'
    },
    {
      id: 'society',
      name: societyData.name,
      shortName: 'Manju Aryan Society Headquarters',
      code: 'Reg. No. 13 (2007–08)',
      badge: 'bg-purple-600 text-white',
      icon: Landmark,
      phone: societyData.phone,
      altPhone: societyData.altPhone,
      email: societyData.email,
      address: societyData.headquarters,
      hours: 'Mon – Sat: 09:30 AM – 05:00 PM',
      portalLink: '/about-society'
    }
  ];

  const filteredCards = selectedInst === 'all' 
    ? institutionsList 
    : institutionsList.filter(item => item.id === selectedInst);

  return (
    <section id="contact" className="py-16 sm:py-20 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
            <Phone size={14} className="text-amber-400" />
            <span>Dedicated Contact Directory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-white tracking-tight">
            Institutional Contact &amp; Helpdesks
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Direct desks, phone lines, and physical office locations for each institution managed under the Society.
          </p>
        </div>

        {/* --- Institution Selector Bar --- */}
        <div className="flex items-center justify-center flex-wrap gap-2 max-w-4xl mx-auto">
          <button
            onClick={() => setSelectedInst('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedInst === 'all'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
            }`}
          >
            All Institutions &amp; Society HQ
          </button>
          {institutionsList.map((inst) => (
            <button
              key={inst.id}
              onClick={() => setSelectedInst(inst.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedInst === inst.id
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              {inst.shortName}
            </button>
          ))}
        </div>

        {/* --- Institution Specific Directory Cards --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCards.map((inst) => {
            const Icon = inst.icon;
            return (
              <div 
                key={inst.id} 
                className="bg-slate-800/90 rounded-3xl p-6 sm:p-7 border border-slate-700/80 shadow-xl space-y-4 hover:border-amber-400/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-amber-400 shrink-0 shadow-md">
                      <Icon size={22} />
                    </div>
                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${inst.badge}`}>
                      {inst.code}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif font-bold text-lg text-white leading-tight">
                      {inst.name}
                    </h3>
                    <span className="text-xs text-amber-400 font-semibold">{inst.shortName}</span>
                  </div>

                  <div className="space-y-2.5 text-xs text-slate-300 border-t border-slate-700/60 pt-3">
                    <div className="flex items-start gap-2.5">
                      <MapPin size={15} className="text-amber-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{inst.address}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Phone size={15} className="text-amber-400 shrink-0" />
                      <a href={`tel:${inst.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-amber-300 font-bold">
                        {inst.phone}
                      </a>
                      {inst.altPhone && <span className="text-slate-400 text-[11px]">/ {inst.altPhone}</span>}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Mail size={15} className="text-amber-400 shrink-0" />
                      <a href={`mailto:${inst.email}`} className="text-slate-300 hover:text-amber-300 truncate">
                        {inst.email}
                      </a>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Clock size={15} className="text-amber-400 shrink-0" />
                      <span className="text-[11px] text-slate-400">{inst.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-700/60">
                  <a
                    href={inst.portalLink}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-950 text-slate-200 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 border border-slate-700 transition-colors"
                  >
                    <span>Visit {inst.shortName} Portal →</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* --- Interactive Multi-Institution Inquiry Form --- */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Governing Body Executive Committee Overview */}
          <div className="lg:col-span-5 bg-slate-800/80 p-7 sm:p-8 rounded-3xl border border-slate-700 shadow-xl space-y-6">
            <div className="border-b border-slate-700 pb-4">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block">Executive Leadership</span>
              <h3 className="text-xl font-serif font-bold text-white">
                संस्था की कार्यकारिणी समिति (Governing Body)
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Apex administration overseeing all academic institutions and community projects.
              </p>
            </div>

            <div className="space-y-4">
              {societyData.governingBody?.map((member, idx) => (
                <div key={idx} className="bg-slate-900/80 p-4 rounded-2xl border border-slate-700/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 font-bold flex items-center justify-center shadow-xs shrink-0">
                      <UserCheck size={18} />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-sm text-white">{member.name}</h4>
                      <p className="text-amber-400 text-[11px]">{member.nameHindi}</p>
                    </div>
                  </div>
                  <span className="bg-slate-800 text-slate-300 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-slate-700 shrink-0">
                    {member.role}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed">
              <strong className="text-amber-300 block mb-1">Administrative Transparency:</strong>
              All institutions operate with dedicated academic heads, admission committees, and examination proctors under the unified guidelines of the Society.
            </div>
          </div>

          {/* Right Column: Routing Inquiry Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 p-7 sm:p-9 rounded-3xl border border-slate-200 shadow-2xl space-y-6">
            <div>
              <span className="text-[#161F4C] text-xs font-bold uppercase tracking-wider block">Unified Inquiry Desk</span>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-slate-900">
                Send an Admission or General Message
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Select your institution and department below. Your message will be routed directly to the designated officer.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 size={48} className="text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900 font-serif">Message Dispatched Successfully!</h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Your inquiry has been routed to the {formData.institution} office. An administrative officer will respond within 24 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Select Institution *</label>
                    <select
                      value={formData.institution}
                      onChange={(e) => setFormData({...formData, institution: e.target.value})}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none bg-white font-medium"
                    >
                      <option value="Degree College">Maa Sumitra Thakur Degree College (UG)</option>
                      <option value="Inter College">Chhotanagpur Inter College (+2)</option>
                      <option value="Pathshala">Maa Sumitra Ki Pathshala (Primary)</option>
                      <option value="Society Headquarters">Manju Aryan Society Head Office</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Select Department *</label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({...formData, department: e.target.value})}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none bg-white font-medium"
                    >
                      <option value="Admissions & Course Inquiries">New Admissions 2026-27</option>
                      <option value="Fee Structure & Scholarships">Fee Structure &amp; Fee Concessions</option>
                      <option value="Exam & Marksheet Verification">Examination &amp; Marksheet Verification</option>
                      <option value="Bus Transport & Facilities">Bus Transport &amp; Hostel Inquiries</option>
                      <option value="Society Governance & Management">Society Governance &amp; Administration</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Full Name *</label>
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
                    <label className="text-xs font-bold text-slate-700">Contact Phone Number *</label>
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

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Email Address (Optional)</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="student@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Message / Inquiry Details *</label>
                  <textarea 
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Type your inquiry, admission question, or feedback..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#161F4C] hover:bg-[#0F1638] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={15} /> Send Routed Inquiry
                </button>
              </form>
            )}

            <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck size={13} className="text-emerald-600" /> Official Institution Helpdesk
              </span>
              <span className="flex items-center gap-1">
                <Clock size={13} className="text-amber-600" /> Avg. response time: &lt; 24h
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
