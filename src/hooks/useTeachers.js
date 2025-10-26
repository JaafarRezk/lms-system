import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { teachersService } from "../services/teachersService";

// جلب كل المعلمين
export const useTeachers = () => {
  return useQuery({
    queryKey: ["teachers"],
    queryFn: teachersService.fetchTeachers,
  });
};

// إنشاء معلم
export const useCreateTeacher = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: teachersService.createTeacher,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teachers"] }),
  });
};

// تحديث معلم
export const useUpdateTeacher = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => teachersService.updateTeacher(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teachers"] }),
  });
};

// حذف معلم
export const useDeleteTeacher = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: teachersService.deleteTeacher,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teachers"] }),
  });
};
