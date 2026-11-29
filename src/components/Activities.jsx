import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, RotateCcw, X } from 'lucide-react';
import { Button, IconButton } from './ui.jsx';
import { CitationStamp } from './Citation.jsx';
import { useStore } from '../state/store.jsx';

const KEYS = ['1', '2', '3', '4', '5'];

// ---------- Evaluation ----------
export function evaluate(step, draft) {
  switch (step.type) {
    case 'mcq':
    case 'select-part':
      return { correct: draft === step.correct, why: step.options.find((o) => o.id === draft)?.why };
    case 'order': {
      const wrong = (draft || []).findIndex((id, i) => id !== step.correctOrder[i]);
      return { correct: wrong === -1, why: wrong >= 0 ? `Urutan mulai keliru di langkah ${wrong + 1}.` : '' };
    }
    case 'slider':
      return {
        correct: draft === step.target,
        why:
          draft == null
            ? ''
            : `Di x = ${fmt(draft)}, kemiringannya ${fmt(2 * draft)}, bukan 4. ${2 * draft < 4 ? 'Geser ke kanan.' : 'Geser ke kiri.'}`,
      };
    default:
      return { correct: true };
  }
}

export function hasAnswer(step, draft) {
  if (step.type === 'order') return Array.isArray(draft);
  if (step.type === 'slider') return draft != null;
  return draft != null && draft !== '';
}

const fmt = (n) => String(Number.isInteger(n) ? n : parseFloat(n.toFixed(2))).replace('.', ',').replace('-', '−');

// ---------- Multiple choice §8.8 ----------
export function ChoiceActivity({ step, st, locked, onSelect, promptId }) {
  const name = `opt-${step.id}`;
  const verdict = st.status === 'correct' || st.status === 'incorrect';
  return (
    <fieldset className="options artifact" aria-labelledby={promptId}>
      {step.options.map((o, i) => {
        const chosen = st.draft === o.id;
        let state;
        if (verdict && chosen) state = st.status === 'correct' ? 'correct' : 'incorrect';
        else if (chosen) state = 'selected';
        const tried = !chosen && st.tried?.includes(o.id);
        return (
          <label key={o.id} className="option" data-state={state} data-locked={locked || undefined}>
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={chosen}
              disabled={locked && !chosen}
              onChange={() => !locked && onSelect(o.id)}
              aria-describedby={state === 'incorrect' ? `${name}-why` : undefined}
            />
            <span className="option-key" aria-hidden="true">
              {state === 'correct' ? <Check size={16} strokeWidth={3} /> : state === 'incorrect' ? <X size={16} strokeWidth={3} /> : KEYS[i]}
            </span>
            <span className="option-text">{o.text}</span>
            {state === 'correct' && <span className="option-verdict">Benar</span>}
            {state === 'incorrect' && <span className="option-verdict">Belum tepat</span>}
            {tried && !verdict && (
              <span className="option-verdict" style={{ color: 'var(--text-secondary)' }}>
                <RotateCcw size={12} aria-hidden="true" /> Sudah dicoba
              </span>
            )}
          </label>
        );
      })}
    </fieldset>
  );
}

// ---------- Test-case artifact ----------
export function SelectPartActivity({ step, st, locked, onSelect, promptId }) {
  const name = `part-${step.id}`;
  const verdict = st.status === 'correct' || st.status === 'incorrect';
  return (
    <div className="artifact">
      <div className="tc">
        <div className="tc-head">
          <span className="tc-id">{step.artifact.id}</span>
          <span className="tc-title">{step.artifact.title}</span>
        </div>
        <fieldset style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }} aria-labelledby={promptId}>
          {step.options.map((o) => {
            const chosen = st.draft === o.id;
            let state;
            if (verdict && chosen) state = st.status === 'correct' ? 'correct' : 'incorrect';
            else if (chosen) state = 'selected';
            return (
              <label key={o.id} className="tc-row" data-state={state} data-locked={locked || undefined}>
                <input type="radio" name={name} value={o.id} checked={chosen} disabled={locked && !chosen} onChange={() => !locked && onSelect(o.id)} />
                <span className="tc-label">{o.label}</span>
                <span className="tc-value">{o.text}</span>
                <span className="tc-radio" aria-hidden="true" />
                {state === 'correct' && (
                  <span className="option-verdict">
                    <Check size={14} strokeWidth={3} aria-hidden="true" /> Benar, bagian ini yang bermasalah
                  </span>
                )}
                {state === 'incorrect' && (
                  <span className="option-verdict">
                    <X size={14} strokeWidth={3} aria-hidden="true" /> Bagian ini sudah cukup jelas
                  </span>
                )}
              </label>
            );
          })}
        </fieldset>
      </div>
    </div>
  );
}

// ---------- Order (non-drag alternative built in) ----------
export function OrderActivity({ step, st, locked, onChange, promptId }) {
  const order = st.draft || step.items.map((i) => i.id);
  const [moved, setMoved] = useState(null);
  const refs = useRef({});
  const verdict = st.status === 'correct' || st.status === 'incorrect';

  const move = (idx, dir) => {
    const next = [...order];
    const j = idx + dir;
    [next[idx], next[j]] = [next[j], next[idx]];
    setMoved(next[j]);
    onChange(next);
    requestAnimationFrame(() => refs.current[`${next[j]}-${dir < 0 ? 'up' : 'down'}`]?.focus());
  };

  return (
    <div className="artifact">
      <p className="sr-only" id={`${step.id}-help`}>
        Pakai tombol Naik dan Turun untuk mengubah urutan.
      </p>
      <ol className="order-list" aria-labelledby={promptId} aria-describedby={`${step.id}-help`}>
        {order.map((id, i) => {
          const item = step.items.find((x) => x.id === id);
          let state;
          if (verdict) state = step.correctOrder[i] === id ? 'correct' : st.status === 'incorrect' ? 'incorrect' : 'correct';
          return (
            <li key={id} className="order-item" data-state={state} data-moved={!verdict && moved === id ? 'true' : undefined}>
              <span className="order-num" aria-hidden="true">
                {i + 1}
              </span>
              <span className="order-text">
                <span className="sr-only">Posisi {i + 1}: </span>
                {item.text}
              </span>
              {state === 'incorrect' && (
                <span className="option-verdict" style={{ color: 'var(--error)' }}>
                  <X size={14} strokeWidth={3} aria-hidden="true" /> Posisi keliru
                </span>
              )}
              {!locked && (
                <span className="order-moves">
                  <IconButton
                    ref={(el) => (refs.current[`${id}-up`] = el)}
                    icon={ArrowUp}
                    size={18}
                    label={`Naikkan: ${item.text}`}
                    disabled={i === 0}
                    onClick={() => move(i, -1)}
                  />
                  <IconButton
                    ref={(el) => (refs.current[`${id}-down`] = el)}
                    icon={ArrowDown}
                    size={18}
                    label={`Turunkan: ${item.text}`}
                    disabled={i === order.length - 1}
                    onClick={() => move(i, 1)}
                  />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// ---------- Slope simulator ----------
export function SliderActivity({ step, st, locked, onChange, promptId }) {
  const x0 = st.draft ?? step.start;
  const touched = st.draft != null;
  const W = 560;
  const H = 300;
  const pad = 28;
  const sx = (x) => pad + ((x - step.min) / (step.max - step.min)) * (W - 2 * pad);
  const sy = (y) => H - pad - (y / 10) * (H - 2 * pad);
  const pts = [];
  for (let x = step.min; x <= step.max + 0.001; x += 0.1) pts.push(`${sx(x).toFixed(1)},${sy(x * x).toFixed(1)}`);
  const slope = 2 * x0;
  const y0 = x0 * x0;
  const tx1 = x0 - 1.6;
  const tx2 = x0 + 1.6;
  const ty = (x) => slope * (x - x0) + y0;

  return (
    <div className="sim artifact">
      <div className="sim-canvas">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${step.id}-desc`}>
          <desc id={`${step.id}-desc`}>
            Grafik f(x) = x kuadrat. Titik berada di x = {fmt(x0)}, dengan garis singgung berkemiringan {fmt(slope)}.
          </desc>
          <defs>
            <clipPath id={`${step.id}-clip`}>
              <rect x={pad} y={pad / 2} width={W - 2 * pad} height={H - pad * 1.5} />
            </clipPath>
          </defs>
          {[-3, -2, -1, 0, 1, 2, 3].map((x) => (
            <g key={x}>
              <line x1={sx(x)} x2={sx(x)} y1={pad / 2} y2={H - pad} stroke="var(--border-subtle)" strokeWidth="1" />
              <text x={sx(x)} y={H - 8} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {fmt(x)}
              </text>
            </g>
          ))}
          <line x1={pad} x2={W - pad} y1={sy(0)} y2={sy(0)} stroke="var(--border-control)" strokeWidth="1.5" />
          <line x1={sx(0)} x2={sx(0)} y1={pad / 2} y2={H - pad} stroke="var(--border-control)" strokeWidth="1.5" />
          <polyline points={pts.join(' ')} fill="none" stroke="var(--action)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <g clipPath={`url(#${step.id}-clip)`}>
            <line
              x1={sx(tx1)}
              y1={sy(ty(tx1))}
              x2={sx(tx2)}
              y2={sy(ty(tx2))}
              stroke="var(--marker)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={touched ? undefined : '6 6'}
            />
          </g>
          <circle cx={sx(x0)} cy={sy(y0)} r="8" fill="var(--marker)" stroke="var(--surface)" strokeWidth="3" />
          <text x={W - pad} y={pad + 4} textAnchor="end" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--action)">
            f(x) = x²
          </text>
        </svg>
      </div>
      <div className="sim-readout" aria-live="polite">
        <div className="readout">
          <span className="t-meta">Titik x</span>
          <span className="mono">{fmt(x0)}</span>
        </div>
        <div className="readout">
          <span className="t-meta">f(x)</span>
          <span className="mono">{fmt(y0)}</span>
        </div>
        <div className="readout" data-changed={touched || undefined}>
          <span className="t-meta">Kemiringan</span>
          <span className="mono">{fmt(slope)}</span>
        </div>
      </div>
      <div className="sim-controls">
        <label htmlFor={`${step.id}-range`} className="field-label">
          Posisi titik di sumbu-x
        </label>
        <input
          id={`${step.id}-range`}
          className="range"
          type="range"
          min={step.min}
          max={step.max}
          step={step.stepSize}
          value={x0}
          disabled={locked}
          aria-describedby={promptId}
          aria-valuetext={`x = ${fmt(x0)}, kemiringan ${fmt(slope)}`}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        <div className="range-scale" aria-hidden="true">
          <span>−3</span>
          <span>0</span>
          <span>3</span>
        </div>
      </div>
    </div>
  );
}

// ---------- Flashcards §8.9 ----------
export function Flashcard({ card, onRated }) {
  const { state, dispatch } = useStore();
  const [flipped, setFlipped] = useState(false);
  const flipRef = useRef(null);
  const rating = state.cardRatings[card.id];

  useEffect(() => setFlipped(false), [card.id]);

  const rate = (r) => {
    dispatch({ type: 'card/rate', cardId: card.id, rating: r });
    onRated?.(r);
  };

  return (
    <div className="fc-wrap">
      {/* Only the visible face is rendered, so the inactive face is out of the focus order and accessibility tree. */}
      <div className="fc" aria-live="polite">
        {!flipped ? (
          <section key="front" className="fc-face" aria-label="Sisi depan kartu">
            <span className="t-eyebrow">Istilah</span>
            <p className="fc-term">{card.front}</p>
            <span className="t-meta">Coba jelaskan dengan kata-katamu dulu, lalu buka jawabannya.</span>
          </section>
        ) : (
          <section key="back" className="fc-face fc-back" aria-label="Sisi belakang kartu">
            <div className="stack" style={{ '--gap': '12px' }}>
              <span className="t-eyebrow">{card.front}</span>
              <p className="fc-answer">{card.back}</p>
              {card.example && (
                <div className="fc-example">
                  <span className="t-meta" style={{ fontWeight: 700 }}>
                    Contoh
                  </span>
                  <span>{card.example}</span>
                </div>
              )}
            </div>
            {card.cite && (
              <div className="evidence-row" style={{ marginTop: 0 }}>
                <CitationStamp cite={card.cite} />
              </div>
            )}
          </section>
        )}
      </div>
      <Button ref={flipRef} variant="secondary" size="lg" block aria-pressed={flipped} onClick={() => setFlipped((f) => !f)}>
        {flipped ? 'Tampilkan istilah' : 'Tampilkan jawaban'}
      </Button>
      {flipped && (
        <div className="fc-rate" role="group" aria-labelledby={`rate-${card.id}`}>
          <span id={`rate-${card.id}`} className="t-meta">
            Seberapa yakin kamu? <span style={{ fontWeight: 700 }}>Ini keyakinan pribadi, bukan nilai penguasaan.</span>
          </span>
          <div className="fc-rate-buttons">
            <Button variant="secondary" aria-pressed={rating === 'ragu'} onClick={() => rate('ragu')}>
              Masih ragu
            </Button>
            <Button variant="secondary" aria-pressed={rating === 'nempel'} onClick={() => rate('nempel')}>
              Sudah nempel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export function FlashcardDeck({ deck, onDone, startIndex = 0 }) {
  const [i, setI] = useState(startIndex);
  const card = deck.cards[i];
  const last = i === deck.cards.length - 1;
  return (
    <div className="stack" style={{ '--gap': '16px' }}>
      <div className="row between" style={{ maxWidth: 640 }}>
        <span className="mono t-meta">
          Kartu {i + 1} dari {deck.cards.length}
        </span>
        <div className="row" style={{ '--gap': '4px' }}>
          <Button variant="quiet" size="sm" disabled={i === 0} onClick={() => setI(i - 1)}>
            Sebelumnya
          </Button>
          <Button variant="quiet" size="sm" disabled={last} onClick={() => setI(i + 1)}>
            Berikutnya
          </Button>
        </div>
      </div>
      <Flashcard card={card} onRated={() => (last ? onDone?.() : setTimeout(() => setI((x) => Math.min(x + 1, deck.cards.length - 1)), 250))} />
    </div>
  );
}
