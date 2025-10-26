import api from '../constants/api';

export const getLessons = async (courseId?: number) => {
  const res = await api.get('/lessons', {
    params: courseId ? { course_id: courseId } : {},
  });
  return res.data.data;
};

export const markLessonProgress = async (lessonId: number) => {
  const res = await api.post(`/lessons/${lessonId}/progress`);
  return res.data;
};
