// hooks/useCourses.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCourses, getCourseById, enrollInCourse ,getEnrollments   } from "../services/coursesService";

export const useCourses = () =>
  useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

export const useCourse = (id: number) =>
  useQuery({
    queryKey: ["course", id],
    queryFn: () => getCourseById(id),
  });

export const useEnrollInCourse = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ courseId, studentId }: { courseId: number, studentId: number }) => enrollInCourse(courseId, studentId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['enrollments'] }),
  });
};

export const useEnrollments = (studentId: number) =>
  useQuery({
    queryKey: ["enrollments", studentId],
    queryFn: () => getEnrollments(studentId),
    staleTime: 1000 * 60 * 5, // 5 دقائق لتقليل طلبات الشبكة
  });