import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronUp, FileText, Info, Plus } from 'lucide-react';
import { Topbar } from '../components/Shell.jsx';
import { Button, Segmented } from '../components/ui.jsx';
import { TYPE_ICON } from '../components/SourceCard.jsx';
import Uploader from '../components/Uploader.jsx';
import { LESSONS, SOURCE_TYPES } from '../data/content.js';
import { useStore } from '../state/store.jsx';

const STEPS = ['Materi', 'Tujuan', 'Titik awal', 'Rencana'];

const PICK_STATUS = {
  ready: { kind: 'ok', label: 'Siap' },
  uploading: { kind: 'busy', label: 'Mengunggah…' },
  processing: { kind: 'busy', label: 'Diproses' },
  partial: { kind: 'warn', label: 'Sebagian' },
  failed: { kind: 'error', label: 'Gagal diproses' },
  unsupported: { kind: 'error', label: 'Belum didukung' },
};

const GOALS = [
  { id: 'understand', title: 'Memahami konsep dasarnya', desc: 'Bisa menjelaskan dengan kata-kataku sendiri.' },
  { id: 'present', title: 'Menjelaskan di presentasi', desc: 'Siap menjawab pertanyaan audiens.' },
  { id: 'exam', title: 'Mengerjakan soal ujian', desc: 'Bisa menyelesaikan soal baru, bukan hafalan.' },
  { id: 'apply', title: 'Menerapkan di tugas', desc: 'Bisa memakainya di proyek atau tugas besar.' },
];

function templateFor(sourceIds) {
  if (sourceIds.some((id) => id.startsWith('src-calc'))) return 'derivative';
  if (sourceIds.length && sourceIds.every((id) => id === 'src-st-notes')) return 'blackbox';
  return 'testcase';
}

const PROBES = {
  testcase: { q: 'Apa tujuan utama sebuah test case?', options: ['Mencatat bug yang ditemukan', 'Agar pengujian bisa diulang dengan hasil yang sama', 'Menjelaskan kode program'], correct: 1 },
  derivative: { q: 'Turunan sebuah fungsi di satu titik menggambarkan…', options: ['Luas di bawah kurva', 'Kemiringan garis singgung', 'Nilai fungsi di titik itu'], correct: 1 },
  blackbox: { q: 'Black-box testing merancang pengujian dari…', options: ['Spesifikasi', 'Kode program', 'Basis data'], correct: 0 },
};

export default function LearnNew() {
  const { state, sources, createSession } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState('material');
  const [selected, setSelected] = useState(['src-st-slides']);
  const [topic, setTopic] = useState('');
  const [goal, setGoal] = useState(null);
  const [goalText, setGoalText] = useState('');
  const [context, setContext] = useState('');
  const [probe, setProbe] = useState(null);
  const [title, setTitle] = useState('');
  const [showUpload, setShowUpload] = useState(false);
  const headRef = useRef(null);

  useEffect(() => {
    headRef.current?.focus();
  }, [step]);

  const chosen = selected.map((id) => sources[id]).filter(Boolean);
  const pending = chosen.filter((s) => s.status === 'uploading' || s.status === 'processing');
  const ready = chosen.filter((s) => s.status === 'ready');
  const tplId = templateFor(ready.map((s) => s.id));
  const tpl = LESSONS[tplId];
  const goalLabel = goalText.trim() || GOALS.find((g) => g.id === goal)?.title;
  const canNext = [mode === 'material' ? chosen.length > 0 && chosen.every((s) => !['failed', 'unsupported'].includes(s.status)) : topic.trim().length > 2, !!goalLabel, true, true][step];

  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const start = () => {
    const id = createSession({
      mode: 'learn',
      template: tplId,
      title: title.trim() || (mode === 'topic' ? topic.trim() : tpl.concepts[0].label),
      goal: `${goalLabel}${context ? ` (${context})` : ''}`,
      sources: mode === 'material' ? ready.map((s) => s.id) : [],
    });
    navigate(`/sessions/${id}`);
  };

  const library = state.library.map((id) => sources[id]).filter(Boolean);

  return (
    <>
      <Topbar title="Belajar baru" />
      <div className="setup">
        <ol className="setup-steps" aria-label="Langkah persiapan">
          {STEPS.map((s, i) => (
            <li key={s} aria-current={i === step ? 'step' : undefined} data-done={i < step || undefined}>
              <span className="n">{i < step ? <Check size={14} strokeWidth={3} aria-hidden="true" /> : i + 1}</span>
              {s}
            </li>
          ))}
        </ol>

        <section className="setup-card" aria-labelledby="setup-h">
          {step === 0 && (
            <>
              <div className="stack" style={{ '--gap': '8px' }}>
                <h2 id="setup-h" className="t-page" tabIndex={-1} ref={headRef} style={{ outline: 'none' }}>
                  Mau memahami apa hari ini?
                </h2>
                <p className="t-secondary t-body">Tambahkan bahan belajar agar penjelasan bisa dicek ke sumbernya, atau tulis topik untuk penjelasan umum.</p>
              </div>
              <Segmented
                label="Sumber sesi"
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'material', label: 'Dari bahan belajar' },
                  { value: 'topic', label: 'Dari topik saja' },
                ]}
              />
              {mode === 'material' ? (
                <>
                  <fieldset className="stack" style={{ '--gap': '8px', border: 0, padding: 0, margin: 0 }}>
                    <legend className="field-label" style={{ marginBottom: 8 }}>
                      Pilih dari koleksimu
                    </legend>
                    <div className="pick-list">
                      {library.map((s) => {
                        const on = selected.includes(s.id);
                        const broken = s.status === 'failed' || s.status === 'unsupported';
                        const st = PICK_STATUS[s.status] || PICK_STATUS.ready;
                        const TypeIcon = TYPE_ICON[s.type] || FileText;
                        return (
                          <label key={s.id} className="pick-row" data-on={on || undefined} data-disabled={broken || undefined} title={s.title}>
                            <input type="checkbox" checked={on} disabled={broken} onChange={() => toggle(s.id)} aria-describedby={`pick-${s.id}`} />
                            <span className="check-box" aria-hidden="true">
                              {on && <Check size={14} strokeWidth={3} />}
                            </span>
                            <TypeIcon size={18} strokeWidth={1.9} className="pick-type" aria-hidden="true" />
                            <span className="pick-main">
                              <span className="pick-title">{s.title}</span>
                              <span id={`pick-${s.id}`} className="pick-sub" style={broken ? { color: 'var(--error)', fontWeight: 600 } : undefined}>
                                {broken ? s.error || st.label : [SOURCE_TYPES[s.type], s.meta].filter(Boolean).join(' · ')}
                              </span>
                            </span>
                            <span className="status" data-kind={st.kind}>
                              {st.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    <div className="row between" style={{ marginTop: 4 }}>
                      <span className="t-meta">{chosen.length ? `${chosen.length} bahan dipilih` : 'Belum ada bahan dipilih'}</span>
                      <Button variant="quiet" size="sm" icon={showUpload ? ChevronUp : Plus} aria-expanded={showUpload} aria-controls="add-material" onClick={() => setShowUpload((v) => !v)}>
                        Tambahkan bahan baru
                      </Button>
                    </div>
                  </fieldset>
                  {showUpload && (
                    <div id="add-material">
                      <Uploader onAdded={(id) => setSelected((s) => [...s, id])} />
                    </div>
                  )}
                </>
              ) : (
                <label className="field">
                  <span className="field-label">Topik</span>
                  <input className="input" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Misalnya: menulis test case" />
                  <span className="field-hint">Tanpa bahan, penjelasan ditandai “Penjelasan tambahan” karena tidak bisa dicek ke materimu.</span>
                </label>
              )}
            </>
          )}

          {step === 1 && (
            <>
              <div className="stack" style={{ '--gap': '8px' }}>
                <h2 id="setup-h" className="t-page" tabIndex={-1} ref={headRef} style={{ outline: 'none' }}>
                  Setelah sesi ini, kamu ingin bisa apa?
                </h2>
                {pending.length > 0 && (
                  <p className="policy-note">
                    <Info size={18} aria-hidden="true" />
                    <span>Materi sedang diproses. Kamu bisa menulis tujuan dulu.</span>
                  </p>
                )}
              </div>
              <div className="choice-grid" role="radiogroup" aria-labelledby="setup-h">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    role="radio"
                    aria-checked={goal === g.id && !goalText.trim()}
                    className="card-press choice"
                    onClick={() => {
                      setGoal(g.id);
                      setGoalText('');
                      setContext('');
                    }}
                  >
                    <span className="choice-title">{g.title}</span>
                    <span className="t-meta">{g.desc}</span>
                  </button>
                ))}
              </div>
              <label className="field">
                <span className="field-label">Atau tulis dengan kata-katamu</span>
                <input className="input" value={goalText} onChange={(e) => setGoalText(e.target.value)} placeholder="Misalnya: bisa menulis test case untuk fitur login" />
              </label>
              {goal === 'present' && !goalText.trim() && (
                <label className="field">
                  <span className="field-label">Siapa audiensnya?</span>
                  <select className="select" value={context} onChange={(e) => setContext(e.target.value)}>
                    <option value="">Pilih audiens</option>
                    <option value="teman sekelas">Teman sekelas</option>
                    <option value="dosen penguji">Dosen penguji</option>
                    <option value="audiens umum">Audiens umum</option>
                  </select>
                </label>
              )}
              {goal === 'exam' && !goalText.trim() && (
                <label className="field">
                  <span className="field-label">Format ujiannya?</span>
                  <select className="select" value={context} onChange={(e) => setContext(e.target.value)}>
                    <option value="">Pilih format</option>
                    <option value="pilihan ganda">Pilihan ganda</option>
                    <option value="esai">Esai</option>
                    <option value="praktik">Praktik</option>
                  </select>
                </label>
              )}
            </>
          )}

          {step === 2 && (
            <>
              <div className="stack" style={{ '--gap': '8px' }}>
                <h2 id="setup-h" className="t-page" tabIndex={-1} ref={headRef} style={{ outline: 'none' }}>
                  Satu pertanyaan singkat
                </h2>
                <p className="t-secondary t-body">Ini bukan nilai. Jawabanmu dipakai untuk memilih titik mulai. Kalau belum tahu, kita mulai dari dasar.</p>
              </div>
              <fieldset className="options">
                <legend className="t-section">{PROBES[tplId].q}</legend>
                {[...PROBES[tplId].options, 'Belum tahu'].map((o, i) => (
                  <label key={o} className="option" data-state={probe === i ? 'selected' : undefined}>
                    <input type="radio" name="probe" checked={probe === i} onChange={() => setProbe(i)} />
                    <span className="option-key" aria-hidden="true">
                      {i < PROBES[tplId].options.length ? i + 1 : '?'}
                    </span>
                    <span className="option-text">{o}</span>
                  </label>
                ))}
              </fieldset>
            </>
          )}

          {step === 3 && (
            <>
              <div className="stack" style={{ '--gap': '8px' }}>
                <h2 id="setup-h" className="t-page" tabIndex={-1} ref={headRef} style={{ outline: 'none' }}>
                  Rencana yang diusulkan
                </h2>
                <p className="t-secondary t-body">
                  {probe === PROBES[tplId].correct
                    ? 'Kamu sudah paham tujuannya, jadi kita langsung ke bagian yang sering membuat test case gagal.'
                    : probe === PROBES[tplId].options.length
                      ? 'Kita mulai dari dasar. Setiap langkah punya petunjuk kalau kamu butuh.'
                      : 'Kita mulai dari konsep pertama, lalu naik bertahap menuju tujuanmu.'}
                </p>
              </div>
              <div className="plan-goal">
                <span className="t-eyebrow" style={{ color: 'var(--marker-text)' }}>
                  Tujuanmu
                </span>
                <p>{goalLabel}</p>
              </div>
              <ol className="plan-list">
                {tpl.concepts.map((c, i) => (
                  <li key={c.id} className="plan-node" data-state={i === 0 ? 'current' : c.future ? 'locked' : 'available'}>
                    <span className="plan-dot mono" aria-hidden="true" style={{ fontSize: 12, fontWeight: 700 }}>
                      {i + 1}
                    </span>
                    <div className="plan-body">
                      <span className="plan-label">{c.label}</span>
                      <span className="t-meta">{c.desc}</span>
                    </div>
                  </li>
                ))}
              </ol>
              <label className="field">
                <span className="field-label">Nama sesi</span>
                <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={mode === 'topic' ? topic : tpl.concepts[0].label} />
              </label>
              <p className="synthetic-note">
                <Info size={14} aria-hidden="true" />
                Prototipe: rencana ini memakai contoh pelajaran yang sudah disiapkan, bukan hasil membaca materimu.
              </p>
            </>
          )}

          <div className="setup-actions">
            {step > 0 ? (
              <Button variant="quiet" icon={ArrowLeft} onClick={() => setStep(step - 1)}>
                Kembali
              </Button>
            ) : (
              <span />
            )}
            <div className="row row-wrap" style={{ '--gap': '12px', justifyContent: 'flex-end' }}>
              {step === 2 && (
                <Button variant="quiet" onClick={() => setStep(3)}>
                  Lewati
                </Button>
              )}
              {step === 3 && pending.length > 0 && <span className="dock-hint">Menunggu {pending.length} bahan selesai diproses…</span>}
              {step < 3 ? (
                <Button variant="primary" size="lg" iconRight={ArrowRight} disabled={!canNext || (step === 2 && probe === null)} onClick={() => setStep(step + 1)}>
                  Lanjut
                </Button>
              ) : (
                <Button variant="primary" size="lg" iconRight={ArrowRight} disabled={pending.length > 0} onClick={start}>
                  Mulai belajar
                </Button>
              )}
            </div>
          </div>
          {step === 0 && !canNext && mode === 'material' && chosen.length === 0 && <p className="t-meta" style={{ textAlign: 'right', marginTop: -16 }}>Pilih atau tambahkan minimal satu bahan.</p>}
        </section>
      </div>
    </>
  );
}
