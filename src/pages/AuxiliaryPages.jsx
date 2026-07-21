import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, Clock, CheckCircle2, AlertCircle, Bookmark, Bell, 
  Settings as SettingsIcon, Shield, BarChart3, LineChart, KanbanSquare, CheckSquare, 
  Plus, Edit2, Play, Check, Send, Award, FileText, ChevronRight, CheckCircle, ExternalLink,
  Trash, User
} from 'lucide-react';
import toast from 'react-hot-toast';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import CompanyLogo from '../components/CompanyLogo';

/* =========================================================================
   1. STUDENT PAGES
   ========================================================================= */

// Student Interviews Page
export const StudentInterviews = () => {
  const interviews = [
    { company: 'TCS Digital', round: 'Technical Interview - Round 2', date: '22 May 2025', time: '10:00 AM', type: 'Technical', interviewer: 'Mr. Arvind Kumar', status: 'Scheduled', url: 'https://zoom.us/j/123456789' },
    { company: 'Infosys Specialist', round: 'Managerial & HR Discussion', date: '27 May 2025', time: '02:00 PM', type: 'HR/Managerial', interviewer: 'Ms. Shalini Iyer', status: 'Scheduled', url: 'https://teams.microsoft.com/l/meet' },
    { company: 'Amazon SDE-1', round: 'System Design Round', date: '10 May 2025', time: '04:00 PM', type: 'Technical', interviewer: 'Mr. David Lee', status: 'Completed', result: 'Cleared' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Scheduled Interviews</h2>
        <p className="text-xs text-slate-500 mt-1">Keep track of your technical rounds, HR evaluations, and mock sessions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {interviews.map((iv, i) => (
          <div key={i} className="p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-3">
                <CompanyLogo name={iv.company} className="w-10 h-10" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{iv.company}</h3>
                  <p className="text-[10px] text-slate-400 font-semibold">{iv.round}</p>
                </div>
              </div>
              <span className={`px-2.5 py-0.5 rounded-lg text-[9px] font-extrabold ${iv.status === 'Completed' ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-450' : 'bg-brand-500/10 text-brand-600'}`}>
                {iv.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-100 dark:border-slate-800/60 text-slate-650 dark:text-slate-400">
              <div className="flex items-center space-x-2">
                <CalendarIcon className="w-4 h-4 text-slate-400" />
                <span>{iv.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>{iv.time}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-slate-400" />
                <span>Type: {iv.type}</span>
              </div>
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-slate-400" />
                <span>{iv.interviewer}</span>
              </div>
            </div>

            {iv.url ? (
              <a
                href={iv.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Join Live Interview Meeting</span>
              </a>
            ) : (
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-xs font-bold text-center">
                🎉 Status: {iv.result}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Student Assessments Page
export const StudentAssessments = () => {
  const tests = [
    { title: 'TCS HackQuest Coding Challenge', duration: '180 mins', date: '12 May 2025', score: '82%', cutoff: '70%', status: 'Cleared', type: 'Coding' },
    { title: 'Wipro Aptitude Evaluation', duration: '90 mins', date: '04 May 2025', score: '61%', cutoff: '60%', status: 'Cleared', type: 'Aptitude' },
    { title: 'Infosys Specialist Programmer Test', duration: '120 mins', date: '20 May 2025', score: 'Pending', cutoff: '75%', status: 'Upcoming', type: 'Coding' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Assessments & Coding Challenges</h2>
        <p className="text-xs text-slate-500 mt-1">Review eligibility aptitude evaluations and platform test records.</p>
      </div>

      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
              <th className="pb-3">Assessment Title</th>
              <th className="pb-3">Duration</th>
              <th className="pb-3">Type</th>
              <th className="pb-3">Score / Cutoff</th>
              <th className="pb-3">Date</th>
              <th className="pb-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {tests.map((t, idx) => (
              <tr key={idx} className="text-slate-705 dark:text-slate-350">
                <td className="py-4 font-bold text-slate-900 dark:text-white">{t.title}</td>
                <td className="py-4">{t.duration}</td>
                <td className="py-4 font-semibold">{t.type}</td>
                <td className="py-4">
                  <span className="font-extrabold text-slate-900 dark:text-white">{t.score}</span> / <span className="text-slate-400">{t.cutoff}</span>
                </td>
                <td className="py-4 text-slate-400">{t.date}</td>
                <td className="py-4 text-right">
                  <span className={`px-2.5 py-0.5 rounded-lg text-[9px] font-extrabold ${t.status === 'Cleared' ? 'bg-emerald-500/10 text-emerald-600' : t.status === 'Upcoming' ? 'bg-brand-500/10 text-brand-600' : 'bg-slate-100 text-slate-500'}`}>
                    {t.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Student Saved Jobs Page
export const StudentSaved = () => {
  const saved = [
    { company: 'Amazon', role: 'SDE-1', location: 'Hyderabad', cgpa: '8.0', salary: '₹22 LPA', status: 'Applied' },
    { company: 'Wipro', role: 'Turbo Developer', location: 'Pune', cgpa: '6.5', salary: '₹6.5 LPA', status: 'Saved' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Saved Placement Drives</h2>
        <p className="text-xs text-slate-500 mt-1">Drives and jobs you bookmarks for future applications.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {saved.map((item, i) => (
          <div key={i} className="p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-3">
                <CompanyLogo name={item.company} className="w-10 h-10" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.company}</h3>
                  <p className="text-[10px] text-slate-400 font-semibold">{item.role}</p>
                </div>
              </div>
              <span className={`px-2.5 py-0.5 rounded-lg text-[9px] font-extrabold ${item.status === 'Applied' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-slate-100 text-slate-600 dark:bg-slate-800'}`}>
                {item.status}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[10px] pt-2 text-slate-450 font-bold uppercase tracking-wider">
              <div>
                <span className="block text-slate-400 text-[8px]">Location</span>
                <span className="text-slate-700 dark:text-slate-300 mt-0.5 block">{item.location}</span>
              </div>
              <div>
                <span className="block text-slate-400 text-[8px]">Min CGPA</span>
                <span className="text-slate-705 dark:text-slate-300 mt-0.5 block">{item.cgpa}</span>
              </div>
              <div>
                <span className="block text-slate-400 text-[8px]">Salary Package</span>
                <span className="text-emerald-500 mt-0.5 block">{item.salary}</span>
              </div>
            </div>

            <div className="flex space-x-2 pt-2">
              <button 
                onClick={() => toast.success('Removed bookmark')}
                className="px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-850 rounded-xl text-slate-400 text-xs border border-slate-200/15 cursor-pointer"
              >
                Remove
              </button>
              {item.status !== 'Applied' && (
                <button 
                  onClick={() => toast.success('Applied to drive!')}
                  className="flex-1 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xs text-center"
                >
                  Apply Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Student Notifications Page
export const StudentNotifications = () => {
  const alerts = [
    { title: 'Resume Verification Successful', desc: 'Placement Officer verified your resume (resume_placeholder.pdf).', time: '2 hours ago', unread: true },
    { title: 'TCS Digital Drive Opened', desc: 'TCS SDE recruitment drive is open for applications. Minimum CGPA threshold is 7.0.', time: '1 day ago', unread: false },
    { title: 'Infosys Specialist Shortlisted', desc: 'Congratulations! You have been shortlisted for Infosys Specialist Programmer test.', time: '3 days ago', unread: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Alert Notifications</h2>
        <p className="text-xs text-slate-500 mt-1">Placement cell announcements and recruitment process alert logs.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden">
        {alerts.map((al, idx) => (
          <div key={idx} className={`p-5 flex items-start space-x-4 transition-all hover:bg-slate-50/50 dark:hover:bg-slate-900/40 ${al.unread ? 'bg-brand-50/10 border-l-4 border-brand-500' : ''}`}>
            <div className={`p-2 rounded-xl mt-0.5 shrink-0 ${al.unread ? 'bg-brand-500/10 text-brand-600' : 'bg-slate-100 text-slate-400 dark:bg-slate-800'}`}>
              <Bell className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-black text-slate-900 dark:text-white">{al.title}</h4>
                <span className="text-[10px] text-slate-400 font-semibold">{al.time}</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">{al.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Student Settings Page
export const StudentSettings = () => {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Account Settings</h2>
        <p className="text-xs text-slate-500 mt-1">Manage portal theme settings, credentials, and notification options.</p>
      </div>

      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs space-y-6">
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white">Security & Passwords</h3>
          <p className="text-[11px] text-slate-400">Rotate your student portal login credentials.</p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <input 
              type="password" 
              placeholder="Current Password" 
              className="px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none"
            />
            <input 
              type="password" 
              placeholder="New Password" 
              className="px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white">Email Preferences</h3>
          <div className="space-y-2 text-xs text-slate-650 dark:text-slate-350">
            <label className="flex items-center space-x-2">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-brand-600 rounded border-slate-300" />
              <span>Send interview schedules to my registered email address</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-brand-600 rounded border-slate-300" />
              <span>Send eligibility alerts when new job drives open</span>
            </label>
          </div>
        </div>

        <button 
          onClick={() => toast.success('Settings saved!')}
          className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer"
        >
          Save Configuration
        </button>
      </div>
    </div>
  );
};


/* =========================================================================
   2. OFFICER / ADMIN PAGES
   ========================================================================= */



// Officer Interviews Coordinator
export const OfficerInterviews = () => {
  const defaultList = [
    { student: 'Rahul Sharma', branch: 'Computer Science', company: 'TCS Digital', round: 'Technical Round 2', date: '2025-05-22', time: '10:00 AM', status: 'Scheduled' },
    { student: 'Priya Patel', branch: 'Electronics', company: 'Amazon SDE-1', round: 'System Design Round', date: '2025-05-10', time: '04:00 PM', status: 'Completed' },
    { student: 'Rahul Sharma', branch: 'Computer Science', company: 'Infosys Specialist', round: 'HR Discussion', date: '2025-05-27', time: '02:00 PM', status: 'Scheduled' },
  ];

  const [interviews, setInterviews] = useState(() => {
    const saved = localStorage.getItem('pcs_scheduled_interviews');
    return saved ? JSON.parse(saved) : defaultList;
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    student: 'Rahul Sharma',
    branch: 'Computer Science',
    company: 'TCS',
    round: 'Technical Round 1',
    date: '',
    time: '11:00 AM',
    status: 'Scheduled'
  });

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'student') {
      const branch = value === 'Priya Patel' ? 'Electronics' : 
                     value === 'Amit Singh' ? 'Information Technology' : 'Computer Science';
      setFormData(prev => ({ ...prev, student: value, branch }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.date) {
      toast.error('Please pick a date.');
      return;
    }
    const newList = [formData, ...interviews];
    setInterviews(newList);
    localStorage.setItem('pcs_scheduled_interviews', JSON.stringify(newList));
    toast.success('Interview scheduled successfully!');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Interviews Management Panel</h2>
          <p className="text-xs text-slate-500 mt-1">Audit and schedule active interview slots between candidates and tech partners.</p>
        </div>
        <button
          onClick={handleOpenModal}
          className="px-4 py-2 bg-indigo-650 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center space-x-1.5 cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>Schedule New Interview</span>
        </button>
      </div>

      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
              <th className="pb-3">Candidate Student</th>
              <th className="pb-3">Recruiter Firm</th>
              <th className="pb-3">Evaluation Stage</th>
              <th className="pb-3">Schedule Date</th>
              <th className="pb-3">Time Slot</th>
              <th className="pb-3 text-right">Coordination Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {interviews.map((item, idx) => (
              <tr key={idx} className="text-slate-705 dark:text-slate-350">
                <td className="py-4 flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-850 flex items-center justify-center font-bold text-xs uppercase text-indigo-500 shrink-0">
                    {item.student.charAt(0)}
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">{item.student}</span>
                    <span className="text-[10px] text-slate-405">{item.branch}</span>
                  </div>
                </td>
                <td className="py-4">
                  <div className="flex items-center space-x-2">
                    <CompanyLogo name={item.company} className="w-6 h-6 shrink-0" />
                    <span className="font-bold">{item.company}</span>
                  </div>
                </td>
                <td className="py-4 text-slate-500 font-semibold">{item.round}</td>
                <td className="py-4 text-slate-400">{item.date}</td>
                <td className="py-4">{item.time}</td>
                <td className="py-4 text-right">
                  <span className={`px-2.5 py-0.5 rounded-lg text-[9px] font-extrabold ${item.status === 'Completed' ? 'bg-slate-100 text-slate-600 dark:bg-slate-800' : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Schedule Interview Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-955/40 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 relative shadow-2xl">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Schedule Candidate Interview</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Select Candidate Student</span>
                <select name="student" value={formData.student} onChange={handleInputChange} className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
                  <option value="Rahul Sharma">Rahul Sharma (CSE-2025-001)</option>
                  <option value="Priya Patel">Priya Patel (ECE-2025-045)</option>
                  <option value="Amit Singh">Amit Singh (IT-2025-012)</option>
                </select>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Recruiter Company</span>
                <select name="company" value={formData.company} onChange={handleInputChange} className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
                  <option value="TCS">TCS</option>
                  <option value="Infosys">Infosys</option>
                  <option value="Wipro">Wipro</option>
                  <option value="Amazon">Amazon</option>
                </select>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Evaluation Round</span>
                <input type="text" name="round" value={formData.round} onChange={handleInputChange} className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-955 text-slate-900 dark:text-white" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Interview Date</span>
                  <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-955 text-slate-900 dark:text-white" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Time Slot</span>
                  <input type="text" name="time" value={formData.time} onChange={handleInputChange} className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-955 text-slate-900 dark:text-white" />
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Status</span>
                <select name="status" value={formData.status} onChange={handleInputChange} className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
                  <option value="Scheduled">Scheduled</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="flex space-x-3 pt-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white text-xs font-bold rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-indigo-650 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs"
                >
                  Schedule Round
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Officer Reports Panel
export const OfficerReports = () => {
  const chartData = [
    { name: 'Computer Science', Total: 420, Placed: 360 },
    { name: 'Electronics', Total: 350, Placed: 280 },
    { name: 'Information Tech', Total: 280, Placed: 210 },
    { name: 'Electrical', Total: 195, Placed: 120 },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white font-black tracking-tight">Reports & Placement Analytics</h2>
          <p className="text-xs text-slate-500 mt-1">Review department and year placement graphs, ratios, and coordinator charts.</p>
        </div>
        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-indigo-650 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center space-x-1.5 cursor-pointer print:hidden"
        >
          <FileText className="w-4 h-4" />
          <span>Export / Print Report</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Department Placement Ratio */}
        <div className="lg:col-span-8 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Placement Ratio by Branch (2025)</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Total" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Placed" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Global Summary Statistics */}
        <div className="lg:col-span-4 p-5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs flex flex-col justify-between space-y-4">
          <h3 className="text-xs font-bold text-slate-850 dark:text-white uppercase tracking-wider">Overall Analysis</h3>
          <div className="space-y-4 text-xs font-bold">
            <div className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/10 rounded-2xl">
              <span className="block text-slate-400 text-[9px] uppercase tracking-wider">Placement Rate</span>
              <span className="block text-2xl font-black text-slate-900 dark:text-white mt-1">67.71%</span>
            </div>
            <div className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/10 rounded-2xl">
              <span className="block text-slate-400 text-[9px] uppercase tracking-wider">Highest CTC Offered</span>
              <span className="block text-2xl font-black text-indigo-500 mt-1">₹42.5 LPA</span>
            </div>
            <div className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/10 rounded-2xl">
              <span className="block text-slate-400 text-[9px] uppercase tracking-wider">Average CTC</span>
              <span className="block text-2xl font-black text-emerald-500 mt-1">₹8.9 LPA</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

// Officer Pipeline Board
export const OfficerPipeline = () => {
  const columns = [
    { title: 'Contacted', count: 12, companies: ['Oracle', 'Meta', 'Netflix'] },
    { title: 'Interested', count: 6, companies: ['Salesforce', 'Intel'] },
    { title: 'Meeting Scheduled', count: 4, companies: ['Adobe', 'Zoom'] },
    { title: 'MOU Signed / Conducted', count: 8, companies: ['TCS', 'Infosys', 'Wipro', 'Amazon'] },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Recruiter Pipeline Board</h2>
        <p className="text-xs text-slate-500 mt-1">Monitor prospective recruiter outreach, agreements, and MoU stages.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {columns.map((col, idx) => (
          <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-900 border border-slate-200/10 rounded-3xl shadow-xs space-y-4">
            <div className="flex justify-between items-center border-b border-slate-200/20 pb-2">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">{col.title}</h3>
              <span className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-[9px] font-black text-slate-700 dark:text-slate-300">
                {col.count}
              </span>
            </div>

            <div className="space-y-2">
              {col.companies.map((c, i) => (
                <div key={i} className="p-3 bg-white dark:bg-slate-950 border border-slate-200/10 rounded-2xl shadow-xs flex items-center space-x-2.5">
                  <CompanyLogo name={c} className="w-7 h-7" />
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{c}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Officer Notification Panel
export const OfficerNotifications = () => {
  const [announcement, setAnnouncement] = useState('');

  const handlePost = (e) => {
    e.preventDefault();
    if (!announcement.trim()) return;
    toast.success('Announcement posted successfully to all student portals!');
    setAnnouncement('');
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Announcements Seeding</h2>
        <p className="text-xs text-slate-500 mt-1">Send global notifications and alerts instantly to all student profiles.</p>
      </div>

      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs space-y-4">
        <form onSubmit={handlePost} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">Global Notification Content</label>
            <textarea
              rows="4"
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
              placeholder="Type your announcement detail here (e.g. TCS eligibility parameters updated...)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
            ></textarea>
          </div>
          <button
            type="submit"
            className="px-5 py-2 bg-indigo-650 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center space-x-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Post to Student Portals</span>
          </button>
        </form>
      </div>
    </div>
  );
};

// Officer Calendar Panel
export const OfficerCalendar = () => {
  const events = [
    { id: 1, title: 'Amazon SDE-1 Interview', date: '2026-07-10', time: '04:00 PM', location: 'MS Teams Link', type: 'Interview', round: 'System Design Round' },
    { id: 2, title: 'TCS Digital Placement Drive', date: '2026-07-22', time: '10:00 AM', location: 'Campus Block A', type: 'Drive', round: 'Technical Round 2' },
    { id: 3, title: 'Infosys Specialist Drive', date: '2026-07-27', time: '02:00 PM', location: 'Seminar Hall', type: 'Drive', round: 'HR Interview' },
    { id: 4, title: 'Wipro Turbo Coding Evaluation', date: '2026-07-25', time: '11:00 AM', location: 'Online Platform', type: 'Test', round: 'Coding Evaluation' },
  ];

  // Calendar State: start at today's real date (July 2026)
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [selectedDayEvents, setSelectedDayEvents] = useState([]);
  const [selectedDateStr, setSelectedDateStr] = useState('');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Calculations for dates grid
  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const daysArray = Array.from({ length: totalDays }, (_, i) => i + 1);
  const leadingBlanks = Array.from({ length: firstDayIndex }, (_, i) => null);

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDayEvents([]);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDayEvents([]);
  };

  const handleDayClick = (day) => {
    if (!day) return;
    const formattedMonth = String(month + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    const dateStr = `${year}-${formattedMonth}-${formattedDay}`;
    
    const dayEvents = events.filter(e => e.date === dateStr);
    setSelectedDayEvents(dayEvents);
    setSelectedDateStr(`${day} ${monthNames[month]} ${year}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Recruitment Calendar</h2>
          <p className="text-xs text-slate-500 mt-1">Calendar schedule showing recruiter visits, mock evaluations, and coding test slots.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Calendar Grid card */}
        <div className="lg:col-span-8 p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs space-y-4">
          
          {/* Header controllers */}
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800/80">
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
              {monthNames[month]} {year}
            </h3>
            <div className="flex space-x-2">
              <button 
                onClick={prevMonth} 
                className="p-1 px-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-850 rounded-lg border border-slate-200/10 text-slate-500 text-xs font-bold cursor-pointer"
              >
                &larr; Prev
              </button>
              <button 
                onClick={nextMonth} 
                className="p-1 px-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-850 rounded-lg border border-slate-200/10 text-slate-500 text-xs font-bold cursor-pointer"
              >
                Next &rarr;
              </button>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-7 gap-1.5 text-center">
            {/* Week labels */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(label => (
              <span key={label} className="text-[10px] uppercase font-bold text-slate-400 py-1">{label}</span>
            ))}

            {/* Leading offset blanks */}
            {leadingBlanks.map((_, idx) => (
              <div key={`blank-${idx}`} className="aspect-square bg-slate-50/20 dark:bg-slate-900/10 rounded-xl"></div>
            ))}

            {/* Month Day Days cells */}
            {daysArray.map(day => {
              const formattedMonth = String(month + 1).padStart(2, '0');
              const formattedDay = String(day).padStart(2, '0');
              const dateStr = `${year}-${formattedMonth}-${formattedDay}`;
              const dayEvents = events.filter(e => e.date === dateStr);
              const hasEvents = dayEvents.length > 0;

              const today = new Date();
              const isToday = today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;

              let typeColor = '';
              if (hasEvents) {
                const types = dayEvents.map(e => e.type);
                if (types.includes('Drive')) {
                  typeColor = 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/25 dark:text-emerald-450';
                } else if (types.includes('Interview')) {
                  typeColor = 'border-indigo-500/35 bg-brand-500/10 text-indigo-700 dark:bg-brand-500/25 dark:text-indigo-400';
                } else {
                  typeColor = 'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:bg-amber-500/25 dark:text-amber-450';
                }
              }

              return (
                <button
                  key={`day-${day}`}
                  onClick={() => handleDayClick(day)}
                  className={`aspect-square p-1.5 flex flex-col justify-between rounded-2xl border text-xs font-black transition-all hover:border-indigo-500 cursor-pointer ${
                    isToday 
                      ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900 border-indigo-500' 
                      : ''
                  } ${
                    hasEvents 
                      ? typeColor 
                      : 'bg-slate-50/50 dark:bg-slate-950/40 border-slate-200/10 text-slate-800 dark:text-slate-300'
                  }`}
                >
                  <span className="self-start">{day}</span>
                  {hasEvents && (
                    <div className="flex space-x-0.5 self-end mb-0.5">
                      {dayEvents.map(ev => (
                        <span 
                          key={ev.id} 
                          className={`w-1.5 h-1.5 rounded-full ${
                            ev.type === 'Drive' ? 'bg-emerald-500' :
                            ev.type === 'Interview' ? 'bg-indigo-500' : 'bg-amber-500'
                          }`}
                        ></span>
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

        </div>

        {/* Selected Date Details Panel */}
        <div className="lg:col-span-4 p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs space-y-4 flex flex-col justify-between min-h-[300px]">
          <div>
            <h3 className="text-xs font-bold text-slate-450 uppercase tracking-wider">Scheduled Events</h3>
            {selectedDateStr ? (
              <p className="text-xs font-bold text-slate-850 dark:text-white mt-1">{selectedDateStr}</p>
            ) : (
              <p className="text-xs text-slate-400 mt-1">Select a calendar day cell to audit scheduled recruiters.</p>
            )}

            <div className="mt-4 space-y-3">
              {selectedDayEvents.length === 0 ? (
                <div className="p-8 text-center text-slate-400 border border-dashed border-slate-200/10 rounded-2xl bg-slate-50/30 dark:bg-slate-950/10">
                  <p className="text-[11px] font-semibold">No interviews or drives listed for this date.</p>
                </div>
              ) : (
                selectedDayEvents.map(ev => {
                  const colorTheme = 
                    ev.type === 'Drive' ? 'bg-emerald-50/20 border-emerald-100/10 text-emerald-600 dark:bg-emerald-950/30' :
                    ev.type === 'Interview' ? 'bg-indigo-50/20 border-blue-100/10 text-indigo-600 dark:bg-blue-950/30' :
                    'bg-amber-50/20 border-amber-100/10 text-amber-600 dark:bg-amber-950/30';
                  
                  const badgeColor = 
                    ev.type === 'Drive' ? 'bg-emerald-500/10 text-emerald-600' :
                    ev.type === 'Interview' ? 'bg-indigo-500/10 text-indigo-650' :
                    'bg-amber-500/10 text-amber-600';

                  return (
                    <div key={ev.id} className={`p-4 rounded-2xl border space-y-2 ${colorTheme}`}>
                      <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase ${badgeColor}`}>
                        {ev.type}
                      </span>
                      <h4 className="text-xs font-black text-slate-900 dark:text-white leading-tight">{ev.title}</h4>
                      <div className="text-[10px] text-slate-500 space-y-0.5 pt-1 border-t border-slate-100 dark:border-slate-850/60 leading-normal">
                        <p>Stage: <span className="font-bold text-slate-700 dark:text-slate-350">{ev.round}</span></p>
                        <p>Time: <span className="font-bold text-slate-700 dark:text-slate-300">{ev.time}</span></p>
                        <p>Venue: <span className="font-bold text-slate-700 dark:text-slate-300">{ev.location}</span></p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

// Officer Tasks Board
export const OfficerTasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Verify Yashaswini Bandi CS resume', done: true },
    { id: 2, title: 'Review TCS drive proposals', done: false },
    { id: 3, title: 'Schedule Infosys live interview links', done: false },
    { id: 4, title: 'Send shortlists alerts to students', done: true },
  ]);
  const [newTitle, setNewTitle] = useState('');

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
    toast.success('Task status updated!');
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      toast.error('Task title cannot be empty.');
      return;
    }
    const newTask = {
      id: Date.now(),
      title: newTitle.trim(),
      done: false
    };
    setTasks([...tasks, newTask]);
    setNewTitle('');
    toast.success('Task added successfully!');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    toast.success('Task deleted successfully');
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Officer Task Lists</h2>
        <p className="text-xs text-slate-500 mt-1">Checklists and coordination steps to verify for active campus recruitment drives.</p>
      </div>

      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs space-y-6">
        <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wider">Placement Officer Coordination Tasks</h3>
        
        {/* Add Task Form */}
        <form onSubmit={addTask} className="flex space-x-2">
          <input 
            type="text" 
            placeholder="Add a new coordination task..." 
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 font-semibold"
          />
          <button 
            type="submit"
            className="px-4 py-2 bg-indigo-650 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center space-x-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </form>

        <div className="space-y-2.5 pt-2">
          {tasks.map(t => (
            <div key={t.id} className="flex justify-between items-center p-3 rounded-2xl bg-slate-50/50 dark:bg-slate-950/60 border border-slate-200/10">
              <label className="flex items-center space-x-3 cursor-pointer flex-1">
                <input 
                  type="checkbox" 
                  checked={t.done} 
                  onChange={() => toggleTask(t.id)}
                  className="w-4.5 h-4.5 text-brand-600 rounded border-slate-350 focus:ring-brand-500"
                />
                <span className={`text-xs font-semibold ${t.done ? 'line-through text-slate-400' : 'text-slate-750 dark:text-slate-200'}`}>
                  {t.title}
                </span>
              </label>
              <button 
                onClick={() => deleteTask(t.id)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-red-500 transition-all cursor-pointer shrink-0"
              >
                <Trash className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Officer Settings Board
export const OfficerSettings = () => {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Placement Officer Settings</h2>
        <p className="text-xs text-slate-500 mt-1">Configure coordination variables and notification parameters.</p>
      </div>

      <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-805 rounded-3xl shadow-xs space-y-5">
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white">Placement Rules Configuration</h3>
          <p className="text-[11px] text-slate-405">Configure parameters for eligibility validation.</p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Minimum Allowed CGPA (Default)</span>
              <input type="number" defaultValue="6.0" className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Max Allowed Active Backlogs</span>
              <input type="number" defaultValue="0" className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950" />
            </div>
          </div>
        </div>

        <button 
          onClick={() => toast.success('Rule sets configuration updated!')}
          className="px-5 py-2.5 bg-indigo-650 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all"
        >
          Save Configuration
        </button>
      </div>
    </div>
  );
};
