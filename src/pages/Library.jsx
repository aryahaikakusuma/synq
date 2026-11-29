import { useState } from 'react';
import { FolderOpen, Plus, Search, Trash2 } from 'lucide-react';
import { Topbar } from '../components/Shell.jsx';
import { Button, Dialog, EmptyState, Segmented, useFeedback } from '../components/ui.jsx';
import SourceCard from '../components/SourceCard.jsx';
import Uploader from '../components/Uploader.jsx';
import SourceDialogProvider from '../components/SourceDialog.jsx';
import { CitationContext } from '../components/Citation.jsx';
import { useStore } from '../state/store.jsx';
import { useContext } from 'react';

export default function Library() {
  return (
    <SourceDialogProvider>
      <LibraryInner />
    </SourceDialogProvider>
  );
}

function LibraryInner() {
  const { state, sources, dispatch } = useStore();
  const { toast } = useFeedback();
  const { open } = useContext(CitationContext);
  const [q, setQ] = useState('');
  const [type, setType] = useState('all');
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState(null);

  const all = state.library.map((id) => sources[id]).filter(Boolean);
  const list = all
    .filter((s) => type === 'all' || s.type === type)
    .filter((s) => !q.trim() || s.title.toLowerCase().includes(q.trim().toLowerCase()));
  const usedIn = (id) => state.sessions.filter((s) => s.sources.includes(id));

  const remove = (src) => {
    dispatch({ type: 'source/remove', id: src.id });
    setRemoving(null);
    toast(`“${src.title}” dihapus dari koleksi`);
  };

  return (
    <>
      <Topbar title="Bahan belajar">
        <Button variant="primary" size="sm" icon={Plus} onClick={() => setAdding(true)} style={{ marginBottom: 4 }}>
          Tambahkan bahan
        </Button>
      </Topbar>
      <div className="page">
        <div className="page-head">
          <div className="stack" style={{ '--gap': '6px' }}>
            <h2 className="t-page">Bahan belajar</h2>
            <p className="t-secondary">Materi yang bisa dipakai di semua sesimu. Privat, hanya kamu yang bisa melihatnya.</p>
          </div>
        </div>

        <div className="toolbar">
          <div className="search">
            <Search size={16} aria-hidden="true" />
            <input className="input" type="search" placeholder="Cari bahan" aria-label="Cari bahan" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <Segmented
            label="Jenis bahan"
            value={type}
            onChange={setType}
            options={[
              { value: 'all', label: 'Semua' },
              { value: 'pdf', label: 'PDF' },
              { value: 'youtube', label: 'YouTube' },
              { value: 'note', label: 'Catatan' },
            ]}
          />
          <span className="t-meta mono" style={{ marginLeft: 'auto' }}>
            {list.length} bahan
          </span>
        </div>

        {all.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="Belum ada bahan belajar"
            action={
              <Button variant="primary" icon={Plus} onClick={() => setAdding(true)}>
                Tambahkan bahan belajar
              </Button>
            }
          >
            Tambahkan PDF, catatan, atau tautan YouTube. SYNQ mengajar dari materimu dan menunjukkan bagian yang dirujuk.
          </EmptyState>
        ) : list.length === 0 ? (
          <EmptyState
            icon={Search}
            title="Tidak ada bahan yang cocok"
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setQ('');
                  setType('all');
                }}
              >
                Hapus filter
              </Button>
            }
          >
            Tidak ada hasil untuk “{q || 'filter ini'}”. Bahanmu tidak dihapus, hanya tersaring.
          </EmptyState>
        ) : (
          <div className="source-grid">
            {list.map((s) => {
              const used = usedIn(s.id).length;
              const first = Object.keys(s.sections || {})[0];
              return (
                <SourceCard
                  key={s.id}
                  source={{ ...s, meta: [s.meta, used ? `Dipakai di ${used} sesi` : null].filter(Boolean).join(' · ') }}
                  onRetry={() => toast('Pemrosesan ulang belum tersedia di versi demo.')}
                  onRemove={() => setRemoving(s)}
                  action={
                    s.status === 'ready' &&
                    first && (
                      <Button size="sm" variant="quiet" onClick={() => open({ sourceId: s.id, key: first })}>
                        Lihat
                      </Button>
                    )
                  }
                />
              );
            })}
          </div>
        )}
      </div>

      <Dialog open={adding} title="Tambahkan bahan belajar" onClose={() => setAdding(false)}>
        <Uploader onAdded={() => setAdding(false)} />
      </Dialog>

      <Dialog
        open={!!removing}
        title="Hapus bahan ini dari koleksi?"
        onClose={() => setRemoving(null)}
        actions={
          <>
            <Button variant="quiet" onClick={() => setRemoving(null)} data-autofocus>
              Batal
            </Button>
            <Button variant="destructive" icon={Trash2} onClick={() => remove(removing)}>
              Hapus bahan
            </Button>
          </>
        }
      >
        {removing && (
          <div className="stack" style={{ '--gap': '10px' }}>
            <p className="t-body">“{removing.title}”</p>
            {usedIn(removing.id).length > 0 ? (
              <>
                <p className="t-secondary">Bahan ini dipakai di sesi berikut. Riwayat belajarnya tetap ada, tapi kutipan ke bahan ini akan ditandai tidak tersedia:</p>
                <ul style={{ margin: 0, paddingLeft: 20 }}>
                  {usedIn(removing.id).map((s) => (
                    <li key={s.id} style={{ fontWeight: 600 }}>
                      {s.title}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="t-secondary">Bahan ini belum dipakai di sesi mana pun.</p>
            )}
          </div>
        )}
      </Dialog>
    </>
  );
}
