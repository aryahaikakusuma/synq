import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Layers } from 'lucide-react';
import { Topbar } from '../components/Shell.jsx';
import { EmptyState } from '../components/ui.jsx';
import { FlashcardDeck } from '../components/Activities.jsx';
import SourceDialogProvider from '../components/SourceDialog.jsx';
import { DECKS } from '../data/content.js';
import { useStore } from '../state/store.jsx';

export default function Flashcards() {
  const { deckId } = useParams();
  return <SourceDialogProvider>{deckId ? <Study deckId={deckId} /> : <Collection />}</SourceDialogProvider>;
}

function Collection() {
  const { state, sources } = useStore();
  const decks = Object.values(DECKS);
  return (
    <>
      <Topbar title="Kartu belajar" />
      <div className="page">
        <div className="page-head">
          <div className="stack" style={{ '--gap': '6px' }}>
            <h2 className="t-page">Kartu belajar</h2>
            <p className="t-secondary">Kartu dari materimu, dikelompokkan per topik. Penilaian kartu adalah keyakinan pribadi, bukan nilai penguasaan.</p>
          </div>
        </div>
        {decks.length === 0 ? (
          <EmptyState icon={Layers} title="Belum ada kartu">
            Kartu belajar muncul setelah kamu menyelesaikan langkah di sesi belajar.
          </EmptyState>
        ) : (
          <div className="deck-grid">
            {decks.map((d) => {
              const r = d.cards.map((c) => state.cardRatings[c.id]);
              const yes = r.filter((x) => x === 'nempel').length;
              const unsure = r.filter((x) => x === 'ragu').length;
              const none = d.cards.length - yes - unsure;
              return (
                <Link key={d.id} to={`/flashcards/${d.id}`} className="card-press deck-card">
                  <div className="stack" style={{ '--gap': '6px' }}>
                    <span className="t-meta mono">{d.cards.length} kartu</span>
                    <span className="t-section">{d.title}</span>
                    <span className="t-meta">{d.sources.map((s) => sources[s]?.short).filter(Boolean).join(' · ')}</span>
                  </div>
                  <div className="stack" style={{ '--gap': '8px' }}>
                    <div className="bar" aria-hidden="true">
                      <span style={{ width: `${(yes / d.cards.length) * 100}%`, background: 'var(--action)' }} />
                      <span style={{ width: `${(unsure / d.cards.length) * 100}%`, background: 'var(--marker)' }} />
                    </div>
                    <span className="t-meta">
                      {yes} sudah nempel · {unsure} masih ragu · {none} belum dinilai
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

function Study({ deckId }) {
  const deck = DECKS[deckId];
  if (!deck) {
    return (
      <>
        <Topbar title="Kartu belajar" />
        <div className="page page-narrow">
          <EmptyState icon={Layers} title="Kumpulan kartu tidak ditemukan" action={<Link to="/flashcards" className="btn btn-secondary">Kembali ke kartu belajar</Link>} />
        </div>
      </>
    );
  }
  return (
    <>
      <Topbar
        title={deck.title}
        leading={
          <Link to="/flashcards" className="icon-btn" aria-label="Kembali ke kartu belajar">
            <ArrowLeft size={20} aria-hidden="true" />
          </Link>
        }
      />
      <div className="page" style={{ maxWidth: 720 }}>
        <FlashcardDeck deck={deck} />
      </div>
    </>
  );
}
