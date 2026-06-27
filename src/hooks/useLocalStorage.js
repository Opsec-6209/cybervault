import { useState, useCallback } from 'react';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return initialValue;
      return JSON.parse(raw);
    } catch {
      return initialValue;
    }
  });

  const setStoredValue = useCallback(
    (next) => {
      const resolved = typeof next === 'function' ? next(value) : next;
      setValue(resolved);
      try {
        localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        // quota exceeded — silently fail
      }
    },
    [key, value],
  );

  return [value, setStoredValue];
}
