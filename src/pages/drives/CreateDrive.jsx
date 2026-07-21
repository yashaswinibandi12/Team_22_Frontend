import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import placementDriveService from '../../services/placementDriveService';
import { Briefcase, Calendar, Award, DollarSign, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

const CreateDrive = () => {
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      jobTitle: '',
      description: '',
      packageOffered: '',
      minCgpaRequired: '',
      applicationDeadline: '',
      eligibleBranches: []
    }
  });

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const payload = {
        ...data,
        packageOffered: parseFloat(data.packageOffered),
        minCgpaRequired: parseFloat(data.minCgpaRequired),
        // Ensure eligibleBranches is a list
        eligibleBranches: Array.isArray(data.eligibleBranches) ? data.eligibleBranches : [data.eligibleBranches]
      };
      
      const res = await placementDriveService.createDrive(payload);
      if (res.success) {
        toast.success('Placement drive proposal submitted! Awaiting Placement Officer approval.');
        navigate('/company/dashboard');
      } else {
        toast.error(res.message || 'Failed to submit proposal');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight font-serif">Propose Placement Drive</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Publish job titles, select eligibility limits, and submit for Placement Officer approvals.</p>
        </div>
        <button
          onClick={() => navigate('/company/dashboard')}
          className="flex items-center space-x-1 text-xs font-bold text-slate-500 hover:text-slate-950 dark:text-slate-405 dark:hover:text-white"
        >
          <ArrowLeft className="w-4.5 h-4.5" />
          <span>Back</span>
        </button>
      </div>

      {/* Form Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* Job Title */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-350">Job Role / Title</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-405">
                <Briefcase className="w-4.5 h-4.5" />
              </span>
              <input
                type="text"
                placeholder="e.g. Associate Software Engineer"
                {...register('jobTitle', { required: 'Job role is required' })}
                className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>
            {errors.jobTitle && <p className="text-[10px] text-red-500 font-semibold">{errors.jobTitle.message}</p>}
          </div>

          {/* Grid: Package, CGPA, and Deadline */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Package */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-350">Package Offered (LPA)</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-405">
                  <DollarSign className="w-4.5 h-4.5" />
                </span>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 12.0"
                  {...register('packageOffered', { 
                    required: 'Package is required',
                    min: { value: 0.1, message: 'Must be positive' }
                  })}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
                />
              </div>
              {errors.packageOffered && <p className="text-[10px] text-red-500 font-semibold">{errors.packageOffered.message}</p>}
            </div>

            {/* CGPA */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-350">Minimum CGPA Required</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-405">
                  <Award className="w-4.5 h-4.5" />
                </span>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 7.0"
                  {...register('minCgpaRequired', {
                    required: 'Minimum CGPA is required',
                    min: { value: 0.0, message: 'Cannot be negative' },
                    max: { value: 10.0, message: 'Cannot exceed 10.0' }
                  })}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
                />
              </div>
              {errors.minCgpaRequired && <p className="text-[10px] text-red-500 font-semibold">{errors.minCgpaRequired.message}</p>}
            </div>

            {/* Deadline */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-350">Application Deadline</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-405">
                  <Calendar className="w-4.5 h-4.5" />
                </span>
                <input
                  type="date"
                  {...register('applicationDeadline', { required: 'Deadline is required' })}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
                />
              </div>
              {errors.applicationDeadline && <p className="text-[10px] text-red-500 font-semibold">{errors.applicationDeadline.message}</p>}
            </div>

          </div>

          {/* Eligible Branches */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Eligible Specializations</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {['Computer Science', 'Information Technology', 'Electronics & Communication', 'Electrical Engineering', 'Mechanical Engineering'].map(branch => (
                <label key={branch} className="flex items-center p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/10 hover:bg-slate-100 dark:hover:bg-slate-850 transition-all cursor-pointer">
                  <input
                    type="checkbox"
                    value={branch}
                    {...register('eligibleBranches', { required: 'At least one branch is required' })}
                    className="w-4.5 h-4.5 text-brand-650 rounded-md border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 focus:ring-brand-500"
                  />
                  <span className="ml-2 text-xs text-slate-700 dark:text-slate-300">{branch === 'Computer Science' ? 'CSE' : branch === 'Information Technology' ? 'IT' : branch === 'Electronics & Communication' ? 'ECE' : branch === 'Electrical Engineering' ? 'EE' : 'ME'}</span>
                </label>
              ))}
            </div>
            {errors.eligibleBranches && <p className="text-[10px] text-red-500 font-semibold">{errors.eligibleBranches.message}</p>}
          </div>

          {/* Job Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-350">Hiring Description</label>
            <textarea
              rows="5"
              placeholder="Outline responsibilities, core tool stacks, recruitment phases, and structural guidelines..."
              {...register('description', { required: 'Job description is required' })}
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 resize-none"
            ></textarea>
            {errors.description && <p className="text-[10px] text-red-500 font-semibold">{errors.description.message}</p>}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-70 cursor-pointer"
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Submitting Proposal...</span>
              </>
            ) : (
              <span>Propose recruitment Drive</span>
            )}
          </button>

        </form>
      </div>

    </div>
  );
};

export default CreateDrive;
