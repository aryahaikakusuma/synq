import { createContext, forwardRef, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

export const Button = forwardRef(function Button(
  { variant = 'secondary', size, block, loading, loadingLabel, icon: Icon, iconRight: IconRight, children, className = '', ...rest },
  ref,
) {
  const cls = ['btn', `btn-${variant}`, size && `btn-${size}`, block && 'btn-block', className].filter(Boolean).join(' ');
  return (
    <button ref={ref} type="button" className={cls} data-loading={loading || undefined} aria-busy={loading || undefined} {...rest} disabled={rest.disabled || loading}>
      {loading ? <span className="spinner" aria-hidden="true" /> : Icon && <Icon size={18} strokeWidth={2} aria-hidden="true" />}
      <span className="btn-label">{loading && loadingLabel ? loadingLabel : children}</span>
      {IconRight && !loading && <IconRight size={18} strokeWidth={2} aria-hidden="true" />}
    </button>
  );
});

export const IconButton = forwardRef(function IconButton({ label, icon: Icon, size = 20, className = '', children, ...rest }, ref) {
  return (
    <button ref={ref} type="button" className={`icon-btn ${className}`} aria-label={label} title={rest.title} {...rest}>
      <Icon size={size} strokeWidth={1.9} aria-hidden="true" />
      {children}
    </button>
  );
});

export function Chip({ tone, icon: Icon, children, className = '' }) {
  return (
    <span className={`chip ${tone ? `chip-${tone}` : ''} ${className}`}>
      {Icon && <Icon size={14} strokeWidth={2.2} aria-hidden="true" />}
      {children}
    </span>
  );
}

export function Switch({ checked, onChange, label, id }) {
  return (
    <button type="button" role="switch" id={id} className="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} />
  );
}

export function Segmented({ value, onChange, options, label }) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, children, action }) {
  return (
    <div className="empty">
      {Icon && (
        <div className="empty-icon">
          <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
        </div>
      )}
      <h2 className="t-section">{title}</h2>
      {children && <p className="t-secondary reading" style={{ maxWidth: '46ch' }}>{children}</p>}
      {action}
    </div>
  );
}

export function Mark({ to, as: As = 'span', ...rest }) {
  return (
    <As className="mark" {...rest}>
      <span className="mark-glyph" aria-hidden="true">
        <i />
      </span>
      SYNQ
    </As>
  );
}

export function StepDots({ total, current, done, label }) {
  return (
    <div className="row" style={{ '--gap': '10px' }}>
      <div className="steps" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} data-state={done.includes(i) ? 'done' : i === current ? 'current' : undefined} />
        ))}
      </div>
      <span className="mono t-meta" aria-label={label}>
        {Math.min(current + 1, total)}/{total}
      </span>
    </div>
  );
}

// ---------- Viewport ----------
export function useViewport() {
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

// ---------- Focus trap for modal surfaces ----------
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function useModal(active, ref, onClose, { initialFocus } = {}) {
  useEffect(() => {
    if (!active) return;
    const opener = document.activeElement;
    const node = ref.current;
    const target = (initialFocus && initialFocus.current) || node?.querySelector('[data-autofocus]') || node?.querySelector(FOCUSABLE);
    target?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose?.();
      } else if (e.key === 'Tab' && node) {
        const items = [...node.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (opener && document.contains(opener)) opener.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
}

export function Dialog({ open, title, onClose, children, actions }) {
  const ref = useRef(null);
  useModal(open, ref, onClose);
  if (!open) return null;
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" ref={ref}>
        <div className="row between">
          <h2 id="dialog-title" className="t-section">
            {title}
          </h2>
          <IconButton icon={X} label="Tutup" onClick={onClose} />
        </div>
        {children}
        {actions && <div className="row" style={{ justifyContent: 'flex-end', flexWrap: 'wrap' }}>{actions}</div>}
      </div>
    </>
  );
}

// ---------- Toasts + live announcements ----------
const FeedbackContext = createContext(null);

export function FeedbackProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [message, setMessage] = useState('');
  const timers = useRef({});

  const dismiss = useCallback((id) => {
    clearTimeout(timers.current[id]);
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const schedule = useCallback(
    (id) => {
      clearTimeout(timers.current[id]);
      timers.current[id] = setTimeout(() => dismiss(id), 5000);
    },
    [dismiss],
  );

  const toast = useCallback(
    (text, action) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((t) => [...t.slice(-1), { id, text, action }]);
      schedule(id);
    },
    [schedule],
  );

  const announce = useCallback((text) => {
    setMessage('');
    requestAnimationFrame(() => setMessage(text));
  }, []);

  return (
    <FeedbackContext.Provider value={{ toast, announce }}>
      {children}
      <div className="sr-only" aria-live="polite" role="status">
        {message}
      </div>
      <div className="toast-region">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="toast"
            role="status"
            onMouseEnter={() => clearTimeout(timers.current[t.id])}
            onMouseLeave={() => schedule(t.id)}
            onFocus={() => clearTimeout(timers.current[t.id])}
            onBlur={() => schedule(t.id)}
          >
            <span>{t.text}</span>
            {t.action && (
              <button
                type="button"
                className="btn btn-sm btn-quiet"
                style={{ color: 'inherit', textDecoration: 'underline' }}
                onClick={() => {
                  t.action.onClick();
                  dismiss(t.id);
                }}
              >
                {t.action.label}
              </button>
            )}
            <IconButton icon={X} size={16} label="Tutup notifikasi" onClick={() => dismiss(t.id)} />
          </div>
        ))}
      </div>
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  return useContext(FeedbackContext);
}
