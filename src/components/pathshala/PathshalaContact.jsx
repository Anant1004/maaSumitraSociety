import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, CheckCircle2, 
  HeartHandshake, BookOpen, Users, Sparkles, ShieldCheck
} from 'lucide-react';

const pathshalaData = {
  name: "Maa Sumitra Ki Pathshala",
  shortName: "MSKP",
  code: "MSKP-DIGI",
  contact: {
    phone: "+91 94150 12345",
    altPhone: "+91 98390 67890",
    email: "pathshala@maasumitrasociety.edu.in",
    address: "Maa Sumitra Ki Pathshala Learning Center, Bokaro, Jharkhand - 827001"
  }
};

export default function PathshalaContact({ onOpenApplyModal }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Free Child Admission',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', interest: 'Free Child Admission', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white border-t border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-[#047857] border border-emerald-200 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake size={14} className="text-[#047857]" />
            <span>Pathshala Helpdesk &amp; Community Care</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            Connect with Maa Sumitra Ki Pathshala
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Reach out to our child literacy coordinators for free admissions, volunteer teaching opportunities, and child kit sponsorship drives.
          </p>
        </div>

        {/* Contact Info & Form */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Pathshala Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-emerald-50/50 p-6 sm:p-7 rounded-3xl border border-emerald-100 space-y-5">
              <h3 className="font-serif font-bold text-lg text-slate-900 border-b border-emerald-200 pb-3">
                Pathshala Center Directory
              </h3>

              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#047857] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Learning Center Location</h4>
                    <p className="text-slate-600 leading-relaxed">{pathshalaData.contact.address}</p>
                    <span className="text-[11px] font-semibold text-emerald-700">Project Code: {pathshalaData.code}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-xs">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Child Support &amp; Enrollment Helpline</h4>
                    <p className="text-slate-600">
                      <a href={`tel:${pathshalaData.contact.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-emerald-700 font-bold">
                        {pathshalaData.contact.phone}
                      </a>
                    </p>
                    <p className="text-slate-500">Alt: {pathshalaData.contact.altPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center shrink-0 shadow-xs">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Welfare &amp; Volunteer Desk</h4>
                    <a href={`mailto:${pathshalaData.contact.email}`} className="text-emerald-700 hover:underline">
                      {pathshalaData.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-900 flex items-center justify-center shrink-0 shadow-xs">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Class &amp; Remedial Timings</h4>
                    <p className="text-slate-600">Morning Batch: 08:00 AM – 12:00 PM</p>
                    <p className="text-slate-500">Evening Remedial Clinic: 03:30 PM – 05:30 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Box */}
            <div className="bg-gradient-to-br from-[#065F46] to-[#064E3B] text-white p-6 rounded-3xl space-y-4 shadow-xl border border-emerald-400/30">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
                <Sparkles size={16} />
                <span>100% Free Primary Education</span>
              </div>
              <h4 className="font-serif font-bold text-lg text-white">
                Know a Child in Need of Schooling?
              </h4>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Bring them to our center or register online. We provide 100% free school uniforms, books, stationery, and daily nutritious snacks.
              </p>
              <button
                onClick={onOpenApplyModal}
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <HeartHandshake size={14} /> Register Child Online Free
              </button>
            </div>
          </div>

          {/* Right Column: Direct Pathshala Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-9 rounded-3xl border border-emerald-100 shadow-xl space-y-6">
            <div>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-slate-900">
                Enroll a Child or Become a Volunteer
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Reach out with your inquiry or offer of support. We welcome community educators, mentors, and benevolent sponsors.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 size={48} className="text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900 font-serif">Inquiry Submitted Successfully!</h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you for reaching out to Maa Sumitra Ki Pathshala. Our coordinator will contact you promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Full Name *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g. Sunita Devi"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#047857] focus:outline-none"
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
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#047857] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Email Address (Optional)</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="name@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#047857] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Purpose / Interest *</label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({...formData, interest: e.target.value})}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#047857] focus:outline-none bg-white"
                    >
                      <option value="Free Child Admission">Free Child Admission (Nursery - Class 5)</option>
                      <option value="Evening Remedial Clinic">Evening Remedial &amp; Homework Clinic</option>
                      <option value="Volunteer Teacher / Mentor">Volunteer Teacher / Weekend Mentor</option>
                      <option value="Sponsor Books & Kits">Sponsor School Kits &amp; Nutrition</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Message / Child's Details</label>
                  <textarea 
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Provide child's age, class, locality in Bokaro, or how you would like to volunteer..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#047857] focus:outline-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={15} /> Send Pathshala Inquiry
                </button>
              </form>
            )}

            {/* Guarantees */}
            <div className="pt-4 border-t border-slate-200 grid sm:grid-cols-3 gap-3 text-center text-[11px] text-slate-600">
              <div className="flex items-center justify-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-600" />
                <span>Zero Tuition Fees</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <BookOpen size={14} className="text-blue-600" />
                <span>Free Books &amp; Bag Kits</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <Users size={14} className="text-amber-600" />
                <span>Caring Mentors</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
