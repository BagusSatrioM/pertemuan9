import { Router, Request, Response } from 'express';
import prisma from '../prisma';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// GET /api/categories - Get all categories (Public)
router.get('/', async (_req: Request, res: Response) => {
  try {
    const categories = await prisma.categoryEvent.findMany({
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { events: true } } },
    });
    return res.json(categories);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data kategori', error });
  }
});

// GET /api/categories/:id - Get category by ID (Public)
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    const category = await prisma.categoryEvent.findUnique({
      where: { id },
      include: { events: true },
    });
    if (!category) return res.status(404).json({ message: 'Kategori tidak ditemukan' });
    return res.json(category);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data kategori', error });
  }
});

// POST /api/categories - Create category (Protected)
router.post('/', authenticate, async (req: Request, res: Response) => {
  try {
    const { nama, deskripsi } = req.body;
    if (!nama) return res.status(400).json({ message: 'Nama kategori wajib diisi' });
    const category = await prisma.categoryEvent.create({
      data: { nama, deskripsi },
    });
    return res.status(201).json(category);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal membuat kategori', error });
  }
});

// PUT /api/categories/:id - Update category (Protected)
router.put('/:id', authenticate, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    const { nama, deskripsi } = req.body;
    if (!nama) return res.status(400).json({ message: 'Nama kategori wajib diisi' });
    const category = await prisma.categoryEvent.update({
      where: { id },
      data: { nama, deskripsi },
    });
    return res.json(category);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengupdate kategori', error });
  }
});

// DELETE /api/categories/:id - Delete category (Protected)
router.delete('/:id', authenticate, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    await prisma.categoryEvent.delete({ where: { id } });
    return res.json({ message: 'Kategori berhasil dihapus' });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menghapus kategori', error });
  }
});

export default router;
