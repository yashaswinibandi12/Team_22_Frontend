import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, Briefcase, FileText, Calendar, GraduationCap, Building2, User, FileClock, 
  Bell, Settings, Shield, BarChart3, HelpCircle, CheckSquare, Sparkles, ChevronRight, Award
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { user, logout, activeAdminView, setActiveAdminView } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const isStudent = user.role === 'STUDENT';
  const isCompany = user.role === 'COMPANY';
  const isAdmin = user.role === 'ADMIN';

  // Links definitions matching mockups
  let links = [];
  if (isStudent) {
    links = [
      { path: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/student/drives', label: 'Jobs', icon: Briefcase },
      { path: '/student/applications', label: 'Applications', icon: FileText },
      { path: '/student/interviews', label: 'Interviews', icon: Calendar },
      { path: '/student/assessments', label: 'Assessments', icon: FileClock },
      { path: '/student/saved', label: 'Saved Jobs', icon: Award },
      { path: '/student/companies', label: 'Companies', icon: Building2 },
      { path: '/student/profile', label: 'Profile', icon: User },
      { path: '/student/profile#resume', label: 'Resume', icon: FileText },
      { path: '/student/notifications', label: 'Notifications', icon: Bell, badge: 3 },
      { path: '/student/settings', label: 'Settings', icon: Settings },
    ];
  } else if (isCompany) {
    links = [
      { path: '/company/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/company/profile', label: 'Company Profile', icon: Building2 },
      { path: '/company/drives/new', label: 'Create Placement Drive', icon: Plus },
    ];
  } else if (isAdmin) {
    if (activeAdminView === 'ADMIN') {
      links = [
        { path: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
        { path: '/admin/users', label: 'Manage Users', icon: Shield },
      ];
    } else {
      // Placement Cell view
      links = [
        { path: '/officer/dashboard', label: 'Overview', icon: LayoutDashboard },
        { path: '/officer/students', label: 'Students', icon: GraduationCap },
        { path: '/officer/drives/pending', label: 'Placement Drives', icon: Briefcase },
        { path: '/admin/users', label: 'Companies', icon: Building2 },
        { path: '/officer/students#applications', label: 'Applications', icon: FileText },
        { path: '/officer/interviews', label: 'Interviews', icon: Calendar },
        { path: '/officer/reports', label: 'Reports & Analytics', icon: BarChart3 },
        { path: '/officer/pipeline', label: 'Company Pipeline', icon: Briefcase, newBadge: true },
        { path: '/officer/notifications', label: 'Notifications', icon: Bell, badge: 12 },
        { path: '/officer/calendar', label: 'Calendar', icon: Calendar },
        { path: '/officer/tasks', label: 'Tasks', icon: CheckSquare },
        { path: '/officer/settings', label: 'Settings', icon: Settings },
      ];
    }
  }

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // Student light-sidebar or Admin dark-sidebar classes
  const sidebarBgClass = isStudent 
    ? 'bg-white text-slate-805 border-r border-slate-200/60 dark:bg-slate-900 dark:text-slate-100 dark:border-slate-800' 
    : 'bg-slate-900 text-slate-300 border-r border-slate-950 dark:bg-slate-950 dark:border-slate-800';

  const logoColorClass = isStudent ? 'text-brand-600 dark:text-brand-400' : 'text-indigo-400';
  const headingTextClass = isStudent ? 'text-slate-900 dark:text-white' : 'text-white';
  const subtitleTextClass = isStudent ? 'text-slate-400' : 'text-slate-500';

  const linkActiveBgClass = isStudent
    ? 'bg-brand-50 text-brand-700 dark:bg-slate-800 dark:text-brand-400 border-r-4 border-brand-600'
    : 'bg-indigo-600/10 text-indigo-400 border-l-4 border-indigo-500';

  const linkHoverClass = isStudent
    ? 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900'
    : 'text-slate-400 hover:bg-slate-800/40 hover:text-white';

  return (
    <aside className={`fixed inset-y-0 left-0 z-45 flex flex-col w-64 ${sidebarBgClass} transition-transform duration-300 transform lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} shadow-lg`}>
      
      {/* Brand Header */}
      <div className={`flex items-center justify-between h-16 px-6 border-b ${isStudent ? 'border-slate-100 dark:border-slate-800' : 'border-slate-800/70'}`}>
        <div className="flex items-center space-x-2.5">
          <svg className={`w-8 h-8 ${logoColorClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          <div>
            <h1 className={`font-extrabold text-base leading-none ${headingTextClass}`}>CampusConnect</h1>
            <p className={`text-[9px] font-bold uppercase tracking-wider mt-1 ${subtitleTextClass}`}>
              {isStudent ? 'Student Workspace' : 'Placement Cell'}
            </p>
          </div>
        </div>
      </div>

      {/* Nav Menu */}
      <div className="flex-1 px-4 py-5 overflow-y-auto space-y-6">
        
        {/* Toggle Mode Switcher inside Admin Sidebar */}
        {isAdmin && (
          <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/30 text-xs mb-2">
            <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1.5">View Workspace</span>
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-950 rounded-lg">
              <button
                onClick={() => { setActiveAdminView('ADMIN'); navigate('/admin/dashboard'); }}
                className={`py-1 rounded font-bold text-[10px] uppercase transition-all ${activeAdminView === 'ADMIN' ? 'bg-indigo-650 text-white shadow-md' : 'text-slate-500 hover:text-slate-300'}`}
              >
                Admin
              </button>
              <button
                onClick={() => { setActiveAdminView('OFFICER'); navigate('/officer/dashboard'); }}
                className={`py-1 rounded font-bold text-[10px] uppercase transition-all ${activeAdminView === 'OFFICER' ? 'bg-indigo-650 text-white shadow-md' : 'text-slate-500 hover:text-slate-300'}`}
              >
                Officer
              </button>
            </div>
          </div>
        )}

        <nav className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            
            // Check if active
            const isAnchor = link.path.startsWith('#');

            return isAnchor ? (
              <button
                key={link.label}
                onClick={() => toast.success(`${link.label} section will open soon.`)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl font-semibold text-xs tracking-tight transition-all duration-200 ${linkHoverClass}`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className="w-4.5 h-4.5 text-slate-400" />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className="px-1.5 py-0.5 rounded-full bg-red-500 text-white font-extrabold text-[9px]">
                    {link.badge}
                  </span>
                )}
                {link.newBadge && (
                  <span className="px-1.5 py-0.5 rounded-md bg-blue-500 text-white font-extrabold text-[8px] uppercase tracking-wider">
                    New
                  </span>
                )}
              </button>
            ) : (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => {
                  if (window.innerWidth < 1024) toggleSidebar();
                }}
                className={({ isActive }) => `flex items-center justify-between px-4 py-2.5 rounded-xl font-semibold text-xs tracking-tight transition-all duration-200 ${isActive ? linkActiveBgClass : linkHoverClass}`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className="w-4.5 h-4.5" />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className="px-1.5 py-0.5 rounded-full bg-red-500 text-white font-extrabold text-[9px]">
                    {link.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Sidebar bottom section */}
      <div className={`p-4 border-t ${isStudent ? 'border-slate-100 dark:border-slate-800' : 'border-slate-800/80'}`}>
        {isStudent ? (
          /* Student Profile Completion Circle */
          <div className="p-4 rounded-2xl bg-brand-50/50 dark:bg-slate-900 border border-brand-100/30 text-center space-y-3.5">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Profile Completion</h4>
            
            <div className="flex items-center justify-center space-x-3">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="24" cy="24" r="20" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="4.5" fill="transparent" />
                  <circle cx="24" cy="24" r="20" className="stroke-brand-500" strokeWidth="4.5" fill="transparent" strokeDasharray="125.6" strokeDashoffset="18.8" strokeLinecap="round" />
                </svg>
                <span className="absolute text-[10px] font-extrabold text-slate-900 dark:text-white">85%</span>
              </div>
              <div className="text-left">
                <p className="text-[10px] font-extrabold text-slate-800 dark:text-white">Keep going!</p>
                <button 
                  onClick={() => navigate('/student/profile')} 
                  className="text-[9px] text-brand-650 hover:underline font-bold mt-0.5"
                >
                  Verify Details
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Placement Cell Bottom info Card */
          <div className="p-3.5 rounded-2xl bg-slate-800/50 border border-slate-800/80 space-y-2">
            <div className="flex items-center space-x-1.5 text-indigo-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[9px] font-bold uppercase tracking-wider">Upcoming Drive</span>
            </div>
            <h4 className="text-xs font-bold text-white leading-tight">TCS Digital</h4>
            <p className="text-[9px] text-slate-500 font-semibold">Date: 22 July 2026 | CSE/ECE</p>
            <button 
              onClick={() => navigate('/officer/drives/pending')}
              className="w-full py-1.5 mt-2 bg-indigo-650 hover:bg-indigo-700 text-white font-bold text-[9px] rounded-lg transition-all cursor-pointer"
            >
              View Drive Details
            </button>
          </div>
        )}

        {/* User Info footer */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs uppercase ${isStudent ? 'bg-brand-100 text-brand-600' : 'bg-slate-800 text-white'}`}>
              {user.name?.charAt(0) || 'U'}
            </div>
            <div className="min-w-0">
              <p className={`text-[11px] font-extrabold truncate leading-tight ${isStudent ? 'text-slate-800 dark:text-white' : 'text-white'}`}>{user.name}</p>
              <p className="text-[9px] text-slate-500 uppercase tracking-wide">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className={`p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 text-red-500 transition-all`}
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
      
    </aside>
  );
};

// Simple inline SVG logout icon for fallback
const LogOut = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
  </svg>
);

export default Sidebar;
