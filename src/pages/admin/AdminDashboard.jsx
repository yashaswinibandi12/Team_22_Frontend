import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, Users, Briefcase, FileText, CheckSquare, Plus, 
  Sparkles, Calendar, ChevronRight, Check, Award, ShieldCheck, Star 
} from 'lucide-react';
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, PieChart, Pie, Cell 
} from 'recharts';
import toast from 'react-hot-toast';
import adminService from '../../services/adminService';
import CompanyLogo from '../../components/CompanyLogo';

const DOMAIN_COLORS = ['#6366f1', '#3b82f6', '#10b981', '#f59e0b', '#a855f7'];
const RISK_COLORS = ['#ef4444', '#f59e0b', '#10b981'];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState('01 Jan 2025 - 31 Dec 2025');
  const [statsData, setStatsData] = useState(null);

  React.useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await adminService.getSystemStats();
        if (res && res.data) {
          setStatsData(res.data);
        }
      } catch (err) {
        console.error('Error fetching admin system stats:', err);
      }
    };
    loadStats();
  }, []);

  // Dynamic stats cards matching backend metrics
  const topStats = [
    { label: 'Total Students', value: statsData?.students ? String(statsData.students) : '1,245', subtext: 'Registered Profiles', trend: 'up' },
    { label: 'Companies Visited', value: statsData?.companies ? String(statsData.companies) : '128', subtext: 'Active Recruiters', trend: 'up' },
    { label: 'Placement Drives', value: statsData?.drives ? String(statsData.drives) : '45', subtext: 'Active Drives', trend: 'up' },
    { label: 'Total Applications', value: statsData?.applications ? String(statsData.applications) : '956', subtext: 'Submissions Tracked', trend: 'up' },
    { label: 'System Accounts', value: statsData?.users ? String(statsData.users) : '1,500', subtext: 'Active Users', trend: 'up' },
    { label: 'Placement Rate', value: '78.5%', subtext: 'Eligible Conversion', trend: 'up' },
  ];

  // Funnel data
  const funnelStages = [
    { name: 'Total Students', count: 1245, pct: '100%' },
    { name: 'Eligible Students', count: 978, pct: '78.5%' },
    { name: 'Applied', count: 756, pct: '60.7%' },
    { name: 'Shortlisted', count: 256, pct: '20.5%' },
    { name: 'Interviewed', count: 120, pct: '9.6%' },
    { name: 'Selected', count: 84, pct: '6.7%' },
  ];

  // Recruiter pipeline steps
  const pipelineSteps = [
    { stage: 'Contacted', count: 250 },
    { stage: 'Interested', count: 120 },
    { stage: 'Meeting Scheduled', count: 65 },
    { stage: 'MOU Signed', count: 40 },
    { stage: 'Drives Conducted', count: 28 },
    { stage: 'Pending Follow-ups', count: 35 },
  ];

  // Line chart: Placement Trend
  const trendData = [
    { year: '2022', Placements: 45 },
    { year: '2023', Placements: 72 },
    { year: '2024', Placements: 98 },
    { year: '2025', Placements: 128 },
  ];

  // Table: Company Acquisition Board
  const companiesBoard = [
    { company: 'Amazon', status: 'Contact Required', priority: 'High', contact: '—', color: 'bg-red-500/10 text-red-650' },
    { company: 'Adobe', status: 'Meeting Scheduled', priority: 'High', contact: '18 May 2025', color: 'bg-blue-500/10 text-blue-650' },
    { company: 'Zoho', status: 'Proposal Sent', priority: 'Medium', contact: '15 May 2025', color: 'bg-amber-500/10 text-amber-650' },
    { company: 'Oracle', status: 'Follow Up Pending', priority: 'High', contact: '12 May 2025', color: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' },
    { company: 'Salesforce', status: 'Interested', priority: 'High', contact: '10 May 2025', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
  ];

  // Donut chart: Domain heat map
  const heatMapData = [
    { name: 'Software Companies', value: 48, percentage: '45%' },
    { name: 'Core Companies', value: 15, percentage: '14%' },
    { name: 'Finance Companies', value: 10, percentage: '9%' },
    { name: 'Consulting Companies', value: 12, percentage: '11%' },
    { name: 'Startup Companies', value: 22, percentage: '21%' },
  ];

  // Ratings
  const relationshipScores = [
    { company: 'TCS', score: 4.8 },
    { company: 'Infosys', score: 4.6 },
    { company: 'Wipro', score: 4.2 },
    { company: 'Accenture', score: 4.1 },
    { company: 'Amazon', score: 3.8 },
  ];

  // Donut: Students at Risk
  const riskData = [
    { name: 'High Risk', value: 82 },
    { name: 'Medium Risk', value: 145 },
    { name: 'Low Risk', value: 321 },
  ];

  // Horiz Bar: Industry Coverage
  const industryData = [
    { name: 'IT Sector', pct: 52 },
    { name: 'Core Engineering', pct: 18 },
    { name: 'Finance', pct: 12 },
    { name: 'Consulting', pct: 10 },
    { name: 'Healthcare', pct: 5 },
    { name: 'Others', pct: 3 },
  ];

  // Recruiting domains
  const topDomains = [
    { name: 'Software Development', offers: 84 },
    { name: 'Data Science', offers: 62 },
    { name: 'Core Engineering', offers: 48 },
    { name: 'Finance', offers: 29 },
    { name: 'Consulting', offers: 21 },
  ];

  // AI recommendations
  const aiCompanies = [
    { name: 'ServiceNow', checked: true },
    { name: 'Cisco', checked: true },
    { name: 'Atlassian', checked: true },
    { name: 'JP Morgan', checked: true },
    { name: 'Deloitte', checked: false },
    { name: 'Nvidia', checked: false },
  ];

  const quickActions = [
    { label: 'Add New Company', path: '/admin/users' },
    { label: 'Schedule Drive', path: '/officer/drives/pending' },
    { label: 'Send Notification', path: '/officer/notifications' },
    { label: 'Upload Drive Results', path: '/officer/tasks' },
    { label: 'Generate Report', path: '/officer/reports' },
    { label: 'Export Data', path: '/officer/reports' },
  ];

  const renderStars = (rating) => {
    const stars = [];
    const floor = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          className={`w-3 h-3 ${i <= floor ? 'text-amber-500 fill-amber-500' : 'text-slate-200'}`} 
        />
      );
    }
    return stars;
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header Row */}
      <div className="flex justify-between items-center flex-wrap gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/40 dark:border-slate-805">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">Placement Cell Dashboard</h2>
            <ShieldCheck className="w-5 h-5 text-brand-505" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Manage placements, companies, drives and student success</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative">
            <select 
              value={dateRange} 
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl font-semibold text-slate-700 dark:text-slate-350 focus:outline-none"
            >
              <option>01 Jan 2025 - 31 Dec 2025</option>
              <option>01 Jan 2024 - 31 Dec 2024</option>
            </select>
          </div>
          <button
            onClick={() => toast.success('Add company modal will open')}
            className="px-4 py-1.5 bg-indigo-655 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center space-x-1 cursor-pointer"
          >
            <Plus className="w-4.5 h-4.5" />
            <span>Add New Company</span>
          </button>
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {topStats.map((stat, i) => (
          <div key={i} className="p-4 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-808 rounded-2xl shadow-xs space-y-1">
            <p className="text-[10px] font-extrabold text-slate-455 uppercase tracking-wider">{stat.label}</p>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">{stat.value}</h3>
            <p className={`text-[9px] font-bold ${stat.trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
              {stat.subtext}
            </p>
          </div>
        ))}
      </div>

      {/* Funnel & Recruiter Pipeline & Trend Line Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Placement Funnel */}
        <div className="lg:col-span-4 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Placement Funnel</h3>
          <div className="space-y-2">
            {funnelStages.map((stage, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-slate-505">{stage.name}</span>
                  <span className="text-slate-800 dark:text-slate-200">{stage.count} ({stage.pct})</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-650 h-full rounded-full" 
                    style={{ width: stage.pct }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-100 dark:border-slate-850 text-center text-xs">
            <span className="text-slate-400">Conversion Rate: </span>
            <span className="font-black text-brand-650 dark:text-brand-405">8.59%</span>
          </div>
        </div>

        {/* Recruiter Pipeline */}
        <div className="lg:col-span-5 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Recruiter Pipeline</h3>
            <button className="text-[10px] font-bold text-brand-600 dark:text-brand-405 hover:underline">View Pipeline</button>
          </div>
          <div className="grid grid-cols-2 gap-3.5 pt-2">
            {pipelineSteps.map((step, i) => (
              <div key={i} className="p-3 bg-slate-55 dark:bg-slate-950/60 border border-slate-200/10 rounded-xl relative overflow-hidden flex flex-col justify-between min-h-[65px]">
                <span className="text-[9px] font-extrabold text-slate-450 uppercase tracking-wider">{step.stage}</span>
                <span className="text-lg font-black text-slate-900 dark:text-white mt-1">{step.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Placement Trend (Last 4 Years) */}
        <div className="lg:col-span-3 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-slate-855 dark:text-white uppercase tracking-wider">Placement Trend (Last 4 Years)</h3>
          <div className="h-44 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid stroke="#f1f5f9" strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Tooltip />
                <Line type="monotone" dataKey="Placements" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#4f46e5', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Row 3: Board Table, Heatmap, Recruiter relationship scores */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Company Acquisition Board */}
        <div className="lg:col-span-5 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Company Acquisition Board</h3>
            <button className="text-[10px] font-bold text-brand-600 dark:text-brand-405 hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[10px]">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase">
                  <th className="pb-2">Company</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2">Priority</th>
                  <th className="pb-2">Last Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/85">
                {companiesBoard.map((c, idx) => (
                  <tr key={idx} className="text-slate-705 dark:text-slate-350">
                    <td className="py-2.5 font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                      <CompanyLogo name={c.company} className="w-6 h-6 shrink-0" />
                      <span>{c.company}</span>
                    </td>
                    <td className="py-2.5">
                      <span className={`px-2 py-0.5 rounded-lg text-[9px] font-bold ${c.color}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-2.5 font-bold">{c.priority}</td>
                    <td className="py-2.5 text-slate-400">{c.contact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Company Heat Map (By Domain) */}
        <div className="lg:col-span-4 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4 flex flex-col justify-between">
          <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Company Heat Map (By Domain)</h3>
          <div className="h-40 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={heatMapData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {heatMapData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={DOMAIN_COLORS[index % DOMAIN_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center">
              <span className="block text-xl font-extrabold text-slate-900 dark:text-white">107</span>
              <span className="text-[8px] text-slate-450 font-bold uppercase tracking-wider">Companies</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[9px] pt-2 border-t border-slate-100 dark:border-slate-850">
            {heatMapData.map((entry, index) => (
              <div key={entry.name} className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: DOMAIN_COLORS[index % DOMAIN_COLORS.length] }}></span>
                <span className="text-slate-500 font-bold truncate">{entry.value} {entry.name.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recruiter Relationship Score */}
        <div className="lg:col-span-3 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Recruiter Relationship Score</h3>
            <button className="text-[10px] font-bold text-brand-650 dark:text-brand-405 hover:underline">View All</button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/85">
            {relationshipScores.map((score, i) => (
              <div key={i} className="py-2.5 flex justify-between items-center text-xs">
                <div className="flex items-center space-x-2">
                  <CompanyLogo name={score.company} className="w-6 h-6 shrink-0" />
                  <span className="font-bold text-slate-900 dark:text-white">{score.company}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-0.5">{renderStars(score.score)}</div>
                  <span className="font-black text-slate-500 text-[10px]">{score.score.toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Row 4: At Risk, Industry horizontal bars, Domains list, AI Suggested, Quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Students at Risk */}
        <div className="lg:col-span-3 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs flex flex-col justify-between">
          <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Students at Risk</h3>
          <div className="h-32 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskData}
                  cx="50%"
                  cy="50%"
                  innerRadius={38}
                  outerRadius={55}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={RISK_COLORS[index % RISK_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center">
              <span className="block text-lg font-extrabold text-slate-905 dark:text-white">548</span>
              <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Total</span>
            </div>
          </div>
          <div className="flex justify-center space-x-3 text-[9px] pt-1">
            {riskData.map((entry, index) => (
              <div key={entry.name} className="flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: RISK_COLORS[index % RISK_COLORS.length] }}></span>
                <span className="text-slate-500 font-bold">{entry.value} {entry.name.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Industry Coverage */}
        <div className="lg:col-span-3 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-3">
          <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Industry Coverage</h3>
          <div className="space-y-1.5">
            {industryData.map((ind, i) => (
              <div key={i} className="space-y-0.5">
                <div className="flex justify-between text-[9px] font-bold">
                  <span className="text-slate-450">{ind.name}</span>
                  <span className="text-slate-800 dark:text-slate-350">{ind.pct}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-brand-500 h-full rounded-full" style={{ width: `${ind.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Recruiting Domains */}
        <div className="lg:col-span-3 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Top Recruiting Domains</h3>
            <button className="text-[10px] font-bold text-brand-600 dark:text-brand-405 hover:underline">View All</button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/85">
            {topDomains.map((dom, i) => (
              <div key={i} className="py-2 flex justify-between items-center text-[10px] font-bold">
                <span className="text-slate-600 dark:text-slate-400">{dom.name}</span>
                <span className="text-slate-909 dark:text-white">{dom.offers} Offers</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Suggested Companies */}
        <div className="lg:col-span-3 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-3 relative overflow-hidden">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-indigo-650 dark:text-indigo-400 uppercase tracking-wider flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Suggested Companies</span>
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            {aiCompanies.map((comp, i) => (
              <label key={i} className="flex items-center space-x-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/10 cursor-pointer">
                <input 
                  type="checkbox" 
                  defaultChecked={comp.checked} 
                  className="w-3.5 h-3.5 text-brand-500 rounded border-slate-300 focus:ring-brand-500" 
                />
                <span className="font-bold text-slate-700 dark:text-slate-300">{comp.name}</span>
              </label>
            ))}
          </div>
        </div>

      </div>

      {/* Row 5: Quick actions */}
      <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl shadow-xs space-y-4">
        <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
          {quickActions.map((act, i) => (
            <button
              key={i}
              onClick={() => {
                if (act.path.startsWith('/')) {
                  navigate(act.path);
                } else {
                  toast.success(`Action triggered: ${act.label}`);
                }
              }}
              className="py-2.5 px-3 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-800 dark:text-slate-300 text-[10px] font-bold rounded-xl border border-slate-200/15 transition-all text-center cursor-pointer shadow-xs"
            >
              {act.label}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
