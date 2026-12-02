import { featured, projects, storefronts, storefrontsIntro } from '../data';
import type { FeaturedProject } from '../data';

// A featured project: its description above a browser-style preview.
const Feature = ({ project }: { project: FeaturedProject }) => (
  <article className="feature" data-reveal>
    <div className="feature__head">
      <h3 className="feature__title">{project.title}</h3>
      <div className="feature__text">
        <p>{project.summary}</p>
        <p className="project__stack">Built with {project.stack.join(', ')}</p>
      </div>
    </div>

    <figure className="browser">
      <div className="browser__bar">
        <span className="browser__dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="browser__host">{project.shot.host}</span>
      </div>
      <img
        className="browser__screen"
        src={project.shot.src}
        alt={project.shot.alt}
        width={1280}
        height={740}
        loading="lazy"
        decoding="async"
      />
    </figure>
  </article>
);

const Projects = () => (
  <section className="section" id="projects" aria-labelledby="projects-title">
    <div className="wrap section__grid">
      <h2 className="section__title" id="projects-title">Projects</h2>
      <div>
        {featured.map((project) => (
          <Feature key={project.title} project={project} />
        ))}

        <div className="project-group" data-reveal>
          <h3 className="project-list__title">{storefrontsIntro.title}</h3>
          <p className="project-group__intro">{storefrontsIntro.summary}</p>
          <p className="project__stack">Built with {storefrontsIntro.stack.join(', ')}</p>
        </div>
        <ul className="store-list">
          {storefronts.map((store) => (
            <li className="store" key={store.host} data-reveal>
              {/* The text link below goes to the same place, so this one is skipped by keyboards and screen readers. */}
              <a className="store__shot" href={store.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                <img src={store.src} alt="" width={960} height={600} loading="lazy" decoding="async" />
              </a>
              <div className="store__body">
                <h4 className="project__title">{store.name}</h4>
                <p className="store__market">{store.market}</p>
                <p>{store.summary}</p>
                <p className="project__links">
                  <a href={store.url} target="_blank" rel="noopener noreferrer">
                    Visit {store.host}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ul>

        <h3 className="project-list__title" data-reveal>Earlier projects</h3>
        <ul className="project-list">
          {projects.map((project) => (
            <li className="project" key={project.title} data-reveal>
              <h4 className="project__title">{project.title}</h4>
              <div className="project__body">
                <p>{project.summary}</p>
                <p className="project__stack">Built with {project.stack.join(', ')}</p>
                {(project.repo || project.live) && (
                  <p className="project__links">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        Open the live site<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noopener noreferrer">
                        View the code on GitHub<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Projects;
