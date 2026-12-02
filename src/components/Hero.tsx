import type { PointerEvent } from 'react';
import { profile } from '../data';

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

const Hero = () => (
  <section className="hero" id="top" onPointerMove={trackPointer}>
    <div className="wrap hero__inner">
      <div className="hero__text">
        <h1 className="hero__name">
          <span>{profile.firstName}</span>
          <span>{profile.lastName}</span>
        </h1>
        <p className="hero__intro">
          {profile.role} in {profile.location.split(',')[0]}. {profile.intro}
        </p>
        <div className="hero__actions">
          <a className="button button--accent" href="#projects">See my projects</a>
          <a className="button button--ghost" href={`mailto:${profile.email}`}>Email me</a>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
