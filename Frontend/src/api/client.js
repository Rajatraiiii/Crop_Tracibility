import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '';

const client = axios.create({
  baseURL: baseURL + '/api',
  headers: { 'Content-Type': 'application/json' },
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

client.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const auth = {
  signup: (data) => client.post('/auth/signup', data),
  login: (data) => client.post('/auth/login', data),
};

export const crops = {
  list: () => client.get('/crops'),
  get: (cropId) => client.get(`/crops/${cropId}`),
  create: (data) => client.post('/crops', data),
  verify: (cropId) => client.get(`/crops/verify/${cropId}`),
};

export const pricing = {
  predict: (data) => client.post('/pricing/predict', data),
};

export default client;