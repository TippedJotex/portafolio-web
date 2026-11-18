import { Terminal } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { technologyGroups } from '../data/technologies.js';

export default function Technologies() {
  return (
    <section className="tech-section section-wrap" id="tecnologias">
      <SectionHeading index="03" label="CAJA DE HERRAMIENTAS" />
      <div className="tech-layout">
        <div>
          <h2>Las herramientas<br />son el medio. <span className="muted-heading">La solución es el objetivo.</span></h2>
          <p>Trabajo con tecnologías que me permiten desarrollar, integrar y desplegar aplicaciones de punta a punta.</p>
          <div className="tech-decoration"><Terminal size={22} /><span>const skills = "always evolving";</span><span className="cursor-block" /></div>
        </div>
        <div className="tech-groups">
          {technologyGroups.map((group, index) => (
            <div className="tech-group" key={group.title}>
              <div className="tech-group-heading"><span>0{index + 1}</span><h3>{group.title}</h3></div>
              <div className="tech-pills">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}