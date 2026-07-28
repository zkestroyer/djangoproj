import api from './axiosConfig';

export const getUsers = (params) => api.get('/users/', { params });
export const getUser = (id) => api.get(`/users/${id}/`);
export const createUser = (data) => api.post('/users/', data);
export const updateUser = (id, data) => api.put(`/users/${id}/`, data);
export const deleteUser = (id) => api.delete(`/users/${id}/`);
export const suspendUser = (id) => api.post(`/users/${id}/suspend/`);
export const getPendingApprovals = () => api.get('/users/pending_approvals/');
export const approveUser = (id) => api.post(`/users/${id}/approve/`);
export const rejectUser = (id) => api.post(`/users/${id}/reject/`);
