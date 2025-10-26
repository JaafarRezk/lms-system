import api from '../constants/api';

export const getAssignments = async () => {
  const res = await api.get('/assignments');
  return res.data.data;
};

export const submitAssignment = async (
  assignmentId: number,
  payload: FormData
) => {
  const res = await api.post(`/assignments/${assignmentId}/submit`, payload, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};
