import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { submissionService } from "../services/submissionService";

// 🔹 جلب التسليمات (للمعلم/الأدمن)
export const useSubmissions = (filters = {}) =>
  useQuery({
    queryKey: ["submissions", filters],
    queryFn: () => submissionService.getSubmissions(filters),
  });

// 🔹 إرسال واجب (للطالب)
export const useSubmitAssignment = (options = {}) =>
  useMutation({
    mutationFn: ({ assignmentId, data }) =>
      submissionService.submitAssignment(assignmentId, data),
    ...options,
  });

// 🔹 تقييم تسليم (للمعلم/الأدمن)
export const useGradeSubmission = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => submissionService.gradeSubmission(id, data),
    onSuccess: () => queryClient.invalidateQueries(["submissions"]),
    ...options,
  });
};

// 🔹 تحديث تسليم (للطرفين)
export const useUpdateSubmission = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => submissionService.updateSubmission(id, data),
    onSuccess: () => queryClient.invalidateQueries(["submissions"]),
    ...options,
  });
};
