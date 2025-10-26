import api from "../api";

export const assignmentService = {
  // 🟢 جلب الواجبات (مع إمكانية التصفية)
  getAssignments: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await api.get(`/assignments?${query}`);
    return res.data;
  },

  // 🔵 جلب واجب محدد
  getAssignment: async (id) => {
    const res = await api.get(`/assignments/${id}`);
    return res.data;
  },

  // 🟩 إنشاء واجب
  createAssignment: async (data) => {
    const res = await api.post("/assignments", data);
    return res.data;
  },

  // 🟧 تعديل واجب
  updateAssignment: async (id, data) => {
    const res = await api.put(`/assignments/${id}`, data);
    return res.data;
  },

  // 🟥 حذف واجب
  deleteAssignment: async (id) => {
    const res = await api.delete(`/assignments/${id}`);
    return res.data;
  },
};
