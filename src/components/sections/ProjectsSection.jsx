import { githubRepositoriesUrl, projects } from '../../data/portfolio.js';
import ProjectCard from '../ui/ProjectCard.jsx';

export default function ProjectsSection() {
  return (
    <section className="projects section-shell section-panel reveal" id="projects">
      <div className="section-heading"><p className="eyebrow">03 <span>/</span> Projects</p><p className="section-aside">A live project</p></div>
      <div className="section-title-row"><h2>Explore the work behind the portfolio.</h2><p>Small steps, thoughtful details, and a lot of learning along the way.</p></div>
      <div className="project-grid project-grid--featured">
        {projects.map((project) => <ProjectCard key={project.number} {...project} />)}
      </div>
      <a href={githubRepositoriesUrl} target="_blank" rel="noreferrer" className="button button--quiet project-more">Open GitHub <span aria-hidden="true">↗</span></a>
    </section>
  );
}
