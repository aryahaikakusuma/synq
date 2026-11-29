import { useState } from 'react';
import { Info } from 'lucide-react';
import { CitationContext, useCitationState } from './Citation.jsx';
import { Dialog } from './ui.jsx';
import { SOURCE_TYPES } from '../data/content.js';

// Citation behaviour outside a session: open the excerpt in a modal and
// return focus to the stamp on close (handled by useModal).
export default function SourceDialogProvider({ children }) {
  const [cite, setCite] = useState(null);
  return (
    <CitationContext.Provider value={{ open: (c) => setCite(c) }}>
      {children}
      {cite && <SourceDialog cite={cite} onClose={() => setCite(null)} />}
    </CitationContext.Provider>
  );
}

function SourceDialog({ cite, onClose }) {
  const { src, section, state } = useCitationState(cite);
  return (
    <Dialog open title={src?.title || 'Sumber'} onClose={onClose}>
      {state !== 'available' ? (
        <p className="t-body">Lokasi kutipan ini tidak tersedia. Sumbernya mungkin sudah dihapus dari koleksi.</p>
      ) : (
        <>
          <span className="row" style={{ '--gap': '8px' }}>
            <span className="tag">{SOURCE_TYPES[src.type]}</span>
            <span className="t-meta mono">v{src.version}</span>
          </span>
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
          <p className="synthetic-note">
            <Info size={14} aria-hidden="true" />
            Contoh materi sintetis untuk prototipe.
          </p>
        </>
      )}
    </Dialog>
  );
}
