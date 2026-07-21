import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import companyService from '../../services/companyService';
import { Building2, Globe, Mail, Phone, Save, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

const CompanyProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const fetchCompanyProfile = async () => {
      try {
        const res = await companyService.getMyProfile();
        if (res.success && res.data) {
          setProfile(res.data);
          setValue('companyName', res.data.companyName);
          setValue('website', res.data.website);
          setValue('phone', res.data.phone);
          setValue('description', res.data.description);
        }
      } catch (err) {
        console.error('Error fetching company profile:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCompanyProfile();
  }, [setValue]);

  const onSubmit = async (data) => {
    setUpdating(true);
    try {
      const res = await companyService.updateProfile(data);
      if (res.success) {
        setProfile(res.data);
        toast.success('Company profile updated successfully!');
      } else {
        toast.error(res.message || 'Update failed');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Left panel: Info Summary */}
      <div className="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs text-center space-y-4">
        <div className="relative mx-auto w-20 h-20 rounded-2xl bg-brand-500/10 border border-slate-200/20 flex items-center justify-center font-bold text-3xl uppercase overflow-hidden group">
          {localStorage.getItem(`pcs_avatar_${profile?.email}`) ? (
            <img src={localStorage.getItem(`pcs_avatar_${profile?.email}`)} alt="Avatar" className="w-full h-full object-cover" />
          ) : (
            profile?.companyName?.charAt(0) || 'C'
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
                    toast.success('Company logo/photo uploaded successfully!');
                  };
                  reader.readAsDataURL(file);
                }
              }} 
              className="hidden" 
            />
          </label>
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{profile?.companyName}</h3>
          <p className="text-xs text-slate-400 mt-1">{profile?.website || 'No website registered'}</p>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-left space-y-3">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Email Address</span>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{profile?.email}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Contact Phone</span>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{profile?.phone || 'Not set'}</p>
          </div>
        </div>
      </div>

      {/* Right panel: Edit Form */}
      <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs space-y-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Recruiter Corporate Details</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Configure company profiles, recruitment guidelines, and websites seen by students.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Company Name */}
            <div className="space-y-1.5 col-span-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-350">Company Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-405">
                  <Building2 className="w-4.5 h-4.5" />
                </span>
                <input
                  type="text"
                  {...register('companyName', { required: 'Company name is required' })}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-905 dark:text-white focus:outline-none focus:border-brand-500"
                />
              </div>
              {errors.companyName && <p className="text-[10px] text-red-500 font-semibold">{errors.companyName.message}</p>}
            </div>

            {/* Website */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Website URL</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-405">
                  <Globe className="w-4.5 h-4.5" />
                </span>
                <input
                  type="text"
                  placeholder="https://company.com"
                  {...register('website')}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-905 dark:text-white focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Phone Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-405">
                  <Phone className="w-4.5 h-4.5" />
                </span>
                <input
                  type="text"
                  placeholder="e.g. 9876543210"
                  {...register('phone')}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-905 dark:text-white focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5 col-span-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-355">Corporate Description / Hiring Guidelines</label>
              <textarea
                rows="4"
                placeholder="Give details about company values, operations, and general candidate match profiles..."
                {...register('description')}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-905 dark:text-white focus:outline-none focus:border-brand-500 resize-none"
              ></textarea>
            </div>

          </div>

          <button
            type="submit"
            disabled={updating}
            className="w-full py-2.5 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-70 cursor-pointer"
          >
            {updating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Saving Details...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Profile changes</span>
              </>
            )}
          </button>

        </form>
      </div>

    </div>
  );
};

export default CompanyProfile;
