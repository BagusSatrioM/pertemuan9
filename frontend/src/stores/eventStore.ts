import { create } from 'zustand';
import type { Event, EventPayload } from '../types';
import { eventApi } from '../api/eventApi';

interface EventState {
  events: Event[];
  isLoading: boolean;
  error: string | null;
  fetchEvents: () => Promise<void>;
  createEvent: (data: EventPayload) => Promise<boolean>;
  updateEvent: (id: number, data: EventPayload) => Promise<boolean>;
  deleteEvent: (id: number) => Promise<boolean>;
  clearError: () => void;
}

export const useEventStore = create<EventState>((set, get) => ({
  events: [],
  isLoading: false,
  error: null,

  fetchEvents: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await eventApi.getAll();
      set({ events: res.data, isLoading: false });
    } catch {
      set({ error: 'Gagal memuat event', isLoading: false });
    }
  },

  createEvent: async (data) => {
    try {
      const res = await eventApi.create(data);
      set({ events: [res.data, ...get().events] });
      return true;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal membuat event' });
      return false;
    }
  },

  updateEvent: async (id, data) => {
    try {
      const res = await eventApi.update(id, data);
      set({ events: get().events.map((e) => (e.id === id ? res.data : e)) });
      return true;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal mengupdate event' });
      return false;
    }
  },

  deleteEvent: async (id) => {
    try {
      await eventApi.delete(id);
      set({ events: get().events.filter((e) => e.id !== id) });
      return true;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal menghapus event' });
      return false;
    }
  },

  clearError: () => set({ error: null }),
}));
