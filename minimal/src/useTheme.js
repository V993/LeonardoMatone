import { useEffect, useState } from 'react';

// OS preference by default; an explicit choice is stored in localStorage and
// set as data-theme on <html> (index.html applies it before first paint).
const media = window.matchMedia('(prefers-color-scheme: dark)');

const current = () => document.documentElement.dataset.theme || (media.matches ? 'dark' : 'light');

export function useTheme() {
  const [theme, setTheme] = useState(current);

  useEffect(() => {
    const onChange = () => setTheme(current());
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
    setTheme(next);
  };

  return { theme, toggle };
}
