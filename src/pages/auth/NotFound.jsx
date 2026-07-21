import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="w-full max-w-md text-center space-y-6 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-xl">
        <div className="mx-auto w-16 h-16 rounded-full bg-brand-100 dark:bg-brand-950/30 flex items-center justify-center text-brand-650">
          <Compass className="w-10 h-10 text-brand-500" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-slate-950 dark:text-white">404</h1>
          <h2 className="text-xl font-bold text-slate-850 dark:text-slate-200">Page Not Found</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            The page you are looking for doesn't exist or has been moved to another path.
          </p>
        </div>
        <button
          onClick={() => navigate('/')}
          className="w-full py-2.5 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Go to Landing Page</span>
        </button>
      </div>
    </div>
  );
};

export default NotFound;
