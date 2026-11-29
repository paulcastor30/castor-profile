import Publications from "./Publications";
import { Link } from "react-router-dom";

import { projects } from "@/data/projects";

const featuredProjects = [projects[0], projects[3], projects[2]];
const additionalProjects = projects.filter(project => !featuredProjects.includes(project));

export default function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="portfolio-section" aria-labelledby="work-title">
      <div className="portfolio-container">
        <div className="section-introduction"><h2 id="work-title">Research and projects</h2></div>
        <div className="featured-work">
          {featuredProjects.map(project => (
            <article className="work-card" key={project.title}>
              <h3>{project.title}</h3>
              <p className="work-description">{project.desc}</p>
              {project.period && <p className="work-role">Research period: {project.period}</p>}
              <p className="work-role">My role: {project.role.toLowerCase()}</p>
              <div className="project-actions">
                {project.website ? (
                  <a className="text-link project-primary-action" href={project.website}>{project.websiteLabel}<span aria-hidden="true">↗</span></a>
                ) : project.group ? (
                  <Link className="text-link project-primary-action" to={`/lab/research/${project.group}`}>View research details<span aria-hidden="true">→</span></Link>
                ) : (
                  <a className="text-link project-primary-action" href="#publications">Read related publications<span aria-hidden="true">↓</span></a>
                )}
                {project.repository && <a className="text-link project-secondary-action" href={project.repository} aria-label={`View source code on GitHub for ${project.title}`}>View source code on GitHub</a>}
              </div>
            </article>
          ))}
        </div>
        <details className="disclosure">
          <summary>More engineering and web projects</summary>
          <div className="additional-work">
            {additionalProjects.map(project => (
              <article key={project.title}><h3>{project.title}</h3><p>{project.desc}</p><p className="work-role">My role: {project.role.toLowerCase()}</p><p className="technology">Tools and platform: {project.stack.join(", ")}</p>{project.period && <p>Research period: {project.period}</p>}{project.group && <Link className="text-link" to={`/lab/research/${project.group}`}>Meet the {project.title.toLowerCase()} team</Link>}{project.website && <a className="text-link" href={project.website}>{project.websiteLabel}</a>}{project.repository && <a className="text-link" href={project.repository} aria-label={`View source code on GitHub for ${project.title}`}>View source code on GitHub</a>}</article>
            ))}
          </div>
        </details>
        <Publications />
      </div>
    </section>
  );
}
