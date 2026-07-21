import api from './api';

const adminService = {
  getAllUsers: async () => {
    const response = await api.get('/api/admin/users');
    return response.data;
  },

  getUserById: async (id) => {
    const response = await api.get(`/api/admin/users/${id}`);
    return response.data;
  },

  createOfficer: async (officerData) => {
    // Reuses the student request structure on backend: name, email, password, etc.
    const response = await api.post('/api/admin/officers', {
      name: officerData.name,
      email: officerData.email,
      password: officerData.password,
      rollNumber: officerData.rollNumber || 'OFFICER_' + Date.now(),
      branch: officerData.branch || 'PLACEMENT_CELL',
      cgpa: officerData.cgpa || 10.0,
      phone: officerData.phone || '0000000000'
    });
    return response.data;
  },

  setUserEnabled: async (id, enabled) => {
    const response = await api.patch(`/api/admin/users/${id}/status`, null, {
      params: { enabled }
    });
    return response.data;
  },

  deleteUser: async (id) => {
    const response = await api.delete(`/api/admin/users/${id}`);
    return response.data;
  },

  getSystemStats: async () => {
    const response = await api.get('/api/admin/stats');
    return response.data;
  }
};

export default adminService;
