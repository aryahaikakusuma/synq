import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Info, ShieldCheck, Sparkles } from 'lucide-react';
import { Topbar } from '../components/Shell.jsx';
import { Button, Segmented } from '../components/ui.jsx';
import { PRACTICE } from '../data/content.js';
import { useStore } from '../state/store.jsx';

export default function PracticeNew() {
  const { createSession } = useStore();
  const navigate = useNavigate();
  const [entry, setEntry] = useState('concepts');
  const [picked, setPicked] = useState({ set: 'db', ids: ['n-2nf', 'n-3nf'] });
  const [target, setTarget] = useState('');
  const [problem, setProblem] = useState('');
  const [policy, setPolicy] = useState('guided');

  const toggle = (setId, cid) => {
    setPicked((p) => {
      if (p.set !== setId) return { set: setId, ids: [cid] };
      const ids = p.ids.includes(cid) ? p.ids.filter((x) => x !== cid) : [...p.ids, cid];
      return { set: setId, ids };
    });
  };

  const ready = entry === 'concepts' ? picked.ids.length > 0 : entry === 'goal' ? target.trim().length > 3 : problem.trim().length > 3;
  const setId = entry === 'concepts' ? picked.set : /python|loop|for|while|kode/i.test(target + problem) ? 'python' : 'db';
  const set = PRACTICE[setId];

  const start = () => {
    const labels = entry === 'concepts' ? set.concepts.filter((c) => picked.ids.includes(c.id)).map((c) => c.label) : [];
    const id = createSession({
      mode: 'practice',
      template: setId,
      policy,
      title: entry === 'concepts' ? `Latihan ${labels.join(', ')}` : entry === 'goal' ? `Latihan: ${target.trim().slice(0, 48)}` : 'Latihan dari soalku',
      goal: entry === 'goal' ? target.trim() : entry === 'problem' ? 'Bisa menyelesaikan soal yang kubawa sendiri.' : `Melatih ${labels.join(', ')} sampai bisa tanpa petunjuk.`,
      sources: setId === 'db' ? ['src-db-pdf'] : ['src-py-notes'],
    });
    navigate(`/sessions/${id}`);
  };

  return (
    <>
      <Topbar title="Latihan" />
      <div className="setup">
        <section className="setup-card" aria-labelledby="pr-h">
          <div className="stack" style={{ '--gap': '8px' }}>
            <h2 id="pr-h" className="t-page">
              Apa yang mau kamu latih?
            </h2>
            <p className="t-secondary t-body">Kuis, kartu belajar, dan tugas interaktif ada di dalam satu set latihan.</p>
          </div>

          <Segmented
            label="Cara memulai latihan"
            value={entry}
            onChange={setEntry}
            options={[
              { value: 'concepts', label: 'Pilih konsep' },
              { value: 'goal', label: 'Tulis tujuan' },
              { value: 'problem', label: 'Bawa soal sendiri' },
            ]}
          />

          {entry === 'concepts' && (
            <div className="stack" style={{ '--gap': '20px' }}>
              {Object.values(PRACTICE).map((p) => (
                <fieldset key={p.id} className="stack" style={{ '--gap': '8px', border: 0, padding: 0, margin: 0 }}>
                  <legend className="field-label" style={{ marginBottom: 8 }}>
                    {p.subject}
                  </legend>
                  <div className="choice-grid">
                    {p.concepts.map((c) => {
                      const on = picked.set === p.id && picked.ids.includes(c.id);
                      return (
                        <button key={c.id} type="button" role="checkbox" aria-checked={on} className="card-press choice" onClick={() => toggle(p.id, c.id)}>
                          <span className="choice-check">
                            <span className="check-box" aria-hidden="true">
                              {on && <Check size={14} strokeWidth={3} />}
                            </span>
                            <span className="choice-title">{c.label}</span>
                          </span>
                          <span className="t-meta">{c.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
              <p className="t-meta">Satu set latihan berisi konsep dari satu mata kuliah. Memilih konsep lain akan mengganti pilihan sebelumnya.</p>
            </div>
          )}

          {entry === 'goal' && (
            <label className="field">
              <span className="field-label">Tujuan latihan</span>
              <textarea className="textarea" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="Misalnya: aku sering bingung membedakan 2NF dan 3NF" />
              <span className="field-hint">SYNQ memilih soal dari konsep yang paling dekat dengan tujuanmu.</span>
            </label>
          )}

          {entry === 'problem' && (
            <div className="stack" style={{ '--gap': '12px' }}>
              <label className="field">
                <span className="field-label">Soalmu</span>
                <textarea className="textarea" value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="Tempel soal yang ingin kamu kerjakan…" style={{ minHeight: 140 }} />
              </label>
              <p className="policy-note">
                <Info size={18} aria-hidden="true" />
                <span>Versi demo belum bisa membuat soal dari teks bebas. Kami akan memakai set latihan contoh yang paling dekat, dan soalmu tetap tersimpan di tujuan sesi.</span>
              </p>
            </div>
          )}

          <fieldset className="stack" style={{ '--gap': '10px', border: 0, padding: 0, margin: 0 }}>
            <legend className="field-label" style={{ marginBottom: 10 }}>
              Mode latihan
            </legend>
            <div className="choice-grid" role="radiogroup" aria-label="Mode latihan">
              <button type="button" role="radio" aria-checked={policy === 'guided'} className="card-press choice" onClick={() => setPolicy('guided')}>
                <span className="choice-check">
                  <Sparkles size={18} aria-hidden="true" style={{ color: 'var(--action)' }} />
                  <span className="choice-title">Latihan terarah</span>
                </span>
                <span className="t-meta">Petunjuk, sumber, dan percobaan ulang tersedia kapan saja.</span>
              </button>
              <button type="button" role="radio" aria-checked={policy === 'independent'} className="card-press choice" onClick={() => setPolicy('independent')}>
                <span className="choice-check">
                  <ShieldCheck size={18} aria-hidden="true" style={{ color: 'var(--action)' }} />
                  <span className="choice-title">Cek mandiri</span>
                </span>
                <span className="t-meta">Petunjuk terbuka setelah kamu menjawab. Jawaban pertama dicatat sebagai bukti tanpa bantuan.</span>
              </button>
            </div>
          </fieldset>

          <div className="setup-actions">
            <span className="t-meta" style={{ alignSelf: 'center' }}>
              {set.steps.length} langkah · {set.subject}
            </span>
            <Button variant="primary" size="lg" iconRight={ArrowRight} disabled={!ready} onClick={start}>
              Mulai latihan
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
