import React, { useEffect, useState } from 'react';
import applicationService from '../../services/applicationService';
import { Calendar, Trash2, ShieldAlert, Award, FileText, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const StudentApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      const res = await applicationService.getMyApplications();
      setApplications(res.data || []);
    } catch (err) {
      console.error('Error fetching student applications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleWithdraw = async (appId) => {
    if (window.confirm('Are you sure you want to withdraw this application? This action cannot be undone.')) {
      try {
        const res = await applicationService.withdrawApplication(appId);
        if (res.success) {
          toast.success('Application withdrawn successfully');
          setApplications(applications.filter((a) => a.id !== appId));
        } else {
          toast.error(res.message || 'Withdrawal failed');
        }
      } catch (err) {
        console.error(err);
      }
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
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">My Applications</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Review the progress of companies you have registered for and manage your requests.</p>
      </div>

      {/* Applications Table */}
      {applications.length === 0 ? (
        <div className="p-12 text-center rounded-3xl border border-dashed border-slate-250 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 text-slate-400 space-y-2">
          <FileText className="w-10 h-10 mx-auto opacity-40 text-slate-405" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">No Applications</h3>
          <p className="text-xs max-w-xs mx-auto">You have not submitted applications to any campus placement drive yet.</p>
        </div>
      ) : (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="pb-3 pr-4">Drive Title</th>
                <th className="pb-3 pr-4">Company</th>
                <th className="pb-3 pr-4">Applied Date</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150/40 dark:divide-slate-800/60 text-xs">
              {applications.map((app) => (
                <tr key={app.id} className="text-slate-700 dark:text-slate-350 hover:bg-slate-50/40 dark:hover:bg-slate-900/20 transition-all">
                  <td className="py-4 pr-4 font-bold text-slate-900 dark:text-white">{app.placementDrive?.title || 'Hiring Program'}</td>
                  <td className="py-4 pr-4">{app.placementDrive?.company?.companyName || 'Verified Recruiter'}</td>
                  <td className="py-4 pr-4 flex items-center space-x-1 text-slate-450 dark:text-slate-550">
                    <Calendar className="w-4 h-4 text-slate-405" />
                    <span>{app.appliedDate}</span>
                  </td>
                  <td className="py-4 pr-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      app.status === 'SELECTED' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                      app.status === 'SHORTLISTED' ? 'bg-indigo-500/10 text-indigo-650 dark:text-indigo-400' :
                      app.status === 'REJECTED' ? 'bg-red-500/10 text-red-650 dark:text-red-400' : 
                      'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                    }`}>
                      {app.status || 'APPLIED'}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <button
                      onClick={() => handleWithdraw(app.id)}
                      className="px-3 py-1.5 rounded-lg border border-red-200/50 hover:bg-red-50 dark:border-red-950/20 dark:hover:bg-red-950/30 text-red-600 transition-all flex items-center justify-center space-x-1 ml-auto font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Withdraw</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};

export default StudentApplications;
