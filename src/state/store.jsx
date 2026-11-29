import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { SOURCES, getTemplate } from '../data/content.js';

const STATE_KEY = 'synq.state.v1';
const PREFS_KEY = 'synq.prefs';

const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

function seed() {
  const now = Date.now();
  const s = (id, data) => ({
    id,
    createdAt: data.updatedAt - DAY,
    tutor: { messages: [], draft: '' },
    progress: { stepIndex: 0, steps: {}, completed: false },
    ...data,
  });
  return {
    sessions: [
      s('s-testcase', {
        title: 'Test case yang bisa direproduksi',
        mode: 'learn',
        template: 'testcase',
        goal: 'Bisa menulis test case yang bisa diulang tester lain untuk tugas besar.',
        sources: ['src-st-slides', 'src-st-notes'],
        updatedAt: now - 2 * MIN,
        progress: {
          stepIndex: 1,
          completed: false,
          steps: { 0: { status: 'correct', draft: 'b', attempts: 1, firstTry: true, help: false, hintLevel: 0 } },
        },
      }),
      s('s-derivative', {
        title: 'Turunan sebagai kemiringan',
        mode: 'learn',
        template: 'derivative',
        goal: 'Paham arti turunan sebelum kuis Kalkulus hari Jumat.',
        sources: ['src-calc-yt', 'src-calc-pdf'],
        updatedAt: now - 20 * HOUR,
      }),
      s('s-db', {
        title: 'Latihan normalisasi 1NF–3NF',
        mode: 'practice',
        template: 'db',
        policy: 'guided',
        goal: 'Siap mengerjakan soal normalisasi di UTS SIM.',
        sources: ['src-db-pdf'],
        updatedAt: now - 3 * DAY,
        progress: {
          stepIndex: 1,
          completed: false,
          steps: { 0: { status: 'correct', draft: 'a', attempts: 2, firstTry: false, help: true, hintLevel: 1 } },
        },
      }),
      s('s-blackbox', {
        title: 'Presentasi black-box vs white-box untuk kelompok 3',
        mode: 'learn',
        template: 'blackbox',
        goal: 'Bisa menjelaskan perbedaan black-box dan white-box di presentasi kelompok.',
        sources: ['src-st-notes'],
        updatedAt: now - 6 * DAY,
        progress: {
          stepIndex: 1,
          completed: true,
          steps: {
            0: { status: 'correct', draft: 'a', attempts: 1, firstTry: true, help: false, hintLevel: 0 },
            1: { status: 'correct', draft: 'b', attempts: 2, firstTry: false, help: true, hintLevel: 2 },
          },
        },
      }),
      s('s-python', {
        title: 'Latihan perulangan Python',
        mode: 'practice',
        template: 'python',
        policy: 'independent',
        goal: 'Bisa membaca alur for dan while tanpa menjalankan kode.',
        sources: ['src-py-notes'],
        updatedAt: now - 9 * DAY,
      }),
    ],
    library: Object.keys(SOURCES),
    extraSources: {},
    cardRatings: { 'ft-1': 'nempel', 'ft-2': 'ragu' },
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* fall through */
  }
  return seed();
}

function loadPrefs() {
  const defaults = { theme: 'light', motion: 'system', shortcuts: true, sidebar: 'expanded', language: 'id', enterSends: false };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') };
  } catch {
    return defaults;
  }
}

function touch(session) {
  return { ...session, updatedAt: Date.now() };
}

function mapSession(state, id, fn) {
  return { ...state, sessions: state.sessions.map((s) => (s.id === id ? touch(fn(s)) : s)) };
}

function reducer(state, action) {
  switch (action.type) {
    case 'reset':
      return seed();
    case 'session/create':
      return { ...state, sessions: [action.session, ...state.sessions] };
    case 'session/rename':
      return mapSession(state, action.id, (s) => ({ ...s, title: action.title }));
    case 'session/delete':
      return { ...state, sessions: state.sessions.filter((s) => s.id !== action.id) };
    case 'session/restore': {
      const list = [...state.sessions];
      list.splice(Math.min(action.index, list.length), 0, action.session);
      return { ...state, sessions: list };
    }
    case 'step/update':
      return mapSession(state, action.id, (s) => {
        const prev = s.progress.steps[action.index] || {};
        const patch = typeof action.patch === 'function' ? action.patch(prev) : action.patch;
        return {
          ...s,
          progress: { ...s.progress, steps: { ...s.progress.steps, [action.index]: { ...prev, ...patch } } },
        };
      });
    case 'step/goto':
      return mapSession(state, action.id, (s) => ({ ...s, progress: { ...s.progress, stepIndex: action.index } }));
    case 'session/complete':
      return mapSession(state, action.id, (s) => ({ ...s, progress: { ...s.progress, completed: true } }));
    case 'session/reopen':
      return mapSession(state, action.id, (s) => ({ ...s, progress: { ...s.progress, stepIndex: 0, completed: false } }));
    case 'session/restart':
      return mapSession(state, action.id, (s) => ({ ...s, progress: { stepIndex: 0, steps: {}, completed: false } }));
    case 'tutor/message':
      return mapSession(state, action.id, (s) => ({
        ...s,
        tutor: { ...s.tutor, messages: [...s.tutor.messages, ...action.messages] },
      }));
    case 'tutor/draft':
      return {
        ...state,
        sessions: state.sessions.map((s) => (s.id === action.id ? { ...s, tutor: { ...s.tutor, draft: action.draft } } : s)),
      };
    case 'card/rate':
      return { ...state, cardRatings: { ...state.cardRatings, [action.cardId]: action.rating } };
    case 'source/add':
      return {
        ...state,
        extraSources: { ...state.extraSources, [action.source.id]: action.source },
        library: [action.source.id, ...state.library],
      };
    case 'source/update':
      return {
        ...state,
        extraSources: {
          ...state.extraSources,
          [action.id]: { ...(state.extraSources[action.id] || SOURCES[action.id]), ...action.patch },
        },
      };
    case 'source/remove':
      return { ...state, library: state.library.filter((x) => x !== action.id) };
    default:
      return state;
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  const [prefs, setPrefs] = useState(loadPrefs);
  const [save, setSave] = useState({ status: 'saved', at: Date.now() });
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setSave((s) => ({ ...s, status: 'saving' }));
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STATE_KEY, JSON.stringify(state));
        setSave({ status: 'saved', at: Date.now() });
      } catch {
        setSave((s) => ({ ...s, status: 'error' }));
      }
    }, 250);
    return () => clearTimeout(t);
  }, [state]);

  const retrySave = useCallback(() => {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
      setSave({ status: 'saved', at: Date.now() });
    } catch {
      setSave((s) => ({ ...s, status: 'error' }));
    }
  }, [state]);

  // Preferences: theme + motion applied to <html>
  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      /* ignore */
    }
    const root = document.documentElement;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    // A per-tab override (?theme=dark) lets two windows show different themes side by side.
    const override = sessionStorage.getItem('synq.themeOverride');
    const apply = () => {
      root.dataset.theme = override || (prefs.theme === 'system' ? (mq.matches ? 'dark' : 'light') : prefs.theme);
    };
    apply();
    if (prefs.motion === 'reduce') root.dataset.motion = 'reduce';
    else delete root.dataset.motion;
    if (prefs.theme === 'system') {
      mq.addEventListener('change', apply);
      return () => mq.removeEventListener('change', apply);
    }
  }, [prefs]);

  const setPref = useCallback((key, value) => {
    if (key === 'theme') sessionStorage.removeItem('synq.themeOverride');
    setPrefs((p) => ({ ...p, [key]: value }));
  }, []);

  const sources = useMemo(() => ({ ...SOURCES, ...state.extraSources }), [state.extraSources]);

  const api = useMemo(
    () => ({
      state,
      prefs,
      setPref,
      save,
      retrySave,
      sources,
      dispatch,
      createSession({ mode, template, title, goal, sources: srcs, policy }) {
        const id = 's-' + Math.random().toString(36).slice(2, 9);
        const now = Date.now();
        dispatch({
          type: 'session/create',
          session: {
            id,
            title,
            mode,
            template,
            goal,
            policy: mode === 'practice' ? policy || 'guided' : undefined,
            sources: srcs,
            createdAt: now,
            updatedAt: now,
            tutor: { messages: [], draft: '' },
            progress: { stepIndex: 0, steps: {}, completed: false },
          },
        });
        return id;
      },
      updateStep: (id, index, patch) => dispatch({ type: 'step/update', id, index, patch }),
      gotoStep: (id, index) => dispatch({ type: 'step/goto', id, index }),
    }),
    [state, prefs, setPref, save, retrySave, sources],
  );

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}

// ---------- Helpers ----------
export function relTime(ts, now = Date.now()) {
  const d = now - ts;
  if (d < MIN) return 'baru saja';
  if (d < HOUR) return `${Math.floor(d / MIN)} menit lalu`;
  if (d < DAY) return `${Math.floor(d / HOUR)} jam lalu`;
  if (d < 2 * DAY) return 'kemarin';
  return `${Math.floor(d / DAY)} hari lalu`;
}

export function sessionStatus(session) {
  const tpl = getTemplate(session);
  if (!tpl) return 'Tidak tersedia';
  if (session.progress.completed) return 'Selesai';
  const cur = session.progress.steps[session.progress.stepIndex];
  if (cur && cur.status === 'ready') return 'Menunggu jawaban';
  if (cur && cur.status === 'incorrect') return 'Belum tepat, coba lagi';
  const done = Object.values(session.progress.steps).filter((x) => x.status === 'correct' || x.status === 'done').length;
  if (done === 0) return 'Belum dimulai';
  return `Siap dilanjutkan · ${done}/${tpl.steps.length}`;
}

export function conceptStates(session) {
  const tpl = getTemplate(session);
  const result = {};
  if (!tpl) return result;
  const stepsByConcept = {};
  tpl.steps.forEach((st, i) => {
    (stepsByConcept[st.concept] ||= []).push(i);
  });
  const current = tpl.steps[session.progress.stepIndex]?.concept;
  for (const c of tpl.concepts) {
    const idxs = stepsByConcept[c.id] || [];
    const st = idxs.map((i) => session.progress.steps[i]).filter(Boolean);
    let state = 'not-assessed';
    if (idxs.length && st.length === idxs.length && st.every((x) => x.status === 'correct' || x.status === 'done')) {
      state = st.every((x) => x.firstTry && !x.help) ? 'independent' : 'practiced';
    } else if (st.some((x) => x.unsure || (x.status === 'incorrect' && x.attempts >= 2))) {
      state = 'review';
    } else if (idxs.length) {
      state = 'available';
    }
    if (!session.progress.completed && c.id === current && state !== 'independent' && state !== 'practiced') state = 'current';
    if (c.future) state = 'locked';
    result[c.id] = state;
  }
  // locked: prerequisites not yet practiced
  for (const c of tpl.concepts) {
    if (c.future && c.requires) {
      const met = c.requires.every((r) => ['independent', 'practiced'].includes(result[r]));
      result[c.id] = met ? 'available' : 'locked';
    }
  }
  return result;
}
