import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  BookOpen,
  CircleHelp,
  Dumbbell,
  FolderOpen,
  GraduationCap,
  History,
  Layers,
  Menu,
  Moon,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Plus,
  Search,
  Settings,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { useStore, relTime, sessionStatus } from '../state/store.jsx';
import { DECKS } from '../data/content.js';
import { Button, Dialog, IconButton, Mark, Segmented, useFeedback, useModal, useViewport } from './ui.jsx';

const ShellContext = createContext(null);
export const useShell = () => useContext(ShellContext);

export function AppShell() {
  const { prefs, setPref } = useStore();
  const w = useViewport();
  const [overlay, setOverlay] = useState(null); // null | 'nav' | 'sessions'
  const [focusMode, setFocusMode] = useState(false);
  const location = useLocation();

  let navMode = w >= 1280 ? (prefs.sidebar === 'rail' ? 'rail' : 'expanded') : w >= 1024 ? 'rail' : 'drawer';
  if (focusMode) navMode = 'hidden';
  const navWidth = navMode === 'expanded' ? 256 : navMode === 'rail' ? 72 : 0;

  useEffect(() => setOverlay(null), [location.pathname]);
  useEffect(() => {
    if (!location.pathname.startsWith('/sessions/')) setFocusMode(false);
  }, [location.pathname]);

  const ctx = useMemo(
    () => ({
      navMode,
      navWidth,
      width: w,
      openNav: () => setOverlay('nav'),
      focusMode,
      setFocusMode,
    }),
    [navMode, navWidth, w, focusMode],
  );

  return (
    <ShellContext.Provider value={ctx}>
      <a className="skip-link" href="#main">
        Langsung ke konten
      </a>
      <div className="app" data-nav={navMode} data-focus={focusMode || undefined}>
        {navMode === 'expanded' && <Sidebar onCollapse={() => setPref('sidebar', 'rail')} />}
        {navMode === 'rail' && <Rail onExpand={() => (w >= 1280 ? setPref('sidebar', 'expanded') : setOverlay('nav'))} onSessions={() => setOverlay('sessions')} />}
        {overlay && <OverlayNav onClose={() => setOverlay(null)} focusSearch={overlay === 'sessions'} />}
        <main id="main" className="main" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </ShellContext.Provider>
  );
}

function OverlayNav({ onClose, focusSearch }) {
  const ref = useRef(null);
  useModal(true, ref, onClose);
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Navigasi">
        <Sidebar overlay onClose={onClose} focusSearch={focusSearch} />
      </div>
    </>
  );
}

// ---------- Sidebar ----------
function Sidebar({ overlay, onClose, onCollapse, focusSearch }) {
  const { state, sources, prefs, setPref } = useStore();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const searchRef = useRef(null);
  const { sessionId } = useParams();
  const location = useLocation();
  const currentId = location.pathname.startsWith('/sessions/') ? location.pathname.split('/')[2] : sessionId;

  useEffect(() => {
    if (focusSearch) searchRef.current?.focus();
  }, [focusSearch]);

  const filtered = state.sessions
    .filter((s) => filter === 'all' || s.mode === filter)
    .filter((s) => !query.trim() || s.title.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => b.updatedAt - a.updatedAt);
  const recent = filtered.filter((s) => Date.now() - s.updatedAt < 2 * 86400000);
  const older = filtered.filter((s) => Date.now() - s.updatedAt >= 2 * 86400000);
  const libCount = state.library.filter((id) => sources[id]).length;
  const cardCount = Object.values(DECKS).reduce((n, d) => n + d.cards.length, 0);
  const resolved = sessionStorage.getItem('synq.themeOverride') || (prefs.theme === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : prefs.theme);
  const dark = resolved === 'dark';

  return (
    <nav className="sidebar" data-overlay={overlay || undefined} aria-label="Navigasi utama">
      <div className="sidebar-head">
        <Link to="/" className="mark" aria-label="SYNQ, beranda">
          <span className="mark-glyph" aria-hidden="true">
            <i />
          </span>
          SYNQ
        </Link>
        {overlay ? (
          <IconButton icon={X} label="Tutup navigasi" onClick={onClose} data-autofocus={!focusSearch || undefined} />
        ) : (
          onCollapse && <IconButton icon={PanelLeftClose} label="Ciutkan sidebar" onClick={onCollapse} />
        )}
      </div>

      <div className="sidebar-primary">
        <NavLink to="/learn/new" className="btn btn-primary btn-block nav-start">
          <Plus size={18} strokeWidth={2.2} aria-hidden="true" />
          Belajar baru
        </NavLink>
        <NavLink to="/practice/new" className="nav-item">
          <Dumbbell size={20} strokeWidth={1.9} aria-hidden="true" />
          Latihan
        </NavLink>
      </div>

      <div className="sidebar-scroll">
        <div className="sidebar-group" role="group" aria-labelledby="grp-koleksi">
          <div className="sidebar-group-label">
            <span id="grp-koleksi" className="t-eyebrow">
              Koleksi
            </span>
          </div>
          <NavLink to="/library" className="nav-item">
            <FolderOpen size={20} strokeWidth={1.9} aria-hidden="true" />
            Bahan belajar
            <span className="nav-count" aria-label={`${libCount} bahan`}>
              {libCount}
            </span>
          </NavLink>
          <NavLink to="/flashcards" className="nav-item">
            <Layers size={20} strokeWidth={1.9} aria-hidden="true" />
            Kartu belajar
            <span className="nav-count" aria-label={`${cardCount} kartu`}>
              {cardCount}
            </span>
          </NavLink>
        </div>

        <div className="sidebar-group" role="group" aria-labelledby="grp-sesi">
          <div className="sidebar-group-label">
            <span id="grp-sesi" className="t-eyebrow">
              Sesi
            </span>
          </div>
          <div className="stack" style={{ '--gap': '8px', padding: '0 0 4px' }}>
            <div className="search">
              <Search size={16} aria-hidden="true" />
              <input
                ref={searchRef}
                className="input"
                type="search"
                placeholder="Cari sesi"
                aria-label="Cari sesi"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ minHeight: 40, fontSize: 14 }}
              />
            </div>
            <Segmented
              label="Jenis sesi"
              value={filter}
              onChange={setFilter}
              options={[
                { value: 'all', label: 'Semua' },
                { value: 'learn', label: 'Belajar' },
                { value: 'practice', label: 'Latihan' },
              ]}
            />
          </div>

          {filtered.length === 0 ? (
            <div style={{ padding: '16px 12px' }} className="stack">
              {state.sessions.length === 0 ? (
                <p className="t-meta">Belum ada sesi. Mulai dari materi atau pertanyaanmu.</p>
              ) : (
                <>
                  <p className="t-meta">Tidak ada sesi yang cocok{query ? ` dengan “${query}”` : ''}.</p>
                  <Button
                    size="sm"
                    variant="quiet"
                    onClick={() => {
                      setQuery('');
                      setFilter('all');
                    }}
                  >
                    Hapus filter
                  </Button>
                </>
              )}
            </div>
          ) : (
            <>
              {recent.length > 0 && (
                <SessionBucket label="Terbaru" sessions={recent} currentId={currentId} />
              )}
              {older.length > 0 && <SessionBucket label="Lebih lama" sessions={older} currentId={currentId} />}
            </>
          )}
        </div>
      </div>

      <div className="sidebar-foot">
        <NavLink to="/help" className="nav-item">
          <CircleHelp size={20} strokeWidth={1.9} aria-hidden="true" />
          Bantuan
        </NavLink>
        <div className="row" style={{ '--gap': '2px' }}>
          <NavLink to="/settings" className="nav-item grow">
            <Settings size={20} strokeWidth={1.9} aria-hidden="true" />
            Pengaturan
          </NavLink>
          <IconButton
            icon={dark ? Sun : Moon}
            label={dark ? 'Pakai tema terang' : 'Pakai tema gelap'}
            onClick={() => setPref('theme', dark ? 'light' : 'dark')}
          />
        </div>
      </div>
    </nav>
  );
}

function SessionBucket({ label, sessions, currentId }) {
  return (
    <div>
      <div className="session-bucket t-meta" aria-hidden="true">
        {label}
      </div>
      <ul className="session-list" role="list" aria-label={`Sesi ${label.toLowerCase()}`} style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {sessions.map((s) => (
          <SessionRow key={s.id} session={s} current={s.id === currentId} />
        ))}
      </ul>
    </div>
  );
}

function SessionRow({ session, current }) {
  const { state, dispatch } = useStore();
  const { toast } = useFeedback();
  const navigate = useNavigate();
  const [menu, setMenu] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [title, setTitle] = useState(session.title);
  const menuRef = useRef(null);
  const btnRef = useRef(null);
  const Icon = session.mode === 'practice' ? Dumbbell : GraduationCap;
  const sub = current ? `Tersimpan ${relTime(session.updatedAt)}` : sessionStatus(session);

  useEffect(() => {
    if (!menu) return;
    menuRef.current?.querySelector('button')?.focus();
    const close = (e) => {
      if (!menuRef.current?.contains(e.target) && e.target !== btnRef.current) setMenu(false);
    };
    const key = (e) => {
      if (e.key === 'Escape') {
        setMenu(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', key);
    };
  }, [menu]);

  const doDelete = () => {
    const index = state.sessions.findIndex((s) => s.id === session.id);
    dispatch({ type: 'session/delete', id: session.id });
    setConfirmDelete(false);
    if (current) navigate('/');
    toast(`Sesi “${session.title}” dihapus`, {
      label: 'Urungkan',
      onClick: () => dispatch({ type: 'session/restore', session, index }),
    });
  };

  return (
    <li className="session-row" data-current={current || undefined}>
      <Link
        to={`/sessions/${session.id}`}
        className="session-link"
        aria-current={current ? 'page' : undefined}
        aria-label={`${session.title}, ${session.mode === 'practice' ? 'latihan' : 'belajar'}, ${sub}`}
        title={session.title}
      >
        <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
        <span className="session-text">
          <span className="session-title">{session.title}</span>
          <span className="session-sub">{sub}</span>
        </span>
      </Link>
      <IconButton
        ref={btnRef}
        icon={MoreHorizontal}
        size={18}
        className="session-menu-btn"
        label={`Menu sesi ${session.title}`}
        aria-haspopup="menu"
        aria-expanded={menu}
        onClick={() => setMenu((m) => !m)}
      />
      {menu && (
        <div className="menu" role="menu" ref={menuRef}>
          <button
            role="menuitem"
            type="button"
            onClick={() => {
              setMenu(false);
              setTitle(session.title);
              setRenaming(true);
            }}
          >
            <Pencil size={16} aria-hidden="true" /> Ubah nama
          </button>
          <button
            role="menuitem"
            type="button"
            className="danger"
            onClick={() => {
              setMenu(false);
              setConfirmDelete(true);
            }}
          >
            <Trash2 size={16} aria-hidden="true" /> Hapus sesi…
          </button>
        </div>
      )}
      <Dialog
        open={renaming}
        title="Ubah nama sesi"
        onClose={() => setRenaming(false)}
        actions={
          <>
            <Button variant="quiet" onClick={() => setRenaming(false)}>
              Batal
            </Button>
            <Button
              variant="primary"
              disabled={!title.trim()}
              onClick={() => {
                dispatch({ type: 'session/rename', id: session.id, title: title.trim() });
                setRenaming(false);
              }}
            >
              Simpan nama
            </Button>
          </>
        }
      >
        <label className="field">
          <span className="field-label">Nama sesi</span>
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} data-autofocus />
        </label>
      </Dialog>
      <Dialog
        open={confirmDelete}
        title="Hapus sesi ini?"
        onClose={() => setConfirmDelete(false)}
        actions={
          <>
            <Button variant="quiet" onClick={() => setConfirmDelete(false)} data-autofocus>
              Batal
            </Button>
            <Button variant="destructive" icon={Trash2} onClick={doDelete}>
              Hapus sesi
            </Button>
          </>
        }
      >
        <p className="t-body">
          “{session.title}” beserta jawaban dan percakapan tutornya akan dihapus. Bahan belajarnya tetap ada di koleksi.
        </p>
      </Dialog>
    </li>
  );
}

// ---------- Rail ----------
function Rail({ onExpand, onSessions }) {
  const items = [
    { to: '/practice/new', icon: Dumbbell, label: 'Latihan' },
    { to: '/library', icon: BookOpen, label: 'Bahan belajar' },
  ];
  return (
    <nav className="rail" aria-label="Navigasi utama">
      <IconButton icon={PanelLeftOpen} label="Buka sidebar" onClick={onExpand}>
        <span className="rail-tip" aria-hidden="true">
          Buka sidebar
        </span>
      </IconButton>
      <NavLink to="/learn/new" className="icon-btn rail-new" aria-label="Belajar baru" style={{ marginTop: 6 }}>
        <Plus size={20} strokeWidth={2.2} aria-hidden="true" />
        <span className="rail-tip" aria-hidden="true">
          Belajar baru
        </span>
      </NavLink>
      {items.map((it) => (
        <NavLink key={it.to} to={it.to} className="icon-btn" aria-label={it.label}>
          <it.icon size={20} strokeWidth={1.9} aria-hidden="true" />
          <span className="rail-tip" aria-hidden="true">
            {it.label}
          </span>
        </NavLink>
      ))}
      <IconButton icon={History} label="Sesi" onClick={onSessions}>
        <span className="rail-tip" aria-hidden="true">
          Sesi
        </span>
      </IconButton>
      <div className="rail-spacer" />
      <NavLink to="/settings" className="icon-btn" aria-label="Pengaturan">
        <Settings size={20} strokeWidth={1.9} aria-hidden="true" />
        <span className="rail-tip" aria-hidden="true">
          Pengaturan
        </span>
      </NavLink>
    </nav>
  );
}

// ---------- Top bar ----------
export function Topbar({ title, leading, children, as: As = 'h1' }) {
  const { navMode, openNav } = useShell();
  return (
    <header className="topbar">
      {navMode === 'drawer' && <IconButton icon={Menu} label="Buka navigasi" onClick={openNav} />}
      <div className="topbar-title">
        {leading}
        {title && <As>{title}</As>}
      </div>
      {children && <div className="topbar-actions">{children}</div>}
    </header>
  );
}
