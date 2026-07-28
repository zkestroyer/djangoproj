import api from './axiosConfig';

export const login = (email, password) => api.post('/auth/token/', { email, password });
export const register = (data) => api.post('/auth/register/', data);
export const logout = () => api.post('/auth/logout/');
export const refreshToken = () => api.post('/auth/refresh/');
export const forgotPassword = (email) => api.post('/auth/forgot-password/', { email });
export const resetPassword = (data) => api.post('/auth/reset-password/', data);
export const changePassword = (data) => api.patch('/auth/change-password/', data);
export const getProfile = () => api.get('/auth/profile/');
export const updateProfile = (data) => api.patch('/auth/profile/', data);
