// C:\wamp64\www\projects\lms-system\student-app\services\authService.ts
import api from "../constants/api"; 

export const authService = {
  register: (data: { name: string; email: string; password: string; role: string }) =>
    api.post('/auth/register', data),
    
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
    
  logout: () => api.post('/auth/logout'),
  
  me: () => api.get('/auth/me'),
  
  refresh: () => api.post('/auth/refresh'),
};
