import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Award, Briefcase, FileText, Calendar, Compass, ArrowUpRight, 
  ChevronRight, Sparkles, User, FileSpreadsheet, Star, Activity 
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';
import toast from 'react-hot-toast';
import CompanyLogo from '../../components/CompanyLogo';

const PIE_COLORS = ['#818cf8', '#3b82f6', '#10b981', '#f59e0b', '#a855f7'];

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Mock data matching the student dashboard image exactly
  const stats = [
    { label: 'Profile Completion', value: '85%', subtext: 'Keep it up! 🚀', type: 'circle' },
    { label: 'Companies Applied', value: '32', subtext: '↑ 12 this month', trend: 'up' },
    { label: 'Shortlisted', value: '08', subtext: '↑ 3 this month', trend: 'up' },
    { label: 'Offers Received', value: '02', subtext: '🎉 Excellent!', trend: 'happy' },
    { label: 'Interviews Scheduled', value: '05', subtext: 'Upcoming', trend: 'pending' },
  ];

  const eligibility = [
    { company: 'TCS', criteria: 'CGPA ≥ 6.0 | No Active Backlogs | 60% in 10th', status: 'Eligible', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
    { company: 'Infosys', criteria: 'CGPA ≥ 6.5 | No Active Backlogs | 60% in 10th', status: 'Eligible', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
    { company: 'Wipro', criteria: 'CGPA ≥ 6.0 | No Active Backlogs | 60% in 10th', status: 'Eligible', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
    { company: 'Accenture', criteria: 'CGPA ≥ 6.5 | No Active Backlogs | 60% in 10th', status: 'Almost Eligible', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
    { company: 'Capgemini', criteria: 'CGPA ≥ 7.0 | No Active Backlogs | 60% in 10th', status: 'Not Eligible', color: 'bg-red-500/10 text-red-600 dark:text-red-400' },
  ];

  const pieData = [
    { name: 'Shortlisted', value: 8 },
    { name: 'Interviews', value: 5 },
    { name: 'Offer', value: 2 },
    { name: 'In Process', value: 17 },
  ];

  const radarData = [
    { subject: 'Academics', A: 90 },
    { subject: 'Skills', A: 85 },
    { subject: 'Projects', A: 80 },
    { subject: 'Certifications', A: 75 },
    { subject: 'Internships', A: 70 },
  ];

  const interviews = [
    { date: '22', month: 'MAY', company: 'TCS Digital', round: 'Technical Interview - Round 2', time: '10:00 AM' },
    { date: '27', month: 'MAY', company: 'Infosys', round: 'HR Interview', time: '02:00 PM' },
  ];

  const applications = [
    { company: 'TCS Digital', round: 'Technical Round', status: 'Shortlisted', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
    { company: 'Infosys', round: 'Aptitude Test', status: 'Interview', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
    { company: 'Wipro', round: 'Coding Round', status: 'In Process', color: 'bg-purple-500/10 text-purple-650 dark:text-purple-400' },
  ];

  const quickActions = [
    { label: 'Update Profile', desc: 'Personal details', icon: User, path: '/student/profile' },
    { label: 'Upload Resume', desc: 'Sync candidate credentials', icon: FileSpreadsheet, path: '/student/profile' },
    { label: 'Practice Aptitude', desc: 'Sample question sheets', icon: Star, path: '/student/assessments' },
    { label: 'Mock Interviews', desc: 'Schedule evaluation slot', icon: Activity, path: '/student/interviews' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Welcome Message */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Good Morning, {user?.name || 'Student'}! 👏
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Track your placement journey and stay ahead.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="p-4 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs flex flex-col justify-between min-h-[110px]">
            {stat.type === 'circle' ? (
              <div className="flex items-center space-x-3">
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="24" cy="24" r="20" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="4" fill="transparent" />
                    <circle cx="24" cy="24" r="20" className="stroke-brand-500" strokeWidth="4" fill="transparent" strokeDasharray="125.6" strokeDashoffset="18.8" strokeLinecap="round" />
                  </svg>
                  <span className="absolute text-[10px] font-extrabold text-slate-800 dark:text-white">85%</span>
                </div>
                <div>
                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                  <p className="text-[9px] text-slate-500 font-semibold mt-1">{stat.subtext}</p>
                </div>
              </div>
            ) : (
              <>
                <p className="text-[10px] font-extrabold text-slate-450 uppercase tracking-wider">{stat.label}</p>
                <div className="mt-2">
                  <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-none">{stat.value}</h4>
                  <p className={`text-[9px] font-bold mt-1.5 ${
                    stat.trend === 'up' ? 'text-emerald-500' :
                    stat.trend === 'happy' ? 'text-indigo-500' : 'text-slate-400'
                  }`}>
                    {stat.subtext}
                  </p>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Eligibility list */}
        <div className="lg:col-span-5 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Eligibility Overview</h3>
            <button className="text-[10px] font-bold text-brand-600 dark:text-brand-405 hover:underline">View All</button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/85">
            {eligibility.map((item, idx) => (
              <div key={idx} className="py-2.5 flex justify-between items-center">
                <div className="min-w-0 pr-4 flex items-center space-x-2.5">
                  <CompanyLogo name={item.company} className="w-8 h-8 shrink-0" />
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white leading-none">
                      {item.company}
                    </h4>
                    <p className="text-[9px] text-slate-450 truncate mt-1">{item.criteria}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-0.5 rounded-lg text-[9px] font-extrabold shrink-0 ${item.color}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Donut Chart: Placement Journey */}
        <div className="lg:col-span-4 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4 flex flex-col justify-between">
          <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Placement Journey</h3>
          <div className="h-44 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center">
              <span className="block text-xl font-extrabold text-slate-900 dark:text-white">32</span>
              <span className="text-[9px] text-slate-450 font-bold uppercase tracking-wider">Applications</span>
            </div>
          </div>
          <div className="flex justify-center flex-wrap gap-x-3 gap-y-1 text-[10px]">
            {pieData.map((entry, index) => (
              <div key={entry.name} className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}></span>
                <span className="text-slate-500 font-bold">{entry.value} {entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Radar Chart: Profile Strength */}
        <div className="lg:col-span-3 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-slate-855 dark:text-white uppercase tracking-wider">Profile Strength</h3>
          <div className="h-44 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 9, fontWeight: 'bold' }} />
                <Radar name="Strength" dataKey="A" stroke="#818cf8" fill="#818cf8" fillOpacity={0.25} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Grid: Bottom components */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Upcoming Interviews */}
        <div className="lg:col-span-4 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Upcoming Interviews</h3>
            <button className="text-[10px] font-bold text-brand-600 dark:text-brand-405 hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {interviews.map((iv, idx) => (
              <div key={idx} className="flex items-center space-x-3.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/10">
                <CompanyLogo name={iv.company} className="w-10 h-10 shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white truncate">{iv.company}</h4>
                  <p className="text-[9px] text-slate-400 truncate mt-0.5">{iv.round}</p>
                  <p className="text-[9px] text-indigo-500 font-bold mt-1 leading-none">{iv.date} | {iv.time}</p>
                </div>
                <div className="text-right shrink-0">
                  <button 
                    onClick={() => toast.success('Launching interview room.')}
                    className="text-[9px] text-brand-600 dark:text-brand-400 font-bold hover:underline block"
                  >
                    Meet Link
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Applications */}
        <div className="lg:col-span-5 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Recent Applications</h3>
            <button className="text-[10px] font-bold text-brand-600 dark:text-brand-405 hover:underline">View All</button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/85">
            {applications.map((app, idx) => (
              <div key={idx} className="py-3 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <CompanyLogo name={app.company} className="w-8 h-8 shrink-0" />
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-905 dark:text-white leading-none">{app.company}</h4>
                    <p className="text-[9px] text-slate-400 mt-1">{app.round}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-0.5 rounded-lg text-[9px] font-extrabold uppercase ${app.color}`}>
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-3 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-2.5">
            {quickActions.map((act, idx) => {
              const Icon = act.icon;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    if (act.path.startsWith('#')) {
                      toast.success(`${act.label} will launch shortly.`);
                    } else {
                      navigate(act.path);
                    }
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/10 hover:bg-slate-100 dark:hover:bg-slate-850 transition-all text-left cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-850 dark:text-white">{act.label}</h4>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};

export default StudentDashboard;
