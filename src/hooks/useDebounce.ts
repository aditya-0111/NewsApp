import {useState, useEffect} from 'react';

/**
 * Returns a debounced version of `value` that only updates
 * after `delay` ms of silence. Used to avoid firing a search
 * API call on every keystroke.
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
