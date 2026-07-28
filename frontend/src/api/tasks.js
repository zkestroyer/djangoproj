import api from './axiosConfig';

export const getTasks = (params) => api.get('/tasks/', { params });
export const getTask = (id) => api.get(`/tasks/${id}/`);
export const createTask = (data) => api.post('/tasks/', data);
export const updateTask = (id, data) => api.put(`/tasks/${id}/`, data);
export const deleteTask = (id) => api.delete(`/tasks/${id}/`);
export const getTasksByProject = (projectId) => api.get(`/projects/${projectId}/tasks/`);
export const updateTaskStatus = (id, status) => api.patch(`/tasks/${id}/status/`, { status });
export const getSubtasks = (params) => api.get('/subtasks/', { params });
export const createSubtask = (data) => api.post('/subtasks/', data);
export const updateSubtask = (id, data) => api.put(`/subtasks/${id}/`, data);
export const deleteSubtask = (id) => api.delete(`/subtasks/${id}/`);

export const getComments = (taskId) => api.get('/comments/', { params: { task: taskId } });
export const createComment = (data) => api.post('/comments/', data);
