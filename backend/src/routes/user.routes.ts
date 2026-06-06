import { Router, Response } from 'express';
import bcrypt from 'bcrypt';
import prisma from '../prisma';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// Apply auth middleware to all user CRUD endpoints
router.use(authenticate);

// GET /api/users - Get all users
router.get('/', async (_req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        nim: true,
        nama: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data user', error });
  }
});

// GET /api/users/:id - Get user by ID
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id as string);
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        nim: true,
        nama: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: 'User tidak ditemukan' });
    }

    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data user', error });
  }
});

// POST /api/users - Create user
router.post('/', async (req, res) => {
  try {
    const { nim, nama, password } = req.body;

    if (!nim || !nama || !password) {
      return res.status(400).json({ message: 'NIM, Nama, dan Password wajib diisi' });
    }

    const existingUser = await prisma.user.findUnique({
      where: { nim },
    });

    if (existingUser) {
      return res.status(409).json({ message: 'NIM sudah terdaftar' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        nim,
        nama,
        password: hashedPassword,
      },
      select: {
        id: true,
        nim: true,
        nama: true,
        createdAt: true,
      },
    });

    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal membuat user', error });
  }
});

// PUT /api/users/:id - Update user
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id as string);
    const { nim, nama, password } = req.body;

    if (!nim || !nama) {
      return res.status(400).json({ message: 'NIM dan Nama wajib diisi' });
    }

    // Check if NIM is already used by another user
    const existingUser = await prisma.user.findUnique({
      where: { nim },
    });

    if (existingUser && existingUser.id !== id) {
      return res.status(409).json({ message: 'NIM sudah digunakan oleh user lain' });
    }

    const updateData: any = {
      nim,
      nama,
    };

    if (password && password.trim() !== '') {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const user = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        nim: true,
        nama: true,
        updatedAt: true,
      },
    });

    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengupdate user', error });
  }
});

// DELETE /api/users/:id - Delete user
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id as string);
    await prisma.user.delete({
      where: { id },
    });
    return res.json({ message: 'User berhasil dihapus' });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menghapus user', error });
  }
});

export default router;
