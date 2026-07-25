import api from './axiosConfig';

export const universalSearch = (query) => api.get('/search/', { params: { q: query } });
