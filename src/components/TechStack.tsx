import { stack } from '../data';

const TechStack = () => (
  <section className="section" id="stack" aria-labelledby="stack-title">
    <div className="wrap section__grid">
      <h2 className="section__title" id="stack-title">Stack</h2>
      <div className="stack">
        {stack.map(({ group, items }, i) => (
          <div className="stack__group" key={group} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
            <h3>{group}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TechStack;
