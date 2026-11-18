import { ArrowDownRight, ArrowUpRight, Braces, Check, Cloud, Code2, Server, Smartphone, Workflow } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero section-wrap" id="inicio">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot" /> DESARROLLADOR FULL STACK · CHILE</div>
        <h1>Construyo software<br />que <span className="gradient-text">resuelve problemas.</span></h1>
        <p className="hero-lead">Desarrollo aplicaciones web y móviles, APIs e integraciones; también me encargo de los despliegues y de resolver problemas en producción.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#experiencia">Ver experiencia <ArrowDownRight size={17} /></a>
          <a className="button button-ghost" href="#sobre-mi">Conocer mi perfil</a>
        </div>
        <div className="hero-capabilities">
          <span><Code2 size={16} /> Web</span>
          <span><Smartphone size={16} /> Mobile</span>
          <span><Server size={16} /> Backend</span>
          <span><Cloud size={16} /> Cloud & DevOps</span>
        </div>
      </div>
      <div className="hero-art" aria-label="Ilustración conceptual de desarrollo de software">
        <div className="art-glow" />
        <div className="code-window">
          <div className="window-bar"><div className="window-dots"><i /><i /><i /></div><span>solution.ts</span><span className="window-lock">●</span></div>
          <div className="code-content">
            <div className="code-line"><span className="ln">01</span><span><b>const</b> developer = {'{'}</span></div>
            <div className="code-line indent"><span className="ln">02</span><span>focus: [</span></div>
            <div className="code-line indent2"><span className="ln">03</span><span><em>'Full Stack'</em>,</span></div>
            <div className="code-line indent2"><span className="ln">04</span><span><em>'Cloud & DevOps'</em>,</span></div>
            <div className="code-line indent"><span className="ln">05</span><span>],</span></div>
            <div className="code-line indent"><span className="ln">06</span><span>mindset: <em>'Build & improve'</em></span></div>
            <div className="code-line"><span className="ln">07</span><span>{'}'};</span></div>
            <div className="code-line line-comment"><span className="ln">08</span><span>// Ideas into reliable software.</span></div>
          </div>
          <div className="code-status"><span><span className="status-dot" /> Ready to build</span><span>UTF-8 · TypeScript</span></div>
        </div>
        <div className="floating-card floating-top"><span className="float-icon"><Workflow size={18} /></span><span><b>End-to-end</b><small>De la idea a producción</small></span></div>
        <div className="floating-card floating-bottom"><span className="float-icon green"><Check size={18} /></span><span><b>Enfoque práctico</b><small>Código · Sistemas · Soluciones</small></span></div>
        <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
        <div className="art-caption"><Braces size={13} /> DESARROLLO <span>·</span> PRODUCCIÓN</div>
      </div>
      <a className="scroll-cue" href="#sobre-mi"><span /> Desliza para conocer más</a>
    </section>
  );
}