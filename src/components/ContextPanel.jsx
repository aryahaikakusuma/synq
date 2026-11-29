import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Check, ChevronRight, Info, Lock, Send, X } from 'lucide-react';
import { Button, IconButton, useModal } from './ui.jsx';
import { CitationStamp, Grounding, useCitationState } from './Citation.jsx';
import SourceCard from './SourceCard.jsx';
import { conceptStates, useStore } from '../state/store.jsx';
import { SOURCE_TYPES } from '../data/content.js';

const TITLES = { plan: 'Rencana sesi', sources: 'Materi sesi', tutor: 'Tutor', source: 'Sumber' };
const FROM_LABEL = { plan: 'Rencana', sources: 'Materi', tutor: 'Tutor' };

export default function ContextPanel({ kind, overlay, session, tpl, cite, from, onClose, onBack, onOpenSource, tutorIntent, clearIntent }) {
  const ref = useRef(null);
  const headRef = useRef(null);
  useModal(overlay, ref, onClose, { initialFocus: headRef });

  useEffect(() => {
    if (!overlay) headRef.current?.focus();
  }, [kind, cite?.key, cite?.sourceId, overlay]);

  return (
    <>
      {overlay && <div className="scrim" onClick={onClose} />}
      <aside
        ref={ref}
        className="context-panel"
        data-overlay={overlay || undefined}
        role={overlay ? 'dialog' : 'complementary'}
        aria-modal={overlay || undefined}
        aria-labelledby="panel-title"
      >
        <div className="panel-head">
          {kind === 'source' && from && (
            <IconButton icon={ArrowLeft} label={`Kembali ke ${FROM_LABEL[from]}`} onClick={onBack} />
          )}
          <h2 id="panel-title" tabIndex={-1} ref={headRef} style={{ outline: 'none' }}>
            {TITLES[kind]}
          </h2>
          <IconButton icon={X} label="Tutup panel" onClick={onClose} />
        </div>
        {kind === 'plan' && <PlanView session={session} tpl={tpl} onDone={overlay ? onClose : undefined} />}
        {kind === 'sources' && <SourcesView session={session} onOpenSource={onOpenSource} />}
        {kind === 'source' && cite && <SourceView cite={cite} onOpenSource={onOpenSource} />}
        {kind === 'tutor' && <TutorView session={session} tpl={tpl} intent={tutorIntent} clearIntent={clearIntent} />}
      </aside>
    </>
  );
}

// ---------- Plan §8.10 ----------
const STATE_LABEL = {
  independent: 'Bisa tanpa bantuan',
  practiced: 'Sudah dilatih, dengan bantuan',
  current: 'Sedang dipelajari',
  review: 'Perlu diulang',
  available: 'Tersedia',
  'not-assessed': 'Belum dinilai',
  locked: 'Menunggu prasyarat',
};

export function PlanView({ session, tpl, onDone, inline }) {
  const { gotoStep } = useStore();
  const states = conceptStates(session);
  const assessed = tpl.concepts.filter((c) => !c.future);
  const practiced = assessed.filter((c) => ['independent', 'practiced'].includes(states[c.id])).length;
  const independent = assessed.filter((c) => states[c.id] === 'independent').length;
  const firstStep = (cid) => tpl.steps.findIndex((s) => s.concept === cid);
  const label = (id) => tpl.concepts.find((c) => c.id === id)?.label;

  const body = (
    <div className="plan">
      <div className="plan-goal">
        <span className="t-eyebrow" style={{ color: 'var(--marker-text)' }}>
          Tujuanmu
        </span>
        <p>{session.goal}</p>
      </div>

      <div className="plan-evidence">
        <div className="row between">
          <span style={{ fontWeight: 700 }}>
            <span className="mono">{practiced}</span> dari <span className="mono">{assessed.length}</span> konsep sudah dilatih
          </span>
        </div>
        <div className="bar" aria-hidden="true">
          <span style={{ width: `${(independent / assessed.length) * 100}%`, background: 'var(--action)' }} />
          <span style={{ width: `${((practiced - independent) / assessed.length) * 100}%`, background: 'color-mix(in srgb, var(--action) 45%, var(--surface))' }} />
        </div>
        <span className="t-meta">
          {practiced === 0
            ? 'Belum cukup bukti. Kerjakan satu langkah untuk mulai.'
            : `${independent} tanpa bantuan · ${practiced - independent} dengan petunjuk atau percobaan ulang`}
        </span>
      </div>

      <div className="stack" style={{ '--gap': '10px' }}>
        <h3 className="t-eyebrow">Urutan konsep</h3>
        <ol className="plan-list">
          {tpl.concepts.map((c) => {
            const s = states[c.id];
            const fi = firstStep(c.id);
            return (
              <li key={c.id} className="plan-node" data-state={s} aria-current={s === 'current' ? 'step' : undefined}>
                <span className="plan-dot" aria-hidden="true">
                  {s === 'independent' || s === 'practiced' ? (
                    <Check size={16} strokeWidth={3} />
                  ) : s === 'locked' ? (
                    <Lock size={14} strokeWidth={2.2} />
                  ) : s === 'review' ? (
                    <AlertTriangle size={14} strokeWidth={2.2} />
                  ) : (
                    <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
                      {tpl.concepts.indexOf(c) + 1}
                    </span>
                  )}
                </span>
                <div className="plan-body">
                  <span className="plan-label">{c.label}</span>
                  <span className="plan-state">{STATE_LABEL[s]}</span>
                  <span className="t-meta">{c.desc}</span>
                  {c.requires && (
                    <span className="t-meta">
                      {s === 'locked' ? 'Terbuka setelah kamu melatih: ' : 'Dibangun dari: '}
                      {c.requires.map(label).join(', ')}
                    </span>
                  )}
                  {fi >= 0 && s !== 'current' && s !== 'locked' && !session.progress.completed && (
                    <div>
                      <Button
                        size="sm"
                        variant="quiet"
                        iconRight={ChevronRight}
                        style={{ marginLeft: -12 }}
                        onClick={() => {
                          gotoStep(session.id, fi);
                          onDone?.();
                        }}
                      >
                        Buka langkah ini
                      </Button>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="synthetic-note">
        <Info size={14} aria-hidden="true" />
        <span>Urutan disusun dari prasyarat menuju tujuanmu. Langkah yang terkunci memang butuh konsep sebelumnya; kamu tetap bisa membuka langkah lain kapan saja.</span>
      </div>
    </div>
  );

  return inline ? body : <div className="panel-body">{body}</div>;
}

// ---------- Session sources ----------
function SourcesView({ session, onOpenSource }) {
  const { sources, state } = useStore();
  const list = session.sources.map((id) => sources[id]).filter(Boolean);
  return (
    <div className="panel-body stack" style={{ '--gap': '12px', alignContent: 'start' }}>
      <p className="t-meta">Penjelasan di sesi ini dikaitkan dengan bahan berikut. Buka untuk melihat bagian yang dirujuk.</p>
      {list.map((src) => {
        const removed = !state.library.includes(src.id);
        const first = Object.keys(src.sections || {})[0];
        return (
          <SourceCard
            key={src.id}
            source={removed ? { ...src, status: 'failed', error: 'Bahan ini sudah dihapus dari koleksi. Kutipan yang merujuknya ditandai tidak tersedia.' } : src}
            compact
            action={
              !removed &&
              first && (
                <Button size="sm" variant="quiet" onClick={(e) => onOpenSource({ sourceId: src.id, key: first }, e.currentTarget)}>
                  Buka
                </Button>
              )
            }
          />
        );
      })}
      <Link to="/library" className="btn btn-quiet btn-sm" style={{ justifySelf: 'start' }}>
        Kelola di Bahan belajar
      </Link>
    </div>
  );
}

// ---------- Source viewer §8.5 ----------
function SourceView({ cite, onOpenSource }) {
  const { src, section, state } = useCitationState(cite);
  if (state !== 'available') {
    return (
      <div className="panel-body stack" style={{ alignContent: 'start' }}>
        <div className="feedback" data-kind="incorrect">
          <p className="feedback-title">
            <AlertTriangle size={18} aria-hidden="true" /> Sumber tidak tersedia
          </p>
          <p className="explain">
            {src
              ? `“${src.title}” sudah dihapus atau berubah, jadi lokasi kutipan ini tidak bisa dibuka. SYNQ tidak menebak isi halamannya.`
              : 'Lokasi kutipan ini tidak bisa ditemukan.'}
          </p>
        </div>
      </div>
    );
  }
  const others = Object.entries(src.sections).filter(([k]) => k !== cite.key);
  return (
    <div className="panel-body stack" style={{ '--gap': '16px', alignContent: 'start' }}>
      <div className="stack" style={{ '--gap': '6px' }}>
        <span className="row row-wrap" style={{ '--gap': '8px' }}>
          <span className="tag">{SOURCE_TYPES[src.type]}</span>
          <span className="t-meta mono">v{src.version}</span>
        </span>
        <h3 className="t-section" style={{ fontSize: 16 }}>
          {src.title}
        </h3>
      </div>
      <div className="src-doc">
        <div className="src-locator">
          <span>{section.loc}</span>
          <span>{section.heading}</span>
        </div>
        <p>{section.before}</p>
        <p>
          <mark>{section.excerpt}</mark>
        </p>
        <p>{section.after}</p>
      </div>
      <div className="synthetic-note">
        <Info size={14} aria-hidden="true" />
        <span>Contoh materi sintetis untuk prototipe. Kutipan menunjukkan kaitan ke materi, bukan jaminan setiap kesimpulan benar.</span>
      </div>
      {others.length > 0 && (
        <div className="stack" style={{ '--gap': '6px' }}>
          <h3 className="t-eyebrow">Bagian lain di sumber ini</h3>
          {others.map(([k, s]) => (
            <button
              key={k}
              type="button"
              className="nav-item"
              style={{ minHeight: 40 }}
              onClick={(e) => onOpenSource({ sourceId: src.id, key: k }, e.currentTarget, true)}
            >
              <span className="mono t-meta" style={{ minWidth: 56 }}>
                {s.loc}
              </span>
              <span>{s.heading}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- Tutor §8.11 ----------
function TutorView({ session, tpl, intent, clearIntent }) {
  const { dispatch, prefs, updateStep } = useStore();
  const idx = session.progress.stepIndex;
  const step = tpl.steps[idx];
  const st = session.progress.steps[idx] || {};
  const concept = tpl.concepts.find((c) => c.id === step?.concept);
  const endRef = useRef(null);
  const [draft, setDraft] = useState(session.tutor.draft || '');
  const independentLock = session.mode === 'practice' && session.policy === 'independent' && !st.attempts && !st.unsure;
  const msgs = session.tutor.messages;

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [msgs.length]);

  // keep draft in the store so it survives panel switches and navigation
  useEffect(() => {
    const t = setTimeout(() => dispatch({ type: 'tutor/draft', id: session.id, draft }), 300);
    return () => clearTimeout(t);
  }, [draft, dispatch, session.id]);

  const respond = (kind, userText) => {
    if (!step) return;
    const user = { role: 'user', text: userText, step: idx };
    let reply;
    if (kind === 'hint') {
      const lvl = Math.min((st.hintLevel || 0) + 1, 3);
      updateStep(session.id, idx, { hintLevel: lvl, help: true });
      reply = { role: 'tutor', text: step.hints?.[lvl - 1] || step.explain, grounding: 'extra' };
    } else if (kind === 'explain') {
      reply = { role: 'tutor', text: step.orient?.text || step.explain, grounding: step.orient?.cites?.length ? 'source' : 'extra', cites: step.orient?.cites || [] };
    } else if (kind === 'worked') {
      updateStep(session.id, idx, { hintLevel: 3, help: true });
      reply = { role: 'tutor', text: step.hints?.[2] || step.explain, grounding: 'extra' };
    } else if (kind === 'why') {
      reply = { role: 'tutor', text: step.explain, grounding: step.explainCite ? 'source' : 'extra', cites: step.explainCite ? [step.explainCite] : [] };
    } else {
      reply = {
        role: 'tutor',
        text: `Di versi demo ini aku belum bisa menjawab pertanyaan bebas. Yang bisa kubantu sekarang: petunjuk, penjelasan konsep “${concept?.label}”, atau langkah kerja untuk soal yang sedang kamu kerjakan.`,
        grounding: 'unsupported',
      };
    }
    dispatch({ type: 'tutor/message', id: session.id, messages: [user, reply] });
  };

  useEffect(() => {
    if (intent === 'why') {
      respond('why', 'Kenapa jawabannya begitu?');
      clearIntent?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intent]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    respond('free', text);
    setDraft('');
  };

  const onKeyDown = (e) => {
    if (e.nativeEvent.isComposing) return;
    const modified = e.ctrlKey || e.metaKey;
    if (e.key === 'Enter' && (modified || (prefs.enterSends && !e.shiftKey))) {
      e.preventDefault();
      send();
    }
  };

  const correct = st.status === 'correct';

  return (
    <>
      <div className="panel-body tutor" style={{ alignContent: 'start' }}>
        {step && (
          <div className="tutor-context">
            <span className="t-eyebrow">Sedang kamu kerjakan</span>
            <span style={{ fontWeight: 700 }}>
              Langkah {idx + 1} · {concept?.label}
            </span>
            <span>{step.prompt}</span>
            {st.status === 'incorrect' && <span style={{ color: 'var(--error)', fontWeight: 600 }}>Jawaban terakhirmu belum tepat. Jawabannya tetap tersimpan.</span>}
            {correct && <span style={{ color: 'var(--success)', fontWeight: 600 }}>Sudah kamu jawab dengan tepat.</span>}
          </div>
        )}
        {msgs.length === 0 && (
          <p className="t-secondary" style={{ fontSize: 15, lineHeight: 1.6 }}>
            Aku melihat langkah yang sedang kamu kerjakan. Minta petunjuk kecil dulu, atau minta penjelasan konsepnya dari materimu.
          </p>
        )}
        {msgs.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="msg msg-user">
              {m.text}
            </div>
          ) : (
            <div key={i} className="msg msg-tutor">
              <Grounding kind={m.grounding} />
              <span>{m.text}</span>
              {m.cites?.length > 0 && (
                <div className="row row-wrap" style={{ '--gap': '8px' }}>
                  {m.cites.map((c) => (
                    <CitationStamp key={c.sourceId + c.key} cite={c} />
                  ))}
                </div>
              )}
            </div>
          ),
        )}
        <div ref={endRef} />
      </div>
      <div className="panel-foot stack" style={{ '--gap': '10px' }}>
        {step && step.type !== 'flashcards' && (
          <div className="quick-replies">
            {!correct && (
              <>
                <Button variant="secondary" disabled={independentLock} onClick={() => respond('hint', 'Beri aku petunjuk kecil.')}>
                  Beri petunjuk
                </Button>
                <Button variant="secondary" onClick={() => respond('explain', 'Jelaskan konsepnya.')}>
                  Jelaskan konsep
                </Button>
                <Button variant="secondary" disabled={independentLock} onClick={() => respond('worked', 'Tunjukkan langkah kerjanya.')}>
                  Langkah kerja
                </Button>
              </>
            )}
            {correct && (
              <Button variant="secondary" onClick={() => respond('why', 'Kenapa jawabannya begitu?')}>
                Kenapa?
              </Button>
            )}
          </div>
        )}
        {independentLock && <span className="t-meta">Mode cek mandiri: petunjuk terbuka setelah kamu menjawab.</span>}
        <div className="composer">
          <label htmlFor="tutor-input" className="sr-only">
            Pesan untuk tutor
          </label>
          <textarea
            id="tutor-input"
            className="textarea"
            placeholder="Tanya, jawab, atau arahkan sesi…"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            rows={2}
          />
          <div className="composer-row">
            <span className="t-meta">
              <span className="kbd">Ctrl</span> + <span className="kbd">Enter</span> untuk kirim
            </span>
            <Button variant="primary" size="sm" icon={Send} disabled={!draft.trim()} onClick={send} style={{ marginBottom: 4 }}>
              Kirim
            </Button>
          </div>
          <span className="t-meta">Mode demo: tutor memakai respons contoh, bukan model AI.</span>
        </div>
      </div>
    </>
  );
}
