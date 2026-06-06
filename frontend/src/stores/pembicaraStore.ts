import { create } from 'zustand';
import type { Pembicara, PembicaraPayload } from '../types';
import { pembicaraApi } from '../api/pembicaraApi';

interface PembicaraState {
  pembicara: Pembicara[];
  isLoading: boolean;
  error: string | null;
  fetchPembicara: () => Promise<void>;
  createPembicara: (data: PembicaraPayload) => Promise<boolean>;
  updatePembicara: (id: number, data: PembicaraPayload) => Promise<boolean>;
  deletePembicara: (id: number) => Promise<boolean>;
  clearError: () => void;
}

export const usePembicaraStore = create<PembicaraState>((set, get) => ({
  pembicara: [],
  isLoading: false,
  error: null,

  fetchPembicara: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await pembicaraApi.getAll();
      set({ pembicara: res.data, isLoading: false });
    } catch {
      set({ error: 'Gagal memuat pembicara', isLoading: false });
    }
  },

  createPembicara: async (data) => {
    try {
      const res = await pembicaraApi.create(data);
      set({ pembicara: [res.data, ...get().pembicara] });
      return true;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal membuat pembicara' });
      return false;
    }
  },

  updatePembicara: async (id, data) => {
    try {
      const res = await pembicaraApi.update(id, data);
      set({ pembicara: get().pembicara.map((p) => (p.id === id ? res.data : p)) });
      return true;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal mengupdate pembicara' });
      return false;
    }
  },

  deletePembicara: async (id) => {
    try {
      await pembicaraApi.delete(id);
      set({ pembicara: get().pembicara.filter((p) => p.id !== id) });
      return true;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal menghapus pembicara' });
      return false;
    }
  },

  clearError: () => set({ error: null }),
}));
