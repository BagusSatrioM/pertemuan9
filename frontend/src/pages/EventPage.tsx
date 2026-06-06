import { useEffect, useState } from 'react';
import { useEventStore } from '../stores/eventStore';
import { useCategoryStore } from '../stores/categoryStore';
import { usePembicaraStore } from '../stores/pembicaraStore';
import type { Event, EventPayload } from '../types';
import Modal from '../components/Modal';

const EMPTY_FORM: EventPayload = {
  nama: '', deskripsi: '', tanggal: '', lokasi: '', kapasitas: 0, categoryId: 0, pembicaraId: 0,
};

const EventPage = () => {
  const { events, isLoading, error, fetchEvents, createEvent, updateEvent, deleteEvent, clearError } = useEventStore();
  const { categories, fetchCategories } = useCategoryStore();
  const { pembicara, fetchPembicara } = usePembicaraStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Event | null>(null);
  const [form, setForm] = useState<EventPayload>(EMPTY_FORM);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetchEvents();
    fetchCategories();
    fetchPembicara();
  }, []);

  const openAdd = () => {
    setEditingItem(null);
    setForm(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const openEdit = (item: Event) => {
    setEditingItem(item);
    setForm({
      nama: item.nama,
      deskripsi: item.deskripsi || '',
      tanggal: item.tanggal.substring(0, 16),
      lokasi: item.lokasi,
      kapasitas: item.kapasitas,
      categoryId: item.categoryId,
      pembicaraId: item.pembicaraId,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    let ok = false;
    if (editingItem) {
      ok = await updateEvent(editingItem.id, form);
    } else {
      ok = await createEvent(form);
    }
    if (ok) {
      setIsModalOpen(false);
      setSuccessMsg(editingItem ? 'Event berhasil diupdate!' : 'Event berhasil ditambahkan!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  const handleDelete = async (id: number, nama: string) => {
    if (!confirm(`Hapus event "${nama}"?`)) return;
    const ok = await deleteEvent(id);
    if (ok) {
      setSuccessMsg('Event berhasil dihapus!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Event</h1>
          <p>Kelola semua event yang tersedia</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ Tambah Event</button>
      </div>

      {successMsg && <div className="alert alert-success">{successMsg}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {isLoading ? (
        <div className="loading">Memuat data...</div>
      ) : events.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📅</div>
          <p>Belum ada event. Tambahkan event pertama!</p>
        </div>
      ) : (
        <div className="event-cards-grid">
          {events.map((event) => (
            <div key={event.id} className="event-card">
              <div className="event-card-header">
                <span className="event-category-badge">{event.category?.nama}</span>
                <div className="event-card-actions">
                  <button className="btn-edit-sm" onClick={() => openEdit(event)}>✏️</button>
                  <button className="btn-delete-sm" onClick={() => handleDelete(event.id, event.nama)}>🗑️</button>
                </div>
              </div>
              <h3 className="event-card-title">{event.nama}</h3>
              {event.deskripsi && <p className="event-card-desc">{event.deskripsi}</p>}
              <div className="event-card-meta">
                <div className="meta-item">
                  📅 {new Date(event.tanggal).toLocaleDateString('id-ID', {
                    day: 'numeric', month: 'long', year: 'numeric',
                    hour: '2-digit', minute: '2-digit',
                  })}
                </div>
                <div className="meta-item">📍 {event.lokasi}</div>
                <div className="meta-item">👥 Kapasitas: {event.kapasitas}</div>
                <div className="meta-item">🎤 {event.pembicara?.nama}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Event' : 'Tambah Event'}
      >
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Nama Event *</label>
            <input type="text" placeholder="Nama event" value={form.nama}
              onChange={(e) => setForm({ ...form, nama: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Deskripsi</label>
            <textarea placeholder="Deskripsi event" value={form.deskripsi}
              onChange={(e) => setForm({ ...form, deskripsi: e.target.value })} rows={2} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Tanggal &amp; Waktu *</label>
              <input type="datetime-local" value={form.tanggal}
                onChange={(e) => setForm({ ...form, tanggal: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Kapasitas *</label>
              <input type="number" placeholder="0" min="1" value={form.kapasitas || ''}
                onChange={(e) => setForm({ ...form, kapasitas: parseInt(e.target.value) })} required />
            </div>
          </div>
          <div className="form-group">
            <label>Lokasi *</label>
            <input type="text" placeholder="Lokasi pelaksanaan" value={form.lokasi}
              onChange={(e) => setForm({ ...form, lokasi: e.target.value })} required />
          </div>
          {/* Dropdown Dinamis - Kategori */}
          <div className="form-group">
            <label>Kategori Event *</label>
            <select
              value={form.categoryId || ''}
              onChange={(e) => setForm({ ...form, categoryId: parseInt(e.target.value) })}
              required
            >
              <option value="">-- Pilih Kategori --</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.nama}</option>
              ))}
            </select>
          </div>
          {/* Dropdown Dinamis - Pembicara */}
          <div className="form-group">
            <label>Pembicara *</label>
            <select
              value={form.pembicaraId || ''}
              onChange={(e) => setForm({ ...form, pembicaraId: parseInt(e.target.value) })}
              required
            >
              <option value="">-- Pilih Pembicara --</option>
              {pembicara.map((p) => (
                <option key={p.id} value={p.id}>{p.nama} — {p.email}</option>
              ))}
            </select>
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

export default EventPage;
