import axios from 'axios';

export const api = axios.create({
  withCredentials: true,
});

api.interceptors.response.use(
  res => res,
  async err => {
    if (err.response?.status === 401) {
      try {
        await api.post('/api/refresh');
        return api(err.config); 
      } catch {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);