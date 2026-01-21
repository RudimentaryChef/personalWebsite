import { useState, useEffect, useCallback } from 'react';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
  'KeyB', 'KeyA'
];

export function useKonamiCode(callback) {
  const [inputSequence, setInputSequence] = useState([]);
  const [isActivated, setIsActivated] = useState(false);

  const handleKeyDown = useCallback((event) => {
    const key = event.code;

    setInputSequence((prev) => {
      const newSequence = [...prev, key].slice(-KONAMI_CODE.length);

      if (newSequence.join(',') === KONAMI_CODE.join(',')) {
        setIsActivated(true);
        if (callback) callback();
        return [];
      }

      return newSequence;
    });
  }, [callback]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const reset = useCallback(() => {
    setIsActivated(false);
    setInputSequence([]);
  }, []);

  return { isActivated, reset };
}
