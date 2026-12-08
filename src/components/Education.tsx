import { education } from '../data';

const Education = () => (
  <section className="section" id="education" aria-labelledby="education-title">
    <div className="wrap section__grid">
      <h2 className="section__title" id="education-title">Education</h2>
      <ol className="timeline">
        {education.map((item) => (
          <li className="timeline__item" key={item.period} data-reveal>
            <p className="timeline__period">{item.period}</p>
            <div className="timeline__body">
              <h3 className="timeline__title">{item.title}</h3>
              <p className="timeline__school">{item.school}</p>
              {item.note && <p className="timeline__note">{item.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Education;
