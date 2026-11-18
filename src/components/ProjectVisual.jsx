import { Activity, ArrowDown, ArrowRight, Check, Cloud, Database, FileText, GitBranch, MessageCircle, RadioTower, Server, ShieldCheck, Smartphone, Workflow } from 'lucide-react';

function TrafficVisual() {
  const pins = [
    ['pin-a', 'ok'], ['pin-b', 'warn'], ['pin-c', 'ok'], ['pin-d', 'error'],
    ['pin-e', 'ok'], ['pin-f', 'ok'], ['pin-g', 'warn'], ['pin-h', 'ok'],
    ['pin-i', 'error'], ['pin-j', 'ok'], ['pin-k', 'ok'], ['pin-l', 'warn'],
  ];
  return (
    <div className="traffic-visual">
      <div className="map-grid" />
      <div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" /><div className="map-road road-four" />
      {pins.map(([position, state]) => <span className={`map-pin ${position} ${state}`} key={position}><i /></span>)}
      <div className="map-widget"><span className="widget-live"><i /> DEMO EN VIVO</span><strong>12</strong><small>intersecciones de muestra</small><div className="widget-bar"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
      <div className="visual-coordinates">MAPA SIMULADO · SIN DATOS REALES</div>
    </div>
  );
}

function CloudVisual() {
  return (
    <div className="cloud-visual">
      <div className="cloud-backdrop"><div className="cloud-ring ring-a" /><div className="cloud-ring ring-b" /><Cloud size={39} /></div>
      <div className="service-node api-node"><BracesIcon /><span>API</span></div>
      <div className="service-node db-node"><Database size={17} /><span>DATA</span></div>
      <div className="service-node worker-node"><Workflow size={17} /><span>WORKER</span></div>
      <div className="cloud-link link-a" /><div className="cloud-link link-b" /><div className="cloud-link link-c" />
      <div className="cloud-caption"><span className="status-dot" /> ARQUITECTURA CONCEPTUAL</div>
    </div>
  );
}

function BracesIcon() {
  return <GitBranch size={17} />;
}

function MessagingVisual() {
  return (
    <div className="messaging-visual">
      <div className="message-orbit orbit-a" /><div className="message-orbit orbit-b" />
      <div className="message-node event-node"><Activity size={20} /><span>Evento</span></div>
      <div className="message-node hook-node"><Workflow size={20} /><span>Webhook</span></div>
      <div className="message-node api-message-node"><Server size={20} /><span>API</span></div>
      <div className="message-node provider-node"><MessageCircle size={20} /><span>Servicio</span></div>
      <div className="message-arrow arrow-a"><ArrowRight size={14} /></div><div className="message-arrow arrow-b"><ArrowRight size={14} /></div><div className="message-arrow arrow-c"><ArrowRight size={14} /></div>
      <div className="message-status"><Check size={13} /> Flujo de ejemplo</div>
    </div>
  );
}

function DocumentsVisual() {
  return (
    <div className="documents-visual">
      <div className="document-toolbar"><span /><span /><span /><small>ARCHIVOS DE EJEMPLO</small></div>
      <div className="document-search"><span>Buscar por categoría o fecha</span><Activity size={14} /></div>
      <div className="document-row"><span className="doc-icon pdf"><FileText size={17} /></span><span><b>Informe_mensual.pdf</b><small>PDF · 1.8 MB · Datos ficticios</small></span><Check size={15} /></div>
      <div className="document-row"><span className="doc-icon cloud"><Cloud size={17} /></span><span><b>Registro_mantencion.csv</b><small>CSV · 420 KB · Datos ficticios</small></span><Check size={15} /></div>
      <div className="document-row"><span className="doc-icon secure"><ShieldCheck size={17} /></span><span><b>Permisos de acceso</b><small>Validación de contexto</small></span><ArrowDown size={15} /></div>
      <div className="document-foot"><Database size={13} /> Almacenamiento cloud · API</div>
    </div>
  );
}

export default function ProjectVisual({ type, number }) {
  return (
    <div className={`project-visual visual-${type}`}>
      <div className="visual-top"><span>CASE STUDY / {number}</span><span className="visual-index">CONCEPT</span></div>
      {type === 'traffic' && <TrafficVisual />}
      {type === 'cloud' && <CloudVisual />}
      {type === 'messaging' && <MessagingVisual />}
      {type === 'documents' && <DocumentsVisual />}
      <div className="visual-bottom"><span>VISUALIZACIÓN ILUSTRATIVA</span><RadioTower size={13} /></div>
    </div>
  );
}