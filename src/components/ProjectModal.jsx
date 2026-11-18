import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Cerrar caso de estudio"><X size={20} /></button>
        <span className="section-index">CASO DE ESTUDIO / {project.number}</span>
        <h2 id="modal-title">{project.title}</h2>
        <p className="modal-summary">{project.summary}</p>
        <div className="modal-subsection"><h3>Participación</h3><p>{project.role}</p></div>
        <div className="modal-subsection"><h3>Aspectos técnicos</h3>
          <ul className="contribution-list">{project.contributions.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>
        </div>
        <div className="modal-subsection"><h3>Arquitectura conceptual</h3>
          <div className="architecture-flow">{project.architecture.map((step, index) => <div className="architecture-step" key={step}><span>{String(index + 1).padStart(2, '0')}</span><b>{step}</b>{index < project.architecture.length - 1 && <ArrowUpRight size={15} />}</div>)}</div>
        </div>
        <div className="tag-list modal-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <p className="modal-hint">{project.note}</p>
      </section>
    </div>
  );
}