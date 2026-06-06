import { useAuthStore } from '../stores/authStore';

const BiodataPage = () => {
  const { user } = useAuthStore();

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Biodata Mahasiswa</h1>
        <p>Informasi pembuat website ini</p>
      </div>

      <div className="biodata-card">
        <div className="biodata-avatar">
          <div className="avatar-large">{user?.nama?.charAt(0) ?? 'M'}</div>
        </div>
        <div className="biodata-info">
          <table className="biodata-table">
            <tbody>
              <tr>
                <td className="biodata-label">Nama Lengkap</td>
                <td>:</td>
                <td className="biodata-value">{user?.nama || 'Nama Mahasiswa'}</td>
              </tr>
              <tr>
                <td className="biodata-label">NIM</td>
                <td>:</td>
                <td className="biodata-value">{user?.nim || '-'}</td>
              </tr>
              <tr>
                <td className="biodata-label">Program Studi</td>
                <td>:</td>
                <td className="biodata-value">D-4 Teknik Informatika</td>
              </tr>
              <tr>
                <td className="biodata-label">Fakultas</td>
                <td>:</td>
                <td className="biodata-value">Sekolah Vokasi</td>
              </tr>
              <tr>
                <td className="biodata-label">Universitas</td>
                <td>:</td>
                <td className="biodata-value">Universitas Harkat Negeri</td>
              </tr>
              <tr>
                <td className="biodata-label">Semester</td>
                <td>:</td>
                <td className="biodata-value">1 (Genap)</td>
              </tr>
              <tr>
                <td className="biodata-label">Mata Kuliah</td>
                <td>:</td>
                <td className="biodata-value">Pemrograman Web 2</td>
              </tr>
              <tr>
                <td className="biodata-label">Dosen</td>
                <td>:</td>
                <td className="biodata-value">Jamal Apriadi, S.Kom.</td>
              </tr>
              <tr>
                <td className="biodata-label">Tahun Akademik</td>
                <td>:</td>
                <td className="biodata-value">2025/2026</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="project-info-card">
        <h2>Tentang Project</h2>
        <p>
          Project <strong>Event Management System</strong> ini dibuat sebagai tugas Ujian Akhir Semester
          Genap mata kuliah Pemrograman Web 2. Dibangun menggunakan teknologi modern full-stack:
        </p>
        <div className="tech-stack">
          <span className="tech-badge react">⚛️ React + TypeScript</span>
          <span className="tech-badge express">🟢 Express + TypeScript</span>
          <span className="tech-badge prisma">🔷 Prisma ORM</span>
          <span className="tech-badge zustand">🐻 Zustand</span>
          <span className="tech-badge vercel">▲ Vercel</span>
        </div>
      </div>
    </div>
  );
};

export default BiodataPage;
