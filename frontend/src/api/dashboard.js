import api from './axiosConfig';

export const getStats = () => api.get('/dashboard/');
export const getRecentActivities = () => api.get('/dashboard/'); // Covered in dashboard stats for now
export const getUpcomingDeadlines = () => api.get('/dashboard/'); // Covered in dashboard stats for now
