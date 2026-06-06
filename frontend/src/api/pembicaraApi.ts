import api from './axios';
import type { Pembicara, PembicaraPayload } from '../types';

export const pembicaraApi = {
  getAll: () => api.get<Pembicara[]>('/pembicara'),
  getById: (id: number) => api.get<Pembicara>(`/pembicara/${id}`),
  create: (data: PembicaraPayload) => api.post<Pembicara>('/pembicara', data),
  update: (id: number, data: PembicaraPayload) => api.put<Pembicara>(`/pembicara/${id}`, data),
  delete: (id: number) => api.delete(`/pembicara/${id}`),
};
