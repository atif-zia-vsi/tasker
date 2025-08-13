import { useState, useEffect } from 'react';

/**
 * Simple useLocalStorage hook
 * key: localStorage key
 * initialValue: default value
 */
export function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch (e) {
      console.warn('useLocalStorage read error', e);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (e) {
      console.warn('useLocalStorage write error', e);
    }
  }, [key, state]);

  return [state, setState];
}
