import { useRef, useState } from 'react';
import { Info, Link2, Upload } from 'lucide-react';
import { Button } from './ui.jsx';
import { useStore } from '../state/store.jsx';

const ACCEPT = '.pdf,.txt,.md';

function typeFor(name) {
  const ext = name.split('.').pop().toLowerCase();
  if (ext === 'pdf') return { type: 'pdf' };
  if (ext === 'txt' || ext === 'md') return { type: 'note' };
  if (ext === 'pptx' || ext === 'ppt') return { type: 'pdf', unsupported: 'Slide PowerPoint belum didukung. Ekspor ke PDF dulu, lalu unggah lagi.' };
  return { type: 'pdf', unsupported: `Format .${ext} belum didukung. Gunakan PDF, catatan teks (.txt, .md), atau tautan YouTube.` };
}

// Demo-only processing: no backend exists, so states advance on a timer and
// the UI says so instead of pretending to have read the file.
export function useSourceIntake() {
  const { dispatch } = useStore();
  const add = (partial) => {
    const id = 'src-' + Math.random().toString(36).slice(2, 8);
    const source = { id, version: 1, added: 'Baru saja', sections: {}, demo: true, ...partial };
    dispatch({ type: 'source/add', source });
    if (source.status === 'uploading') {
      setTimeout(() => dispatch({ type: 'source/update', id, patch: { status: 'processing' } }), 1200);
      setTimeout(
        () =>
          dispatch({
            type: 'source/update',
            id,
            patch: {
              status: 'ready',
              meta: source.type === 'youtube' ? 'Transkrip contoh' : 'Isi contoh',
              sections: {
                d1: {
                  loc: source.type === 'youtube' ? '00:00' : 'hlm. 1',
                  heading: 'Isi belum dibaca (demo)',
                  before: 'Prototipe ini tidak membaca isi berkas yang kamu unggah.',
                  excerpt: 'Kutipan dari berkas ini akan muncul di sini setelah pemrosesan sungguhan tersedia.',
                  after: 'Sampai saat itu, pelajaran memakai materi contoh.',
                },
              },
            },
          }),
        3800,
      );
    }
    return id;
  };
  return add;
}

export default function Uploader({ onAdded }) {
  const add = useSourceIntake();
  const inputRef = useRef(null);
  const [over, setOver] = useState(false);
  const [url, setUrl] = useState('');
  const [urlError, setUrlError] = useState('');

  const takeFiles = (files) => {
    [...files].forEach((f) => {
      const t = typeFor(f.name);
      const id = add({
        title: f.name,
        short: f.name.replace(/\.[^.]+$/, '').slice(0, 18),
        type: t.type,
        meta: `${Math.max(1, Math.round(f.size / 1024))} KB`,
        status: t.unsupported ? 'unsupported' : 'uploading',
        error: t.unsupported,
      });
      if (!t.unsupported) onAdded?.(id);
    });
  };

  const addUrl = (e) => {
    e.preventDefault();
    const ok = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]{6,}/.test(url.trim());
    if (!ok) {
      setUrlError('Tautan ini bukan video YouTube. Contoh: https://youtu.be/abc123');
      return;
    }
    setUrlError('');
    const id = add({ title: url.trim(), short: 'Video YouTube', type: 'youtube', meta: 'Durasi belum diketahui', status: 'uploading' });
    onAdded?.(id);
    setUrl('');
  };

  return (
    <div className="stack" style={{ '--gap': '12px' }}>
      <div
        className="dropzone"
        data-over={over || undefined}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          takeFiles(e.dataTransfer.files);
        }}
      >
        <span className="start-icon" aria-hidden="true">
          <Upload size={20} />
        </span>
        <strong style={{ fontSize: 15 }}>{over ? 'Lepaskan untuk menambahkan' : 'Tarik berkas ke sini'}</strong>
        <span className="t-meta">PDF atau catatan teks (.txt, .md)</span>
        <Button variant="secondary" size="sm" onClick={() => inputRef.current?.click()} style={{ marginTop: 4 }}>
          Pilih berkas
        </Button>
        <input ref={inputRef} type="file" accept={ACCEPT} multiple hidden onChange={(e) => takeFiles(e.target.files)} />
      </div>
      <form className="row" style={{ '--gap': '8px', alignItems: 'flex-start' }} onSubmit={addUrl}>
        <div className="field grow">
          <label htmlFor="yt-url" className="sr-only">
            Tautan YouTube
          </label>
          <div className="search">
            <Link2 size={16} aria-hidden="true" />
            <input
              id="yt-url"
              className="input"
              placeholder="Tempel tautan YouTube"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              aria-invalid={!!urlError}
              aria-describedby={urlError ? 'yt-err' : undefined}
            />
          </div>
          {urlError && (
            <span id="yt-err" className="t-meta" style={{ color: 'var(--error)', fontWeight: 600 }}>
              {urlError}
            </span>
          )}
        </div>
        <Button type="submit" variant="secondary" disabled={!url.trim()}>
          Tambahkan
        </Button>
      </form>
      <p className="synthetic-note">
        <Info size={14} aria-hidden="true" />
        Mode demo: pemrosesan berkas disimulasikan dan isi berkas tidak dibaca. Pelajaran memakai materi contoh.
      </p>
    </div>
  );
}
