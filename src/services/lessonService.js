import api from "../api";

export const lessonService = {
  // 🟩 جلب الدروس
  getLessons: async (course_id, page = 1) => {
    const res = await api.get(`/lessons?course_id=${course_id}&page=${page}`);
    return res.data;
  },

  // 🟦 إنشاء درس
  createLesson: async (data) => {
    const res = await api.post("/lessons", data);
    return res.data;
  },

  // 🟧 تعديل درس
  updateLesson: async (id, data) => {
    const res = await api.put(`/lessons/${id}`, data);
    return res.data;
  },

  // 🟥 حذف درس
  deleteLesson: async (id) => {
    const res = await api.delete(`/lessons/${id}`);
    return res.data;
  },
};


