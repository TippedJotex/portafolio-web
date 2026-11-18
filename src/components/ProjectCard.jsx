import { ArrowUpRight } from 'lucide-react';
import ProjectVisual from './ProjectVisual.jsx';

export default function ProjectCard({ project, onSelect }) {
  return (
    <article className={`project-card accent-${project.accent}`}>
      <ProjectVisual type={project.visual} number={project.number} />
      <div className="project-body">
        <div className="project-category">{project.category}</div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <button className="project-link" onClick={() => onSelect(project)}>Ver caso de estudio <ArrowUpRight size={16} /></button>
      </div>
    </article>
  );
}