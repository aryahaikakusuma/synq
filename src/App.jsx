import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './state/store.jsx';
import { FeedbackProvider } from './components/ui.jsx';
import { AppShell } from './components/Shell.jsx';
import Home from './pages/Home.jsx';
import Landing from './pages/Landing.jsx';
import LearnNew from './pages/LearnNew.jsx';
import PracticeNew from './pages/PracticeNew.jsx';
import Session from './pages/Session.jsx';
import Library from './pages/Library.jsx';
import Flashcards from './pages/Flashcards.jsx';
import Settings from './pages/Settings.jsx';
import Help from './pages/Help.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <StoreProvider>
      <FeedbackProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Routes>
            <Route path="/welcome" element={<Landing />} />
            <Route element={<AppShell />}>
              <Route index element={<Home />} />
              <Route path="learn/new" element={<LearnNew />} />
              <Route path="practice/new" element={<PracticeNew />} />
              <Route path="sessions/:sessionId" element={<Session />} />
              <Route path="sessions/:sessionId/plan" element={<Session panel="plan" />} />
              <Route path="sessions/:sessionId/sources" element={<Session panel="sources" />} />
              <Route path="sessions/:sessionId/sources/:sourceId" element={<Session panel="source" />} />
              <Route path="library" element={<Library />} />
              <Route path="flashcards" element={<Flashcards />} />
              <Route path="flashcards/:deckId" element={<Flashcards />} />
              <Route path="settings" element={<Settings />} />
              <Route path="help" element={<Help />} />
              <Route path="home" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FeedbackProvider>
    </StoreProvider>
  );
}
