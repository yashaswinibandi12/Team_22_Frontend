import React, { useEffect, useState } from 'react';
import placementDriveService from '../../services/placementDriveService';
import studentService from '../../services/studentService';
import applicationService from '../../services/applicationService';
import { Calendar, Award, Briefcase, DollarSign, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import CompanyLogo from '../../components/CompanyLogo';

const StudentDrives = () => {
  const [drives, setDrives] = useState([]);
  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('OPEN'); // OPEN, CLOSED, COMPLETED

  const fetchData = async () => {
    setLoading(true);
    try {
      const drivesRes = await placementDriveService.getAllDrives();
      setDrives(drivesRes.data || []);

      const profileRes = await studentService.getProfile();
      setProfile(profileRes.data);

      const appsRes = await applicationService.getMyApplications();
      setApplications(appsRes.data || []);
    } catch (err) {
      console.error('Error fetching student drives details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApply = async (driveId) => {
    try {
      const res = await applicationService.applyToDrive(driveId);
      if (res.success) {
        toast.success(res.message || 'Application submitted successfully!');
        fetchData();
      } else {
        toast.error(res.message || 'Failed to submit application');
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-brand-500/20 border-t-brand-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Filter drives by tab
  const filteredDrives = drives.filter((drive) => {
    if (activeTab === 'OPEN') {
      return drive.status === 'OPEN';
    }
    if (activeTab === 'CLOSED') {
      return drive.status === 'CLOSED';
    }
    return drive.status === 'COMPLETED';
  });

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Placement Drives</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Explore and register for active recruiting programs available to your profile.</p>
        </div>
        <button 
          onClick={fetchData}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 transition-all cursor-pointer"
        >
          <RefreshCw className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-200/50 dark:bg-slate-900 p-1 rounded-xl max-w-sm">
        {['OPEN', 'CLOSED', 'COMPLETED'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === tab 
                ? 'bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-xs' 
                : 'text-slate-505 hover:text-slate-700 dark:hover:text-slate-350'
            }`}
          >
            {tab.charAt(0) + tab.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {/* Drives Grid */}
      {filteredDrives.length === 0 ? (
        <div className="p-12 text-center rounded-3xl border border-dashed border-slate-250 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 text-slate-400 space-y-2">
          <Briefcase className="w-10 h-10 mx-auto opacity-40 text-slate-405" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">No Drives Listed</h3>
          <p className="text-xs max-w-xs mx-auto">There are no drives found under the {activeTab.toLowerCase()} status at this moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDrives.map((drive) => {
            const isApplied = applications.some((app) => app.placementDrive?.id === drive.id);
            const studentCgpa = profile?.cgpa || 0;
            const isEligible = studentCgpa >= (drive.minimumCgpa || 0);
            
            const companyName = drive.company?.companyName || 'Verified Partner';
            const packageCTC = drive.title.includes('Digital') || drive.title.includes('SDE') ? '12.0 LPA' : '6.5 LPA';

            return (
              <div 
                key={drive.id} 
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs flex flex-col justify-between hover:shadow-md transition-all relative overflow-hidden group"
              >
                {/* Package Tag */}
                <div className="absolute top-0 right-0 p-3 bg-brand-500/10 dark:bg-brand-500/20 text-brand-700 dark:text-brand-400 text-xs font-black rounded-bl-2xl flex items-center">
                  <DollarSign className="w-3.5 h-3.5 mr-0.5" />
                  <span>{packageCTC}</span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CompanyLogo name={companyName} className="w-10 h-10 shrink-0 animate-fade-in" />
                    <div className="min-w-0">
                      <h3 className="text-sm font-black text-slate-900 dark:text-white truncate pr-16 leading-tight">{drive.title}</h3>
                      <p className="text-xs text-slate-400 font-semibold mt-0.5">{companyName}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-450 line-clamp-3 leading-relaxed">
                    {drive.description || 'Join our engineering cohort. Looking for core software skills and algorithmic design competence.'}
                  </p>

                  <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800/60 text-xs font-semibold">
                    <div className="flex items-center text-slate-600 dark:text-slate-400">
                      <Calendar className="w-4 h-4 mr-2 text-slate-400" />
                      <span>Drive Date: {drive.driveDate || drive.applicationDeadline}</span>
                    </div>
                    <div className="flex items-center text-slate-600 dark:text-slate-400">
                      <Calendar className="w-4 h-4 mr-2 text-slate-405" />
                      <span>Apply By: {drive.applicationDeadline}</span>
                    </div>
                    <div className="flex items-center text-slate-600 dark:text-slate-400">
                      <Award className="w-4 h-4 mr-2 text-slate-405" />
                      <span>CGPA Reqd: ≥ {drive.minimumCgpa?.toFixed(1) || '6.0'}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850">
                  {isApplied ? (
                    <button 
                      disabled 
                      className="w-full py-2.5 bg-slate-100 dark:bg-slate-800/60 text-slate-450 dark:text-slate-500 text-xs font-black rounded-xl border border-slate-200/50 dark:border-slate-800/50 flex items-center justify-center space-x-1"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>Already Registered</span>
                    </button>
                  ) : activeTab !== 'OPEN' ? (
                    <button 
                      disabled 
                      className="w-full py-2.5 bg-slate-100 dark:bg-slate-800/30 text-slate-400 text-xs font-bold rounded-xl border border-slate-200/30 flex items-center justify-center"
                    >
                      Drive Closed
                    </button>
                  ) : isEligible ? (
                    <button
                      onClick={() => handleApply(drive.id)}
                      className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-black rounded-xl transition-all shadow-xs cursor-pointer text-center"
                    >
                      Apply Now
                    </button>
                  ) : (
                    <button 
                      disabled 
                      className="w-full py-2.5 bg-red-500/5 text-red-500/50 text-xs font-black rounded-xl border border-red-500/10 flex items-center justify-center space-x-1"
                    >
                      <AlertCircle className="w-4 h-4 text-red-400" />
                      <span>Ineligible (CGPA criteria)</span>
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default StudentDrives;
