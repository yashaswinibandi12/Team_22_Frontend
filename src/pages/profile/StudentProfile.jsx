import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import studentService from '../../services/studentService';
import { User, Phone, GraduationCap, Award, Hash, UploadCloud, CheckCircle, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const StudentProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [resumeName, setResumeName] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await studentService.getProfile();
        if (res.success && res.data) {
          setProfile(res.data);
          // Set form values
          setValue('name', res.data.name);
          setValue('phone', res.data.phone);
          setValue('rollNumber', res.data.rollNumber);
          setValue('branch', res.data.branch);
          setValue('cgpa', res.data.cgpa);
          setValue('skills', res.data.skills);
          setResumeName(res.data.resumeUrl || '');
        }
      } catch (err) {
        console.error('Error fetching profile details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [setValue]);

  const onSubmit = async (data) => {
    setUpdating(true);
    try {
      // Pass resume name state too
      const payload = {
        ...data,
        cgpa: parseFloat(data.cgpa),
        resumeUrl: resumeName
      };
      const res = await studentService.updateProfile(payload);
      if (res.success) {
        setProfile(res.data);
        toast.success('Profile updated successfully!');
      } else {
        toast.error(res.message || 'Profile update failed');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  const handleFakeResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResumeName(file.name);
      toast.success(`Mock Upload Successful: ${file.name}`);
    }
  };

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-brand-500/20 border-t-brand-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Parse skills tags
  const skillsList = profile?.skills ? profile.skills.split(',').map(s => s.trim()).filter(Boolean) : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Left Column: Summary Card */}
      <div className="lg:col-span-4 space-y-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs text-center space-y-4">
          <div className="relative mx-auto w-24 h-24 rounded-full bg-brand-500/10 border border-slate-200/20 flex items-center justify-center font-extrabold text-3xl uppercase overflow-hidden group">
            {localStorage.getItem(`pcs_avatar_${profile?.email}`) ? (
              <img src={localStorage.getItem(`pcs_avatar_${profile?.email}`)} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              profile?.name?.charAt(0) || 'S'
            )}
            <label className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center text-white text-[9px] font-black opacity-0 group-hover:opacity-100 transition-all cursor-pointer">
              <span>Change</span>
              <input 
                type="file" 
                accept="image/*" 
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      localStorage.setItem(`pcs_avatar_${profile?.email}`, reader.result);
                      setProfile({ ...profile });
                      toast.success('Profile photo uploaded successfully!');
                    };
                    reader.readAsDataURL(file);
                  }
                }} 
                className="hidden" 
              />
            </label>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{profile?.name}</h3>
            <p className="text-xs text-slate-400 mt-1">{profile?.branch} | {profile?.rollNumber}</p>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-left space-y-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Email Address</span>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{profile?.email}</p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Phone</span>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{profile?.phone || 'Not set'}</p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">CGPA Score</span>
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-450 mt-0.5">{profile?.cgpa?.toFixed(2)} / 10.0</p>
            </div>
          </div>
        </div>

        {/* Skills Pills Card */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Skills Tags</h3>
          <div className="flex flex-wrap gap-1.5">
            {skillsList.length === 0 ? (
              <span className="text-xs text-slate-400 font-medium">Add skills in the profile edit form.</span>
            ) : (
              skillsList.map((skill, index) => (
                <span 
                  key={index} 
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-350 text-[10px] font-bold border border-slate-200/20"
                >
                  {skill}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Right Column: Update Profile Form */}
      <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs space-y-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Edit Academic & Profile Information</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Keep your roll number and cumulative GPA synchronized with college office registers.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Name</label>
              <input
                type="text"
                {...register('name', { required: 'Name is required' })}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
              />
              {errors.name && <p className="text-[10px] text-red-500 font-semibold">{errors.name.message}</p>}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Phone</label>
              <input
                type="text"
                {...register('phone', {
                  required: 'Phone is required',
                  pattern: { value: /^[0-9]{10}$/, message: 'Phone must be exactly 10 digits' }
                })}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
              />
              {errors.phone && <p className="text-[10px] text-red-500 font-semibold">{errors.phone.message}</p>}
            </div>

            {/* Roll Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Roll Number</label>
              <input
                type="text"
                {...register('rollNumber', { required: 'Roll number is required' })}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
              />
              {errors.rollNumber && <p className="text-[10px] text-red-500 font-semibold">{errors.rollNumber.message}</p>}
            </div>

            {/* CGPA */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Cumulative GPA (CGPA)</label>
              <input
                type="number"
                step="0.01"
                {...register('cgpa', {
                  required: 'CGPA is required',
                  min: { value: 0.0, message: 'CGPA cannot be negative' },
                  max: { value: 10.0, message: 'CGPA cannot exceed 10.0' }
                })}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
              />
              {errors.cgpa && <p className="text-[10px] text-red-500 font-semibold">{errors.cgpa.message}</p>}
            </div>

            {/* Branch */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Branch</label>
              <select
                {...register('branch', { required: 'Branch is required' })}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
              >
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics & Communication">Electronics & Communication</option>
                <option value="Electrical Engineering">Electrical Engineering</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
              </select>
              {errors.branch && <p className="text-[10px] text-red-500 font-semibold">{errors.branch.message}</p>}
            </div>

            {/* Skills comma-separated */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Skills (Comma-separated)</label>
              <input
                type="text"
                placeholder="React, Java, Spring Boot, MySQL"
                {...register('skills')}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
              />
            </div>

          </div>

          {/* Resume Upload Box */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Resume Attachment</label>
            <div className="p-6 rounded-2xl border-2 border-dashed border-slate-250 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50 text-center flex flex-col items-center space-y-2">
              <UploadCloud className="w-8 h-8 text-slate-400" />
              <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {resumeName ? `Attached: ${resumeName}` : 'Upload your resume PDF'}
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">PDF or Word files, max 5MB</p>
              </div>
              <label className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 text-xs font-semibold cursor-pointer text-slate-750 dark:text-slate-300 transition-all">
                <span>Select File</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFakeResumeUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Save Trigger */}
          <button
            type="submit"
            disabled={updating}
            className="w-full py-2.5 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-70"
          >
            {updating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Saving Details...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Profile Changes</span>
              </>
            )}
          </button>

        </form>
      </div>

    </div>
  );
};

export default StudentProfile;
