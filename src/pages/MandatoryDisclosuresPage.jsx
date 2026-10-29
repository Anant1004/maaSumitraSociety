import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, ShieldAlert, FileText, AlertTriangle, Users, Phone, 
  ExternalLink, Building, Scale, HeartPulse, ChevronRight, CheckCircle2 
} from 'lucide-react';
import { complianceData } from '../data/complianceData';

export default function MandatoryDisclosuresPage() {
  const [activeTab, setActiveTab] = useState('regulatory');
  const { societyDetails, nmcRegulatoryDisclaimer, antiRaggingPolicy, institutionalCommittees, nmcProFormaStructure } = complianceData;

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Banner */}
      <div className="bg-navy-950 text-white py-16 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-widest border border-gold-500/30">
            <Scale size={14} /> Statutory & NMC Regulatory Disclosures
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            Institutional Regulatory Compliance
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            Statutory disclosures pursuant to National Medical Commission (NMC) directives, Anti-Ragging Regulations 2021, and Government of Jharkhand society guidelines.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-gold-400">Home</Link>
            <ChevronRight size={12} />
            <span className="text-gold-400 font-semibold">Mandatory Disclosures</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          
          {/* Top Tabs */}
          <div className="bg-slate-100 border-b border-slate-200 px-4 sm:px-6 flex space-x-1 sm:space-x-3 overflow-x-auto text-xs sm:text-sm font-semibold">
            <button
              onClick={() => setActiveTab('regulatory')}
              className={`py-3.5 px-4 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
                activeTab === 'regulatory'
                  ? 'border-navy-900 text-navy-950 font-bold bg-white shadow-sm'
                  : 'border-transparent text-slate-600 hover:text-navy-900'
              }`}
            >
              <ShieldAlert size={16} className={activeTab === 'regulatory' ? 'text-rose-600' : 'text-slate-500'} />
              <span>NMC & Legal Status</span>
            </button>

            <button
              onClick={() => setActiveTab('antiragging')}
              className={`py-3.5 px-4 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
                activeTab === 'antiragging'
                  ? 'border-navy-900 text-navy-950 font-bold bg-white shadow-sm'
                  : 'border-transparent text-slate-600 hover:text-navy-900'
              }`}
            >
              <ShieldCheck size={16} className={activeTab === 'antiragging' ? 'text-emerald-600' : 'text-slate-500'} />
              <span>Anti-Ragging (NMC 2021)</span>
            </button>

            <button
              onClick={() => setActiveTab('committees')}
              className={`py-3.5 px-4 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
                activeTab === 'committees'
                  ? 'border-navy-900 text-navy-950 font-bold bg-white shadow-sm'
                  : 'border-transparent text-slate-600 hover:text-navy-900'
              }`}
            >
              <Users size={16} className={activeTab === 'committees' ? 'text-navy-800' : 'text-slate-500'} />
              <span>ICC & Grievance Redressal</span>
            </button>

            <button
              onClick={() => setActiveTab('proforma')}
              className={`py-3.5 px-4 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
                activeTab === 'proforma'
                  ? 'border-navy-900 text-navy-950 font-bold bg-white shadow-sm'
                  : 'border-transparent text-slate-600 hover:text-navy-900'
              }`}
            >
              <FileText size={16} className={activeTab === 'proforma' ? 'text-amber-600' : 'text-slate-500'} />
              <span>NMC Pro-Forma Framework</span>
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6 sm:p-10 text-slate-700">
            
            {/* 1. REGULATORY TAB */}
            {activeTab === 'regulatory' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start space-x-4">
                  <AlertTriangle className="text-amber-600 shrink-0 mt-1" size={24} />
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-base text-amber-900">
                      {nmcRegulatoryDisclaimer.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
                      Statutory Reference: <strong>{nmcRegulatoryDisclaimer.actReference}</strong>
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
                  <h4 className="font-bold text-navy-950 text-base flex items-center gap-2">
                    <Building size={18} className="text-navy-800" /> Operational Academic Institutions
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {nmcRegulatoryDisclaimer.noticeText}
                  </p>
                </div>

                <div className="bg-rose-50/70 p-6 rounded-2xl border border-rose-200 space-y-3">
                  <h4 className="font-bold text-rose-950 text-base flex items-center gap-2">
                    <HeartPulse size={18} className="text-rose-600" /> Proposed Multi-Specialty Hospital & Medical Projects Notice
                  </h4>
                  <p className="text-sm text-rose-900 leading-relaxed font-light">
                    {nmcRegulatoryDisclaimer.futureHospitalNotice}
                  </p>
                </div>

                <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-200 flex items-center space-x-3">
                  <CheckCircle2 size={24} className="text-emerald-600 shrink-0" />
                  <p className="text-sm font-semibold text-emerald-950">
                    {nmcRegulatoryDisclaimer.noCapitationDeclaration}
                  </p>
                </div>
              </div>
            )}

            {/* 2. ANTI-RAGGING TAB */}
            {activeTab === 'antiragging' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="bg-navy-950 text-white p-6 rounded-2xl border border-navy-800 space-y-3">
                  <div className="flex items-center space-x-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
                    <ShieldAlert size={18} /> Zero Tolerance Mandatory Directives
                  </div>
                  <h3 className="font-serif font-bold text-lg sm:text-xl">
                    {antiRaggingPolicy.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {antiRaggingPolicy.statutoryNotice}
                  </p>
                  <p className="text-xs text-rose-300 bg-rose-900/30 p-3 rounded-lg border border-rose-800">
                    {antiRaggingPolicy.zeroToleranceStatement}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-4">
                    <div className="inline-flex items-center space-x-2 bg-rose-600/30 text-rose-300 border border-rose-500/40 px-4 py-2 rounded-lg text-xs sm:text-sm font-mono font-bold">
                      <Phone size={15} />
                      <span>National Helpline: {antiRaggingPolicy.tollFreeHelpline}</span>
                    </div>
                    <a
                      href={antiRaggingPolicy.nationalPortalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors"
                    >
                      <span>National Anti-Ragging Portal</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-navy-950 text-base mb-4">
                    Anti-Ragging Committee (Apex Governance)
                  </h4>
                  <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4">Role / Constituency</th>
                          <th className="py-3 px-4">Member Name</th>
                          <th className="py-3 px-4">Designation</th>
                          <th className="py-3 px-4">Contact Desk</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {antiRaggingPolicy.committeeMembers.map((m, idx) => (
                          <tr key={idx} className="hover:bg-slate-50">
                            <td className="py-3 px-4 font-semibold text-navy-900">{m.role}</td>
                            <td className="py-3 px-4">{m.name}</td>
                            <td className="py-3 px-4 text-slate-600">{m.designation}</td>
                            <td className="py-3 px-4 font-mono text-slate-700">{m.contact}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-navy-950 text-base mb-3">
                    Anti-Ragging Squad (Flying Vigilance Team)
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {antiRaggingPolicy.squadMembers.map((s, sIdx) => (
                      <div key={sIdx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm">
                        <p className="font-bold text-navy-950 text-sm">{s.name}</p>
                        <p className="text-slate-500">{s.role}</p>
                        <p className="font-mono text-slate-700 mt-2">{s.contact}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 3. COMMITTEES TAB */}
            {activeTab === 'committees' && (
              <div className="space-y-6 animate-fadeIn">
                {institutionalCommittees.map((comm) => (
                  <div key={comm.id} className="p-6 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-navy-950 text-base sm:text-lg">
                        {comm.name}
                      </h3>
                      <span className="text-xs font-mono bg-navy-100 text-navy-800 px-3 py-1 rounded-full border border-navy-200">
                        {comm.statutoryAct}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {comm.description}
                    </p>
                    <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-6 text-xs sm:text-sm">
                      <div>
                        <span className="text-slate-500 font-medium">Presiding Authority: </span>
                        <strong className="text-navy-900">{comm.presidingOfficer}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 font-medium">Email: </span>
                        <a href={`mailto:${comm.contactEmail}`} className="text-blue-700 font-mono underline">
                          {comm.contactEmail}
                        </a>
                      </div>
                      <div>
                        <span className="text-slate-500 font-medium">Helpline: </span>
                        <span className="font-mono text-slate-800">{comm.helpline}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 4. PRO-FORMA TAB */}
            {activeTab === 'proforma' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="bg-slate-100 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700">
                  <p className="font-semibold text-navy-950">
                    {nmcProFormaStructure.templateNotice}
                  </p>
                  <p className="text-slate-500 text-xs mt-1">
                    Format prepared for statutory inspection, public accountability, and compliance reporting.
                  </p>
                </div>

                {nmcProFormaStructure.sections.map((sec) => (
                  <div key={sec.sectionId} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="bg-navy-900 text-white font-bold text-xs sm:text-sm px-5 py-3">
                      {sec.title}
                    </div>
                    <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {sec.fields.map((f, fIdx) => (
                        <div key={fIdx} className="grid grid-cols-1 sm:grid-cols-12 px-5 py-3 hover:bg-slate-50">
                          <span className="sm:col-span-4 text-slate-500 font-medium">{f.label}:</span>
                          <span className="sm:col-span-8 font-semibold text-slate-800">{f.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

