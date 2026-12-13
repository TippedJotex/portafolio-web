import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Cloud, Code2, Database, GitBranch, Smartphone, Terminal, Workflow, BotIcon, Play } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';

const areas = [
  {
    number: '01', label: 'WEB APPLICATIONS', title: 'Interfaces para operación real',
    description: 'Desarrollo de aplicaciones web con foco en claridad, rendimiento y flujos de trabajo que las personas puedan usar todos los días.',
    tags: ['React', 'JavaScript', 'HTML / CSS', 'Google Maps'], kind: 'web', icon: Code2,
    points: ['Paneles de monitoreo y administración', 'Mapas, filtros y estados operacionales', 'Integración de datos desde APIs y eventos'],
  },
  {
    number: '02', label: 'MOBILE', title: 'Aplicaciones móviles',
    description: 'Construcción y mantenimiento de experiencias móviles, conectadas a servicios backend y pensadas para escenarios de uso concretos.',
    tags: ['Flutter', 'React Native', 'REST API', 'Android'], kind: 'mobile', icon: Smartphone,
    points: ['Interfaces adaptadas a dispositivos', 'Consumo de servicios y manejo de estados', 'Preparación y validación de entregas'],
  },
  {
    number: '03', label: 'BACKEND & DATA', title: 'Servicios y APIs',
    description: 'Diseño e implementación de endpoints, microservicios e integraciones para conectar aplicaciones, datos y sistemas externos.',
    tags: ['Python', 'FastAPI', 'Flask', 'MySQL', 'Redis'], kind: 'backend', icon: Database,
    points: ['APIs REST y comunicación en tiempo real', 'Integración con bases de datos y almacenamiento', 'Separación de responsabilidades entre servicios'],
  },
  {
    number: '04', label: 'PRODUCTION & DEVOPS', title: 'Despliegue y operación',
    description: 'Trabajo más allá del código: contenerización, configuración de servidores, publicación de cambios y diagnóstico en producción.',
    tags: ['AWS', 'Docker', 'Linux', 'Nginx', 'Git'], kind: 'ops', icon: Cloud,
    points: ['Despliegues y actualización de servicios', 'Configuración de entornos y proxy inverso', 'Revisión de logs, conectividad y estabilidad'],
  },
  {
    number: '05', label: 'ANALÍTICA IA', title: 'Analítica con IA',
    description: 'Analítica vehicular aplicable a distintos tipos de proyectos, mediante detección de objetos con IA usando YOLO.',
    tags: ['Python', 'FastAPI', 'YOLO', 'Linux', 'Git'], kind: 'ia', icon: BotIcon,
    youtubeId: 'LJ6r86522_o',
    points: ['Contador vehicular', 'Análisis mediante visión por computador', 'Detección en tiempo real'],
  },
];

function YouTubePreview({ id, title }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }

  return (
    <button className="video-poster" onClick={() => setPlaying(true)} aria-label={`Reproducir: ${title}`}>
      <img
        src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
        onError={(e) => { e.currentTarget.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }}
        alt=""
        loading="lazy"
      />
      <span className="video-play"><Play size={22} fill="currentColor" /></span>
      <span className="video-label">Ver demo · 1 clic</span>
    </button>
  );
}

function MiniPreview({ kind, youtubeId }) {
  if (kind === 'web') return <div className="preview preview-web"><div className="preview-top"><span className="preview-brand"><i /> Control / overview</span><span className="preview-user">CP</span></div><div className="preview-content"><div className="preview-sidebar"><i /><i /><i /><i /></div><div className="preview-main"><div className="preview-heading"><span>Resumen operacional</span><b>Última actualización · ahora</b></div><div className="preview-stats"><div><small>Dispositivos</small><strong>248</strong><em>+12 este mes</em></div><div><small>En línea</small><strong>231</strong><em>93,1% del total</em></div><div><small>Revisión</small><strong>17</strong><em>Requieren atención</em></div></div><div className="preview-chart"><div className="chart-labels"><span>Actividad</span><span>24 horas</span></div><div className="chart-bars">{[28, 42, 36, 61, 49, 72, 56, 83, 66, 74, 58, 91, 70, 82, 61, 76, 48, 68, 55, 86].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div></div></div></div><div className="preview-foot"><span><i /> Datos de demostración</span><span>Vista conceptual</span></div></div>;
  if (kind === 'mobile') return <div className="preview preview-mobile"><div className="phone-frame"><div className="phone-speaker" /><div className="phone-screen"><div className="phone-status"><span>9:41</span><span>●●● ▰</span></div><div className="phone-greeting"><small>MI ESPACIO</small><b>Hola, Carlos</b><span>¿Qué necesitas revisar hoy?</span></div><div className="phone-card"><span className="phone-card-icon"><CheckCircle2 size={17} /></span><span><b>Estado general</b><small>Todos los servicios disponibles</small></span><i className="phone-good-dot" /></div><div className="phone-section-title">Accesos rápidos</div><div className="phone-shortcuts"><span><i><Workflow size={16} /></i>Actividad</span><span><i><Database size={16} /></i>Registros</span><span><i><Terminal size={16} /></i>Soporte</span></div><div className="phone-list"><div><i /><span><b>Última sincronización</b><small>Hace unos instantes</small></span></div><div><i /><span><b>Resumen semanal</b><small>Actualizado hoy</small></span></div></div><div className="phone-tabbar"><i /><i /><i /><i /></div></div></div><div className="mobile-preview-note"><span>01 / EXPERIENCIA MÓVIL</span><b>Diseño adaptable</b><small>Prototipo visual · información ficticia</small></div></div>;
  if (kind === 'backend') return <div className="preview preview-backend"><div className="terminal-head"><span><i /><i /><i /></span><b>service / request.log</b><span>LOCAL DEMO</span></div><div className="terminal-lines"><p><i>$</i> curl -X GET /api/v1/status</p><p className="terminal-ok">200 OK <span>· 24 ms</span></p><p className="terminal-muted">{'{'} </p><p className="terminal-indent"><b>"service"</b>: <em>"api-core"</em>,</p><p className="terminal-indent"><b>"database"</b>: <em>"connected"</em>,</p><p className="terminal-indent"><b>"queue"</b>: <em>"ready"</em>,</p><p className="terminal-muted">{'}'}</p><div className="terminal-separator" /><p><i>$</i> docker compose ps</p><div className="terminal-table"><span>NAME</span><span>STATE</span><span>PORT</span><b>api</b><em>running</em><span>8000</span><b>worker</b><em>running</em><span>internal</span><b>cache</b><em>healthy</em><span>6379</span></div></div><div className="terminal-foot"><span><i /> Entorno de ejemplo</span><span>Sin datos productivos</span></div></div>;
  if (kind === 'ia') return <div className="preview preview-ia"><div className="preview-video"><YouTubePreview id={youtubeId} title="Demo de analítica vehicular con YOLO" /></div><div className="preview-foot"><span><i /> Detección con YOLO</span><span>Demo ilustrativa</span></div></div>
  return <div className="preview preview-ops"><div className="ops-header"><div><small>RELEASE OVERVIEW</small><b>Pipeline de despliegue</b></div><span className="ops-status"><i /> COMPLETADO</span></div><div className="ops-steps"><div className="ops-step done"><span><CheckCircle2 size={15} /></span><b>Commit</b><small>Código versionado</small></div><i className="ops-connector done" /><div className="ops-step done"><span><CheckCircle2 size={15} /></span><b>Build</b><small>Imagen preparada</small></div><i className="ops-connector done" /><div className="ops-step done"><span><CheckCircle2 size={15} /></span><b>Deploy</b><small>Servicio actualizado</small></div></div><div className="ops-details"><div><span>ENTORNO</span><b>Producción</b></div><div><span>ESTRATEGIA</span><b>Contenedores</b></div><div><span>VERIFICACIÓN</span><b><CheckCircle2 size={13} /> Salud del servicio</b></div></div><div className="ops-log"><span>10:42:08</span> Build finalizado correctamente</div><div className="ops-log"><span>10:42:31</span> Servicio reiniciado y verificado</div><div className="preview-foot"><span><i /> Flujo ilustrativo</span><span>Sin infraestructura real</span></div></div>;
}

export default function Experience() {
  return <section className="experience-section section-wrap" id="experiencia">
    <SectionHeading index="02" label="EXPERIENCIA PROFESIONAL" />
    <div className="experience-intro"><div><h2>De la interfaz <span className="gradient-text">a producción.</span></h2><p>Mi fuerte es trabajar de forma transversal: desarrollar la experiencia de usuario, construir los servicios que la soportan y llevar los cambios a entornos productivos.</p></div><div className="experience-note"><GitBranch size={17} /><span>Casos representativos<br /><b>Proyectos privados anonimizados</b></span></div></div>
    <div className="experience-grid">{areas.map(({ number, label, title, description, tags, kind, icon: Icon, points, youtubeId }) => <article className={`experience-card experience-${kind}`} key={kind}>
      <div className="experience-card-top"><span className="experience-number">{number}</span><span className="experience-label">{label}</span><Icon size={18} /></div>
      <MiniPreview kind={kind} youtubeId={youtubeId} />
      <div className="experience-card-body"><h3>{title}</h3><p>{description}</p><ul>{points.map(point => <li key={point}><CheckCircle2 size={14} />{point}</li>)}</ul><div className="experience-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
    </article>)}</div>
    <div className="experience-bottom"><span>ENFOQUE END-TO-END</span><p>Desarrollo · Integración · Despliegue · Mantenimiento</p><ArrowUpRight size={17} /></div>
    <p className="experience-disclaimer">Las vistas son prototipos creados para este portfolio. No son capturas de sistemas de clientes ni exponen código, datos o infraestructura privada.</p>
  </section>;
}
