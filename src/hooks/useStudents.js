import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { studentsService } from "../services/studentsService";

// جلب كل الطلاب
export const useStudents = () => {
  return useQuery({
    queryKey: ["students"],
    queryFn: () => studentsService.fetchStudents().then(res => res.data), // نأخذ res.data
  });
};

// إنشاء طالب
export const useCreateStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => studentsService.createStudent(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["students"] }),
  });
};

// تحديث طالب
export const useUpdateStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => studentsService.updateStudent(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["students"] }),
  });
};

// حذف طالب
export const useDeleteStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => studentsService.deleteStudent(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["students"] }),
  });
};
