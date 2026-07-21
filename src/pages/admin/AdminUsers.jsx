import React, { useEffect, useState } from 'react';
import adminService from '../../services/adminService';
import { Users, Plus, Trash2, ShieldAlert, X, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [showOfficerModal, setShowOfficerModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      phone: ''
    }
  });

  const fetchUsers = async () => {
    try {
      const res = await adminService.getAllUsers();
      setUsers(res.data || []);
    } catch (err) {
      console.error('Error fetching admin users details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleStatus = async (user) => {
    try {
      // Toggle local enabled state override since entity lacks enabled column
      const currentStatus = user.enabled !== false;
      const nextStatus = !currentStatus;
      
      const res = await adminService.setUserEnabled(user.id, nextStatus);
      if (res.success) {
        toast.success(`Account status updated for ${user.fullName}`);
        setUsers(users.map(u => u.id === user.id ? { ...u, enabled: nextStatus } : u));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (userId, name) => {
    if (window.confirm(`Are you sure you want to delete user ${name}? This will permanently remove their records.`)) {
      try {
        const res = await adminService.deleteUser(userId);
        if (res.success) {
          toast.success('User deleted successfully');
          setUsers(users.filter(u => u.id !== userId));
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  const onSubmitOfficer = async (data) => {
    setSubmitting(true);
    try {
      const res = await adminService.createOfficer(data);
      if (res.success) {
        toast.success('Placement officer account created successfully!');
        setShowOfficerModal(false);
        reset();
        fetchUsers();
      } else {
        toast.error(res.message || 'Creation failed');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-brand-500/20 border-t-brand-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Filter users
  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.fullName?.toLowerCase().includes(search.toLowerCase()) || 
                          u.email?.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6">
      
      {/* Header Controls */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">System Users</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Review accounts, disable access, delete credentials, and provision Placement Officer profiles.</p>
        </div>
        <button
          onClick={() => setShowOfficerModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center space-x-1.5 cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>Provision Officer</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
        
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
          />
        </div>

        {/* Role Filters */}
        <div className="flex space-x-1 bg-slate-200/50 dark:bg-slate-900 p-1 rounded-xl w-full sm:w-auto">
          {['ALL', 'STUDENT', 'COMPANY', 'ADMIN'].map((role) => (
            <button
              key={role}
              onClick={() => setRoleFilter(role)}
              className={`flex-1 sm:flex-none px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                roleFilter === role 
                  ? 'bg-white dark:bg-slate-800 text-brand-650 dark:text-brand-400 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-350'
              }`}
            >
              {role === 'ALL' ? 'All Roles' : role.charAt(0) + role.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

      </div>

      {/* Users Table */}
      {filteredUsers.length === 0 ? (
        <div className="p-12 text-center rounded-3xl border border-dashed border-slate-250 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 text-slate-405 space-y-2">
          <Users className="w-10 h-10 mx-auto opacity-40 text-slate-405" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">No Users Found</h3>
          <p className="text-xs max-w-xs mx-auto">There are no user credentials in the database matching your filters.</p>
        </div>
      ) : (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="pb-3 pr-4">User Name</th>
                <th className="pb-3 pr-4">Email</th>
                <th className="pb-3 pr-4">Assigned Role</th>
                <th className="pb-3 pr-4">Account Access</th>
                <th className="pb-3 text-right">Danger Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150/40 dark:divide-slate-800/60 text-xs">
              {filteredUsers.map((u) => {
                const isEnabled = u.enabled !== false;
                return (
                  <tr key={u.id} className="text-slate-700 dark:text-slate-350 hover:bg-slate-50/40 dark:hover:bg-slate-900/20 transition-all">
                    <td className="py-4 pr-4 font-bold text-slate-900 dark:text-white">{u.fullName}</td>
                    <td className="py-4 pr-4">{u.email}</td>
                    <td className="py-4 pr-4">
                      <span className={`px-2 py-0.5 rounded-lg text-[9px] font-extrabold uppercase tracking-wide border ${
                        u.role === 'ADMIN' ? 'bg-indigo-500/10 text-indigo-600 border-indigo-500/10' :
                        u.role === 'COMPANY' ? 'bg-blue-500/10 text-blue-600 border-blue-500/10' :
                        'bg-slate-500/10 text-slate-550 border-slate-200'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-4 pr-4">
                      <button
                        onClick={() => handleToggleStatus(u)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                          isEnabled 
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10' 
                            : 'bg-slate-200/50 text-slate-500 dark:bg-slate-800 border border-slate-250'
                        }`}
                      >
                        {isEnabled ? 'Active / Enabled' : 'Disabled'}
                      </button>
                    </td>
                    <td className="py-4 text-right">
                      <button
                        onClick={() => handleDelete(u.id, u.fullName)}
                        className="p-1.5 rounded-lg border border-red-200/50 hover:bg-red-50 dark:border-red-950/20 dark:hover:bg-red-950/30 text-red-600 transition-all ml-auto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Provision Officer Modal */}
      {showOfficerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 relative shadow-2xl">
            <button
              onClick={() => setShowOfficerModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Provision Placement Officer</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Configure Placement Cell logins. Officer role maps to ADMIN capabilities on the local server.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmitOfficer)} className="space-y-4">
              
              {/* Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Officer Name</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Anjali Verma"
                  {...register('name', { required: 'Name is required' })}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-905 dark:text-white focus:outline-none focus:border-brand-500"
                />
                {errors.name && <p className="text-[10px] text-red-500 font-semibold">{errors.name.message}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Office Email Address</label>
                <input
                  type="email"
                  placeholder="name@college.edu"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                  })}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-905 dark:text-white focus:outline-none focus:border-brand-500"
                />
                {errors.email && <p className="text-[10px] text-red-500 font-semibold">{errors.email.message}</p>}
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Password</label>
                <input
                  type="password"
                  placeholder="At least 6 characters"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Minimum length is 6 characters' }
                  })}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-905 dark:text-white focus:outline-none focus:border-brand-500"
                />
                {errors.password && <p className="text-[10px] text-red-500 font-semibold">{errors.password.message}</p>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 mt-2 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Provisioning...</span>
                  </>
                ) : (
                  <span>Create Account</span>
                )}
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminUsers;
