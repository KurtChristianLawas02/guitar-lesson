import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth Service
export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (email, password) => api.post('/auth/login', { email, password }),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (formData) => api.put('/auth/profile', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
};

// Lesson Service
export const lessonService = {
  getLessons: (params) => api.get('/lessons', { params }),
  getLesson: (id) => api.get(`/lessons/${id}`),
  createLesson: (formData) => api.post('/lessons', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  updateLesson: (id, formData) => api.put(`/lessons/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteLesson: (id) => api.delete(`/lessons/${id}`)
};

// Quiz Service
export const quizService = {
  getQuizzes: (lessonId) => api.get(`/quizzes/${lessonId}`),
  submitQuiz: (lessonId, answers) => api.post('/quizzes/submit/answer', { lessonId, answers }),
  createQuiz: (formData) => api.post('/quizzes', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
};

// Progress Service
export const progressService = {
  getProgress: (params) => api.get('/progress', { params }),
  updateProgress: (lessonId, practiceTime) => api.post('/progress/update', { lessonId, practiceTime }),
  completeLesson: (lessonId) => api.post(`/progress/complete/${lessonId}`),
  getModuleProgress: (module) => api.get(`/progress/module/${module}`)
};

// Favorite Service
export const favoriteService = {
  getFavorites: () => api.get('/favorites'),
  addFavorite: (lessonId) => api.post('/favorites', { lessonId }),
  removeFavorite: (id) => api.delete(`/favorites/${id}`)
};

// Chord Service
export const chordService = {
  getChords: (params) => api.get('/chords', { params }),
  getChord: (id) => api.get(`/chords/${id}`),
  searchChord: (q) => api.get('/chords/search/query', { params: { q } }),
  createChord: (formData) => api.post('/chords', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
};

// Song Service
export const songService = {
  getSongs: (params) => api.get('/songs', { params }),
  getSong: (id) => api.get(`/songs/${id}`),
  createSong: (data) => api.post('/songs', data)
};

export default api;
