import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Dumbbell,
  GraduationCap,
  Info,
  LogOut,
  Map,
  Maximize2,
  MessageCircle,
  Minimize2,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { Topbar, useShell } from '../components/Shell.jsx';
import { Button, EmptyState, IconButton, StepDots } from '../components/ui.jsx';
import LessonStage from '../components/LessonStage.jsx';
import ContextPanel from '../components/ContextPanel.jsx';
import { CitationContext } from '../components/Citation.jsx';
import { getTemplate, DECKS } from '../data/content.js';
import { useStore } from '../state/store.jsx';

export default function Session({ panel }) {
  const { sessionId, sourceId } = useParams();
  const [search] = useSearchParams();
  const navigate = useNavigate();
  const { state, save, retrySave, dispatch } = useStore();
  const { width, navWidth, focusMode, setFocusMode } = useShell();
  const session = state.sessions.find((s) => s.id === sessionId);
  const tpl = session && getTemplate(session);
  const invoker = useRef(null);
  const btnRefs = { plan: useRef(null), sources: useRef(null), tutor: useRef(null) };
  const [tutorIntent, setTutorIntent] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [sessionId]);

  // URL is the source of truth for the context slot, so Back/Forward behave.
  const kind = panel === 'plan' ? 'plan' : panel === 'sources' ? 'sources' : panel === 'source' ? 'source' : search.get('panel') === 'tutor' ? 'tutor' : null;
  const from = search.get('from');
  const cite = useMemo(() => {
    if (kind !== 'source') return null;
    return { sourceId, key: search.get('loc') || Object.keys(state.extraSources?.[sourceId]?.sections || {})[0] || 'p4' };
  }, [kind, sourceId, search, state.extraSources]);

  const base = `/sessions/${sessionId}`;
  const urlFor = (k) => (k === 'plan' ? `${base}/plan` : k === 'sources' ? `${base}/sources` : k === 'tutor' ? `${base}?panel=tutor` : base);

  const docked = width >= 1280 && width - navWidth - 360 - 64 >= 600;

  const restoreFocus = (fallback) => {
    requestAnimationFrame(() => {
      const el = invoker.current;
      if (el && document.contains(el)) el.focus();
      else btnRefs[fallback]?.current?.focus();
    });
  };

  const toggle = (k) => {
    if (kind === k) close();
    else navigate(urlFor(k));
  };

  const close = () => {
    const wasSource = kind === 'source';
    const k = kind;
    navigate(base);
    if (wasSource) restoreFocus('sources');
    else requestAnimationFrame(() => btnRefs[k]?.current?.focus());
  };

  const openSource = (c, el, within) => {
    if (!within) invoker.current = el;
    const origin = within ? from : ['plan', 'sources', 'tutor'].includes(kind) ? kind : null;
    navigate(`${base}/sources/${c.sourceId}?loc=${c.key}${origin ? `&from=${origin}` : ''}`, { replace: !!within });
  };

  const back = () => {
    navigate(urlFor(from));
    restoreFocus(from);
  };

  const askTutor = (intent) => {
    setTutorIntent(intent);
    navigate(urlFor('tutor'));
  };

  if (!session || !tpl) {
    return (
      <>
        <Topbar title="Sesi tidak ditemukan" />
        <div className="page page-narrow">
          <EmptyState
            icon={AlertTriangle}
            title="Sesi ini tidak ditemukan"
            action={
              <Button variant="primary" onClick={() => navigate('/')}>
                Ke beranda
              </Button>
            }
          >
            Mungkin sesinya sudah dihapus. Sesi lain dan bahan belajarmu tetap ada.
          </EmptyState>
        </div>
      </>
    );
  }

  const ModeIcon = session.mode === 'practice' ? Dumbbell : GraduationCap;
  const idx = session.progress.stepIndex;
  const done = Object.entries(session.progress.steps)
    .filter(([, v]) => v.status === 'correct' || v.status === 'done')
    .map(([k]) => Number(k));

  return (
    <CitationContext.Provider value={{ open: openSource }}>
      <Topbar
        title={session.title}
        leading={
          <span className="mode-pill">
            <ModeIcon size={14} strokeWidth={2} aria-hidden="true" />
            {session.mode === 'practice' ? 'Latihan' : 'Belajar'}
          </span>
        }
      >
        <SaveStatus save={save} onRetry={retrySave} />
        {focusMode && !session.progress.completed && (
          <span style={{ margin: '0 8px' }}>
            <StepDots total={tpl.steps.length} current={idx} done={done} label={`Langkah ${idx + 1} dari ${tpl.steps.length}`} />
          </span>
        )}
        {!focusMode && (
          <>
            <Button ref={btnRefs.plan} variant="quiet" icon={Map} aria-pressed={kind === 'plan'} onClick={() => toggle('plan')}>
              Rencana
            </Button>
            <Button ref={btnRefs.sources} variant="quiet" icon={BookOpen} aria-pressed={kind === 'sources' || kind === 'source'} onClick={() => toggle('sources')}>
              Materi
            </Button>
          </>
        )}
        <Button ref={btnRefs.tutor} variant="quiet" icon={MessageCircle} aria-pressed={kind === 'tutor'} onClick={() => toggle('tutor')}>
          {focusMode ? 'Bantuan' : 'Tutor'}
        </Button>
        {focusMode ? (
          <>
            <IconButton icon={Minimize2} label="Keluar dari mode fokus" onClick={() => setFocusMode(false)} />
            <Button
              variant="secondary"
              size="sm"
              icon={LogOut}
              style={{ marginBottom: 4, marginLeft: 4 }}
              onClick={() => {
                setFocusMode(false);
                navigate('/');
              }}
            >
              Simpan & keluar
            </Button>
          </>
        ) : (
          width >= 768 && <IconButton icon={Maximize2} label="Mode fokus" onClick={() => setFocusMode(true)} />
        )}
      </Topbar>

      <div className="workspace" data-docked={(kind && docked) || undefined}>
        <div className="workspace-center">
          <div className="session-col">
            {!focusMode && (
              <p className="goal-strip">
                <Target size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>
                  <strong>Tujuan:</strong> {session.goal}
                </span>
              </p>
            )}
            {session.mode === 'practice' && !session.progress.completed && <PolicyNote policy={session.policy} />}
            {session.progress.completed ? (
              <Summary session={session} tpl={tpl} onPlan={() => navigate(urlFor('plan'))} />
            ) : (
              <LessonStage session={session} tpl={tpl} onAskTutor={askTutor} />
            )}
          </div>
        </div>
        {kind && (
          <ContextPanel
            kind={kind}
            overlay={!docked}
            session={session}
            tpl={tpl}
            cite={cite}
            from={from}
            onClose={close}
            onBack={back}
            onOpenSource={openSource}
            tutorIntent={tutorIntent}
            clearIntent={() => setTutorIntent(null)}
          />
        )}
      </div>
    </CitationContext.Provider>
  );
}

function SaveStatus({ save, onRetry }) {
  if (save.status === 'error') {
    return (
      <span className="row" style={{ '--gap': '6px', marginRight: 8 }} role="alert">
        <span className="status" data-kind="error" style={{ color: 'var(--error)' }}>
          Perubahan belum tersimpan.
        </span>
        <Button size="sm" variant="quiet" onClick={onRetry}>
          Coba lagi
        </Button>
      </span>
    );
  }
  return (
    <span className="t-meta row save-status" style={{ '--gap': '4px', marginRight: 8, whiteSpace: 'nowrap' }} aria-live="polite">
      {save.status === 'saving' ? (
        'Menyimpan…'
      ) : (
        <>
          <Check size={14} strokeWidth={2.4} aria-hidden="true" />
          <span className="btn-label">Tersimpan</span>
        </>
      )}
    </span>
  );
}

function PolicyNote({ policy }) {
  return (
    <div className="policy-note">
      {policy === 'independent' ? <ShieldCheck size={18} aria-hidden="true" /> : <Info size={18} aria-hidden="true" />}
      <span>
        {policy === 'independent' ? (
          <>
            <strong>Cek mandiri.</strong> Petunjuk dan tutor terbuka setelah kamu menjawab. Jawaban pertamamu dicatat sebagai bukti tanpa bantuan.
          </>
        ) : (
          <>
            <strong>Latihan terarah.</strong> Petunjuk, sumber, dan percobaan ulang tersedia. Jawaban dengan bantuan dicatat terpisah dari jawaban mandiri.
          </>
        )}
      </span>
    </div>
  );
}

function Summary({ session, tpl, onPlan }) {
  const navigate = useNavigate();
  const { dispatch, state } = useStore();
  const entries = tpl.steps.map((s, i) => ({ step: s, st: session.progress.steps[i] || {} }));
  const graded = entries.filter((e) => e.step.type !== 'flashcards');
  const independent = graded.filter((e) => e.st.status === 'correct' && e.st.firstTry && !e.st.help).length;
  const helped = graded.filter((e) => e.st.status === 'correct' && !(e.st.firstTry && !e.st.help)).length;
  const cards = entries.filter((e) => e.step.type === 'flashcards');
  const ratings = cards.flatMap((e) => DECKS[e.step.deck].cards.map((c) => state.cardRatings[c.id])).filter(Boolean);

  return (
    <section className="stage summary" aria-labelledby="summary-h">
      <div className="done-banner">
        <CheckCircle2 size={28} aria-hidden="true" />
        <div className="stack" style={{ '--gap': '4px' }}>
          <h2 id="summary-h" className="t-section" tabIndex={-1}>
            {session.mode === 'practice' ? 'Set latihan selesai' : 'Sesi selesai'}
          </h2>
          <p className="t-body" style={{ fontSize: 15 }}>
            Ini ringkasan apa yang sudah kamu kerjakan. Bantuan dan percobaan ulang tidak mengurangi apa pun, tapi dicatat terpisah.
          </p>
        </div>
      </div>

      <div className="summary-stats">
        <div className="stat">
          <span className="mono">
            {graded.filter((e) => e.st.status === 'correct').length}/{graded.length}
          </span>
          <span className="t-meta">Soal diselesaikan</span>
        </div>
        <div className="stat">
          <span className="mono">{independent}</span>
          <span className="t-meta">Benar tanpa bantuan</span>
        </div>
        <div className="stat">
          <span className="mono">{helped}</span>
          <span className="t-meta">Benar dengan petunjuk atau percobaan ulang</span>
        </div>
        {cards.length > 0 && (
          <div className="stat">
            <span className="mono">
              {ratings.filter((r) => r === 'nempel').length}/{ratings.length || 0}
            </span>
            <span className="t-meta">Kartu “Sudah nempel” (keyakinan pribadi)</span>
          </div>
        )}
      </div>

      <div className="stack" style={{ '--gap': '10px' }}>
        <h3 className="t-eyebrow">Per langkah</h3>
        <ul className="summary-list">
          {entries.map(({ step, st }, i) => {
            const c = tpl.concepts.find((x) => x.id === step.concept);
            let label = 'Belum dikerjakan';
            let tone = 'chip';
            if (step.type === 'flashcards') {
              label = st.status === 'done' ? 'Kartu dilihat' : 'Dilewati';
            } else if (st.status === 'correct') {
              const indep = st.firstTry && !st.help;
              label = indep ? 'Tanpa bantuan' : st.help ? 'Dengan petunjuk' : `Benar di percobaan ke-${st.attempts}`;
              tone = indep ? 'chip chip-success' : 'chip chip-marker';
            }
            return (
              <li key={step.id}>
                <span className="mono t-meta">{i + 1}</span>
                <span className="grow" style={{ fontWeight: 600 }}>
                  {c?.label}
                </span>
                <span className={tone}>{label}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {helped > 0 && (
        <div className="policy-note">
          <Info size={18} aria-hidden="true" />
          <span>
            <strong>Saran berikutnya:</strong> latih {helped} konsep yang masih butuh bantuan tanpa petunjuk, agar terlihat apakah kamu sudah bisa sendiri.
          </span>
        </div>
      )}

      <div className="dock">
        <div className="dock-left">
          <Button variant="quiet" onClick={() => dispatch({ type: 'session/reopen', id: session.id })}>
            Tinjau langkah
          </Button>
          <Button variant="quiet" icon={Map} onClick={onPlan}>
            Lihat rencana
          </Button>
        </div>
        <div className="dock-right">
          <Button variant="primary" size="lg" iconRight={ArrowRight} onClick={() => navigate('/practice/new')}>
            {helped > 0 ? 'Latihan tanpa petunjuk' : 'Lanjut latihan'}
          </Button>
        </div>
      </div>
    </section>
  );
}
