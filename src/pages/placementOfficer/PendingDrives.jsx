import React, { useEffect, useState } from 'react';
import placementOfficerService from '../../services/placementOfficerService';
import placementDriveService from '../../services/placementDriveService';
import { Briefcase, Calendar, Award, Check, X, AlertCircle, DollarSign, MapPin, Globe } from 'lucide-react';
import toast from 'react-hot-toast';

const PendingDrives = () => {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDrive, setSelectedDrive] = useState(null);

  const fetchPending = async () => {
    setLoading(true);
    try {
      const res = await placementOfficerService.getPendingDrives();
      setDrives(res.data || []);
    } catch (err) {
      console.error('Error fetching pending drives:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const handleApprove = async (id) => {
    try {
      const res = await placementDriveService.approveDrive(id);
      if (res.success) {
        toast.success('Drive approved successfully and published to students!');
        setDrives(drives.filter((d) => d.id !== id));
        setSelectedDrive(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async (id) => {
    const reason = window.prompt('Please enter a rejection reason (optional):');
    if (reason !== null) {
      try {
        const res = await placementDriveService.rejectDrive(id, reason);
        if (res.success) {
          toast.success('Drive proposal rejected');
          setDrives(drives.filter((d) => d.id !== id));
          setSelectedDrive(null);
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
      
      {/* Title */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Approve Recruiting Drives</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Review job drafts and academic requirements submitted by hiring companies before opening registration to students.</p>
      </div>

      {/* List */}
      {drives.length === 0 ? (
        <div className="p-12 text-center rounded-3xl border border-dashed border-slate-250 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 text-slate-405 space-y-2">
          <Check className="w-10 h-10 mx-auto text-emerald-500 bg-emerald-100 dark:bg-emerald-950/30 p-2 rounded-full" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">All Caught Up!</h3>
          <p className="text-xs max-w-xs mx-auto">There are no pending recruitment drive proposals awaiting review.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {drives.map((drive) => (
            <div 
              key={drive.id} 
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs flex flex-col justify-between hover:shadow-md transition-all"
            >
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="px-2 py-0.5 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold border border-amber-500/10 uppercase">
                    Pending Review
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2">{drive.title}</h3>
                  <p className="text-xs text-slate-400">Proposed by {drive.company?.companyName || 'Registered Recruiter'}</p>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {drive.description || 'Hiring software engineers. Candidates will deal with system architectures, database normalization, and frontend pipelines.'}
                </p>

                <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800/60 text-xs">
                  <div className="flex items-center text-slate-650 dark:text-slate-455">
                    <Calendar className="w-4 h-4 mr-2 text-slate-405" />
                    <span>Drive Date: {drive.driveDate || drive.applicationDeadline}</span>
                  </div>
                  <div className="flex items-center text-slate-650 dark:text-slate-455">
                    <Calendar className="w-4 h-4 mr-2 text-slate-405" />
                    <span>Apply By: {drive.applicationDeadline}</span>
                  </div>
                  <div className="flex items-center text-slate-650 dark:text-slate-455">
                    <Award className="w-4 h-4 mr-2 text-slate-405" />
                    <span>CGPA Requirement: ≥ {drive.minimumCgpa?.toFixed(1) || '6.0'}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-850">
                <button
                  onClick={() => handleReject(drive.id)}
                  className="py-2 rounded-xl border border-red-200/50 hover:bg-red-50 dark:border-red-950/20 dark:hover:bg-red-950/30 text-red-650 text-xs font-bold transition-all flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span>Reject</span>
                </button>
                
                <button
                  onClick={() => handleApprove(drive.id)}
                  className="py-2 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Approve</span>
                </button>

                <button
                  onClick={() => setSelectedDrive(drive)}
                  className="col-span-2 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white text-xs font-bold rounded-xl transition-all cursor-pointer text-center"
                >
                  View Drive Details
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* View Drive Details Modal */}
      {selectedDrive && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/40 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 relative shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-start">
              <div>
                <span className="px-2 py-0.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[9px] font-bold uppercase tracking-wider">
                  Recruiter Proposal Particulars
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white mt-1.5">{selectedDrive.title}</h3>
                <p className="text-xs text-slate-400">Proposed by {selectedDrive.company?.companyName || 'Registered Recruiter'}</p>
              </div>
              <button 
                onClick={() => setSelectedDrive(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Role Description</h4>
                <p className="text-xs text-slate-700 dark:text-slate-350 leading-relaxed mt-1">{selectedDrive.description || 'Hiring software engineers. Candidates will deal with system architectures, database normalization, and frontend pipelines.'}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                <div className="flex items-center space-x-2 text-xs">
                  <DollarSign className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div>
                    <span className="block text-slate-400 text-[8px] uppercase tracking-wider font-bold">Salary Package</span>
                    <span className="font-bold text-slate-900 dark:text-white">₹8.5 LPA (Target)</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <Award className="w-5 h-5 text-indigo-500 shrink-0" />
                  <div>
                    <span className="block text-slate-400 text-[8px] uppercase tracking-wider font-bold">Eligibility GPA</span>
                    <span className="font-bold text-slate-900 dark:text-white">≥ {selectedDrive.minimumCgpa?.toFixed(1) || '6.0'} Cumulative GPA</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <Calendar className="w-5 h-5 text-slate-400 shrink-0" />
                  <div>
                    <span className="block text-slate-400 text-[8px] uppercase tracking-wider font-bold">Registration Deadline</span>
                    <span className="font-bold text-slate-900 dark:text-white">{selectedDrive.applicationDeadline}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
                  <div>
                    <span className="block text-slate-400 text-[8px] uppercase tracking-wider font-bold">Work Location</span>
                    <span className="font-bold text-slate-900 dark:text-white">PAN India / Bangalore Office</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800/80">
              <button
                onClick={() => handleReject(selectedDrive.id)}
                className="flex-1 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-650 text-xs font-bold rounded-xl transition-all cursor-pointer text-center"
              >
                Reject Draft
              </button>
              <button
                onClick={() => handleApprove(selectedDrive.id)}
                className="flex-1 py-2 bg-indigo-650 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer text-center"
              >
                Approve & Publish Drive
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default PendingDrives;
