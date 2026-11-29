import { createContext, useContext } from 'react';
import { AlertTriangle, BookOpenCheck, Info } from 'lucide-react';
import { useStore } from '../state/store.jsx';

// Provided by the session workspace so any citation can open the shared
// context slot without clearing the learner's work.
export const CitationContext = createContext({ open: null });

export function useCitationState(cite) {
  const { sources, state } = useStore();
  const src = sources[cite.sourceId];
  if (!src || !state.library.includes(cite.sourceId)) return { src, state: 'unavailable' };
  const section = src.sections?.[cite.key];
  if (!section) return { src, state: 'unavailable' };
  return { src, section, state: 'available' };
}

export function CitationStamp({ cite }) {
  const { open } = useContext(CitationContext);
  const { src, section, state } = useCitationState(cite);
  const name = src?.short || 'Sumber';
  const loc = section?.loc;
  if (state !== 'available') {
    return (
      <button
        type="button"
        className="cite"
        data-state="unavailable"
        aria-label={`Sumber tidak tersedia: ${src?.title || 'tidak diketahui'}`}
        onClick={(e) => open?.(cite, e.currentTarget)}
      >
        <AlertTriangle size={13} aria-hidden="true" />
        <span className="cite-name">{name}</span>
        <span>· tidak tersedia</span>
      </button>
    );
  }
  return (
    <button
      type="button"
      className="cite"
      aria-label={`Lihat sumber: ${src.title}, ${loc}`}
      onClick={(e) => open?.(cite, e.currentTarget)}
    >
      <span className="cite-dot" aria-hidden="true" />
      <span className="cite-name">{name}</span>
      <span className="cite-loc">{loc}</span>
    </button>
  );
}

const GROUNDING = {
  source: { icon: BookOpenCheck, label: 'Berdasarkan materi kamu' },
  extra: { icon: Info, label: 'Penjelasan tambahan' },
  unsupported: { icon: AlertTriangle, label: 'Belum didukung sumber' },
};

export function Grounding({ kind = 'source' }) {
  const g = GROUNDING[kind];
  return (
    <span className="grounding" data-kind={kind}>
      <g.icon size={14} strokeWidth={2.2} aria-hidden="true" />
      {g.label}
    </span>
  );
}

export function EvidenceRow({ grounding = 'source', cites = [], bare }) {
  return (
    <div className="evidence-row" style={bare ? { borderTop: 0, paddingTop: 0, marginTop: 8 } : undefined}>
      <Grounding kind={cites.length ? grounding : grounding === 'source' ? 'unsupported' : grounding} />
      {cites.map((c) => (
        <CitationStamp key={c.sourceId + c.key} cite={c} />
      ))}
    </div>
  );
}
