import { Router, Request, Response } from 'express';
import prisma from '../prisma';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// GET /api/pembicara - Public
router.get('/', async (_req: Request, res: Response) => {
  try {
    const pembicara = await prisma.pembicara.findMany({
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { events: true } } },
    });
    return res.json(pembicara);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data pembicara', error });
  }
});

// GET /api/pembicara/:id - Public
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    const pembicara = await prisma.pembicara.findUnique({
      where: { id },
      include: { events: true },
    });
    if (!pembicara) return res.status(404).json({ message: 'Pembicara tidak ditemukan' });
    return res.json(pembicara);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data pembicara', error });
  }
});

// POST /api/pembicara - Protected
router.post('/', authenticate, async (req: Request, res: Response) => {
  try {
    const { nama, email, bio, foto } = req.body;
    if (!nama || !email) return res.status(400).json({ message: 'Nama dan email wajib diisi' });
    const pembicara = await prisma.pembicara.create({
      data: { nama, email, bio, foto },
    });
    return res.status(201).json(pembicara);
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ message: 'Email sudah digunakan' });
    }
    return res.status(500).json({ message: 'Gagal membuat pembicara', error });
  }
});

// PUT /api/pembicara/:id - Protected
router.put('/:id', authenticate, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    const { nama, email, bio, foto } = req.body;
    if (!nama || !email) return res.status(400).json({ message: 'Nama dan email wajib diisi' });
    const pembicara = await prisma.pembicara.update({
      where: { id },
      data: { nama, email, bio, foto },
    });
    return res.json(pembicara);
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ message: 'Email sudah digunakan' });
    }
    return res.status(500).json({ message: 'Gagal mengupdate pembicara', error });
  }
});

// DELETE /api/pembicara/:id - Protected
router.delete('/:id', authenticate, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    await prisma.pembicara.delete({ where: { id } });
    return res.json({ message: 'Pembicara berhasil dihapus' });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menghapus pembicara', error });
  }
});

export default router;
