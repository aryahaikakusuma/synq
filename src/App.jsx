import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { en } from './copy/en.js';
import { WorkspaceProvider } from './state/workspace.jsx';
import { redirectRoutes, redirectTarget, screenRoutes } from './routes.js';

export function Screen({ name }) {
  return <main><h1>{en.screens[name]}</h1></main>;
}
function Redirect({ kind }) {
  const params = useParams();
  const { search, hash } = useLocation();
  return <Navigate to={`${redirectTarget(kind, params)}${search}${hash}`} replace />;
}
export function AppRoutes() {
  return (
    <Routes>
      {screenRoutes.map(({ path, screen }) => <Route key={path} path={path} element={<Screen name={screen} />} />)}
      {redirectRoutes.map(({ path, kind }) => <Route key={path} path={path} element={<Redirect kind={kind} />} />)}
    </Routes>
  );
}
export default function App() {
  return (
    <WorkspaceProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppRoutes />
      </BrowserRouter>
    </WorkspaceProvider>
  );
}
