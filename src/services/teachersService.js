import api from "../api";

export const teachersService = {
  // جلب كل المعلمين
  fetchTeachers: async () => {
    const res = await api.get("/teachers");
    return res.data.data; // ⚡ ملاحظة: استخرج الـ data مباشرة
  },

  // جلب معلم محدد
  fetchTeacher: async (id) => {
    const res = await api.get(`/teachers/${id}`);
    return res.data.data;
  },

  // إنشاء معلم جديد
  createTeacher: async (data) => {
    const res = await api.post("/teachers", data);
    return res.data.data;
  },

  // تحديث معلم
  updateTeacher: async (id, data) => {
    const res = await api.put(`/teachers/${id}`, data);
    return res.data.data;
  },

  // حذف معلم
  deleteTeacher: async (id) => {
    const res = await api.delete(`/teachers/${id}`);
    return res.data;
  },
};

