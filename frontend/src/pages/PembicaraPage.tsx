import { useEffect, useState } from 'react';
import { usePembicaraStore } from '../stores/pembicaraStore';
import type { Pembicara, PembicaraPayload } from '../types';
import Modal from '../components/Modal';

const PembicaraPage = () => {
  const { pembicara, isLoading, error, fetchPembicara, createPembicara, updatePembicara, deletePembicara, clearError } =
    usePembicaraStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Pembicara | null>(null);
  const [form, setForm] = useState<PembicaraPayload>({ nama: '', email: '', bio: '', foto: '' });
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => { fetchPembicara(); }, []);

  const openAdd = () => {
    setEditingItem(null);
    setForm({ nama: '', email: '', bio: '', foto: '' });
    setIsModalOpen(true);
  };

  const openEdit = (item: Pembicara) => {
    setEditingItem(item);
    setForm({ nama: item.nama, email: item.email, bio: item.bio || '', foto: item.foto || '' });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    let ok = false;
    if (editingItem) {
      ok = await updatePembicara(editingItem.id, form);
    } else {
      ok = await createPembicara(form);
    }
    if (ok) {
      setIsModalOpen(false);
      setSuccessMsg(editingItem ? 'Pembicara berhasil diupdate!' : 'Pembicara berhasil ditambahkan!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  const handleDelete = async (id: number, nama: string) => {
    if (!confirm(`Hapus pembicara "${nama}"?`)) return;
    const ok = await deletePembicara(id);
    if (ok) {
      setSuccessMsg('Pembicara berhasil dihapus!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Pembicara</h1>
          <p>Kelola data pembicara event</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ Tambah Pembicara</button>
      </div>

      {successMsg && <div className="alert alert-success">{successMsg}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {isLoading ? (
        <div className="loading">Memuat data...</div>
      ) : pembicara.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎤</div>
          <p>Belum ada pembicara. Tambahkan pembicara pertama!</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama</th>
                <th>Email</th>
                <th>Bio</th>
                <th>Jumlah Event</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {pembicara.map((p, idx) => (
                <tr key={p.id}>
                  <td>{idx + 1}</td>
                  <td>
                    <div className="avatar-cell">
                      <div className="avatar">{p.nama.charAt(0)}</div>
                      <strong>{p.nama}</strong>
                    </div>
                  </td>
                  <td>{p.email}</td>
                  <td className="bio-cell">{p.bio || '-'}</td>
                  <td><span className="badge">{p._count?.events ?? 0} Event</span></td>
                  <td className="action-cell">
                    <button className="btn-edit" onClick={() => openEdit(p)}>✏️ Edit</button>
                    <button className="btn-delete" onClick={() => handleDelete(p.id, p.nama)}>🗑️ Hapus</button>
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
        title={editingItem ? 'Edit Pembicara' : 'Tambah Pembicara'}
      >
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Nama *</label>
            <input type="text" placeholder="Nama lengkap" value={form.nama}
              onChange={(e) => setForm({ ...form, nama: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input type="email" placeholder="email@example.com" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Bio</label>
            <textarea placeholder="Deskripsi singkat pembicara" value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={3} />
          </div>
          <div className="form-group">
            <label>URL Foto</label>
            <input type="url" placeholder="https://..." value={form.foto}
              onChange={(e) => setForm({ ...form, foto: e.target.value })} />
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

export default PembicaraPage;
