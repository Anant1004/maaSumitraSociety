import React, { useState } from 'react';
import { 
  ShieldCheck, ShieldAlert, FileText, AlertTriangle, Users, Phone, 
  ExternalLink, X, Building, Scale, HeartPulse 
} from 'lucide-react';
import { complianceData } from '../../data/complianceData';

export default function MandatoryDisclosuresModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('regulatory');

  if (!isOpen) return null;

  const { societyDetails, nmcRegulatoryDisclaimer, antiRaggingPolicy, institutionalCommittees, nmcProFormaStructure } = complianceData;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-navy-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div 
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-fadeIn"
        role="dialog"
        aria-modal="true"
        aria-labelledby="compliance-modal-title"
      >
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 text-white px-5 sm:px-7 py-4 flex items-center justify-between border-b border-navy-800">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center border border-gold-500/30">
              <Scale size={20} />
            </div>
            <div>
              <h2 id="compliance-modal-title" className="font-serif font-bold text-base sm:text-lg text-white">
                Statutory & NMC Mandatory Disclosures
              </h2>
              <p className="text-[11px] sm:text-xs text-gold-400/90 font-mono">
                {societyDetails.name} • {societyDetails.registrationNo} ({societyDetails.registrationYear})
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-100 border-b border-slate-200 px-4 sm:px-6 flex space-x-1 sm:space-x-3 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab('regulatory')}
            className={`py-3 px-3 border-b-2 flex items-center space-x-1.5 whitespace-nowrap transition-colors ${
              activeTab === 'regulatory'
                ? 'border-navy-900 text-navy-950 font-bold bg-white'
                : 'border-transparent text-slate-600 hover:text-navy-900'
            }`}
          >
            <ShieldAlert size={14} className={activeTab === 'regulatory' ? 'text-rose-600' : 'text-slate-500'} />
            <span>NMC & Legal Status</span>
          </button>

          <button
            onClick={() => setActiveTab('antiragging')}
            className={`py-3 px-3 border-b-2 flex items-center space-x-1.5 whitespace-nowrap transition-colors ${
              activeTab === 'antiragging'
                ? 'border-navy-900 text-navy-950 font-bold bg-white'
                : 'border-transparent text-slate-600 hover:text-navy-900'
            }`}
          >
            <ShieldCheck size={14} className={activeTab === 'antiragging' ? 'text-emerald-600' : 'text-slate-500'} />
            <span>Anti-Ragging (NMC 2021)</span>
          </button>

          <button
            onClick={() => setActiveTab('committees')}
            className={`py-3 px-3 border-b-2 flex items-center space-x-1.5 whitespace-nowrap transition-colors ${
              activeTab === 'committees'
                ? 'border-navy-900 text-navy-950 font-bold bg-white'
                : 'border-transparent text-slate-600 hover:text-navy-900'
            }`}
          >
            <Users size={14} className={activeTab === 'committees' ? 'text-navy-800' : 'text-slate-500'} />
            <span>ICC & Grievance Cells</span>
          </button>

          <button
            onClick={() => setActiveTab('proforma')}
            className={`py-3 px-3 border-b-2 flex items-center space-x-1.5 whitespace-nowrap transition-colors ${
              activeTab === 'proforma'
                ? 'border-navy-900 text-navy-950 font-bold bg-white'
                : 'border-transparent text-slate-600 hover:text-navy-900'
            }`}
          >
            <FileText size={14} className={activeTab === 'proforma' ? 'text-amber-600' : 'text-slate-500'} />
            <span>Standard NMC Pro-Forma</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-sm text-slate-700 flex-grow">
          
          {/* TAB 1: REGULATORY STATUS & HEALTHCARE DISCLAIMER */}
          {activeTab === 'regulatory' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start space-x-3">
                <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={20} />
                <div className="space-y-1">
                  <h3 className="font-bold text-sm text-amber-900">
                    {nmcRegulatoryDisclaimer.title}
                  </h3>
                  <p className="text-xs text-amber-900/90 leading-relaxed">
                    Governed by: <strong>{nmcRegulatoryDisclaimer.actReference}</strong>
                  </p>
                </div>
              </div>

              <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm">
                <h4 className="font-bold text-navy-950 text-sm flex items-center gap-2">
                  <Building size={16} className="text-navy-800" /> Current Operational Status
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  {nmcRegulatoryDisclaimer.noticeText}
                </p>
              </div>

              <div className="space-y-3 bg-rose-50/70 p-4 rounded-xl border border-rose-200 text-xs sm:text-sm">
                <h4 className="font-bold text-rose-950 text-sm flex items-center gap-2">
                  <HeartPulse size={16} className="text-rose-600" /> Proposed Multi-Specialty Hospital & Medical Projects Notice
                </h4>
                <p className="text-rose-900 leading-relaxed font-light">
                  {nmcRegulatoryDisclaimer.futureHospitalNotice}
                </p>
              </div>

              <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 flex items-center space-x-3">
                <ShieldCheck size={20} className="text-emerald-600 shrink-0" />
                <p className="text-xs font-semibold text-emerald-950">
                  {nmcRegulatoryDisclaimer.noCapitationDeclaration}
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: ANTI-RAGGING COMPLIANCE */}
          {activeTab === 'antiragging' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="bg-navy-950 text-white p-5 rounded-xl border border-navy-800 space-y-2">
                <div className="flex items-center space-x-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
                  <ShieldAlert size={16} /> Zero Tolerance Mandatory Directives
                </div>
                <h3 className="font-serif font-bold text-base sm:text-lg">
                  {antiRaggingPolicy.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {antiRaggingPolicy.statutoryNotice}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <div className="inline-flex items-center space-x-2 bg-rose-600/30 text-rose-300 border border-rose-500/40 px-3 py-1 rounded-md text-xs font-mono font-bold">
                    <Phone size={13} />
                    <span>Helpline: {antiRaggingPolicy.tollFreeHelpline}</span>
                  </div>
                  <a
                    href={antiRaggingPolicy.nationalPortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-md text-xs font-medium transition-colors"
                  >
                    <span>National Portal (antiragging.in)</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-navy-950 text-sm mb-3">
                  Anti-Ragging Committee Members
                </h4>
                <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3">Role / Constituency</th>
                        <th className="py-2.5 px-3">Member Name</th>
                        <th className="py-2.5 px-3">Designation</th>
                        <th className="py-2.5 px-3">Official Contact</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {antiRaggingPolicy.committeeMembers.map((m, idx) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 font-semibold text-navy-900">{m.role}</td>
                          <td className="py-2.5 px-3">{m.name}</td>
                          <td className="py-2.5 px-3 text-slate-600">{m.designation}</td>
                          <td className="py-2.5 px-3 font-mono text-slate-700">{m.contact}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-navy-950 text-sm mb-2">
                  Anti-Ragging Squad (Flying Vigilance Team)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {antiRaggingPolicy.squadMembers.map((s, sIdx) => (
                    <div key={sIdx} className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
                      <p className="font-bold text-navy-950">{s.name}</p>
                      <p className="text-slate-500">{s.role}</p>
                      <p className="font-mono text-slate-700 mt-1">{s.contact}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: INSTITUTIONAL COMMITTEES */}
          {activeTab === 'committees' && (
            <div className="space-y-4 animate-fadeIn">
              {institutionalCommittees.map((comm) => (
                <div key={comm.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-navy-950 text-sm sm:text-base">
                      {comm.name}
                    </h3>
                    <span className="text-[10px] font-mono bg-navy-100 text-navy-800 px-2 py-0.5 rounded border border-navy-200">
                      {comm.statutoryAct}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {comm.description}
                  </p>
                  <div className="pt-2 border-t border-slate-200/80 flex flex-wrap gap-4 text-xs">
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

          {/* TAB 4: NMC PRO-FORMA TEMPLATE */}
          {activeTab === 'proforma' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="bg-slate-100 p-3.5 rounded-lg border border-slate-200 text-xs text-slate-700">
                <p className="font-semibold text-navy-950">
                  {nmcProFormaStructure.templateNotice}
                </p>
                <p className="text-slate-500 text-[11px] mt-0.5">
                  Published for regulatory transparency, institutional accountability, and stakeholder awareness.
                </p>
              </div>

              {nmcProFormaStructure.sections.map((sec) => (
                <div key={sec.sectionId} className="border border-slate-200 rounded-xl overflow-hidden">
                  <div className="bg-navy-900 text-white font-bold text-xs px-4 py-2">
                    {sec.title}
                  </div>
                  <div className="divide-y divide-slate-100 text-xs">
                    {sec.fields.map((f, fIdx) => (
                      <div key={fIdx} className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 hover:bg-slate-50">
                        <span className="sm:col-span-5 text-slate-500 font-medium">{f.label}:</span>
                        <span className="sm:col-span-7 font-semibold text-slate-800">{f.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Footer Action */}
        <div className="bg-slate-50 px-5 sm:px-7 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Official Public Records • Maa Sumitra Society</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-navy-900 text-white font-semibold hover:bg-navy-800 transition-colors"
          >
            Close Disclosures
          </button>
        </div>

      </div>
    </div>
  );
}
