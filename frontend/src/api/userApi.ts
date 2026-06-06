import api from './axios';
import type { User, UserPayload } from '../types';

export const getUsers = () => api.get<User[]>('/users');
export const getUserById = (id: number) => api.get<User>(`/users/${id}`);
export const createUser = (data: UserPayload) => api.post<User>('/users', data);
export const updateUser = (id: number, data: UserPayload) => api.put<User>(`/users/${id}`, data);
export const deleteUser = (id: number) => api.delete<{ message: string }>(`/users/${id}`);
