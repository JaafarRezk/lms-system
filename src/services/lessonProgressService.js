// services/lessonProgressService.js
import api from "../api";

export const lessonProgressService = {
  // 🟩 جلب بيانات التقدم حسب الدرس والطالب
  getLessonProgress: async ({ lesson_id, student_id = null, page = 1 }) => {
    const params = new URLSearchParams();
    if (lesson_id) params.append("lesson_id", lesson_id);
    if (student_id) params.append("student_id", student_id);
    params.append("page", page);

    const res = await api.get(`/lesson-progress?${params.toString()}`);
    return res.data;
  },

  // 🟩 تحديث حالة تقدم الطالب
  markProgress: async ({ lessonId, completed, time_spent_minutes = 0 }) => {
    const res = await api.post(`/lessons/${lessonId}/progress`, {
      completed,
      time_spent_minutes,
    });
    return res.data;
  },

  // 🟩 تحديث سجل تقدم محدد (للمعلم/الإدارة)
  updateProgress: async (id, data) => {
    const res = await api.put(`/lesson-progress/${id}`, data);
    return res.data;
  },
};
