import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Dumbbell, FolderOpen, GraduationCap, Layers } from 'lucide-react';
import { Button, Chip, StepDots } from '../components/ui.jsx';
import { SelectPartActivity } from '../components/Activities.jsx';
import { CitationStamp, EvidenceRow } from '../components/Citation.jsx';
import SourceDialogProvider from '../components/SourceDialog.jsx';
import { LESSONS } from '../data/content.js';

const step = LESSONS.testcase.steps[1];

export default function Landing() {
  const navigate = useNavigate();
  return (
    <SourceDialogProvider>
      <div className="landing">
        <div className="landing-paper">
          <header className="landing-header">
            <Link to="/welcome" className="mark" aria-label="SYNQ">
              <span className="mark-glyph" aria-hidden="true">
                <i />
              </span>
              SYNQ
            </Link>
            <nav className="landing-nav" aria-label="Halaman publik">
              <a className="link" href="#cara-kerja">
                Cara kerja
              </a>
              <Link className="link" to="/">
                Masuk
              </Link>
              <Button variant="primary" size="sm" onClick={() => navigate('/learn/new')} style={{ marginBottom: 4 }}>
                Mulai belajar
              </Button>
            </nav>
          </header>

          <main>
            <section className="hero" aria-labelledby="hero-h">
              <h1 id="hero-h" className="t-display">
                Pahami materimu, <span className="highlight">bukan sekadar hafal.</span>
              </h1>
              <p>SYNQ mengubah slide, catatan, dan video kuliahmu menjadi langkah belajar yang bisa kamu coba sendiri, dengan kutipan ke bagian materi yang mendukung setiap penjelasan.</p>
              <div className="hero-actions">
                <Button variant="primary" size="lg" iconRight={ArrowRight} onClick={() => navigate('/learn/new')}>
                  Mulai belajar
                </Button>
                <Button variant="quiet" size="lg" onClick={() => navigate('/sessions/s-testcase')}>
                  Coba contoh pelajaran
                </Button>
              </div>
            </section>

            <div className="preview-wrap">
              <div className="preview" aria-label="Contoh tampilan pelajaran" role="img">
                <div className="preview-bar" aria-hidden="true">
                  <span className="preview-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="mode-pill">
                    <GraduationCap size={14} /> Belajar
                  </span>
                  <strong style={{ fontSize: 14 }}>Test case yang bisa direproduksi</strong>
                  <span style={{ marginLeft: 'auto' }}>
                    <Chip tone="marker">Contoh</Chip>
                  </span>
                </div>
                <div className="preview-body" aria-hidden="true" inert="">
                  <div className="preview-side">
                    <span className="nav-item">
                      <Dumbbell size={18} /> Latihan
                    </span>
                    <span className="nav-item">
                      <FolderOpen size={18} /> Bahan belajar
                    </span>
                    <span className="nav-item">
                      <Layers size={18} /> Kartu belajar
                    </span>
                    <span className="t-eyebrow" style={{ padding: '14px 12px 4px' }}>
                      Sesi
                    </span>
                    <span className="nav-item" aria-current="page">
                      <GraduationCap size={18} /> Test case…
                    </span>
                  </div>
                  <div className="preview-stage">
                    <div className="stage-head">
                      <span className="stage-purpose">
                        Analisis artefak · <span className="concept">Data uji eksplisit</span>
                      </span>
                      <StepDots total={4} current={1} done={[0]} label="Langkah 2 dari 4" />
                    </div>
                    <h2 className="stage-prompt">{step.prompt}</h2>
                    <SelectPartActivity step={step} st={{ draft: 'data', status: 'correct' }} locked onSelect={() => {}} promptId="hero-h" />
                    <div className="feedback" data-kind="correct" style={{ animation: 'none' }}>
                      <p className="feedback-title">Tepat. Ini alasan jawabannya.</p>
                      <p className="explain">Tanpa nilai email dan kata sandi yang spesifik, tester lain bisa memakai akun berbeda.</p>
                      <div className="evidence-row">
                        <CitationStamp cite={step.explainCite} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>

        <section className="deep" id="cara-kerja" aria-labelledby="how-h">
          <div className="deep-inner">
            <h2 id="how-h">Dari materimu ke pemahaman yang bisa kamu buktikan sendiri.</h2>
            <ol className="how">
              <li>
                <span className="num">01</span>
                <h3>Bawa materimu</h3>
                <p>Tambahkan PDF, catatan, atau video kuliah. Tulis apa yang ingin kamu bisa setelah sesi selesai.</p>
              </li>
              <li>
                <span className="num">02</span>
                <h3>Belajar dengan mencoba</h3>
                <p>Satu langkah, satu konsep. Coba dulu, lalu dapatkan umpan balik dan petunjuk yang menyasar jawabanmu.</p>
              </li>
              <li>
                <span className="num">03</span>
                <h3>Cek sumbernya</h3>
                <p>Setiap penjelasan menunjuk ke halaman, slide, atau menit di materimu, jadi kamu tahu dari mana asalnya.</p>
              </li>
            </ol>
            <div className="deep-cta">
              <div className="stack" style={{ '--gap': '4px' }}>
                <strong style={{ fontSize: 18 }}>Siap mencoba dengan materimu?</strong>
                <span style={{ color: 'rgb(248 250 252 / 0.75)' }}>Sesi tersimpan, jadi kamu bisa melanjutkan kapan saja.</span>
              </div>
              <Button variant="primary" size="lg" iconRight={ArrowRight} onClick={() => navigate('/learn/new')}>
                Mulai belajar
              </Button>
            </div>
          </div>
        </section>
        <footer className="landing-foot">SYNQ · Prototipe. Semua materi dan pelajaran yang ditampilkan adalah contoh.</footer>
      </div>
    </SourceDialogProvider>
  );
}
