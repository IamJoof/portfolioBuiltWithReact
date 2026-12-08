import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { profile, sections } from '../data';

const Header = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const progress = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  // index.html sets data-theme before the page paints; start from that.
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );

  const switchTheme = (e: MouseEvent<HTMLButtonElement>) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    const apply = () => {
      root.dataset.theme = next;
    };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('startViewTransition' in document)) {
      apply();
    } else {
      // The new theme spreads out in a circle from the switch itself.
      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      root.style.setProperty('--wipe-x', `${x}px`);
      root.style.setProperty('--wipe-y', `${y}px`);
      root.style.setProperty('--wipe-r', `${radius}px`);
      // Colour fades are paused so the two themes meet at a clean edge.
      root.classList.add('is-switching-theme');
      document
        .startViewTransition(apply)
        .finished.finally(() => root.classList.remove('is-switching-theme'));
    }
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
    setTheme(next);
  };

  // The bar under the header fills as the page is scrolled.
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      progress.current?.style.setProperty('--progress', ratio.toFixed(4));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Highlight the nav link of whichever section crosses the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <a className="site-header__name" href="#top" onClick={() => setOpen(false)}>
          {profile.firstName} {profile.lastName}
        </a>
        <nav id="site-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Sections">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <button type="button" className="theme-switch" onClick={switchTheme}>
          <span className="theme-switch__icon" aria-hidden="true" />
          <span className="theme-switch__label">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
        </button>
        <button
          type="button"
          className="site-header__toggle"
          ref={menuButton}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <div className="site-header__progress" ref={progress} aria-hidden="true" />
    </header>
  );
};

export default Header;
