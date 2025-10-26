// services/coursesService.ts
import api from "../constants/api";

// جلب كل الكورسات
export const getCourses = async () => {
  const res = await api.get("/courses");
  return res.data; // يفترض أن الاستجابة تحتوي على pagination + data
};

// جلب تفاصيل كورس معين
export const getCourseById = async (id: number) => {
  const res = await api.get(`/courses/${id}`);
  return res.data;
};

// تسجيل الطالب في كورس
export const enrollInCourse = async (courseId: number, studentId: number) => {
  const res = await api.post(`/courses/${courseId}/enroll`, { student_id: studentId });
  return res.data;
};

export const getEnrollments = async (studentId: number) => {
  const res = await api.get('/enrollments', { params: { student_id: studentId } });
  return res.data.data || res.data; // حسب شكل الاستجابة
};