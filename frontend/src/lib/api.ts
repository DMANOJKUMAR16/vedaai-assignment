import axios from 'axios';
import { Assignment, GeneratedPaper, ApiResponse, CreateAssignmentForm } from '@/types';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  timeout: 30000,
});

// Assignments
export const assignmentsApi = {
  getAll: () => api.get<ApiResponse<Assignment[]>>('/api/assignments'),
  getById: (id: string) => api.get<ApiResponse<Assignment>>(`/api/assignments/${id}`),
  create: (formData: FormData) =>
    api.post<ApiResponse<Assignment>>('/api/assignments', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  delete: (id: string) => api.delete<ApiResponse<null>>(`/api/assignments/${id}`),
  getOutput: (id: string) => api.get<ApiResponse<GeneratedPaper>>(`/api/assignments/${id}/output`),
  regenerate: (id: string) => api.post<ApiResponse<null>>(`/api/assignments/${id}/regenerate`),
};

export const buildFormData = (form: CreateAssignmentForm): FormData => {
  const fd = new FormData();
  fd.append('title', form.title);
  if (form.subject) fd.append('subject', form.subject);
  if (form.className) fd.append('className', form.className);
  if (form.schoolName) fd.append('schoolName', form.schoolName);
  if (form.dueDate) fd.append('dueDate', form.dueDate);
  fd.append('questionTypes', JSON.stringify(form.questionTypes));
  if (form.additionalInstructions) fd.append('additionalInstructions', form.additionalInstructions);
  if (form.file) fd.append('file', form.file);
  return fd;
};

export default api;
