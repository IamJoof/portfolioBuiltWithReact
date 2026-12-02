import { profile } from '../data';

const About = () => (
  <section className="section" id="about" aria-labelledby="about-title">
    <div className="wrap section__grid">
      <h2 className="section__title" id="about-title">About</h2>
      <div className="about" data-reveal>
        <p className="about__lead">{profile.about[0]}</p>
        {profile.about.slice(1).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  </section>
);

export default About;
