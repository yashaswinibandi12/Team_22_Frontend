import api from './api';

const studentService = {
  getProfile: async () => {
    const response = await api.get('/api/students/profile');
    if (response.data?.data) {
      response.data.data.skills = localStorage.getItem(`pcs_skills_${response.data.data.id}`) || 'React, Node.js, JavaScript, Java, SQL';
      response.data.data.resumeUrl = localStorage.getItem(`pcs_resume_${response.data.data.id}`) || 'resume_placeholder.pdf';
    }
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put('/api/students/profile', profileData);
    if (response.data?.data) {
      if (profileData.skills) {
        localStorage.setItem(`pcs_skills_${response.data.data.id}`, profileData.skills);
        response.data.data.skills = profileData.skills;
      } else {
        response.data.data.skills = localStorage.getItem(`pcs_skills_${response.data.data.id}`) || '';
      }
      if (profileData.resumeUrl) {
        localStorage.setItem(`pcs_resume_${response.data.data.id}`, profileData.resumeUrl);
        response.data.data.resumeUrl = profileData.resumeUrl;
      } else {
        response.data.data.resumeUrl = localStorage.getItem(`pcs_resume_${response.data.data.id}`) || '';
      }
    }
    return response.data;
  },

  getAllStudents: async () => {
    const response = await api.get('/api/students');
    return response.data;
  },

  getStudentById: async (id) => {
    const response = await api.get(`/api/students/${id}`);
    if (response.data?.data) {
      response.data.data.skills = localStorage.getItem(`pcs_skills_${id}`) || 'Java, Spring Boot, MySQL';
      response.data.data.resumeUrl = localStorage.getItem(`pcs_resume_${id}`) || 'resume_placeholder.pdf';
    }
    return response.data;
  }
};

export default studentService;
