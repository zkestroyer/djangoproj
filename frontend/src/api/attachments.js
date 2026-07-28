import api from './axiosConfig';

export const getAttachments = (params) => api.get('/attachments/', { params });
export const uploadAttachment = (formData) => api.post('/attachments/', formData, {
  headers: {
    'Content-Type': 'multipart/form-data',
  }
});
export const deleteAttachment = (id) => api.delete(`/attachments/${id}/`);
