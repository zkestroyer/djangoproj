import api from './axiosConfig';

export const getProjectReport = (params) => api.get('/reports/projects/', { params });
export const getTaskReport = (params) => api.get('/reports/tasks/', { params });
export const getTeamPerformance = (params) => api.get('/reports/teams/', { params });
