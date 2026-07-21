import api from './api';

const companyService = {
  getMyProfile: async () => {
    const response = await api.get('/api/companies/profile');
    return response.data;
  },

  updateProfile: async (companyData) => {
    const response = await api.put('/api/companies/profile', companyData);
    return response.data;
  },

  getAllCompanies: async () => {
    const response = await api.get('/api/companies');
    return response.data;
  },

  getCompanyById: async (id) => {
    const response = await api.get(`/api/companies/${id}`);
    return response.data;
  },

  deleteCompany: async (id) => {
    const response = await api.delete(`/api/companies/${id}`);
    return response.data;
  }
};

export default companyService;
