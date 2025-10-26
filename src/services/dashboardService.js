import api from "../api";

export const dashboardService = {
  getCurrentUser: async () => {
    const res = await api.get("/auth/me");
    return res.data;
  },

  getCourses: async (page = 1) => {
    const res = await api.get(`/courses?page=${page}`);
    // إعادة البيانات كاملة مع دمج teacher
    return {
      current_page: res.data.current_page,
      per_page: res.data.per_page,
      total: res.data.total,
      last_page: res.data.last_page,
      data: res.data.data.map(course => ({
        id: course.id,
        title: course.title,
        enrollments_count: course.enrollments_count,
        teacher: course.teacher ? {
          id: course.teacher.id,
          full_name: course.teacher.full_name
        } : null
      })),
    };
  },

  getEnrollments: async (page = 1) => {
    const res = await api.get(`/enrollments?page=${page}`);
    return {
      current_page: res.data.current_page,
      per_page: res.data.per_page,
      total: res.data.total,
      last_page: res.data.last_page,
      data: res.data.data.map(en => ({
        id: en.id,
        student_name: en.student?.name,
        course_title: en.course?.title,
        progress: en.progress
      })),
    };
  },

  getSubmissions: async (page = 1) => {
    const res = await api.get(`/assignment-submissions?page=${page}`);
    return {
      current_page: res.data.current_page,
      per_page: res.data.per_page,
      total: res.data.total,
      last_page: res.data.last_page,
      data: res.data.data.map(sub => ({
        id: sub.id,
        student_name: sub.student?.name,
        assignment_title: sub.assignment?.title,
        course_title: sub.course?.title
      })),
    };
  },
};
