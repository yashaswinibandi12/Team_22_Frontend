import React, { useEffect, useState } from 'react';
import studentService from '../../services/studentService';
import placementDriveService from '../../services/placementDriveService';
import applicationService from '../../services/applicationService';
import { Search, GraduationCap, Award, Phone, Mail, FileText, CheckCircle2, AlertCircle, Plus, X } from 'lucide-react';
import toast from 'react-hot-toast';

const OfficerStudents = () => {
  const [students, setStudents] = useState([]);
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('ALL');

  // Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedDriveId, setSelectedDriveId] = useState('');

  const fetchData = async () => {
    try {
      const studRes = await studentService.getAllStudents();
      setStudents(studRes.data || []);

      const driveRes = await placementDriveService.getAllDrives();
      setDrives(driveRes.data || []);
    } catch (err) {
      console.error('Error fetching data for officer students view:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRegisterClick = (student) => {
    setSelectedStudent(student);
    if (drives.length > 0) {
      setSelectedDriveId(drives[0].id);
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedStudent(null);
    setSelectedDriveId('');
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!selectedDriveId) {
      toast.error('No drive selected');
      return;
    }
    
    const drive = drives.find(d => Number(d.id) === Number(selectedDriveId));
    if (!drive) {
      toast.error('Invalid drive selected');
      return;
    }

    const res = applicationService.addManualApplication(selectedStudent, drive);
    if (res.success) {
      toast.success(res.message);
      handleCloseModal();
    } else {
      toast.error(res.message);
    }
  };

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-brand-500/20 border-t-brand-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Filter students
  const filteredStudents = students.filter((s) => {
    const matchesSearch = s.name?.toLowerCase().includes(search.toLowerCase()) || 
                          s.rollNumber?.toLowerCase().includes(search.toLowerCase());
    const matchesBranch = branchFilter === 'ALL' || s.branch === branchFilter;
    return matchesSearch && matchesBranch;
  });

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Student Registers</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Review student profiles, check CGPA distributions, and audit academic qualifications.</p>
        </div>
      </div>

      {/* Filters and search */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
        
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Search by name or roll number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-905 dark:text-white focus:outline-none focus:border-brand-500"
          />
        </div>

        {/* Branch Filter */}
        <div className="flex space-x-1 bg-slate-200/50 dark:bg-slate-900 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
          {['ALL', 'Computer Science', 'Information Technology', 'Electronics & Communication'].map((branch) => (
            <button
              key={branch}
              onClick={() => setBranchFilter(branch)}
              className={`whitespace-nowrap px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                branchFilter === branch 
                  ? 'bg-white dark:bg-slate-800 text-brand-655 dark:text-brand-400 shadow-xs' 
                  : 'text-slate-505 hover:text-slate-705 dark:hover:text-slate-350'
              }`}
            >
              {branch === 'ALL' ? 'All Branches' : branch === 'Computer Science' ? 'CSE' : branch === 'Information Technology' ? 'IT' : 'ECE'}
            </button>
          ))}
        </div>

      </div>

      {/* Grid */}
      {filteredStudents.length === 0 ? (
        <div className="p-12 text-center rounded-3xl border border-dashed border-slate-250 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 text-slate-405 space-y-2">
          <GraduationCap className="w-10 h-10 mx-auto opacity-40 text-slate-450" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">No Profiles Found</h3>
          <p className="text-xs max-w-xs mx-auto">There are no student profiles matching your current filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map((s) => {
            const isEligible = (s.cgpa || 0) >= 6.0;
            return (
              <div 
                key={s.id} 
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-brand-500/10 text-brand-600 flex items-center justify-center font-bold text-base uppercase">
                      {s.name?.charAt(0) || 'S'}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-905 dark:text-white">{s.name}</h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">{s.branch} | {s.rollNumber}</p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-105 dark:border-slate-800/60 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Cumulative GPA</span>
                      <span className="font-bold text-slate-905 dark:text-white">{s.cgpa?.toFixed(2) || 'N/A'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Phone Contact</span>
                      <span className="text-slate-700 dark:text-slate-350">{s.phone || 'N/A'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Email Address</span>
                      <span className="text-slate-750 dark:text-slate-300 truncate max-w-[60%]">{s.email}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-105 dark:border-slate-850 flex flex-col space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Placement Status</span>
                    {isEligible ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                        <span>Eligible</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold flex items-center space-x-1">
                        <AlertCircle className="w-3.5 h-3.5 mr-1" />
                        <span>CGPA &lt; 6.0</span>
                      </span>
                    )}
                  </div>
                  
                  <button
                    onClick={() => handleRegisterClick(s)}
                    className="w-full py-2 bg-indigo-605 hover:bg-indigo-700 text-white text-[11px] font-bold rounded-xl transition-all shadow-xs text-center cursor-pointer"
                  >
                    Register for Placement Drive
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Manual Application Registration Modal */}
      {modalOpen && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 relative shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Register Student for Drive</h3>
              <button onClick={handleCloseModal} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 rounded-2xl bg-indigo-50/20 border border-indigo-100/10 text-xs space-y-1.5">
              <p>Student Candidate: <span className="font-bold text-slate-900 dark:text-white">{selectedStudent.name}</span></p>
              <p>Academic Roll Number: <span className="font-bold text-slate-805 dark:text-white">{selectedStudent.rollNumber}</span></p>
              <p>Branch & GPA: <span className="font-bold text-slate-805 dark:text-white">{selectedStudent.branch} | {selectedStudent.cgpa?.toFixed(2)}</span></p>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Select Active Placement Drive</span>
                {drives.length === 0 ? (
                  <p className="text-xs text-slate-400">No active placement drives found.</p>
                ) : (
                  <select 
                    value={selectedDriveId} 
                    onChange={(e) => setSelectedDriveId(e.target.value)} 
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  >
                    {drives.map(drive => (
                      <option key={drive.id} value={drive.id}>
                        {drive.title} ({drive.company?.companyName || 'Recruiter'})
                      </option>
                    ))}
                  </select>
                )}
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
                  disabled={drives.length === 0}
                  className="flex-1 py-2 bg-indigo-650 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-all shadow-xs"
                >
                  Confirm Registration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default OfficerStudents;
