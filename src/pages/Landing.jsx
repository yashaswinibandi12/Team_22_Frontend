import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ArrowRight, Award, GraduationCap, Building2, Users, CheckCircle, 
  TrendingUp, Calendar, ShieldCheck, Sun, Moon
} from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();
  const { user, darkMode, toggleDarkMode } = useAuth();

  const handleCTA = () => {
    if (user) {
      if (user.role === 'STUDENT') navigate('/student/dashboard');
      else if (user.role === 'ADMIN') navigate('/admin/dashboard');
      else if (user.role === 'COMPANY') navigate('/company/dashboard');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* Header / Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-accent-600 flex items-center justify-center text-white font-extrabold shadow-sm">
              C
            </div>
            <span className="font-extrabold text-lg bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent dark:from-brand-500 dark:to-accent-500">
              CampusConnect
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-150 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={handleCTA}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-850 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-sm font-bold rounded-xl transition-all shadow-sm flex items-center space-x-1"
            >
              <span>{user ? 'Dashboard' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative overflow-hidden">
        
        {/* Glow Spheres */}
        <div className="absolute top-20 right-0 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl"></div>

        <div className="space-y-6 text-center lg:text-left z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 dark:bg-brand-500/20 text-brand-700 dark:text-brand-400 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Top Placement Portal of the Year</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight">
            Bridging Talent with{' '}
            <span className="bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent dark:from-brand-450 dark:to-accent-400">
              Future Careers
            </span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Welcome to the college Placement Coordination System (PCS). Automating hiring drives, profile evaluations, and application routing to simplify student hiring pipelines.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button
              onClick={handleCTA}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white text-sm font-bold rounded-xl transition-all shadow-md flex items-center justify-center space-x-2"
            >
              <span>Get Placed Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/register')}
              className="w-full sm:w-auto px-6 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 text-sm font-bold rounded-xl transition-all flex items-center justify-center"
            >
              Student Registry
            </button>
          </div>
        </div>

        {/* Hero Interactive Card Mockup */}
        <div className="relative flex justify-center lg:justify-end z-10">
          <div className="w-full max-w-md p-6 rounded-3xl glass-panel border border-slate-200/50 dark:border-slate-800/80 shadow-2xl relative">
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-accent-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-md animate-bounce">
              ★
            </div>
            
            <h3 className="text-lg font-extrabold text-slate-950 dark:text-white mb-4">Placement Statistics</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-250/20 dark:border-slate-800/40">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Placement Rate</p>
                <h4 className="text-3xl font-extrabold text-brand-600 dark:text-brand-400 mt-1">94.2%</h4>
                <p className="text-[10px] text-emerald-500 font-bold mt-1">↑ 2.4% vs last year</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-250/20 dark:border-slate-800/40">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Highest Package</p>
                <h4 className="text-3xl font-extrabold text-accent-600 dark:text-accent-400 mt-1">54 LPA</h4>
                <p className="text-[10px] text-slate-450 dark:text-slate-550 mt-1">Domestic Offer</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-250/20 dark:border-slate-800/40">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Active Recruiters</p>
                <h4 className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">150+</h4>
                <p className="text-[10px] text-brand-450 mt-1">Global Tech & Core</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-250/20 dark:border-slate-800/40">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Average Package</p>
                <h4 className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">9.8 LPA</h4>
                <p className="text-[10px] text-emerald-500 font-bold mt-1">CS/IT Branches</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature section */}
      <section className="py-20 bg-slate-100/50 dark:bg-slate-900/30 border-y border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-extrabold text-brand-600 dark:text-brand-400 uppercase tracking-widest">Core Capabilities</h2>
            <h3 className="text-3xl font-extrabold text-slate-950 dark:text-white">Built for modern college campuses</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Empowering administrators, training cells, hiring partners, and students through a unified hub.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-950 dark:text-white">For Students</h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Build a standardized academic profile, upload your resume, verify placement eligibility, apply to active drives, and track selection stages instantly.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-accent-500/10 text-accent-600 flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-950 dark:text-white">For Recruiters</h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Create new job profiles, define eligibility requirements (CGPA limit, specific branches), set drive deadlines, and manage candidate shortlists.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-950 dark:text-white">For Placement Officers</h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Review and approve draft recruitment drives, run eligibility audits across academic data, monitor candidate logs, and output statistics charts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recruiter Showcase */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <h3 className="text-2xl font-extrabold text-slate-950 dark:text-white">Top Recruiter Networks</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Graduates are placed in top companies, startups, and consulting groups globally.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center">
          {['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys', 'Wipro'].map((company) => (
            <div key={company} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/80 shadow-xs flex items-center justify-center font-extrabold text-slate-400 dark:text-slate-600 text-xl tracking-tight">
              {company}
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-brand-600 to-accent-600 text-white text-center space-y-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl"></div>
          <h3 className="text-3xl font-extrabold tracking-tight">Ready to boost your hiring process?</h3>
          <p className="text-brand-100 max-w-xl mx-auto text-sm sm:text-base">
            Create your account today and coordinate academic drives or profile validations seamlessly.
          </p>
          <button
            onClick={handleCTA}
            className="px-6 py-3 bg-white text-brand-600 hover:bg-slate-50 text-sm font-bold rounded-xl transition-all shadow-md inline-flex items-center space-x-2"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-800/50 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-accent-600 flex items-center justify-center text-white font-extrabold shadow-sm">
                C
              </div>
              <span className="font-extrabold text-lg bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent dark:from-brand-500 dark:to-accent-500">
                CampusConnect
              </span>
            </div>
            <p className="text-xs text-slate-400">Simplify placement tracking and verify candidate eligibility through single-pane controls.</p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#" className="hover:underline">Placement Schedule</a></li>
              <li><a href="#" className="hover:underline">Hiring Eligibility</a></li>
              <li><a href="#" className="hover:underline">Top Placement Statistics</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Integrations</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#" className="hover:underline">College ERP Auth</a></li>
              <li><a href="#" className="hover:underline">MySQL Database</a></li>
              <li><a href="#" className="hover:underline">Axios API Client</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Placement Cell</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Email: placements@college.edu<br />
              Hours: Mon - Fri, 9:00 AM - 5:00 PM
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-slate-200/50 dark:border-slate-800/50 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
          <p>© 2026 CampusConnect Placement System. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Landing;
