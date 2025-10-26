import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { lessonService } from "../services/lessonService";

// 🟢 جلب الدروس مع pagination
export const useLessons = (course_id, page = 1) => {
  return useQuery({
    queryKey: ["lessons", course_id, page],
    queryFn: () => lessonService.getLessons(course_id, page),
    enabled: !!course_id,
    keepPreviousData: true,
    staleTime: 5 * 60 * 1000,
  });
};

// 🟩 إنشاء درس
export const useCreateLesson = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => lessonService.createLesson(data),
    ...options,
  });
};

// 🟧 تعديل درس
export const useUpdateLesson = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => lessonService.updateLesson(id, data),
    ...options,
  });
};

// 🟥 حذف درس
export const useDeleteLesson = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => lessonService.deleteLesson(id),
    ...options,
  });
};
