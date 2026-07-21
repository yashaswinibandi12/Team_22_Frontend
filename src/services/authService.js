import api from './api';

const authService = {
  login: async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password });
    if (response.data.success && response.data.data?.token) {
      localStorage.setItem('pcs_token', response.data.data.token);
      localStorage.setItem('pcs_user', JSON.stringify(response.data.data));
    }
    return response.data;
  },

  registerStudent: async (studentData) => {
    const response = await api.post('/api/auth/register/student', studentData);
    return response.data;
  },

  registerCompany: async (companyData) => {
    const response = await api.post('/api/auth/register/company', companyData);
    return response.data;
  },

  logout: async () => {
    try {
      await api.post('/api/auth/logout');
    } catch (err) {
      console.error('Logout error on backend:', err);
    } finally {
      localStorage.removeItem('pcs_token');
      localStorage.removeItem('pcs_user');
      localStorage.removeItem('pcs_local_skills');
      localStorage.removeItem('pcs_local_resume');
    }
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('pcs_user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch (e) {
      return null;
    }
  },

  getToken: () => {
    return localStorage.getItem('pcs_token');
  }
};

export default authService;
