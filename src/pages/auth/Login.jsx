import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, Eye, EyeOff, CheckCircle, Award, Target, ShieldCheck, Sun, Moon, User, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import collegeBg from '../../assets/college_silhouette.jpg';

const Login = () => {
  const { login, darkMode, toggleDarkMode } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const sessionExpired = searchParams.get('session_expired') === 'true';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const user = await login(data.email, data.password);
      if (user) {
        if (data.rememberMe) {
          localStorage.setItem('pcs_remembered_email', data.email);
        } else {
          localStorage.removeItem('pcs_remembered_email');
        }
        
        if (user.role === 'STUDENT') {
          navigate('/student/dashboard');
        } else if (user.role === 'ADMIN') {
          navigate('/admin/dashboard');
        } else if (user.role === 'COMPANY') {
          navigate('/company/dashboard');
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-slate-900 text-slate-100 transition-colors duration-300">
      
      {/* Left panel - College Branding & Features */}
      <div className="hidden lg:flex lg:col-span-7 bg-gradient-to-br from-indigo-950 via-slate-950 to-slate-950 p-12 flex-col justify-between relative overflow-hidden">
        
        {/* Glow Spheres */}
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-brand-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-accent-500/10 rounded-full blur-3xl"></div>

        {/* Silhouette Image at the bottom right */}
        <div 
          className="absolute bottom-0 right-0 w-3/5 h-1/2 bg-bottom bg-no-repeat bg-contain opacity-65 mix-blend-lighten"
          style={{ backgroundImage: `url(${collegeBg})` }}
        ></div>

        {/* Branding header */}
        <div className="flex items-center space-x-3 z-10">
          <svg className="w-9 h-9 text-brand-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          <div>
            <h1 className="text-xl font-extrabold text-white tracking-tight leading-none">CampusConnect</h1>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase mt-1">Bridging Talent. Building Futures.</p>
          </div>
        </div>

        {/* Main welcome message & feature cards */}
        <div className="my-auto max-w-lg z-10 space-y-7">
          <div className="space-y-2">
            <h2 className="text-4xl font-extrabold text-white tracking-tight leading-tight">Welcome Back!</h2>
            <p className="text-slate-350 text-sm">Login to continue your placement journey</p>
          </div>

          <div className="space-y-5">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Smart Opportunities</h3>
                <p className="text-xs text-slate-400 mt-0.5">Discover verified jobs and placement drives.</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Track Progress</h3>
                <p className="text-xs text-slate-400 mt-0.5">Monitor your applications, interviews & offers.</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-405 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">AI-Powered Matching</h3>
                <p className="text-xs text-slate-400 mt-0.5">Get matched with the best opportunities.</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Secure & Reliable</h3>
                <p className="text-xs text-slate-400 mt-0.5">Your data is safe with enterprise-grade security.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quote box */}
        <div className="z-10 p-4.5 rounded-2xl bg-slate-900/60 border border-white/5 backdrop-blur-md max-w-sm">
          <p className="text-xs italic text-slate-205">"The future belongs to those who prepare for it today."</p>
        </div>
      </div>

      {/* Right panel - Card container */}
      <div className="lg:col-span-5 flex items-center justify-center p-6 sm:p-12 bg-white dark:bg-slate-950 transition-colors duration-300 relative">
        
        {/* Light/Dark switcher */}
        <div className="absolute top-6 right-6 flex items-center space-x-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200/50 dark:border-slate-800">
          <button 
            onClick={() => { if (darkMode) toggleDarkMode(); }}
            className={`p-1.5 rounded-lg transition-all ${!darkMode ? 'bg-white text-amber-500 shadow-xs' : 'text-slate-500 hover:text-slate-350'}`}
          >
            <Sun className="w-4.5 h-4.5" />
          </button>
          <button 
            onClick={() => { if (!darkMode) toggleDarkMode(); }}
            className={`p-1.5 rounded-lg transition-all ${darkMode ? 'bg-slate-800 text-brand-400 shadow-xs' : 'text-slate-500 hover:text-slate-805'}`}
          >
            <Moon className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="w-full max-w-md space-y-7">
          <div className="text-left">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Login to <span className="text-brand-600 dark:text-brand-400">CampusConnect</span>
            </h2>
          </div>

          {sessionExpired && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-semibold">
              Your session expired. Please sign in again.
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">Email / Roll Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <User className="w-4.5 h-4.5" />
                </span>
                <input
                  type="email"
                  placeholder="Enter your email or roll number"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-500/10 ${errors.email ? 'border-red-500' : 'border-slate-200 dark:border-slate-800 focus:border-brand-500'}`}
                />
              </div>
              {errors.email && (
                <p className="text-[10px] text-red-500 font-semibold">{errors.email.message}</p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <Lock className="w-4.5 h-4.5" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                  })}
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-500/10 ${errors.password ? 'border-red-500' : 'border-slate-200 dark:border-slate-800 focus:border-brand-500'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-305"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-[10px] text-red-500 font-semibold">{errors.password.message}</p>
              )}
            </div>

            {/* Remember & Forgot Row */}
            <div className="flex justify-between items-center text-xs">
              <label className="flex items-center space-x-2 font-semibold text-slate-500 dark:text-slate-400 cursor-pointer select-none">
                <input
                  type="checkbox"
                  {...register('rememberMe')}
                  className="w-4 h-4 text-brand-600 border-slate-300 dark:border-slate-800 rounded-md focus:ring-brand-500"
                />
                <span>Remember me</span>
              </label>
              <a href="#" className="font-bold text-brand-650 dark:text-brand-405 hover:underline">Forgot Password?</a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-gradient-to-r from-brand-600 to-indigo-650 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-md disabled:opacity-70 flex items-center justify-center space-x-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Logging In...</span>
                </>
              ) : (
                <span>Login</span>
              )}
            </button>
          </form>

          {/* Social login divider */}
          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase">
              <span className="bg-white dark:bg-slate-950 px-3 text-slate-400 font-bold">or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => toast.error('Google integration is disabled.')}
              className="py-2.5 px-4 rounded-xl border border-slate-205 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 bg-white dark:bg-slate-900 flex items-center justify-center space-x-2 text-xs font-bold text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.706 0 3.277.61 4.5 1.625l2.437-2.437C17.312 1.696 14.933 1 12.24 1 6.58 1 2 5.58 2 11.24s4.58 10.24 10.24 10.24c5.9 0 9.8-4.15 9.8-9.98 0-.67-.06-1.3-.16-1.872L12.24 10.285z"/>
              </svg>
              <span>Google</span>
            </button>
            <button
              type="button"
              onClick={() => toast.error('Microsoft integration is disabled.')}
              className="py-2.5 px-4 rounded-xl border border-slate-205 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 bg-white dark:bg-slate-900 flex items-center justify-center space-x-2 text-xs font-bold text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 23 23" fill="currentColor">
                <path d="M0 0h11v11H0z" fill="#f25022"/><path d="M12 0h11v11H12z" fill="#7fba00"/><path d="M0 12h11v11H0z" fill="#00a4ef"/><path d="M12 12h11v11H12z" fill="#ffb900"/>
              </svg>
              <span>Microsoft</span>
            </button>
          </div>

          <div className="text-center pt-2">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Don't have an account?{' '}
              <button 
                onClick={() => navigate('/register')} 
                className="font-bold text-brand-600 dark:text-brand-400 hover:underline cursor-pointer"
              >
                Register Now
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
