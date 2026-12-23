import axios from 'axios';
import { clearStoredAuth, getStoredToken, setStoredAuth } from './authStorage';

const API_BASE_URL = (process.env.REACT_APP_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Attach JWT token to every outgoing request when available
apiClient.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle expired/invalid tokens on protected routes
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error.config?.url || '';
    const isLoginRequest = requestUrl.endsWith('/login');

    if (error.response?.status === 401 && !isLoginRequest) {
      clearStoredAuth();
      if (typeof unauthorizedHandler === 'function') {
        unauthorizedHandler(error.response?.data?.message || 'Session expired. Please log in again.');
      }
    }
    return Promise.reject(error);
  }
);

function normalizeTodo(todo) {
  return { ...todo, id: todo.id ?? todo._id };
}

export async function loginUser(username, password) {
  const response = await apiClient.post('/login', { username, password });
  const { token, user } = response.data || {};
  if (!token) {
    throw new Error('Authentication token was not returned by the server.');
  }
  setStoredAuth(token, user);
  return { token, user };
}

export async function getTodos() {
  const response = await apiClient.get('/todos');
  const list = Array.isArray(response.data)
    ? response.data
    : response.data?.todos ?? response.data?.data ?? [];
  return list.map(normalizeTodo);
}

export async function createTodo(title) {
  const response = await apiClient.post('/todos', { title, completed: false });
  const todo = response.data?.todo ?? response.data?.data ?? response.data;
  return normalizeTodo(todo);
}

export async function deleteTodo(id) {
  await apiClient.delete(`/todos/${encodeURIComponent(id)}`);
  return id;
}

export { API_BASE_URL, apiClient };
