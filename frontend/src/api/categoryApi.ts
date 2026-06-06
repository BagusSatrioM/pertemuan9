import api from './axios';
import type { CategoryEvent, CategoryPayload } from '../types';

export const categoryApi = {
  getAll: () => api.get<CategoryEvent[]>('/categories'),
  getById: (id: number) => api.get<CategoryEvent>(`/categories/${id}`),
  create: (data: CategoryPayload) => api.post<CategoryEvent>('/categories', data),
  update: (id: number, data: CategoryPayload) => api.put<CategoryEvent>(`/categories/${id}`, data),
  delete: (id: number) => api.delete(`/categories/${id}`),
};
