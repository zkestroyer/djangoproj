import api from './axiosConfig';

export const getNotifications = () => api.get('/notifications/');
export const markAsRead = (id) => api.post(`/notifications/${id}/mark_read/`);
export const markAllAsRead = () => api.post('/notifications/mark_all_read/');
