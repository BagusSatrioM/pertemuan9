import { create } from 'zustand';
import type { User, UserPayload } from '../types';
import * as userApi from '../api/userApi';

interface UserState {
  users: User[];
  isLoading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
  addUser: (data: UserPayload) => Promise<boolean>;
  editUser: (id: number, data: UserPayload) => Promise<boolean>;
  removeUser: (id: number) => Promise<boolean>;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  isLoading: false,
  error: null,

  fetchUsers: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await userApi.getUsers();
      set({ users: response.data, isLoading: false });
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal mengambil data user', isLoading: false });
    }
  },

  addUser: async (data: UserPayload) => {
    set({ isLoading: true, error: null });
    try {
      const response = await userApi.createUser(data);
      set({ users: [response.data, ...get().users], isLoading: false });
      return true;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal menambahkan user', isLoading: false });
      return false;
    }
  },

  editUser: async (id: number, data: UserPayload) => {
    set({ isLoading: true, error: null });
    try {
      const response = await userApi.updateUser(id, data);
      set({
        users: get().users.map((u) => (u.id === id ? response.data : u)),
        isLoading: false,
      });
      return true;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal mengupdate user', isLoading: false });
      return false;
    }
  },

  removeUser: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      await userApi.deleteUser(id);
      set({
        users: get().users.filter((u) => u.id !== id),
        isLoading: false,
      });
      return true;
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      set({ error: msg || 'Gagal menghapus user', isLoading: false });
      return false;
    }
  },
}));
