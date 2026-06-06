import { Router, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../prisma';
import { authenticate, AuthenticatedRequest } from '../middleware/auth.middleware';

const router = Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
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

    const newUser = await prisma.user.create({
      data: {
        nim,
        nama,
        password: hashedPassword,
      },
    });

    return res.status(201).json({
      message: 'Registrasi berhasil',
      user: {
        id: newUser.id,
        nim: newUser.nim,
        nama: newUser.nama,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Terjadi kesalahan server saat registrasi', error });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { nim, password } = req.body;

    if (!nim || !password) {
      return res.status(400).json({ message: 'NIM dan Password wajib diisi' });
    }

    const user = await prisma.user.findUnique({
      where: { nim },
    });

    if (!user) {
      return res.status(401).json({ message: 'NIM atau Password salah' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'NIM atau Password salah' });
    }

    const token = jwt.sign(
      {
        userId: user.id,
        nim: user.nim,
        nama: user.nama,
      },
      process.env.JWT_SECRET || 'super_secret_key',
      {
        expiresIn: '24h',
      }
    );

    return res.json({
      message: 'Login berhasil',
      token,
      user: {
        id: user.id,
        nim: user.nim,
        nama: user.nama,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Terjadi kesalahan server saat login', error });
  }
});

// GET /api/auth/me
router.get('/me', authenticate, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true,
        nim: true,
        nama: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: 'User tidak ditemukan' });
    }

    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ message: 'Terjadi kesalahan server', error });
  }
});

// POST /api/auth/logout
router.post('/logout', (_req, res) => {
  return res.json({ message: 'Logout berhasil' });
});

export default router;
