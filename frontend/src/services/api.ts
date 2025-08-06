import axios from 'axios';
import { AuthResponse, LoginCredentials, RegisterCredentials, Post, User, UpdateProfileData } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (credentials: RegisterCredentials): Promise<AuthResponse> =>
    api.post('/auth/register', credentials).then(res => res.data),
  
  login: (credentials: LoginCredentials): Promise<AuthResponse> =>
    api.post('/auth/login', credentials).then(res => res.data),
};

// Posts API
export const postsAPI = {
  getAll: (): Promise<Post[]> =>
    api.get('/posts').then(res => res.data),
  
  create: (content: string): Promise<Post> =>
    api.post('/posts', { content }).then(res => res.data),
  
  getByUser: (userId: string): Promise<Post[]> =>
    api.get(`/posts/user/${userId}`).then(res => res.data),
  
  getById: (id: string): Promise<Post> =>
    api.get(`/posts/${id}`).then(res => res.data),
};

// Users API
export const usersAPI = {
  getCurrent: (): Promise<User> =>
    api.get('/users/me').then(res => res.data),
  
  getById: (id: string): Promise<User> =>
    api.get(`/users/${id}`).then(res => res.data),
  
  updateProfile: (data: UpdateProfileData): Promise<User> =>
    api.put('/users/me', data).then(res => res.data),
};

export default api; 