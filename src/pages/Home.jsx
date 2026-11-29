import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Dumbbell, FilePlus2, GraduationCap, Target } from 'lucide-react';
import { Topbar } from '../components/Shell.jsx';
import { Button, Chip, EmptyState, StepDots } from '../components/ui.jsx';
import { relTime, sessionStatus, useStore } from '../state/store.jsx';
import { getTemplate } from '../data/content.js';

export default function Home() {
  const { state } = useStore();
  const navigate = useNavigate();
  const sorted = [...state.sessions].sort((a, b) => b.updatedAt - a.updatedAt);
  const resume = sorted.find((s) => !s.progress.completed && getTemplate(s));
  const others = sorted.filter((s) => s !== resume).slice(0, 4);

  return (
    <>
      <Topbar title="Beranda" />
      <div className="page home">
        <div className="home-greet">
          <h2 className="t-page">Mau memahami apa hari ini?</h2>
          <p className="t-secondary t-body">Lanjutkan sesi terakhirmu, atau mulai dari materi dan pertanyaanmu sendiri.</p>
        </div>

        {state.sessions.length === 0 ? (
          <EmptyState
            icon={GraduationCap}
            title="Belum ada sesi"
            action={
              <Button variant="primary" size="lg" onClick={() => navigate('/learn/new')}>
                Mulai belajar
              </Button>
            }
          >
            Belum ada sesi. Mulai dari materi atau pertanyaanmu, lalu SYNQ menyusun langkah belajar yang bisa kamu lanjutkan kapan saja.
          </EmptyState>
        ) : (
          <div className="home-grid">
            <div className="stack" style={{ '--gap': '24px' }}>
              {resume && <ResumeCard session={resume} />}
              {others.length > 0 && (
                <section className="list-card" aria-labelledby="recent-h">
                  <div className="list-card-head">
                    <h2 id="recent-h" className="t-section" style={{ fontSize: 16 }}>
                      Sesi lainnya
                    </h2>
                  </div>
                  {others.map((s) => {
                    const Icon = s.mode === 'practice' ? Dumbbell : GraduationCap;
                    return (
                      <Link key={s.id} to={`/sessions/${s.id}`} className="list-row">
                        <span className="list-row-icon">
                          <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                        </span>
                        <span className="list-row-main">
                          <span className="list-row-title">{s.title}</span>
                          <span className="t-meta">
                            {s.mode === 'practice' ? 'Latihan' : 'Belajar'} · {sessionStatus(s)}
                          </span>
                        </span>
                        <span className="t-meta" style={{ whiteSpace: 'nowrap' }}>
                          {relTime(s.updatedAt)}
                        </span>
                      </Link>
                    );
                  })}
                </section>
              )}
            </div>

            <aside className="stack" aria-label="Mulai sesi baru" style={{ '--gap': '12px' }}>
              <h2 className="t-eyebrow" style={{ padding: '0 4px' }}>
                Mulai baru
              </h2>
              <div className="start-options">
                <Link to="/learn/new" className="card-press start-option">
                  <span className="start-icon">
                    <FilePlus2 size={20} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="stack" style={{ '--gap': '4px' }}>
                    <span className="t-section">Tambahkan bahan belajar</span>
                    <span className="t-meta" style={{ fontSize: 13 }}>
                      PDF, catatan, atau tautan YouTube. SYNQ mengajar dari materimu dan menunjukkan sumbernya.
                    </span>
                  </span>
                </Link>
                <Link to="/practice/new" className="card-press start-option">
                  <span className="start-icon">
                    <Dumbbell size={20} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="stack" style={{ '--gap': '4px' }}>
                    <span className="t-section">Latihan terarah</span>
                    <span className="t-meta" style={{ fontSize: 13 }}>
                      Pilih konsep, tulis tujuan, atau bawa soalmu sendiri.
                    </span>
                  </span>
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}

function ResumeCard({ session }) {
  const navigate = useNavigate();
  const tpl = getTemplate(session);
  const idx = session.progress.stepIndex;
  const step = tpl.steps[idx];
  const done = Object.entries(session.progress.steps)
    .filter(([, v]) => v.status === 'correct' || v.status === 'done')
    .map(([k]) => Number(k));
  const concept = tpl.concepts.find((c) => c.id === step?.concept);

  return (
    <section className="resume" aria-labelledby="resume-title">
      <div className="resume-head">
        <Chip tone="action" icon={session.mode === 'practice' ? Dumbbell : GraduationCap}>
          {session.mode === 'practice' ? 'Latihan' : 'Belajar'}
        </Chip>
        <span className="t-meta">Tersimpan {relTime(session.updatedAt)}</span>
      </div>
      <div className="stack" style={{ '--gap': '8px' }}>
        <span className="t-eyebrow">Lanjutkan dari terakhir</span>
        <h2 id="resume-title" className="resume-title">
          {session.title}
        </h2>
      </div>
      <div className="resume-goal">
        <Target size={18} strokeWidth={2} aria-hidden="true" />
        <span>
          <strong>Tujuanmu:</strong> {session.goal}
        </span>
      </div>
      {step && (
        <div className="resume-next">
          <div className="row between">
            <span className="t-meta" style={{ fontWeight: 700 }}>
              Langkah berikutnya · {concept?.label}
            </span>
            <StepDots total={tpl.steps.length} current={idx} done={done} label={`Langkah ${idx + 1} dari ${tpl.steps.length}`} />
          </div>
          <p className="t-body" style={{ fontWeight: 600 }}>
            {step.prompt}
          </p>
        </div>
      )}
      <div className="resume-actions">
        <Button variant="primary" size="lg" iconRight={ArrowRight} onClick={() => navigate(`/sessions/${session.id}`)}>
          Lanjutkan sesi
        </Button>
        <Button variant="quiet" onClick={() => navigate(`/sessions/${session.id}/plan`)}>
          Lihat rencana
        </Button>
      </div>
    </section>
  );
}
