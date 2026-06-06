import { useEffect, useState } from 'react';
import { useUserStore } from '../stores/userStore';
import type { User, UserPayload } from '../types';
import Modal from '../components/Modal';

const UserPage = () => {
  const { users, isLoading, error, fetchUsers, addUser, editUser, removeUser } = useUserStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<User | null>(null);
  const [form, setForm] = useState<UserPayload>({ nim: '', nama: '', password: '' });
  const [successMsg, setSuccessMsg] = useState('');
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const openAdd = () => {
    setEditingItem(null);
    setForm({ nim: '', nama: '', password: '' });
    setLocalError('');
    setIsModalOpen(true);
  };

  const openEdit = (item: User) => {
    setEditingItem(item);
    setForm({ nim: item.nim, nama: item.nama, password: '' });
    setLocalError('');
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');

    if (!editingItem && !form.password) {
      setLocalError('Password wajib diisi untuk user baru');
      return;
    }

    let ok = false;
    if (editingItem) {
      ok = await editUser(editingItem.id, form);
    } else {
      ok = await addUser(form);
    }

    if (ok) {
      setIsModalOpen(false);
      setSuccessMsg(editingItem ? 'User berhasil diupdate!' : 'User berhasil ditambahkan!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } else {
      setLocalError(error || 'Terjadi kesalahan');
    }
  };

  const handleDelete = async (id: number, nama: string) => {
    if (!confirm(`Hapus user "${nama}"?`)) return;
    const ok = await removeUser(id);
    if (ok) {
      setSuccessMsg('User berhasil dihapus!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Manajemen User</h1>
          <p>Kelola data mahasiswa/pengguna sistem</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ Tambah User</button>
      </div>

      {successMsg && <div className="alert alert-success">{successMsg}</div>}
      {(localError || error) && <div className="alert alert-error">{localError || error}</div>}

      {isLoading ? (
        <div className="loading">Memuat data...</div>
      ) : users.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <p>Belum ada user. Tambahkan user pertama Anda!</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>No</th>
                <th>NIM</th>
                <th>Nama Lengkap</th>
                <th>Tanggal Dibuat</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, idx) => (
                <tr key={user.id}>
                  <td>{idx + 1}</td>
                  <td><strong>{user.nim}</strong></td>
                  <td>{user.nama}</td>
                  <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString('id-ID', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  }) : '-'}</td>
                  <td className="action-cell">
                    <button className="btn-edit" onClick={() => openEdit(user)}>✏️ Edit</button>
                    <button className="btn-delete" onClick={() => handleDelete(user.id, user.nama)}>🗑️ Hapus</button>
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
        title={editingItem ? 'Edit User' : 'Tambah User'}
      >
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>NIM *</label>
            <input
              type="text"
              placeholder="Masukkan NIM (contoh: 22001001)"
              value={form.nim}
              onChange={(e) => setForm({ ...form, nim: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Nama Lengkap *</label>
            <input
              type="text"
              placeholder="Masukkan Nama Lengkap"
              value={form.nama}
              onChange={(e) => setForm({ ...form, nama: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>{editingItem ? 'Password Baru (kosongkan jika tidak ingin diubah)' : 'Password *'}</label>
            <input
              type="password"
              placeholder={editingItem ? 'Masukkan password baru jika ingin diubah' : 'Masukkan password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required={!editingItem}
            />
          </div>
          {localError && <div className="alert alert-error">{localError}</div>}
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Batal</button>
            <button type="submit" className="btn-primary">{editingItem ? 'Simpan' : 'Tambah'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default UserPage;
