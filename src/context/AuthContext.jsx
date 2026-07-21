import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeAdminView, setActiveAdminView] = useState('ADMIN');
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('pcs_dark_mode') === 'true';
  });

  useEffect(() => {
    const storedUser = authService.getCurrentUser();
    if (storedUser) {
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('pcs_dark_mode', String(next));
      return next;
    });
  };

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password);
      if (response.success && response.data) {
        setUser(response.data);
        setActiveAdminView('ADMIN'); // Reset to Admin on login
        toast.success(response.message || 'Login successful!');
        return response.data;
      } else {
        toast.error(response.message || 'Login failed');
        return null;
      }
    } catch (err) {
      console.error('Auth context login error:', err);
      throw err;
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    toast.success('Logged out successfully');
  };

  const value = {
    user,
    setUser,
    loading,
    login,
    logout,
    darkMode,
    toggleDarkMode,
    activeAdminView,
    setActiveAdminView,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
