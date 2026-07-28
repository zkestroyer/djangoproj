import api from './axiosConfig';

export const getActivities = (params) => api.get('/activities/', { params });
