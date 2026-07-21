import React from 'react';

const CompanyLogo = ({ name, className = "w-10 h-10" }) => {
  const normName = name?.toLowerCase().trim() || '';

  if (normName.includes('tcs') || normName.includes('tata consultancy')) {
    return (
      <div className={`rounded-xl bg-blue-600 text-white flex items-center justify-center font-black ${className} shadow-sm overflow-hidden select-none`}>
        <svg viewBox="0 0 100 100" className="w-4/5 h-4/5">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="200" />
          <text x="50%" y="60%" dominantBaseline="middle" textAnchor="middle" fontSize="48" fontWeight="900" fill="currentColor">T</text>
        </svg>
      </div>
    );
  }

  if (normName.includes('infosys')) {
    return (
      <div className={`rounded-xl bg-[#007cc3] text-white flex items-center justify-center font-black ${className} shadow-sm select-none`}>
        <span className="text-[9px] font-black tracking-tighter uppercase px-1">Infosys</span>
      </div>
    );
  }

  if (normName.includes('wipro')) {
    return (
      <div className={`rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center ${className} shadow-sm select-none relative overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center flex-wrap p-1.5 gap-0.5">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
        </div>
        <span className="text-[10px] font-black text-slate-800 z-10 bg-white/80 px-1 rounded-sm">W</span>
      </div>
    );
  }

  if (normName.includes('amazon')) {
    return (
      <div className={`rounded-xl bg-slate-950 text-white flex flex-col items-center justify-center ${className} shadow-sm p-1 select-none`}>
        <span className="text-[8px] font-bold tracking-tight lowercase">amazon</span>
        <svg viewBox="0 0 100 30" className="w-3/5 text-amber-500 mt-0.5">
          <path d="M10,10 Q50,30 90,10 M85,5 L90,10 L80,15" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (normName.includes('google')) {
    return (
      <div className={`rounded-xl bg-white border border-slate-100 flex items-center justify-center ${className} shadow-sm select-none`}>
        <svg viewBox="0 0 24 24" className="w-2/3 h-2/3">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
        </svg>
      </div>
    );
  }

  if (normName.includes('microsoft')) {
    return (
      <div className={`rounded-xl bg-slate-50 border border-slate-205 flex items-center justify-center p-1.5 ${className} shadow-sm select-none`}>
        <div className="grid grid-cols-2 gap-0.5 w-4/5 h-4/5">
          <div className="bg-[#f25022]"></div>
          <div className="bg-[#7fba00]"></div>
          <div className="bg-[#00a4ef]"></div>
          <div className="bg-[#ffb900]"></div>
        </div>
      </div>
    );
  }

  if (normName.includes('salesforce')) {
    return (
      <div className={`rounded-xl bg-[#00a1e0] text-white flex items-center justify-center ${className} shadow-sm select-none`}>
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3/4 h-3/4">
          <path d="M18.8 9.7c-.5-1.9-2.2-3.4-4.3-3.4-1.3 0-2.4.6-3.2 1.5-.7-.8-1.8-1.3-3-1.3-2.1 0-3.9 1.5-4.3 3.5C2.1 10.5 1 12.1 1 14.1c0 2.4 2 4.4 4.4 4.4H18c2.8 0 5-2.2 5-5 0-2.2-1.7-3.9-3.8-3.8z" />
        </svg>
      </div>
    );
  }

  if (normName.includes('adobe')) {
    return (
      <div className={`rounded-xl bg-[#ff0000] text-white flex items-center justify-center ${className} shadow-sm select-none`}>
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-2/3 h-2/3">
          <polygon points="50,15 15,85 38,85 47,63 71,63 50,15" />
          <polygon points="59,38 85,85 62,85" />
        </svg>
      </div>
    );
  }

  if (normName.includes('zoho')) {
    return (
      <div className={`rounded-xl bg-white border border-slate-200 flex items-center justify-center p-1.5 ${className} shadow-sm select-none`}>
        <div className="grid grid-cols-2 gap-1 w-full h-full">
          <div className="bg-red-500 rounded-sm"></div>
          <div className="bg-blue-500 rounded-sm"></div>
          <div className="bg-yellow-500 rounded-sm"></div>
          <div className="bg-green-500 rounded-sm"></div>
        </div>
      </div>
    );
  }

  if (normName.includes('oracle')) {
    return (
      <div className={`rounded-xl bg-[#ff0000] text-white flex items-center justify-center font-bold tracking-tight ${className} shadow-sm select-none`}>
        <span className="text-[10px] font-black uppercase">ORACLE</span>
      </div>
    );
  }

  if (normName.includes('capgemini')) {
    return (
      <div className={`rounded-xl bg-[#0070ad] text-white flex items-center justify-center ${className} shadow-sm select-none`}>
        <span className="text-[8px] font-black uppercase px-0.5 tracking-tighter">Capgemini</span>
      </div>
    );
  }

  if (normName.includes('accenture')) {
    return (
      <div className={`rounded-xl bg-black text-white flex items-center justify-center ${className} shadow-sm select-none`}>
        <span className="text-xs font-black text-purple-500">&gt;</span>
        <span className="text-[8px] font-bold tracking-tighter lowercase">accenture</span>
      </div>
    );
  }

  // Fallback initial logo
  const initials = name ? name.substring(0, 2).toUpperCase() : 'C';
  return (
    <div className={`rounded-xl bg-gradient-to-tr from-brand-500/10 to-accent-500/10 text-brand-650 flex items-center justify-center font-bold text-sm border border-brand-100/20 ${className} shadow-xs`}>
      {initials}
    </div>
  );
};

export default CompanyLogo;
