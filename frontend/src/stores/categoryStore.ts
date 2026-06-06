import { create } from 'zustand';
import type { CategoryEvent, CategoryPayload } from '../types';
import { categoryApi } from '../api/categoryApi';

interface CategoryState {
  categories: CategoryEvent[];
  isLoading: boolean;
  error: string | null;
  fetchCategories: () => Promise<void>;
  createCategory: (data: CategoryPayload) => Promise<boolean>;
  updateCategory: (id: number, data: CategoryPayload) => Promise<boolean>;
  deleteCategory: (id: number) => Promise<boolean>;
  clearError: () => void;
}

export const useCategoryStore = create<CategoryState>((set, get) => ({
  categories: [],
  isLoading: false,
  error: null,

  fetchCategories: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await categoryApi.getAll();
      set({ categories: res.data, isLoading: false });
    } catch {
      set({ error: 'Gagal memuat kategori', isLoading: false });
    }
  },

  createCategory: async (data) => {
    try {
      const res = await categoryApi.create(data);
      set({ categories: [res.data, ...get().categories] });
      return true;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal membuat kategori' });
      return false;
    }
  },

  updateCategory: async (id, data) => {
    try {
      const res = await categoryApi.update(id, data);
      set({ categories: get().categories.map((c) => (c.id === id ? res.data : c)) });
      return true;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal mengupdate kategori' });
      return false;
    }
  },

  deleteCategory: async (id) => {
    try {
      await categoryApi.delete(id);
      set({ categories: get().categories.filter((c) => c.id !== id) });
      return true;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal menghapus kategori' });
      return false;
    }
  },

  clearError: () => set({ error: null }),
}));
