import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';

const contact = {
  email: 'carlospuno1997@gmail.com',
  github: 'https://github.com/TippedJotex',
  linkedin: 'https://www.linkedin.com/in/carlos-alberto-puno-pino-b52882170/?isSelfProfile=true',
  whatsapp: '56949824829',
};

export default function Contact() {
  return (
    <section className="contact-section section-wrap" id="contacto">
      <div className="contact-panel">
        <div className="contact-glow" />
        <div className="contact-content">
          <SectionHeading index="04" label="SIGUIENTE PASO" />
          <h2>¿Tienes un desafío<br />interesante <span className="gradient-text">en mente?</span></h2>
          <p>Estoy abierto a conversar sobre oportunidades, proyectos y colaboración profesional.</p>
          <a className="button button-primary" href={`mailto:${contact.email}`}>Hablemos <ArrowUpRight size={17} /></a>
        </div>
        <div className="contact-side">
          <div className="contact-symbol"><Mail size={27} /></div>
          <span>CONTACTO DIRECTO</span><h3>Construyamos algo útil.</h3>
          <p>Un buen proyecto comienza con una buena conversación.</p>
          <div className="social-links">
            <a href={contact.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
            <a className="whatsapp-link" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp"><MessageCircle size={17} /> WhatsApp <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}