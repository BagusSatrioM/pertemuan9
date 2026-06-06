import { Router, Request, Response } from 'express';
import prisma from '../prisma';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// GET /api/events - Public
router.get('/', async (_req: Request, res: Response) => {
  try {
    const events = await prisma.event.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        category: true,
        pembicara: true,
      },
    });
    return res.json(events);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data event', error });
  }
});

// GET /api/events/:id - Public
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        category: true,
        pembicara: true,
      },
    });
    if (!event) return res.status(404).json({ message: 'Event tidak ditemukan' });
    return res.json(event);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data event', error });
  }
});

// POST /api/events - Protected
router.post('/', authenticate, async (req: Request, res: Response) => {
  try {
    const { nama, deskripsi, tanggal, lokasi, kapasitas, categoryId, pembicaraId } = req.body;
    if (!nama || !tanggal || !lokasi || !kapasitas || !categoryId || !pembicaraId) {
      return res.status(400).json({ message: 'Semua field wajib diisi' });
    }
    const event = await prisma.event.create({
      data: {
        nama,
        deskripsi,
        tanggal: new Date(tanggal),
        lokasi,
        kapasitas: parseInt(kapasitas),
        categoryId: parseInt(categoryId),
        pembicaraId: parseInt(pembicaraId),
      },
      include: { category: true, pembicara: true },
    });
    return res.status(201).json(event);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal membuat event', error });
  }
});

// PUT /api/events/:id - Protected
router.put('/:id', authenticate, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    const { nama, deskripsi, tanggal, lokasi, kapasitas, categoryId, pembicaraId } = req.body;
    if (!nama || !tanggal || !lokasi || !kapasitas || !categoryId || !pembicaraId) {
      return res.status(400).json({ message: 'Semua field wajib diisi' });
    }
    const event = await prisma.event.update({
      where: { id },
      data: {
        nama,
        deskripsi,
        tanggal: new Date(tanggal),
        lokasi,
        kapasitas: parseInt(kapasitas),
        categoryId: parseInt(categoryId),
        pembicaraId: parseInt(pembicaraId),
      },
      include: { category: true, pembicara: true },
    });
    return res.json(event);
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengupdate event', error });
  }
});

// DELETE /api/events/:id - Protected
router.delete('/:id', authenticate, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    await prisma.event.delete({ where: { id } });
    return res.json({ message: 'Event berhasil dihapus' });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menghapus event', error });
  }
});

export default router;
