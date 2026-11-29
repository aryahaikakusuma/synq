import { FileText, NotebookPen, PlaySquare, RotateCcw, Trash2 } from 'lucide-react';
import { SOURCE_TYPES } from '../data/content.js';
import { Button, IconButton } from './ui.jsx';

export const TYPE_ICON = { pdf: FileText, youtube: PlaySquare, note: NotebookPen };

const STATUS = {
  ready: { kind: 'ok', label: 'Siap digunakan' },
  uploading: { kind: 'busy', label: 'Mengunggah…' },
  processing: { kind: 'busy', label: 'Sedang diproses' },
  partial: { kind: 'warn', label: 'Sebagian terbaca' },
  failed: { kind: 'error', label: 'Gagal diproses' },
  unsupported: { kind: 'error', label: 'Format belum didukung' },
};

export default function SourceCard({ source, onRetry, onRemove, action, compact }) {
  const Icon = TYPE_ICON[source.type] || FileText;
  const s = STATUS[source.status] || STATUS.ready;
  const busy = source.status === 'uploading' || source.status === 'processing';
  return (
    <div className="source-card" data-status={source.status}>
      <span className="source-icon">
        <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
      </span>
      <div className="source-main">
        <span className="source-title">{source.title}</span>
        <span className="row row-wrap" style={{ '--gap': '8px' }}>
          <span className="tag">{SOURCE_TYPES[source.type] || 'Berkas'}</span>
          {!compact && source.meta && <span className="t-meta">{source.meta}</span>}
          <span className="status" data-kind={s.kind}>
            {s.label}
          </span>
        </span>
        {busy && (
          <div className="source-progress" aria-hidden="true">
            <span />
          </div>
        )}
        {source.error && (
          <span className="t-meta" style={{ color: 'var(--error)', fontWeight: 600 }}>
            {source.error}
          </span>
        )}
        {(source.status === 'failed' || source.status === 'unsupported') && (onRetry || onRemove) && (
          <div className="row" style={{ '--gap': '4px', marginTop: 4 }}>
            {onRetry && source.status === 'failed' && (
              <Button size="sm" variant="secondary" icon={RotateCcw} onClick={onRetry}>
                Coba lagi
              </Button>
            )}
            {onRemove && (
              <Button size="sm" variant="quiet" icon={Trash2} onClick={onRemove}>
                Hapus
              </Button>
            )}
          </div>
        )}
      </div>
      {action}
      {onRemove && source.status !== 'failed' && source.status !== 'unsupported' && (
        <IconButton icon={Trash2} size={18} label={`Hapus ${source.title}`} onClick={onRemove} />
      )}
    </div>
  );
}
