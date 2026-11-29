import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { Topbar } from '../components/Shell.jsx';
import { SHORTCUTS } from './Settings.jsx';

const FAQ = [
  [
    'Dari mana penjelasan SYNQ berasal?',
    'Penjelasan yang ditandai “Berdasarkan materi kamu” punya kutipan ke halaman, slide, atau menit tertentu. Tekan kutipan untuk melihat bagian aslinya. “Penjelasan tambahan” tidak berasal dari materimu, dan “Belum didukung sumber” berarti SYNQ belum menemukan rujukannya.',
  ],
  ['Apakah kutipan berarti jawabannya pasti benar?', 'Tidak. Kutipan menunjukkan kaitan ke materimu. Materi itu sendiri bisa saja keliru, jadi tetap baca konteksnya.'],
  [
    'Apa bedanya “Belum tahu” dan jawaban salah?',
    '“Belum tahu” memberi tahu SYNQ bahwa kamu butuh mulai dari dasar. Tidak ada pengurangan apa pun; kamu langsung mendapat petunjuk pertama.',
  ],
  [
    'Bagaimana kemajuan dihitung?',
    'SYNQ memisahkan langkah yang selesai, jawaban benar tanpa bantuan, jawaban benar dengan petunjuk, dan keyakinan pribadimu di kartu belajar. Tidak ada satu angka “penguasaan” yang menggabungkan semuanya.',
  ],
  ['Apa bedanya latihan terarah dan cek mandiri?', 'Latihan terarah membuka petunjuk kapan saja. Cek mandiri menunda petunjuk sampai kamu menjawab, sehingga jawaban pertamamu menjadi bukti tanpa bantuan.'],
  ['Format apa yang didukung?', 'PDF, catatan teks (.txt, .md), dan tautan YouTube. Slide PowerPoint belum didukung; ekspor ke PDF dulu. PDF hasil pindaian (gambar) belum bisa dibaca.'],
];

export default function Help() {
  return (
    <>
      <Topbar title="Bantuan" />
      <div className="page page-narrow">
        <div className="page-head">
          <div className="stack" style={{ '--gap': '6px' }}>
            <h2 className="t-page">Bantuan</h2>
            <p className="t-secondary">Cara kerja sesi, kutipan, dan latihan di SYNQ.</p>
          </div>
        </div>
        <section className="settings-group" aria-labelledby="faq-h">
          <h2 id="faq-h" className="t-section">
            Pertanyaan umum
          </h2>
          <div className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <div>
                  <p className="t-body reading">{a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>
        <section className="settings-group" aria-labelledby="keys-h">
          <h2 id="keys-h" className="t-section">
            Pintasan keyboard
          </h2>
          <table className="shortcut-table">
            <thead>
              <tr>
                <th scope="col">Aksi</th>
                <th scope="col">Tombol</th>
              </tr>
            </thead>
            <tbody>
              {SHORTCUTS.map(([a, k]) => (
                <tr key={a}>
                  <td style={{ fontWeight: 600 }}>{a}</td>
                  <td>
                    <span className="kbd">{k}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="t-meta" style={{ marginTop: 12 }}>
            Pintasan satu tombol bisa dimatikan di <Link to="/settings">Pengaturan</Link>.
          </p>
        </section>
        <p className="t-meta">
          Ingin melihat halaman publik SYNQ? <Link to="/welcome">Buka halaman perkenalan</Link>.
        </p>
      </div>
    </>
  );
}
