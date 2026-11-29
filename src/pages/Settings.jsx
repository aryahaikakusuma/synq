import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { Topbar } from '../components/Shell.jsx';
import { Button, Dialog, Segmented, Switch, useFeedback } from '../components/ui.jsx';
import { useStore } from '../state/store.jsx';

const THEMES = [
  { value: 'light', label: 'Terang', side: '#ffffff', main: '#f6f7fb', ink: '#2563eb' },
  { value: 'dark', label: 'Gelap', side: '#1a1f3d', main: '#111428', ink: '#79aeff' },
  { value: 'system', label: 'Ikuti sistem', side: 'linear-gradient(135deg,#ffffff 50%,#1a1f3d 50%)', main: 'linear-gradient(135deg,#f6f7fb 50%,#111428 50%)', ink: '#2563eb' },
];

export const SHORTCUTS = [
  ['Pilih jawaban (kuis)', '1 – 5', 'Hanya saat fokus di soal, tidak pernah saat mengetik. Tidak langsung mengirim.'],
  ['Pilih opsi di grup jawaban', '↑ ↓', 'Navigasi bawaan tombol radio.'],
  ['Buka/tutup jawaban kartu', 'Enter / Spasi', 'Saat tombol kartu difokuskan.'],
  ['Kirim pesan ke tutor', 'Ctrl + Enter', 'Enter menambah baris baru.'],
  ['Tutup panel atau dialog', 'Esc', 'Fokus kembali ke tombol yang membukanya.'],
];

export default function Settings() {
  const { prefs, setPref, dispatch } = useStore();
  const { toast } = useFeedback();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <>
      <Topbar title="Pengaturan" />
      <div className="page page-narrow">
        <div className="page-head">
          <div className="stack" style={{ '--gap': '6px' }}>
            <h2 className="t-page">Pengaturan</h2>
            <p className="t-secondary">Preferensi ini tersimpan di perangkat ini dan tidak mengubah sesi yang sedang berjalan.</p>
          </div>
        </div>

        <section className="settings-group" aria-labelledby="set-look">
          <h2 id="set-look" className="t-section">
            Tema dan gerakan
          </h2>
          <div className="setting">
            <div className="setting-text">
              <strong>Tema</strong>
              <span className="t-meta">Tema tidak berubah sendiri saat kamu berpindah halaman.</span>
            </div>
            <div className="theme-pick" role="radiogroup" aria-label="Tema">
              {THEMES.map((t) => (
                <button key={t.value} type="button" role="radio" aria-checked={prefs.theme === t.value} className="card-press" onClick={() => setPref('theme', t.value)}>
                  <span className="theme-swatch" aria-hidden="true">
                    <i style={{ background: t.side }} />
                    <i style={{ background: t.main, position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 8, top: 10, width: 36, height: 8, borderRadius: 4, background: t.ink }} />
                    </i>
                  </span>
                  <span className="row between">
                    {t.label}
                    {prefs.theme === t.value && <Check size={14} strokeWidth={3} aria-hidden="true" style={{ color: 'var(--action)' }} />}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="setting">
            <div className="setting-text">
              <strong>Gerakan</strong>
              <span className="t-meta">“Kurangi” mengganti animasi kartu dan panel dengan perubahan langsung. Instruksi tetap utuh.</span>
            </div>
            <Segmented
              label="Gerakan"
              value={prefs.motion}
              onChange={(v) => setPref('motion', v)}
              options={[
                { value: 'system', label: 'Ikuti sistem' },
                { value: 'reduce', label: 'Kurangi' },
              ]}
            />
          </div>
          <div className="setting">
            <div className="setting-text">
              <strong>Sidebar</strong>
              <span className="t-meta">Di layar lebar. Layar lebih kecil memakai rel atau menu.</span>
            </div>
            <Segmented
              label="Sidebar"
              value={prefs.sidebar}
              onChange={(v) => setPref('sidebar', v)}
              options={[
                { value: 'expanded', label: 'Terbuka' },
                { value: 'rail', label: 'Ringkas' },
              ]}
            />
          </div>
        </section>

        <section className="settings-group" aria-labelledby="set-lang">
          <h2 id="set-lang" className="t-section">
            Bahasa dan aksesibilitas
          </h2>
          <div className="setting">
            <label className="setting-text" htmlFor="lang">
              <strong>Bahasa antarmuka</strong>
              <span className="t-meta">Judul sumber dan istilah teknis tidak diterjemahkan.</span>
            </label>
            <select id="lang" className="select" style={{ width: 220 }} value={prefs.language} onChange={(e) => setPref('language', e.target.value)}>
              <option value="id">Bahasa Indonesia</option>
              <option value="en" disabled>
                English (belum tersedia)
              </option>
            </select>
          </div>
        </section>

        <section className="settings-group" aria-labelledby="set-keys">
          <h2 id="set-keys" className="t-section">
            Pintasan keyboard
          </h2>
          <div className="setting">
            <label className="setting-text" htmlFor="sw-keys">
              <strong>Pintasan satu tombol</strong>
              <span className="t-meta">Angka 1–5 untuk memilih jawaban. Tidak aktif saat kamu mengetik.</span>
            </label>
            <Switch id="sw-keys" checked={prefs.shortcuts} onChange={(v) => setPref('shortcuts', v)} label="Pintasan satu tombol" />
          </div>
          <div className="setting">
            <label className="setting-text" htmlFor="sw-enter">
              <strong>Enter mengirim pesan tutor</strong>
              <span className="t-meta">Jika mati, Enter menambah baris dan Ctrl + Enter mengirim.</span>
            </label>
            <Switch id="sw-enter" checked={prefs.enterSends} onChange={(v) => setPref('enterSends', v)} label="Enter mengirim pesan tutor" />
          </div>
          <div style={{ marginTop: 16 }}>
            <table className="shortcut-table">
              <thead>
                <tr>
                  <th scope="col">Aksi</th>
                  <th scope="col">Tombol</th>
                  <th scope="col">Kapan aktif</th>
                </tr>
              </thead>
              <tbody>
                {SHORTCUTS.map(([a, k, w]) => (
                  <tr key={a}>
                    <td style={{ fontWeight: 600 }}>{a}</td>
                    <td>
                      <span className="kbd">{k}</span>
                    </td>
                    <td className="t-meta">{w}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="settings-group" aria-labelledby="set-privacy">
          <h2 id="set-privacy" className="t-section">
            Akun dan privasi
          </h2>
          <div className="setting">
            <div className="setting-text">
              <strong>Penyimpanan</strong>
              <span className="t-meta">Versi demo menyimpan sesi, jawaban, dan bahan di browser ini saja. Tidak ada yang dikirim ke server.</span>
            </div>
          </div>
          <div className="setting">
            <div className="setting-text">
              <strong>Mulai ulang data demo</strong>
              <span className="t-meta">Menghapus sesi, jawaban, dan bahan yang kamu tambahkan, lalu memuat contoh awal.</span>
            </div>
            <Button variant="destructive" icon={RotateCcw} onClick={() => setConfirmReset(true)}>
              Mulai ulang…
            </Button>
          </div>
        </section>
      </div>

      <Dialog
        open={confirmReset}
        title="Mulai ulang data demo?"
        onClose={() => setConfirmReset(false)}
        actions={
          <>
            <Button variant="quiet" onClick={() => setConfirmReset(false)} data-autofocus>
              Batal
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                dispatch({ type: 'reset' });
                setConfirmReset(false);
                toast('Data demo dimuat ulang');
              }}
            >
              Hapus dan mulai ulang
            </Button>
          </>
        }
      >
        <p className="t-body">Semua sesi, jawaban, percakapan tutor, dan bahan yang kamu tambahkan di browser ini akan dihapus. Preferensi tampilan tetap.</p>
      </Dialog>
    </>
  );
}
