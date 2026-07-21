import React, { useEffect, useState } from 'react';
import placementDriveService from '../../services/placementDriveService';
import applicationService from '../../services/applicationService';
import companyService from '../../services/companyService';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, Users, FileText, Check, X, User, GraduationCap, Award, ExternalLink, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const CompanyDashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [drives, setDrives] = useState([]);
  const [selectedDrive, setSelectedDrive] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [appsLoading, setAppsLoading] = useState(false);

  const fetchCompanyData = async () => {
    try {
      const profileRes = await companyService.getMyProfile();
      setProfile(profileRes.data);

      const drivesRes = await placementDriveService.getAllDrives();
      // Filter drives belonging to this company
      const companyDrives = (drivesRes.data || []).filter(
        d => d.company?.id === profileRes.data?.id
      );
      setDrives(companyDrives);
      
      if (companyDrives.length > 0 && !selectedDrive) {
        setSelectedDrive(companyDrives[0]);
      }
    } catch (err) {
      console.error('Error fetching company details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanyData();
  }, []);

  const fetchApplicationsForDrive = async (driveId) => {
    setAppsLoading(true);
    try {
      const res = await applicationService.getApplicationsByDrive(driveId);
      setApplications(res.data || []);
    } catch (err) {
      console.error('Error fetching applications:', err);
    } finally {
      setAppsLoading(false);
    }
  };

  useEffect(() => {
    if (selectedDrive) {
      fetchApplicationsForDrive(selectedDrive.id);
    }
  }, [selectedDrive]);

  const handleStatusUpdate = async (appId, newStatus) => {
    try {
      const res = await applicationService.updateApplicationStatus(appId, newStatus);
      if (res.success) {
        toast.success(`Candidate ${newStatus.toLowerCase()} successfully`);
        // Update local state
        setApplications(applications.map(app => app.id === appId ? { ...app, status: newStatus } : app));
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

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Recruiter Dashboard</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Manage drives and candidate shortlists for {profile?.companyName || 'your company'}.</p>
        </div>
        <button 
          onClick={fetchCompanyData}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-505 transition-all cursor-pointer"
        >
          <RefreshCw className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* Grid: Stats and Drives list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Drives list */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Your Recruiting Programs</h3>
          
          <div className="space-y-3">
            {drives.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-400 font-semibold">No drives created yet. Create one!</div>
            ) : (
              drives.map((drive) => (
                <button
                  key={drive.id}
                  onClick={() => setSelectedDrive(drive)}
                  className={`w-full p-4 text-left rounded-2xl border transition-all ${
                    selectedDrive?.id === drive.id 
                      ? 'bg-brand-500/10 border-brand-500/20 text-brand-700 dark:text-brand-400' 
                      : 'bg-slate-50 dark:bg-slate-900 border-slate-200/10 hover:bg-slate-100 dark:hover:bg-slate-850'
                  }`}
                >
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{drive.title}</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Deadline: {drive.applicationDeadline} | Status: {drive.status}</p>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right: Applicants review */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-905 dark:text-white uppercase tracking-wider">
            Applicants for: <span className="text-brand-600 dark:text-brand-400">{selectedDrive?.title || 'No drive selected'}</span>
          </h3>

          {appsLoading ? (
            <div className="py-12 flex justify-center">
              <div className="w-8 h-8 border-3 border-brand-500/20 border-t-brand-550 rounded-full animate-spin"></div>
            </div>
          ) : !selectedDrive ? (
            <div className="text-center py-12 text-xs text-slate-450">Please select or publish a recruitment drive.</div>
          ) : applications.length === 0 ? (
            <div className="text-center py-12 text-xs text-slate-400 font-semibold">No students have applied to this drive yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase">
                    <th className="pb-3 pr-4">Student</th>
                    <th className="pb-3 pr-4">CGPA</th>
                    <th className="pb-3 pr-4">Resume</th>
                    <th className="pb-3 pr-4">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150/40 dark:divide-slate-800/60">
                  {applications.map((app) => (
                    <tr key={app.id} className="text-slate-700 dark:text-slate-350 hover:bg-slate-50/40 dark:hover:bg-slate-900/20">
                      <td className="py-4 pr-4">
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">{app.student?.user?.fullName || 'Student Candidate'}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{app.student?.branch} | {app.student?.rollNumber}</p>
                        </div>
                      </td>
                      <td className="py-4 pr-4 font-bold text-slate-900 dark:text-white">
                        {app.student?.cgpa?.toFixed(2) || 'N/A'}
                      </td>
                      <td className="py-4 pr-4">
                        <button
                          onClick={() => toast.success(`Mock download: resume_${app.student?.rollNumber}.pdf`)}
                          className="flex items-center space-x-1 text-brand-650 hover:text-brand-800 dark:text-brand-400 font-semibold hover:underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>PDF</span>
                        </button>
                      </td>
                      <td className="py-4 pr-4">
                        <span className={`px-2 py-0.5 rounded-lg text-[9px] font-extrabold uppercase ${
                          app.status === 'SELECTED' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                          app.status === 'SHORTLISTED' ? 'bg-indigo-550/10 text-indigo-650 dark:text-indigo-400' :
                          app.status === 'REJECTED' ? 'bg-red-500/10 text-red-650' : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                        }`}>
                          {app.status || 'APPLIED'}
                        </span>
                      </td>
                      <td className="py-4 text-right space-x-2">
                        {app.status === 'APPLIED' && (
                          <>
                            <button
                              onClick={() => handleStatusUpdate(app.id, 'REJECTED')}
                              className="p-1 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 transition-all inline-flex items-center"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleStatusUpdate(app.id, 'SHORTLISTED')}
                              className="p-1 rounded-lg bg-gradient-to-r from-brand-600 to-accent-600 text-white transition-all inline-flex items-center shadow-xs"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                        {app.status === 'SHORTLISTED' && (
                          <button
                            onClick={() => handleStatusUpdate(app.id, 'SELECTED')}
                            className="px-2.5 py-1 bg-emerald-500 text-white rounded-lg text-[10px] font-bold shadow-xs hover:bg-emerald-600 transition-all"
                          >
                            Select Candidate
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default CompanyDashboard;
