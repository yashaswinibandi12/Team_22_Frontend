import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import { User, Mail, Lock, Phone, Hash, GraduationCap, Award, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

const Register = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      rollNumber: '',
      branch: '',
      cgpa: '',
      phone: ''
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Cast CGPA to double
      const payload = {
        ...data,
        cgpa: parseFloat(data.cgpa)
      };
      const res = await authService.registerStudent(payload);
      if (res.success) {
        toast.success('Registration successful! Please login.');
        navigate('/login');
      } else {
        toast.error(res.message || 'Registration failed');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-900 bg-radial from-slate-900 via-indigo-950 to-slate-950 transition-colors duration-300 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>

      <div className="w-full max-w-2xl bg-white dark:bg-slate-950 rounded-3xl shadow-xl overflow-hidden border border-slate-200/50 dark:border-slate-800/80 z-10 grid grid-cols-1 md:grid-cols-12">
        
        {/* Sidebar Decor */}
        <div className="hidden md:flex md:col-span-4 bg-gradient-to-br from-brand-600 to-accent-600 p-8 flex-col justify-between text-white">
          <div className="space-y-4">
            <h3 className="text-xl font-bold tracking-tight">Student Portal</h3>
            <p className="text-xs text-brand-100 leading-relaxed">Register your academic profile to unlock thousands of campus opportunities.</p>
          </div>
          <div className="text-[10px] text-brand-200 font-semibold tracking-wider uppercase">
            © Placement Cell ERP
          </div>
        </div>

        {/* Form Panel */}
        <div className="md:col-span-8 p-6 sm:p-10 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Create Profile</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Fill in your academic and contact details to get started.</p>
            </div>
            <button
              onClick={() => navigate('/login')}
              className="flex items-center space-x-1 text-xs font-bold text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            {/* Grid 1: Name and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Full Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="John Doe"
                    {...register('name', { required: 'Name is required' })}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
                  />
                </div>
                {errors.name && <p className="text-[10px] text-red-500 font-semibold">{errors.name.message}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">College Email</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    placeholder="john.doe@college.edu"
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                    })}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
                  />
                </div>
                {errors.email && <p className="text-[10px] text-red-500 font-semibold">{errors.email.message}</p>}
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Create Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  placeholder="At least 6 characters"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Minimum length is 6 characters' }
                  })}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
                />
              </div>
              {errors.password && <p className="text-[10px] text-red-500 font-semibold">{errors.password.message}</p>}
            </div>

            {/* Grid 2: Roll Number and Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Roll Number / ID</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Hash className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. 21CS1001"
                    {...register('rollNumber', { required: 'Roll number is required' })}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
                  />
                </div>
                {errors.rollNumber && <p className="text-[10px] text-red-500 font-semibold">{errors.rollNumber.message}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Phone Number (10 digits)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. 9876543210"
                    {...register('phone', {
                      required: 'Phone is required',
                      pattern: { value: /^[0-9]{10}$/, message: 'Phone must be exactly 10 digits' }
                    })}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
                  />
                </div>
                {errors.phone && <p className="text-[10px] text-red-500 font-semibold">{errors.phone.message}</p>}
              </div>
            </div>

            {/* Grid 3: Branch and CGPA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Branch / Specialization</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <GraduationCap className="w-4 h-4" />
                  </span>
                  <select
                    {...register('branch', { required: 'Branch is required' })}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
                  >
                    <option value="">Select Branch</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Information Technology">Information Technology</option>
                    <option value="Electronics & Communication">Electronics & Communication</option>
                    <option value="Electrical Engineering">Electrical Engineering</option>
                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                  </select>
                </div>
                {errors.branch && <p className="text-[10px] text-red-500 font-semibold">{errors.branch.message}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Current CGPA (0.0 to 10.0)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Award className="w-4 h-4" />
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="e.g. 8.5"
                    {...register('cgpa', {
                      required: 'CGPA is required',
                      min: { value: 0.0, message: 'CGPA cannot be negative' },
                      max: { value: 10.0, message: 'CGPA cannot exceed 10.0' }
                    })}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
                  />
                </div>
                {errors.cgpa && <p className="text-[10px] text-red-500 font-semibold">{errors.cgpa.message}</p>}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-2 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white font-bold text-sm rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-70 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Registering Profile...</span>
                </>
              ) : (
                <span>Register Account</span>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-slate-400">
            Already registered?{' '}
            <button onClick={() => navigate('/login')} className="font-bold text-brand-600 dark:text-brand-400 hover:underline">
              Login here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
