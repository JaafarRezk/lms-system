import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getLessons, markLessonProgress } from '../services/lessonsService';

export const useLessons = (courseId?: number) =>
  useQuery({
    queryKey: ['lessons', courseId],
    queryFn: () => getLessons(courseId),
  });

export const useMarkLessonProgress = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => markLessonProgress(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['lessons'] }),
  });
};
