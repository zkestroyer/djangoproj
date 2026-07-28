import api from './axiosConfig';

export const getStats = (days = '') => api.get(`/dashboard/${days ? `?days=${days}` : ''}`);
export const getRecentActivities = () => api.get('/dashboard/'); // Covered in dashboard stats for now
export const getUpcomingDeadlines = () => api.get('/dashboard/'); // Covered in dashboard stats for now
