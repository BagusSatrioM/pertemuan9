import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { useCategoryStore } from '../stores/categoryStore';
import { usePembicaraStore } from '../stores/pembicaraStore';
import { useEventStore } from '../stores/eventStore';

const DashboardPage = () => {
  const { user } = useAuthStore();
  const { categories, fetchCategories } = useCategoryStore();
  const { pembicara, fetchPembicara } = usePembicaraStore();
  const { events, fetchEvents } = useEventStore();

  useEffect(() => {
    fetchCategories();
    fetchPembicara();
    fetchEvents();
  }, []);

  const upcomingEvents = events.filter(
    (e) => new Date(e.tanggal) >= new Date()
  ).length;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Selamat datang, <strong>{user?.nama}</strong>! 👋</p>
      </div>

      <div className="stats-grid">
        <Link to="/categories" className="stat-card">
          <div className="stat-icon">📂</div>
          <div className="stat-info">
            <span className="stat-number">{categories.length}</span>
            <span className="stat-label">Total Kategori</span>
          </div>
        </Link>
        <Link to="/pembicara" className="stat-card">
          <div className="stat-icon">🎤</div>
          <div className="stat-info">
            <span className="stat-number">{pembicara.length}</span>
            <span className="stat-label">Total Pembicara</span>
          </div>
        </Link>
        <Link to="/events" className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-info">
            <span className="stat-number">{events.length}</span>
            <span className="stat-label">Total Event</span>
          </div>
        </Link>
        <div className="stat-card">
          <div className="stat-icon">🔮</div>
          <div className="stat-info">
            <span className="stat-number">{upcomingEvents}</span>
            <span className="stat-label">Event Mendatang</span>
          </div>
        </div>
      </div>

      <div className="dashboard-recent">
        <h2>Event Terbaru</h2>
        {events.length === 0 ? (
          <div className="empty-state">
            <p>Belum ada event. <Link to="/events">Tambah event pertama</Link></p>
          </div>
        ) : (
          <div className="event-list-mini">
            {events.slice(0, 5).map((event) => (
              <div key={event.id} className="event-mini-card">
                <div className="event-mini-info">
                  <strong>{event.nama}</strong>
                  <span>{event.category?.nama}</span>
                </div>
                <div className="event-mini-meta">
                  <span>📍 {event.lokasi}</span>
                  <span>📅 {new Date(event.tanggal).toLocaleDateString('id-ID')}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
