import api from './axiosConfig';

export const getStats = () => api.get('/dashboard/stats/');
export const getRecentActivities = () => api.get('/dashboard/activities/');
export const getUpcomingDeadlines = () => api.get('/dashboard/deadlines/');
