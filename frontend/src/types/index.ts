export interface CategoryEvent {
  id: number;
  nama: string;
  deskripsi?: string;
  createdAt: string;
  updatedAt: string;
  _count?: { events: number };
}

export interface Pembicara {
  id: number;
  nama: string;
  email: string;
  bio?: string;
  foto?: string;
  createdAt: string;
  updatedAt: string;
  _count?: { events: number };
}

export interface Event {
  id: number;
  nama: string;
  deskripsi?: string;
  tanggal: string;
  lokasi: string;
  kapasitas: number;
  categoryId: number;
  pembicaraId: number;
  createdAt: string;
  updatedAt: string;
  category: CategoryEvent;
  pembicara: Pembicara;
}

export interface User {
  id: number;
  nim: string;
  nama: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserPayload {
  nim: string;
  nama: string;
  password?: string;
}

export interface LoginPayload {
  nim: string;
  password: string;
}

export interface CategoryPayload {
  nama: string;
  deskripsi?: string;
}

export interface PembicaraPayload {
  nama: string;
  email: string;
  bio?: string;
  foto?: string;
}

export interface EventPayload {
  nama: string;
  deskripsi?: string;
  tanggal: string;
  lokasi: string;
  kapasitas: number;
  categoryId: number;
  pembicaraId: number;
}
