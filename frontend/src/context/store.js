import create from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),
  
  setAuth: (user, token) => {
    localStorage.setItem('token', token);
    set({ user, token, isAuthenticated: true });
  },
  
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null, isAuthenticated: false });
  },
  
  loadUser: (user) => {
    set({ user });
  }
}));

export const useProgressStore = create((set) => ({
  progress: [],
  summary: null,
  
  setProgress: (progress, summary) => {
    set({ progress, summary });
  },
  
  updateProgress: (lessonId, data) => {
    set((state) => ({
      progress: state.progress.map(p => 
        p.lesson_id === lessonId ? { ...p, ...data } : p
      )
    }));
  }
}));

export const useLessonStore = create((set) => ({
  lessons: [],
  currentLesson: null,
  totalLessons: 0,
  
  setLessons: (lessons, total) => {
    set({ lessons, totalLessons: total });
  },
  
  setCurrentLesson: (lesson) => {
    set({ currentLesson: lesson });
  }
}));
