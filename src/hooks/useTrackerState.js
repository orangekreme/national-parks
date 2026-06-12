import { useState, useEffect } from 'react';

const STORAGE_KEY = 'np-tracker-state';

function encodeState(state) {
  try { return btoa(JSON.stringify(state)); } catch { return ''; }
}

function decodeRaw(encoded) {
  try { return JSON.parse(atob(encoded)); } catch { return null; }
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function saveToStorage(state) {
  try {
    if (Object.keys(state).length === 0) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  } catch { /* storage full */ }
}

// State: { [parkId]: [{ d, w, n }] }
function migrate(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const out = {};
  for (const [id, val] of Object.entries(raw)) {
    if (Array.isArray(val)) {
      const visits = val.filter(v => v && typeof v === 'object');
      if (visits.length) out[id] = visits;
    } else if (val && typeof val === 'object' && val.v === true) {
      out[id] = [{ d: val.d || '', n: val.n || '', w: val.w || '' }];
    }
  }
  return out;
}

export function useTrackerState(initialData = {}, persist = false) {
  const [state, setState] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('s');
    if (s) {
      const raw = decodeRaw(s);
      if (raw) {
        const migrated = migrate(raw);
        if (persist) saveToStorage(migrated);
        return migrated;
      }
    }
    if (persist) {
      const stored = loadFromStorage();
      if (stored) return migrate(stored);
    }
    return migrate(initialData);
  });

  useEffect(() => {
    const url = new URL(window.location.href);
    if (Object.keys(state).length === 0) {
      url.searchParams.delete('s');
    } else {
      url.searchParams.set('s', encodeState(state));
    }
    window.history.replaceState(null, '', url.toString());
    if (persist) saveToStorage(state);
  }, [state, persist]);

  function addVisit(parkId, visitData) {
    setState(prev => ({
      ...prev,
      [parkId]: [...(prev[parkId] || []), visitData],
    }));
  }

  function updateVisit(parkId, index, visitData) {
    setState(prev => {
      const visits = [...(prev[parkId] || [])];
      visits[index] = { ...visits[index], ...visitData };
      return { ...prev, [parkId]: visits };
    });
  }

  function removeVisit(parkId, index) {
    setState(prev => {
      const visits = (prev[parkId] || []).filter((_, i) => i !== index);
      if (visits.length === 0) {
        const next = { ...prev };
        delete next[parkId];
        return next;
      }
      return { ...prev, [parkId]: visits };
    });
  }

  const visitedCount = Object.values(state)
    .filter(v => Array.isArray(v) && v.length > 0).length;

  const shareUrl = window.location.href;

  return { state, addVisit, updateVisit, removeVisit, shareUrl, visitedCount };
}
