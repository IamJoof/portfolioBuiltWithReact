import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { profile, work } from '../data';

// A soft light in the hero follows the cursor.
const trackPointer = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  el.style.setProperty('--mx', `${x}px`);
  el.style.setProperty('--my', `${y}px`);
};

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const STEPS = work.layers.length;
// Time for the line to travel from one part of the site to the next.
const STEP_MS = 900;

const FIRST_ORDER = 1042;

// Moves the order on one part at a time, and returns the timers so they can be cancelled.
const schedule = (setReached: (count: number) => void, startAfter: number) =>
  work.layers.map((_, i) => window.setTimeout(() => setReached(i + 1), startAfter + i * STEP_MS));

const Hero = () => {
  const [order, setOrder] = useState(FIRST_ORDER);
  // How many parts of the site the order has reached so far.
  const [reached, setReached] = useState(() => (prefersReducedMotion() ? STEPS : 0));
  const timers = useRef<number[]>([]);

  // The first order sets off once the name has finished appearing.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ids = schedule(setReached, 1000);
    timers.current = ids;
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, []);

  const sendAnother = () => {
    if (reached < STEPS) return;
    timers.current.forEach((id) => window.clearTimeout(id));
    setOrder((n) => n + 1);
    if (prefersReducedMotion()) return;
    setReached(0);
    timers.current = schedule(setReached, 80);
  };

  const arrived = reached === STEPS;

  return (
    <section className="hero" id="top" onPointerMove={trackPointer}>
      <div className="wrap hero__inner">
        <div className="hero__text">
          <h1 className="hero__name">
            <span>{profile.firstName}</span>
            <span>{profile.lastName}</span>
          </h1>

          <div className="hero__lower">
            <div>
              <p className="hero__intro">
                {profile.role} in {profile.location.split(',')[0]}. {profile.intro}
              </p>
              <div className="hero__actions">
                <a className="button button--accent" href="#projects">See my projects</a>
                <a className="button button--ghost" href={`mailto:${profile.email}`}>Email me</a>
              </div>
            </div>

            {/* An order travelling through the three parts of a shop that I work on. */}
            <div className={`flow${reached === 0 ? ' flow--reset' : ''}`}>
              <p className="flow__caption">
                <span>How an order moves through what I build</span>
                <span className="flow__order">#{order}</span>
              </p>
              <ol className="flow__steps">
                {work.layers.map((layer, i) => (
                  <li
                    key={layer.name}
                    className={`flow__step${reached > i ? ' is-on' : ''}${reached > i + 1 ? ' is-passed' : ''}`}
                  >
                    <span className="flow__dot" aria-hidden="true" />
                    <span>
                      <span className="flow__name">{layer.name}</span>
                      <span className="flow__does">{layer.onOrder}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <button type="button" className="flow__again" aria-disabled={!arrived} onClick={sendAnother}>
                Send another order
              </button>
              <span className="sr-only" role="status">
                {arrived && order > FIRST_ORDER ? `Order ${order} reached the admin panel.` : ''}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
