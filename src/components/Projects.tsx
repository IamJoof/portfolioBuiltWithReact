import { projects, work } from '../data';

const Projects = () => (
  <section className="section" id="projects" aria-labelledby="projects-title">
    <div className="wrap section__grid">
      <h2 className="section__title" id="projects-title">Projects</h2>
      <div>
        <div className="work" data-reveal>
          <h3 className="work__title">{work.title}</h3>
          <div className="work__text">
            <p>{work.summary}</p>
            <p className="project__stack">Built with {work.stack.join(', ')}</p>
          </div>
        </div>
        <ul className="project-list project-list--layers">
          {work.layers.map((layer) => (
            <li className="project" key={layer.name} data-reveal>
              <h4 className="project__title">{layer.name}</h4>
              <p className="project__body">{layer.summary}</p>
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
