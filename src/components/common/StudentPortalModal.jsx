import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, UserCheck, Lock, ShieldCheck, User, GraduationCap } from 'lucide-react';

export default function StudentPortalModal({ isOpen, onClose, onOpenApplyModal }) {
  const [role, setRole] = useState('Applicant');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  return createPortal(
    <div 
      className="fixed inset-0 z-[99999] bg-navy-950/85 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white max-w-md w-full rounded-3xl shadow-2xl border border-slate-200 overflow-hidden relative animate-slide-up z-10"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header with Title and Prominent Close Cross Button */}
        <div className="bg-[#0A1128] text-white p-6 relative flex items-center justify-between">
          <div className="flex items-center gap-3 pr-4">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shrink-0">
              <UserCheck size={22} />
            </div>
            <div>
              <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider block">Unified Academic & Admission Portal</span>
              <h3 className="font-serif font-bold text-xl text-white">Applicant & Student Login</h3>
            </div>
          </div>

          <button 
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white flex items-center justify-center transition-all cursor-pointer border border-white/20 shrink-0 hover:scale-105"
            aria-label="Close Login Modal"
            title="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {isLoggedIn ? (
            <div className="text-center space-y-3 py-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <ShieldCheck size={28} />
              </div>
              <h4 className="font-serif font-bold text-lg text-slate-900">Welcome to Portal</h4>
              <p className="text-xs text-slate-600">Logged in as {role}: <strong>{userId || 'APP-2026-0491'}</strong></p>
              
              {role === 'Applicant' ? (
                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-xs space-y-1.5 text-left text-slate-700">
                  <p className="flex items-center gap-1.5 font-bold text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Application Status: Form Verified
                  </p>
                  <p>• Download Acknowledgement Slip & Merit Scorecard</p>
                  <p>• View Document Verification Date at Dugda Campus</p>
                  <p>• Pay Admission Fee & Confirm Seat Online</p>
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-xs space-y-1.5 text-left text-slate-700">
                  <p>• Access Semester Exam Admit Cards</p>
                  <p>• View Grade Cards & Attendance</p>
                  <p>• Pay Online Tuition Fees</p>
                </div>
              )}

              <button 
                onClick={() => { setIsLoggedIn(false); onClose(); }}
                className="bg-[#161F4C] text-amber-400 font-bold px-6 py-2 rounded-xl text-xs cursor-pointer hover:bg-[#202B6D] transition-colors"
              >
                Logout / Exit Portal
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              
              {/* Role Selection */}
              <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setRole('Applicant')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${role === 'Applicant' ? 'bg-[#161F4C] text-amber-400 shadow' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  Applicant
                </button>
                <button
                  type="button"
                  onClick={() => setRole('Student')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${role === 'Student' ? 'bg-[#161F4C] text-amber-400 shadow' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setRole('Faculty')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${role === 'Faculty' ? 'bg-[#161F4C] text-amber-400 shadow' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  Staff
                </button>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">
                  {role === 'Applicant' 
                    ? 'Application No. / Mobile Number' 
                    : role === 'Student' 
                    ? 'Enrollment / Roll Number' 
                    : 'Staff Employee ID'} *
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text"
                    required
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    placeholder={
                      role === 'Applicant' 
                        ? 'e.g. APP-2026-0491 or 9876543210' 
                        : role === 'Student' 
                        ? 'e.g. MSDC/2026/0491' 
                        : 'e.g. EMP-104'
                    }
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-[#161F4C]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">
                  {role === 'Applicant' ? 'Password / Date of Birth (DDMMYYYY)' : 'Password'} *
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={role === 'Applicant' ? 'Password or DDMMYYYY' : '••••••••'}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-[#161F4C]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" className="rounded text-[#161F4C]" />
                  <span>Remember me</span>
                </label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Please contact the Admission & IT Helpdesk at +91 94311 25482 to retrieve your login credentials."); }} className="text-[#161F4C] font-semibold hover:underline">Forgot details?</a>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#161F4C] hover:bg-[#202B6D] text-amber-400 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow cursor-pointer transition-colors"
              >
                <UserCheck size={16} /> Sign In to {role} Portal
              </button>

              {onOpenApplyModal && role === 'Applicant' && (
                <div className="pt-2 text-center border-t border-slate-100">
                  <p className="text-xs text-slate-500">
                    Haven't submitted an application yet?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenApplyModal();
                      }}
                      className="text-[#B91C1C] font-bold hover:underline cursor-pointer"
                    >
                      Apply Online Now →
                    </button>
                  </p>
                </div>
              )}
            </form>
          )}
        </div>

      </div>
    </div>,
    document.body
  );
}
