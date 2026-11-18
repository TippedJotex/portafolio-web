import { projects } from '../data/projects.js';
import SectionHeading from './SectionHeading.jsx';
import ProjectCard from './ProjectCard.jsx';

export default function Projects({ onSelectProject }) {
  return (
    <section className="projects-section section-wrap" id="proyectos">
      <SectionHeading index="02" label="TRABAJO SELECCIONADO" />
      <div className="section-title-row">
        <div><h2>Proyectos que <span className="gradient-text">construyen valor.</span></h2><p>Casos representativos de las soluciones e integraciones en las que trabajo.</p></div>
        <span className="project-count">{String(projects.length).padStart(2, '0')} CASOS DE ESTUDIO</span>
      </div>
      <div className="project-grid">
        {projects.map((project) => <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />)}
      </div>
      <p className="project-note">Las vistas son ilustraciones originales con datos ficticios. No se muestran capturas, nombres de clientes, direcciones, credenciales ni información productiva.</p>
    </section>
  );
}