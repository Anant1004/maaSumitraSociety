import React from 'react';
import { Link } from 'react-router-dom';
import { Landmark, GraduationCap, ChevronRight } from 'lucide-react';
import SocietyOverview from '../components/home/SocietyOverview';
import { societyData } from '../data/societyData';

export default function AboutSocietyPage() {
  return (
    <div className="space-y-0">
      {/* Page Header Banner */}
      <div className="bg-navy-950 text-white py-16 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-widest border border-gold-500/30">
            <Landmark size={14} /> Registered Educational Body • Est. {societyData.establishedYear}
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            About Maa Sumitra Educational Society
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Empowering youth through accessible, quality higher education, professional teacher training, and scientific research.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <span className="text-gold-400 font-semibold">About Society</span>
          </div>
        </div>
      </div>

      {/* Society Overview Component */}
      <SocietyOverview />

      {/* Managed Institutions Network Section */}
      <section id="institutions" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-100 text-navy-800 text-xs font-bold uppercase tracking-wider">
              <GraduationCap size={14} className="text-gold-600" /> Educational Wings
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
              Institutions Managed by Society
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-gold-400 to-navy-700 mx-auto rounded-full" />
            <p className="text-slate-600 text-sm sm:text-base">
              The society operates specialized higher education and professional training institutions.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {societyData.institutions.map((inst) => (
              <div 
                key={inst.id}
                className={`rounded-3xl border p-8 space-y-6 flex flex-col justify-between transition-all duration-300 shadow-xl ${inst.isFlagship ? 'bg-navy-900 text-white border-gold-500/40' : 'bg-slate-50 text-navy-900 border-slate-200'}`}
              >
                <div className="space-y-4">
                  <div className="relative h-48 rounded-2xl overflow-hidden shadow-md">
                    <img src={inst.image} alt={inst.name} className="w-full h-full object-cover" />
                    {inst.isFlagship && (
                      <span className="absolute top-3 left-3 bg-gold-500 text-navy-950 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full shadow">
                        Flagship Institution
                      </span>
                    )}
                  </div>

                  <div>
                    <span className={`text-[10px] font-bold uppercase tracking-widest block ${inst.isFlagship ? 'text-gold-400' : 'text-gold-600'}`}>
                      Est. {inst.established} • Code: {inst.code}
                    </span>
                    <h3 className={`font-serif font-bold text-xl mt-1 ${inst.isFlagship ? 'text-white' : 'text-navy-900'}`}>
                      {inst.name}
                    </h3>
                    <p className={`text-xs mt-1 ${inst.isFlagship ? 'text-slate-300' : 'text-slate-600'}`}>
                      {inst.tagline}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl text-xs space-y-1 ${inst.isFlagship ? 'bg-navy-950 border border-navy-800 text-slate-300' : 'bg-white border border-slate-200 text-slate-700'}`}>
                    <p className="font-semibold">{inst.affiliation}</p>
                    <p>• {inst.programsCount}</p>
                    <p>• {inst.studentCount} Enrolled Students</p>
                  </div>
                </div>

                <div>
                  {inst.isFlagship ? (
                    <Link 
                      to="/degree-college"
                      className="w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-gold-glow"
                    >
                      <span>Explore Flagship Degree College</span>
                      <ChevronRight size={16} />
                    </Link>
                  ) : (
                    <Link 
                      to="/courses"
                      className="w-full bg-navy-900 hover:bg-navy-800 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow"
                    >
                      <span>View Programs</span>
                      <ChevronRight size={16} />
                    </Link>
                  )}
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
