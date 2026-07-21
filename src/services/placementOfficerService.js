import api from './api';

const placementOfficerService = {
  getDashboardStats: async () => {
    const response = await api.get('/api/officer/dashboard');
    return response.data;
  },

  getPendingDrives: async () => {
    const response = await api.get('/api/officer/drives/pending');
    return response.data;
  }
};

export default placementOfficerService;
