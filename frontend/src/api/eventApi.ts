import api from './axios';
import type { Event, EventPayload } from '../types';

export const eventApi = {
  getAll: () => api.get<Event[]>('/events'),
  getById: (id: number) => api.get<Event>(`/events/${id}`),
  create: (data: EventPayload) => api.post<Event>('/events', data),
  update: (id: number, data: EventPayload) => api.put<Event>(`/events/${id}`, data),
  delete: (id: number) => api.delete(`/events/${id}`),
};
