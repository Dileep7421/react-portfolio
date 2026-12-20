import { useCallback, useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True while the visitor asks for reduced motion; follows changes to the setting. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);
  return reduced;
}

/** Dark / light theme, persisted to localStorage. The initial value is set in public/index.html to avoid a flash. */
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#09090b' : '#f7f7f3');
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      /* storage unavailable — ignore */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
    if (document.startViewTransition && !prefersReducedMotion()) {
      document.startViewTransition(next);
    } else {
      next();
    }
  }, []);

  return [theme, toggleTheme];
}

/** Adds `is-visible` to every `.reveal` element as it scrolls into view. */
export function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/** Returns the id of the section currently crossing the middle of the viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState('home');
  const key = ids.join(',');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const sections = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [key]);

  return active;
}

/** Cycles through words with a type / delete effect. */
export function useTypewriter(words, { typeMs = 85, deleteMs = 45, holdMs = 1800 } = {}) {
  const [text, setText] = useState(prefersReducedMotion() ? words[0] : '');
  const state = useRef({ word: 0, deleting: false });

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const { word, deleting } = state.current;
    const current = words[word];
    let delay = deleting ? deleteMs : typeMs;

    if (!deleting && text === current) {
      delay = holdMs;
    } else if (deleting && text === '') {
      delay = 300;
    }

    const timer = setTimeout(() => {
      const s = state.current;
      if (!s.deleting && text === current) {
        s.deleting = true;
        setText(current.slice(0, -1));
      } else if (s.deleting && text === '') {
        s.deleting = false;
        s.word = (s.word + 1) % words.length;
        setText(words[s.word].slice(0, 1));
      } else {
        setText(s.deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, words, typeMs, deleteMs, holdMs]);

  return text;
}

/** Counts from 0 to `end` once the element becomes visible. */
export function useCountUp(end, duration = 1400) {
  const ref = useRef(null);
  const [value, setValue] = useState(prefersReducedMotion() ? end : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setValue(end);
      return undefined;
    }

    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          setValue(Math.round(end * (1 - Math.pow(1 - p, 3))));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end, duration]);

  return [ref, value];
}
