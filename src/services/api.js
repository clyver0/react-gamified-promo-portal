import axios from 'axios';
import { triggerSwal } from '../functions/swal';
import { demoAdapter } from '../mocks/demoAdapter';

const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';
const url = import.meta.env.VITE_API_URL || 'http://localhost/';

const api = axios.create({
  baseURL: url,
  ...(isDemoMode ? { adapter: demoAdapter } : {}),
});

// Injeta o token dinamicamente a cada requisição (evita token stale após login/logout)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = token;
  }
  return config;
});

// Response interceptor
api.interceptors.response.use(
  function ({ data: success, data }) {
    if (!success) {
      if (typeof data?.message === 'string') {
        triggerSwal(data.message, '', 'error');
        return Promise.reject(data.message);
      }

      if (typeof data === 'object' && data !== null) {
        let message = '';

        for (const propriedade in data) {
          if (Array.isArray(data[propriedade])) {
            for (const string of data[propriedade]) {
              message += string + '\n';
            }
          }
        }

        if (message) {
          triggerSwal(message, '', 'error');
          return Promise.reject(message);
        }
      }

      triggerSwal('Ocorreu um erro.', '', 'error');
    }

    return data.data;
  },
  function (error) {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login/';
      return Promise.reject('Acesso negado');
    }

    if (error.response?.data?.data != null) {
      const data = error.response.data.data;

      if (typeof data.message === 'string') {
        if (data.message === 'Acesso negado.') {
          window.location.href = '/login/';
          return Promise.reject(data.message);
        }

        triggerSwal(data.message, '', 'error');
        return Promise.reject(data.message);
      }

      if (typeof data === 'object') {
        let message = '';

        for (const propriedade in data) {
          if (Array.isArray(data[propriedade])) {
            for (const string of data[propriedade]) {
              message += string + '\n';
            }
          }
        }

        if (message) {
          triggerSwal(message, '', 'error');
          return Promise.reject(message);
        }
      }
    }

    triggerSwal('Ocorreu um erro.', '', 'error');
    return Promise.reject(error);
  },
);

export default api;
