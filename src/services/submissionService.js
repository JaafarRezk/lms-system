import api from "../api";

export const submissionService = {
  // 🧑‍🏫 للمعلم/الأدمن: عرض جميع التسليمات
  getSubmissions: async (filters = {}) => {
    const query = new URLSearchParams(filters).toString();
    const res = await api.get(`/assignment-submissions?${query}`);
    return res.data;
  },

  // 🧑‍🎓 للطالب: إرسال تسليم جديد
  submitAssignment: async (assignmentId, data) => {
    const res = await api.post(`/assignments/${assignmentId}/submit`, data);
    return res.data;
  },

  // 🧑‍🏫 للمعلم/الأدمن: تقييم (تصحيح) التسليم
  gradeSubmission: async (id, data) => {
    const res = await api.put(`/assignment-submissions/${id}/grade`, data);
    return res.data;
  },

  // ✏️ تحديث تسليم (يمكن للطرفين استخدامه)
  updateSubmission: async (id, data) => {
    const res = await api.put(`/assignment-submissions/${id}`, data);
    return res.data;
  },
};
