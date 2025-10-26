import api from "../api";

export const courseService = {
  // 🟩 جلب قائمة الكورسات مع pagination
  getCourses: async (page = 1) => {
    const res = await api.get(`/courses?page=${page}`);
    return {
      current_page: res.data.current_page,
      last_page: res.data.last_page,
      per_page: res.data.per_page,
      total: res.data.total,
      data: res.data.data.map(course => ({
        id: course.id,
        title: course.title,
        description: course.description,
        category: course.category,
        duration: course.duration,
        status: course.status,
        cover_url: course.cover_url,
        enrollments_count: course.enrollments_count,
        teacher: course.teacher
          ? {
              id: course.teacher.id,
              full_name: course.teacher.full_name,
              email: course.teacher.email,
              profile_photo: course.teacher.profile_photo,
            }
          : null,
        lessons_count: course.lessons?.length || 0,
      })),
    };
  },

  // 🟩 جلب كورس واحد بالتفاصيل
  getCourse: async (id) => {
    const res = await api.get(`/courses/${id}`);
    const course = res.data;
    return {
      id: course.id,
      title: course.title,
      description: course.description,
      category: course.category,
      duration: course.duration,
      status: course.status,
      cover_url: course.cover_url,
      teacher: course.teacher
        ? {
            id: course.teacher.id,
            full_name: course.teacher.full_name,
            email: course.teacher.email,
            profile_photo: course.teacher.profile_photo,
          }
        : null,
      lessons: course.lessons || [],
      quizzes: course.quizzes || [],
      assignments: course.assignments || [],
      enrollments: course.enrollments || [],
    };
  },

  // 🟦 إنشاء كورس جديد (مع رفع صورة)
  createCourse: async (data) => {
    const formData = new FormData();

    // تعبئة البيانات
    formData.append("teacher_id", data.teacher_id);
    formData.append("title", data.title);
    if (data.description) formData.append("description", data.description);
    if (data.category) formData.append("category", data.category);
    if (data.duration) formData.append("duration", data.duration);
    if (data.status) formData.append("status", data.status);

    // رفع الصورة إذا وُجدت
    if (data.cover) {
      formData.append("cover", data.cover);
    }

    const res = await api.post("/courses", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data;
  },

  // 🟧 تعديل كورس (مع إمكانية تغيير الصورة)
  updateCourse: async (id, data) => {
    const formData = new FormData();

    if (data.teacher_id) formData.append("teacher_id", data.teacher_id);
    if (data.title) formData.append("title", data.title);
    if (data.description) formData.append("description", data.description);
    if (data.category) formData.append("category", data.category);
    if (data.duration) formData.append("duration", data.duration);
    if (data.status) formData.append("status", data.status);

    if (data.cover) {
      formData.append("cover", data.cover);
    }

    // Laravel لا يدعم رفع الملفات بـ PUT مباشرة، لذا نستخدم _method=PUT
    formData.append("_method", "PUT");

    const res = await api.post(`/courses/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data;
  },

  // 🟥 حذف كورس
  deleteCourse: async (id) => {
    const res = await api.delete(`/courses/${id}`);
    return res.data;
  },
};

