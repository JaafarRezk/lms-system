import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { lessonProgressService } from '../services/lessonProgressService';

export const useLessonProgress = (params) => {
  return useQuery({
    queryKey: ['lessonProgress', params],
    queryFn: () => lessonProgressService.getProgress(params),
    enabled: !!params.lesson_id,
  });
};

export const useMarkProgress = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => lessonProgressService.markProgress(data.lessonId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['lessonProgress', { lesson_id: variables.lessonId }],
      });
    },
  });
};
