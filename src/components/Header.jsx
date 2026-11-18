import { useState } from 'react';
import { ArrowUpRight, Code2, Mail, Menu, X } from 'lucide-react';

const links = [
  ['Inicio', '#inicio'],
  ['Sobre mí', '#sobre-mi'],
  ['Experiencia', '#experiencia'],
  ['Tecnologías', '#tecnologias'],
  ['Contacto', '#contacto'],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="topbar">
      <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Carlos Puno, inicio">
        <span className="brand-mark"><Code2 size={21} /></span>
        <span>Carlos Puno<span className="brand-dot">.</span></span>
      </a>
      <button className="mobile-menu" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen}>
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Navegación principal">
        {links.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="#contacto"><Mail size={15} /> Hablemos <ArrowUpRight size={15} /></a>
    </header>
  );
}