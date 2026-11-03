import React, { useState } from 'react';
import { X, CreditCard, Lock, LogIn, CheckCircle2 } from 'lucide-react';

export default function PathshalaStudentPortalModal({ isOpen, onClose }) {
  const [regNo, setRegNo] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentInfo, setStudentInfo] = useState(null);

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (!regNo || !password) {
      alert("Please enter your Registration Number and Password.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsLoggedIn(true);
      setStudentInfo({
        name: regNo.startsWith('DEMO') ? 'Aditya Kumar' : 'Registered Student',
        regNo: regNo.toUpperCase(),
        course: 'UPSC & JPSC Civil Services Comprehensive Foundation',
        enrolledDate: '15 Jan 2026',
        attendance: '94%',
        activeModules: 6
      });
    }, 1000);
  };

  const fillDemo = () => {
    setRegNo('DEMO-SAHIBGANJ-2026');
    setPassword('student@123');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 shadow-2xl rounded-3xl relative max-w-md w-full p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition-colors cursor-pointer border-0 bg-transparent"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {!isLoggedIn ? (
          <div>
            <div className="text-center mb-6">
              <img
                src="/assets/img/logo1.png"
                alt="Sahibganj LMS Logo"
                className="h-14 mx-auto mb-3 object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/paathshala.jpeg";
                }}
              />
              <h2 className="text-2xl font-bold text-slate-900 font-serif">
                Student Portal
              </h2>
              <p className="text-slate-500 text-xs mt-1">
                Access your digital courses, assignments and track attendance
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Registration Number
                </label>
                <div className="relative">
                  <CreditCard size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="Enter Registration No (e.g. REG-2026)"
                    value={regNo}
                    onChange={(e) => setRegNo(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600 font-medium"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-emerald-600" />
                  <span>Remember my session</span>
                </label>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Please contact the District Administration Helpdesk or center coordinator to reset credentials.");
                  }}
                  className="text-emerald-700 hover:underline font-semibold"
                >
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-[#0f432b] hover:bg-[#0b3321] text-white font-bold text-xs uppercase tracking-wider shadow cursor-pointer transition-all flex items-center justify-center gap-2 mt-4 border-0"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <LogIn size={16} />
                    <span>Login Securely</span>
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Login Option */}
            <div className="mt-5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 block mb-1">Testing or reviewing portal?</span>
              <button
                type="button"
                onClick={fillDemo}
                className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer border-0 bg-transparent p-0"
              >
                Click here to auto-fill demo credentials
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-4 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 size={36} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-serif">Welcome, {studentInfo.name}!</h3>
              <p className="text-xs text-slate-500 mt-1">Roll / Reg No: {studentInfo.regNo}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Enrolled Pathway:</span>
                <span className="font-bold text-slate-800">{studentInfo.course}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Attendance:</span>
                <span className="font-bold text-emerald-700">{studentInfo.attendance}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Active Video Modules:</span>
                <span className="font-bold text-slate-800">{studentInfo.activeModules} Chapters Available</span>
              </div>
            </div>

            <button
              onClick={() => {
                alert("Navigating to live video player and examination portal...");
                onClose();
              }}
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider shadow cursor-pointer border-0"
            >
              Enter Student Classroom
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
