import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, CircleHelp, Lightbulb, MessageCircleQuestion, RotateCcw } from 'lucide-react';
import { Button, StepDots, useFeedback } from './ui.jsx';
import { EvidenceRow, CitationStamp } from './Citation.jsx';
import { ChoiceActivity, FlashcardDeck, OrderActivity, SelectPartActivity, SliderActivity, evaluate, hasAnswer } from './Activities.jsx';
import { DECKS } from '../data/content.js';
import { useStore } from '../state/store.jsx';

const HINT_LABELS = ['Petunjuk', 'Penjelasan', 'Langkah kerja'];

export default function LessonStage({ session, tpl, onAskTutor }) {
  const { prefs, updateStep, gotoStep, dispatch } = useStore();
  const { announce } = useFeedback();
  const idx = session.progress.stepIndex;
  const step = tpl.steps[idx];
  const st = session.progress.steps[idx] || { status: 'untouched', attempts: 0, hintLevel: 0 };
  const headingRef = useRef(null);
  const stageRef = useRef(null);
  const firstRender = useRef(true);
  const independent = session.mode === 'practice' && session.policy === 'independent';
  const helpDeferred = independent && !st.attempts && !st.unsure;

  const correct = st.status === 'correct' || st.status === 'done';
  const locked = correct || st.status === 'incorrect';
  const promptId = `prompt-${step.id}`;
  const done = Object.entries(session.progress.steps)
    .filter(([, v]) => v.status === 'correct' || v.status === 'done')
    .map(([k]) => Number(k));
  const concept = tpl.concepts.find((c) => c.id === step.concept);
  const isLast = idx === tpl.steps.length - 1;

  // Move focus to the new step's prompt when the learner advances.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [idx, session.id]);

  const setDraft = (draft) => updateStep(session.id, idx, { draft, status: 'ready' });

  const check = () => {
    if (!hasAnswer(step, st.draft)) return;
    const r = evaluate(step, st.draft);
    const attempts = (st.attempts || 0) + 1;
    if (r.correct) {
      updateStep(session.id, idx, { status: 'correct', attempts, firstTry: attempts === 1 && !st.help });
      announce('Tepat. Penjelasan ditampilkan di bawah.');
    } else {
      updateStep(session.id, idx, {
        status: 'incorrect',
        attempts,
        tried: [...new Set([...(st.tried || []), st.draft].filter((x) => typeof x === 'string'))],
      });
      announce('Belum tepat. Coba perhatikan bagian yang ditandai.');
    }
  };

  const retry = () => {
    updateStep(session.id, idx, { status: 'ready' });
    requestAnimationFrame(() => stageRef.current?.querySelector('input:checked, input, .order-moves button:not(:disabled)')?.focus());
  };

  const hint = () => {
    const next = Math.min((st.hintLevel || 0) + 1, 3);
    updateStep(session.id, idx, { hintLevel: next, help: true });
    announce(`${HINT_LABELS[next - 1]} ditampilkan.`);
  };

  const unsure = () => {
    updateStep(session.id, idx, { unsure: true, help: true, hintLevel: Math.max(st.hintLevel || 0, 1) });
    announce('Tidak apa-apa. Petunjuk pertama ditampilkan.');
  };

  const next = () => {
    if (isLast) {
      dispatch({ type: 'session/complete', id: session.id });
      announce('Sesi selesai. Ringkasan ditampilkan.');
    } else gotoStep(session.id, idx + 1);
  };

  // Scoped single-key shortcuts: 1–5 select an option; never while typing.
  const onKeyDown = (e) => {
    if (!prefs.shortcuts || locked || e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    if (t.isContentEditable || ['TEXTAREA', 'SELECT'].includes(t.tagName) || (t.tagName === 'INPUT' && !['radio'].includes(t.type))) return;
    if (!['mcq', 'select-part'].includes(step.type)) return;
    const n = Number(e.key);
    if (n >= 1 && n <= step.options.length) {
      e.preventDefault();
      setDraft(step.options[n - 1].id);
    }
  };

  const r = st.status === 'incorrect' ? evaluate(step, st.draft) : null;

  return (
    <section className="stage" ref={stageRef} onKeyDown={onKeyDown} aria-labelledby={promptId}>
      <div className="stage-head">
        <span className="stage-purpose">
          {idx > 0 && (
            <Button variant="quiet" size="sm" icon={ArrowLeft} onClick={() => gotoStep(session.id, idx - 1)} aria-label="Langkah sebelumnya" style={{ marginLeft: -12 }}>
              <span className="sr-only">Sebelumnya</span>
            </Button>
          )}
          <span>{step.purpose}</span>
          <span aria-hidden="true">·</span>
          <span className="concept">{concept?.label}</span>
        </span>
        <StepDots total={tpl.steps.length} current={idx} done={done} label={`Langkah ${idx + 1} dari ${tpl.steps.length}`} />
      </div>

      {step.orient && (
        <div className="orient">
          <p>{step.orient.text}</p>
          <EvidenceRow grounding={step.orient.grounding} cites={step.orient.cites} />
        </div>
      )}

      {step.code && <pre className="code-block artifact">{step.code}</pre>}

      <h2 id={promptId} className="stage-prompt" tabIndex={-1} ref={headingRef} style={{ outline: 'none' }}>
        {step.prompt}
      </h2>

      {step.type === 'mcq' && <ChoiceActivity step={step} st={st} locked={locked} onSelect={setDraft} promptId={promptId} />}
      {step.type === 'select-part' && <SelectPartActivity step={step} st={st} locked={locked} onSelect={setDraft} promptId={promptId} />}
      {step.type === 'order' && <OrderActivity step={step} st={st} locked={locked} onChange={setDraft} promptId={promptId} />}
      {step.type === 'slider' && <SliderActivity step={step} st={st} locked={locked} onChange={setDraft} promptId={promptId} />}
      {step.type === 'flashcards' && (
        <FlashcardDeck deck={DECKS[step.deck]} onDone={() => updateStep(session.id, idx, { status: 'done', firstTry: false })} />
      )}

      {/* Feedback lives next to the work, never in a toast. */}
      <div aria-live="polite" className="stack" style={{ '--gap': '12px' }}>
        {st.status === 'correct' && (
          <div className="feedback" data-kind="correct">
            <p className="feedback-title">Tepat. Ini alasan jawabannya.</p>
            <p className="explain">{step.explain}</p>
            {step.explainCite && (
              <div className="evidence-row">
                <CitationStamp cite={step.explainCite} />
              </div>
            )}
          </div>
        )}
        {st.status === 'incorrect' && (
          <div className="feedback" data-kind="incorrect">
            <p className="feedback-title">Belum tepat. Coba perhatikan bagian ini.</p>
            {r?.why && <p className="explain">{r.why}</p>}
            <p className="t-meta" style={{ color: 'var(--text-primary)' }}>
              Jawabanmu tetap tersimpan. Kamu bisa mengubahnya, atau buka petunjuk dulu.
            </p>
          </div>
        )}
        {st.hintLevel > 0 && !correct && (
          <div className="feedback hint-ladder" data-kind="hint">
            <p className="feedback-title">
              <Lightbulb size={18} aria-hidden="true" />
              {st.unsure && st.hintLevel === 1 ? 'Tidak apa-apa. Mulai dari sini.' : 'Bantuan untuk langkah ini'}
            </p>
            <ol>
              {step.hints.slice(0, st.hintLevel).map((h, i) => (
                <li key={i}>
                  <span className="lvl">{HINT_LABELS[i].toUpperCase()}</span>
                  <span>{h}</span>
                </li>
              ))}
            </ol>
            {st.hintLevel >= 2 && step.explainCite && (
              <div className="evidence-row" style={{ marginTop: 0 }}>
                <CitationStamp cite={step.explainCite} />
              </div>
            )}
          </div>
        )}
        {step.type === 'flashcards' && st.status === 'done' && (
          <div className="feedback" data-kind="info">
            <p className="feedback-title">Semua kartu sudah kamu lihat.</p>
            <p className="explain">Penilaianmu tersimpan sebagai keyakinan pribadi. SYNQ tidak menghitungnya sebagai bukti penguasaan.</p>
          </div>
        )}
      </div>

      <div className="dock">
        <div className="dock-left">
          {step.type !== 'flashcards' && !correct && (
            <>
              <Button variant="quiet" icon={CircleHelp} onClick={unsure} disabled={st.unsure}>
                Belum tahu
              </Button>
              <Button variant="quiet" icon={Lightbulb} onClick={hint} disabled={helpDeferred || st.hintLevel >= 3}>
                {st.hintLevel ? (st.hintLevel >= 3 ? 'Semua bantuan terbuka' : `Lihat ${HINT_LABELS[st.hintLevel].toLowerCase()}`) : 'Lihat petunjuk'}
              </Button>
            </>
          )}
          {correct && step.type !== 'flashcards' && (
            <Button variant="quiet" icon={MessageCircleQuestion} onClick={() => onAskTutor('why')}>
              Kenapa?
            </Button>
          )}
        </div>
        <div className="dock-right">
          {helpDeferred && step.type !== 'flashcards' && <span className="dock-hint">Petunjuk tersedia setelah kamu menjawab.</span>}
          {!locked && step.type !== 'flashcards' && !hasAnswer(step, st.draft) && step.type !== 'slider' && (
            <span className="dock-hint">{step.type === 'order' ? 'Ubah urutan, lalu periksa.' : 'Pilih satu jawaban dulu.'}</span>
          )}
          {!locked && step.type === 'slider' && !hasAnswer(step, st.draft) && <span className="dock-hint">Geser titiknya dulu.</span>}
          {st.status === 'incorrect' && (
            <Button variant="primary" size="lg" icon={RotateCcw} onClick={retry}>
              Coba lagi
            </Button>
          )}
          {correct && (
            <Button variant="primary" size="lg" iconRight={ArrowRight} onClick={next}>
              {isLast ? 'Selesaikan sesi' : 'Lanjutkan'}
            </Button>
          )}
          {!locked && step.type !== 'flashcards' && (
            <Button variant="primary" size="lg" disabled={!hasAnswer(step, st.draft)} onClick={check}>
              Periksa jawaban
            </Button>
          )}
          {step.type === 'flashcards' && st.status !== 'done' && (
            <Button variant="secondary" onClick={() => updateStep(session.id, idx, { status: 'done', firstTry: false })}>
              Lewati kartu
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
