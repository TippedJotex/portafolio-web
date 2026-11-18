import { ArrowUpRight, Layers3, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';

const principles = [
  ['01', 'Visión integral', 'Entender cómo se conectan las piezas, desde la interfaz hasta los servicios que la soportan.'],
  ['02', 'Resolver problemas reales', 'Priorizar soluciones útiles, confiables y alineadas con las necesidades del usuario.'],
  ['03', 'Aprendizaje continuo', 'Explorar tecnologías, mejorar decisiones técnicas y automatizar procesos cuando aporta valor.'],
];

export default function About() {
  return (
    <section className="about section-wrap" id="sobre-mi">
      <SectionHeading index="01" label="SOBRE MÍ" />
      <div className="about-grid">
        <div className="about-intro">
          <h2>Más que escribir código,<br /><span className="muted-heading">me gusta entender el sistema.</span></h2>
          <p>Soy desarrollador de software con experiencia trabajando en soluciones reales para operación, monitoreo y gestión. Mi trabajo cruza distintas capas: interfaces, APIs, bases de datos, comunicación en tiempo real e infraestructura.</p>
          <p>Me interesa construir software mantenible, investigar problemas complejos y mejorar los sistemas de forma continua.</p>
          <div className="about-meta"><span><MapPin size={16} /> Santiago, Chile</span><span><Layers3 size={16} /> Web · Backend · Mobile · Cloud</span></div>
        </div>
        <div className="principles">
          {principles.map(([number, title, description]) => (
            <article className="principle" key={number}>
              <span className="principle-number">{number}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
              <ArrowUpRight size={18} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}