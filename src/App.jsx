import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            className: 'border border-slate-200/50 dark:border-slate-850 text-slate-850 dark:text-slate-100 text-xs font-bold rounded-xl shadow-lg',
            style: {
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(8px)',
            }
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
