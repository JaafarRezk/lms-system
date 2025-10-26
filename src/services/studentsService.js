import api from "../api"; // استدعاء api instance من المشروع

export const studentsService = {
  // 🟩 جلب كل الطلاب
  fetchStudents: async () => {
    const res = await api.get("/students");
    return res.data;
  },

  // 🟦 جلب طالب محدد
  fetchStudent: async (id) => {
    const res = await api.get(`/students/${id}`);
    return res.data;
  },

  // 🟧 إنشاء طالب جديد
  createStudent: async (data) => {
    const res = await api.post("/students", data);
    return res.data;
  },

  // 🟨 تحديث طالب
  updateStudent: async (id, data) => {
    const res = await api.put(`/students/${id}`, data);
    return res.data;
  },

  // 🟥 حذف طالب
  deleteStudent: async (id) => {
    const res = await api.delete(`/students/${id}`);
    return res.data;
  },
};
