import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, CheckCircle2, 
  GraduationCap, Award, ShieldCheck, UserCheck
} from 'lucide-react';

const collegeData = {
  name: "Maa Sumitra Thakur Degree College",
  shortName: "MSTDC",
  collegeCode: "25014",
  contact: {
    address: "Dugda, Bokaro, Jharkhand - 828404",
    phone: "+91 94311 25482",
    altPhone: "+91 94313 72005",
    email: "mstdc.bokaro@gmail.com"
  },
  principal: {
    name: "Prof. (Dr.) Harish Chandra Tripathi",
    designation: "Principal, Maa Sumitra Degree College",
    qualification: "M.Sc., Ph.D., Post-Doc (CSIR Fellow)",
    experience: "26+ Years in Higher Education & Academic Governance",
    image: "/assets/teacher-t1.jpeg"
  }
};

export default function DegreeContact({ onOpenApplyModal }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: 'B.A.',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', course: 'B.A.', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
            <MapPin size={14} className="text-[#161F4C]" />
            <span>College Helpdesk &amp; Directory</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
            Connect with Maa Sumitra Thakur Degree College
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Reach out to our admission counselors, exam evaluation coordinators, and principal's secretariat for student academic queries.
          </p>
        </div>

        {/* Contact Info & Inquiry Form Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct College Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 p-6 sm:p-7 rounded-3xl border border-slate-200 space-y-5">
              <h3 className="font-serif font-bold text-lg text-slate-900 border-b border-slate-200 pb-3">
                College Administrative Desks
              </h3>

              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#161F4C] text-amber-400 flex items-center justify-center shrink-0 shadow-xs">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">College Campus Address</h4>
                    <p className="text-slate-600 pt-0.5">{collegeData?.contact?.address || 'Dugda, Bokaro, Jharkhand - 828404'}</p>
                    <span className="text-[11px] text-amber-700 font-semibold block mt-0.5">BBMKU Affiliation Code: {collegeData.collegeCode}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-xs">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Admission Cell &amp; Office Phones</h4>
                    <p className="text-slate-600 pt-0.5">
                      <a href={`tel:${collegeData?.contact?.phone}`} className="hover:text-[#161F4C] font-semibold">{collegeData?.contact?.phone}</a> / {collegeData?.contact?.altPhone}
                    </p>
                    <span className="text-[11px] text-slate-500 block">Available Mon–Sat, 10:00 AM – 5:00 PM</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#161F4C] text-emerald-400 flex items-center justify-center shrink-0 shadow-xs">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Official College Email</h4>
                    <p className="text-slate-600 pt-0.5">
                      <a href={`mailto:${collegeData?.contact?.email}`} className="hover:text-[#161F4C] font-semibold">{collegeData?.contact?.email}</a>
                    </p>
                    <span className="text-[11px] text-slate-500 block">For admission verification &amp; marksheet queries</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-200 text-slate-800 flex items-center justify-center shrink-0 shadow-xs">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Counseling &amp; Fee Counter</h4>
                    <p className="text-slate-600 pt-0.5">Monday to Saturday: 10:00 AM to 04:30 PM</p>
                    <span className="text-[11px] text-red-600 font-semibold block">Closed on Sundays &amp; University Gazetted Holidays</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Principal & Head Desk Card */}
            <div className="bg-[#07132B] text-white p-6 rounded-3xl border border-amber-500/30 flex items-center gap-4 shadow-md">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-amber-400 shrink-0">
                <img
                  src={collegeData.principal.image}
                  alt={collegeData.principal.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <span className="text-amber-400 text-[10px] font-bold uppercase tracking-wider block">Principal's Secretariat</span>
                <h4 className="font-serif font-bold text-base text-white truncate">{collegeData.principal.name}</h4>
                <p className="text-xs text-slate-300 truncate">{collegeData.principal.qualification}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Admission Inquiry Form */}
          <div className="lg:col-span-7 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <h3 className="font-serif font-bold text-xl text-slate-900">
                Send an Admission Inquiry to Degree College
              </h3>
              <p className="text-xs text-slate-600 pt-1">
                Fill this inquiry form to receive curriculum syllabi, fee structure details, and direct callback from college faculty.
              </p>
            </div>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-300 p-6 rounded-2xl text-center space-y-2">
                <CheckCircle2 size={36} className="text-emerald-600 mx-auto" />
                <h4 className="font-serif font-bold text-lg text-emerald-900">Inquiry Received Successfully!</h4>
                <p className="text-xs text-emerald-700">
                  Thank you for reaching out to Maa Sumitra Thakur Degree College. Our admission cell will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Candidate Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#161F4C]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Mobile Number (WhatsApp) *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 94311XXXXX"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#161F4C]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. ramesh@gmail.com"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#161F4C]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Interested Degree Program *</label>
                    <select
                      value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#161F4C]"
                    >
                      <option value="B.A. (Bachelor of Arts)">B.A. (Bachelor of Arts)</option>
                      <option value="B.Sc. (PCM / CS)">B.Sc. (Physics, Chemistry, Maths, CS)</option>
                      <option value="B.Sc. (ZBC)">B.Sc. (Zoology, Botany, Chemistry)</option>
                      <option value="B.Com. (Accounts & Finance)">B.Com. (Accounts & Finance)</option>
                      <option value="B.Ed. (Bachelor of Education)">B.Ed. (Bachelor of Education)</option>
                      <option value="M.A. / M.Com. / M.Sc.">Postgraduate Degree (M.A./M.Sc./M.Com.)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Your Query / Message</label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Enter your admission, eligibility, or subject combination query..."
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#161F4C]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 bg-[#161F4C] hover:bg-[#202B6D] text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send size={14} /> Submit Degree College Inquiry
                  </button>

                  <button
                    type="button"
                    onClick={onOpenApplyModal}
                    className="w-full sm:w-auto px-5 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider"
                  >
                    <GraduationCap size={15} /> Open Online Admission Form
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
