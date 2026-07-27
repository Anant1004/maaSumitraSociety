import React, { useState } from 'react';
import { X, UserCheck, Lock, ShieldCheck, User, GraduationCap } from 'lucide-react';

export default function StudentPortalModal({ isOpen, onClose }) {
  const [role, setRole] = useState('Student');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-3xl shadow-2xl border border-slate-200 overflow-hidden relative animate-slide-up">
        
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-300 hover:text-white p-1 rounded-full bg-navy-900/80 border border-navy-700"
        >
          <X size={18} />
        </button>

        <div className="bg-navy-900 text-white p-6 relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500 text-navy-950 flex items-center justify-center font-bold">
              <UserCheck size={22} />
            </div>
            <div>
              <span className="text-[10px] text-gold-400 font-bold uppercase tracking-wider block">Unified Academic Portal</span>
              <h3 className="font-serif font-bold text-xl text-white">Student & Faculty Login</h3>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {isLoggedIn ? (
            <div className="text-center space-y-3 py-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <ShieldCheck size={28} />
              </div>
              <h4 className="font-serif font-bold text-lg text-navy-900">Welcome to Portal</h4>
              <p className="text-xs text-slate-600">Logged in as {role}: <strong>{userId || 'MSDC-STUDENT-2026'}</strong></p>
              <div className="bg-slate-100 p-3 rounded-xl text-xs space-y-1">
                <p>• Access Semester Exam Admit Cards</p>
                <p>• View Grade Cards & Attendance</p>
                <p>• Pay Online Tuition Fees</p>
              </div>
              <button 
                onClick={() => { setIsLoggedIn(false); onClose(); }}
                className="bg-navy-800 text-gold-400 font-bold px-6 py-2 rounded-xl text-xs"
              >
                Logout / Exit Portal
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              
              {/* Role Selection */}
              <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setRole('Student')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${role === 'Student' ? 'bg-navy-900 text-gold-400 shadow' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setRole('Faculty')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${role === 'Faculty' ? 'bg-navy-900 text-gold-400 shadow' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  Faculty / Staff
                </button>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">
                  {role === 'Student' ? 'Enrollment / Roll Number' : 'Staff Employee ID'} *
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text"
                    required
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    placeholder={role === 'Student' ? 'e.g. MSDC/2026/0491' : 'e.g. EMP-104'}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Password *</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-700"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" className="rounded text-navy-700" />
                  <span>Remember me</span>
                </label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Please contact the College IT Admin desk to reset your portal password."); }} className="text-navy-800 font-semibold hover:underline">Forgot password?</a>
              </div>

              <button 
                type="submit"
                className="w-full bg-navy-900 hover:bg-navy-800 text-gold-400 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow"
              >
                <UserCheck size={16} /> Sign In to {role} Portal
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
