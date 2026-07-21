import api from './api';

const placementDriveService = {
  createDrive: async (driveData) => {
    // driveData should match PlacementDriveRequest:
    // jobTitle, description, packageOffered, minCgpaRequired, eligibleBranches, applicationDeadline
    const response = await api.post('/api/drives', driveData);
    return response.data;
  },

  getAllDrives: async () => {
    const response = await api.get('/api/drives');
    return response.data;
  },

  getActiveDrives: async () => {
    const response = await api.get('/api/drives/active');
    return response.data;
  },

  getDriveById: async (id) => {
    const response = await api.get(`/api/drives/${id}`);
    return response.data;
  },

  updateDrive: async (id, driveData) => {
    const response = await api.put(`/api/drives/${id}`, driveData);
    return response.data;
  },

  approveDrive: async (id) => {
    const response = await api.patch(`/api/drives/${id}/approve`);
    return response.data;
  },

  rejectDrive: async (id, reason = '') => {
    const response = await api.patch(`/api/drives/${id}/reject`, null, {
      params: { reason }
    });
    return response.data;
  },

  deleteDrive: async (id) => {
    const response = await api.delete(`/api/drives/${id}`);
    return response.data;
  }
};

export default placementDriveService;
