import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getAssignments,
  submitAssignment,
} from '../services/assignmentsService';

export const useAssignments = () =>
  useQuery({
    queryKey: ['assignments'],
    queryFn: getAssignments,
  });

export const useSubmitAssignment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: FormData }) =>
      submitAssignment(id, payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['assignments'] }),
  });
};
