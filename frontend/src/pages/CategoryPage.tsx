import { useEffect, useState } from 'react';
import { useCategoryStore } from '../stores/categoryStore';
import type { CategoryEvent, CategoryPayload } from '../types';
import Modal from '../components/Modal';

const CategoryPage = () => {
  const { categories, isLoading, error, fetchCategories, createCategory, updateCategory, deleteCategory, clearError } =
    useCategoryStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CategoryEvent | null>(null);
  const [form, setForm] = useState<CategoryPayload>({ nama: '', deskripsi: '' });
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => { fetchCategories(); }, []);

  const openAdd = () => {
    setEditingItem(null);
    setForm({ nama: '', deskripsi: '' });
    setIsModalOpen(true);
  };

  const openEdit = (item: CategoryEvent) => {
    setEditingItem(item);
    setForm({ nama: item.nama, deskripsi: item.deskripsi || '' });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    let ok = false;
    if (editingItem) {
      ok = await updateCategory(editingItem.id, form);
    } else {
      ok = await createCategory(form);
    }
    if (ok) {
      setIsModalOpen(false);
      setSuccessMsg(editingItem ? 'Kategori berhasil diupdate!' : 'Kategori berhasil ditambahkan!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  const handleDelete = async (id: number, nama: string) => {
    if (!confirm(`Hapus kategori "${nama}"?`)) return;
    const ok = await deleteCategory(id);
    if (ok) {
      setSuccessMsg('Kategori berhasil dihapus!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Kategori Event</h1>
          <p>Kelola kategori untuk event Anda</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ Tambah Kategori</button>
      </div>

      {successMsg && <div className="alert alert-success">{successMsg}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {isLoading ? (
        <div className="loading">Memuat data...</div>
      ) : categories.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📂</div>
          <p>Belum ada kategori. Tambahkan kategori pertama Anda!</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama Kategori</th>
                <th>Deskripsi</th>
                <th>Jumlah Event</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat, idx) => (
                <tr key={cat.id}>
                  <td>{idx + 1}</td>
                  <td><strong>{cat.nama}</strong></td>
                  <td>{cat.deskripsi || '-'}</td>
                  <td><span className="badge">{cat._count?.events ?? 0} Event</span></td>
                  <td className="action-cell">
                    <button className="btn-edit" onClick={() => openEdit(cat)}>✏️ Edit</button>
                    <button className="btn-delete" onClick={() => handleDelete(cat.id, cat.nama)}>🗑️ Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Kategori' : 'Tambah Kategori'}
      >
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Nama Kategori *</label>
            <input
              type="text"
              placeholder="Contoh: Seminar, Workshop, Konferensi"
              value={form.nama}
              onChange={(e) => setForm({ ...form, nama: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Deskripsi</label>
            <textarea
              placeholder="Deskripsi kategori (opsional)"
              value={form.deskripsi}
              onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
              rows={3}
            />
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Batal</button>
            <button type="submit" className="btn-primary">{editingItem ? 'Simpan' : 'Tambah'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CategoryPage;
