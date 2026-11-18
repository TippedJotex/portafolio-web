import { Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer section-wrap">
      <a className="brand" href="#inicio"><span className="brand-mark"><Code2 size={19} /></span><span>Carlos Puno<span className="brand-dot">.</span></span></a>
      <span>Diseñado y desarrollado por TippedJotex.</span>
      <a href="#inicio">Volver arriba ↑</a>
      <span className="copyright">© {new Date().getFullYear()} Carlos Puno</span>
    </footer>
  );
}