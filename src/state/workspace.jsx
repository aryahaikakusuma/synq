import React, { createContext, useContext, useEffect, useState } from 'react';
import { createReferenceWorkspace } from '../content/workspace.js';

const WorkspaceContext = createContext(null);
export function WorkspaceProvider({ children }) {
  const [workspace, setWorkspace] = useState(createReferenceWorkspace);
  useEffect(() => {
    if (import.meta.env.DEV) {
      let active = true;
      import('../dev/fixtures.js').then(({ installFixtureLoader }) => {
        if (active) installFixtureLoader(setWorkspace);
      });
      return () => { active = false; delete window.__SYNQ_DEV_FIXTURE__; };
    }
  }, []);
  return <WorkspaceContext.Provider value={{ workspace, setWorkspace }}>{children}</WorkspaceContext.Provider>;
}
export function useWorkspace() {
  const state = useContext(WorkspaceContext);
  if (!state) throw new Error('useWorkspace requires WorkspaceProvider');
  return state;
}
