import "./styles/Work.css";
import { projects } from "../data/profile";

const Work = () => {
  const truncate = (text: string, maxLength = 110) => {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength).trim()}...`;
  };

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="work-intro">
          <p>
            Selected case studies and full-stack builds with clean layouts, real-time
            features, and production-ready architecture.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-card-header">
                <div>
                  <span className="project-label">Project</span>
                  <h3>{project.title}</h3>
                </div>
                {project.link !== "#" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View
                  </a>
                )}
              </div>

              <p className="project-category">{project.category}</p>
              <p className="project-brief">{truncate(project.brief)}</p>

              <div className="project-tools">
                <span className="tools-label">Tools & Features</span>
                <p>{project.tools}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
