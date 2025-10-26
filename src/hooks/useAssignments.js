import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { assignmentService } from "../services/assignmentService";

// 🟢 جلب الواجبات
export const useAssignments = (params = {}) => {
  return useQuery({
    queryKey: ["assignments", params],
    queryFn: () => assignmentService.getAssignments(params),
    keepPreviousData: true,
    staleTime: 5 * 60 * 1000,
  });
};

// 🔵 جلب واجب محدد
export const useAssignment = (id) => {
  return useQuery({
    queryKey: ["assignment", id],
    queryFn: () => assignmentService.getAssignment(id),
    enabled: !!id,
  });
};

// 🟩 إنشاء واجب
export const useCreateAssignment = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => assignmentService.createAssignment(data),
    onSuccess: () => queryClient.invalidateQueries(["assignments"]),
    ...options,
  });
};

// 🟧 تعديل واجب
export const useUpdateAssignment = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => assignmentService.updateAssignment(id, data),
    onSuccess: () => queryClient.invalidateQueries(["assignments"]),
    ...options,
  });
};

// 🟥 حذف واجب
export const useDeleteAssignment = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => assignmentService.deleteAssignment(id),
    onSuccess: () => queryClient.invalidateQueries(["assignments"]),
    ...options,
  });
};
