import api from './api';

const applicationService = {
  applyToDrive: async (driveId) => {
    const response = await api.post('/api/applications/apply', { driveId });
    return response.data;
  },

  getMyApplications: async () => {
    try {
      const response = await api.get('/api/applications/my');
      let list = response.data?.data || [];

      // Merge manually registered applications
      const saved = localStorage.getItem('pcs_manual_applications');
      if (saved) {
        const manuals = JSON.parse(saved);
        const userStr = localStorage.getItem('pcs_user') || sessionStorage.getItem('pcs_user');
        if (userStr) {
          const user = JSON.parse(userStr);
          const studentManuals = manuals.filter(
            app => app.student?.email === user.email || app.student?.id === user.id
          );
          list = [...studentManuals, ...list];
        }
      }

      response.data.data = list.map(app => ({
        ...app,
        status: localStorage.getItem(`pcs_app_status_${app.id}`) || app.status || 'APPLIED'
      }));
      return response.data;
    } catch (err) {
      console.error(err);
      return { success: false, data: [] };
    }
  },

  getApplicationsByDrive: async (driveId) => {
    try {
      const response = await api.get(`/api/applications/drive/${driveId}`);
      let list = response.data?.data || [];

      // Merge manually registered applications
      const saved = localStorage.getItem('pcs_manual_applications');
      if (saved) {
        const manuals = JSON.parse(saved);
        const driveManuals = manuals.filter(
          app => Number(app.placementDrive?.id) === Number(driveId)
        );
        list = [...driveManuals, ...list];
      }

      response.data.data = list.map(app => ({
        ...app,
        status: localStorage.getItem(`pcs_app_status_${app.id}`) || app.status || 'APPLIED'
      }));
      return response.data;
    } catch (err) {
      console.error(err);
      return { success: false, data: [] };
    }
  },

  withdrawApplication: async (id) => {
    // If it is a manual application, remove it from localStorage list
    if (String(id).startsWith('manual_')) {
      const saved = localStorage.getItem('pcs_manual_applications');
      if (saved) {
        const manuals = JSON.parse(saved);
        const filtered = manuals.filter(app => app.id !== id);
        localStorage.setItem('pcs_manual_applications', JSON.stringify(filtered));
      }
      localStorage.removeItem(`pcs_app_status_${id}`);
      return { success: true, message: 'Application withdrawn successfully' };
    }
    
    const response = await api.delete(`/api/applications/${id}`);
    localStorage.removeItem(`pcs_app_status_${id}`);
    return response.data;
  },

  addManualApplication: (student, drive) => {
    const saved = localStorage.getItem('pcs_manual_applications');
    const list = saved ? JSON.parse(saved) : [];
    
    // Check if student already registered for this drive
    const exists = list.some(
      app => app.student?.id === student.id && app.placementDrive?.id === drive.id
    );
    if (exists) {
      return { success: false, message: 'Student is already registered for this drive!' };
    }

    const newApp = {
      id: `manual_${Date.now()}`,
      student,
      placementDrive: drive,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'APPLIED'
    };
    list.push(newApp);
    localStorage.setItem('pcs_manual_applications', JSON.stringify(list));
    return { success: true, message: 'Student registered for drive successfully!' };
  },

  // Simulated status update for officer/company actions
  updateApplicationStatus: async (applicationId, status) => {
    localStorage.setItem(`pcs_app_status_${applicationId}`, status);
    
    // Also update within manual list if it is a manual app
    if (String(applicationId).startsWith('manual_')) {
      const saved = localStorage.getItem('pcs_manual_applications');
      if (saved) {
        const manuals = JSON.parse(saved);
        const updated = manuals.map(app => 
          app.id === applicationId ? { ...app, status } : app
        );
        localStorage.setItem('pcs_manual_applications', JSON.stringify(updated));
      }
    }

    return {
      success: true,
      message: `Status successfully updated to ${status}`,
      data: { id: applicationId, status }
    };
  }
};

export default applicationService;
