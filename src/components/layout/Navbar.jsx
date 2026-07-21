import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Menu, Sun, Moon, Bell, Search, Check, Trash } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';

const Navbar = ({ toggleSidebar }) => {
  const { user, darkMode, toggleDarkMode } = useAuth();
  const location = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);

  const studentNotifications = [
    { id: 1, text: 'Resume Verification Successful by Placement Cell', time: '2 hours ago', read: false },
    { id: 2, text: 'TCS Digital Drive opened for CSE students', time: '1 day ago', read: false },
    { id: 3, text: 'Infosys Specialist Programmer shortlist announced', time: '3 days ago', read: true }
  ];

  const officerNotifications = [
    { id: 1, text: 'Rahul Sharma submitted application for TCS Digital', time: '1 hour ago', read: false },
    { id: 2, text: 'Priya Patel requested resume review/verification', time: '4 hours ago', read: false },
    { id: 3, text: 'New placement drive draft saved by Recruiter Amazon', time: '1 day ago', read: true }
  ];

  const [notifications, setNotifications] = useState(() => {
    if (!user) return [];
    return user.role === 'STUDENT' ? studentNotifications : officerNotifications;
  });

  if (!user) return null;

  const isStudent = user.role === 'STUDENT';
  const displayRoleText = isStudent ? 'CSE - 2025' : 'Placement Officer';

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const handleClearNotifications = () => {
    setNotifications([]);
    toast.success('Notifications cleared');
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50">
      
      {/* Left side Search / Breadcrumbs */}
      <div className="flex items-center space-x-4 flex-1">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg lg:hidden hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mockup Search Bar */}
        <div className="relative hidden md:block max-w-md w-full">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-405">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search for jobs, companies, drives..."
            className="w-full pl-9 pr-4 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-500/10 focus:border-brand-500 text-slate-700 dark:text-slate-300 transition-all font-semibold"
          />
        </div>
      </div>

      {/* Right side Controls */}
      <div className="flex items-center space-x-3 sm:space-x-4 shrink-0">
        
        {/* Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
        >
          {darkMode ? <Sun className="w-4.5 h-4.5 text-amber-500" /> : <Moon className="w-4.5 h-4.5 text-slate-600 dark:text-slate-400" />}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setNotifOpen(!notifOpen)}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-405 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors relative cursor-pointer"
          >
            <Bell className="w-4.5 h-4.5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 border border-white dark:border-slate-950 rounded-full flex items-center justify-center text-white text-[8px] font-black leading-none">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <>
              {/* Invisible Backdrop to close dropdown */}
              <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)}></div>
              
              {/* Dropdown Panel */}
              <div className="absolute right-0 mt-2.5 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-xl z-50 overflow-hidden py-2.5">
                <div className="px-4 py-2 flex justify-between items-center border-b border-slate-100 dark:border-slate-800/80">
                  <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Alert Notifications</h4>
                  <div className="flex space-x-2">
                    <button 
                      onClick={handleMarkAllRead} 
                      title="Mark all as read"
                      className="p-1 rounded-md text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-brand-600 transition-all cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={handleClearNotifications} 
                      title="Clear notifications"
                      className="p-1 rounded-md text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-red-500 transition-all cursor-pointer"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-8 text-center text-xs text-slate-405">
                      No notifications to display
                    </div>
                  ) : (
                    notifications.map(notif => (
                      <div 
                        key={notif.id} 
                        className={`px-4 py-3 flex flex-col space-y-1.5 transition-all hover:bg-slate-50/50 dark:hover:bg-slate-850/40 ${!notif.read ? 'bg-indigo-50/10 dark:bg-brand-500/5' : ''}`}
                      >
                        <p className={`text-xs ${!notif.read ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-500'}`}>
                          {notif.text}
                        </p>
                        <span className="text-[9px] text-slate-400 font-semibold">{notif.time}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Card Avatar */}
        <div className="flex items-center space-x-2.5 border-l border-slate-200 dark:border-slate-800 pl-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-black text-slate-800 dark:text-white leading-none">{user.name}</p>
            <p className="text-[9px] text-slate-450 dark:text-slate-500 font-bold mt-1.5 leading-none">{displayRoleText}</p>
          </div>
          <div className="w-8.5 h-8.5 rounded-full bg-brand-500/10 border border-brand-500/25 flex items-center justify-center font-bold text-brand-700 dark:text-brand-400 text-xs">
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
        </div>
      </div>

    </header>
  );
};

export default Navbar;
