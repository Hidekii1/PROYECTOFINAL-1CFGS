// Cloudium Labs - Central data file

export const company = {
  name: 'Cloudium Labs',
  tagline: 'Cloud sin fricción.',
  description:
    'Software empresarial para gestionar tus recursos en la nube — orquestación, observabilidad y FinOps en una sola plataforma.',
  founded: 2017,
  yearsOperating: 8,
  employees: 412,
  offices: 5,
  hq: 'Madrid, España',
  email: 'hola@cloudiumlabs.es',
  phone: '+34 910 123 456',
  social: {
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    github: 'https://github.com',
    youtube: 'https://youtube.com',
  },
};

export const navLinks = [
  { label: 'Inicio', to: '/' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Sedes', to: '/sedes' },
  { label: 'Equipo', to: '/equipo' },
  { label: 'Carreras', to: '/carreras' },
  { label: 'Contacto', to: '/contacto' },
];

export const services = [
  {
    id: 'orchestration',
    title: 'Cloud Orchestration',
    short: 'Despliega, escala y gobierna multi-cloud sin escribir Terraform a mano.',
    description:
      'Una capa unificada sobre AWS, GCP y Azure. Plantillas declarativas, drift detection y rollbacks instantáneos.',
    accent: '#7c5cff',
    icon: 'Boxes',
    bullets: ['Multi-cloud nativo', 'Drift detection', 'Rollbacks en 1 click', 'Policy as code'],
  },
  {
    id: 'finops',
    title: 'FinOps & Cost Intelligence',
    short: 'Reduce hasta un 38% el gasto cloud con recomendaciones automáticas.',
    description:
      'Analizamos cada euro: rightsizing, reservas, spot, anomalías y atribución por equipo. En tiempo real.',
    accent: '#c7ff5e',
    icon: 'TrendingDown',
    bullets: ['Rightsizing automático', 'Anomalías 24/7', 'Atribución por equipo', 'Forecasting'],
  },
  {
    id: 'observability',
    title: 'Observabilidad 360º',
    short: 'Logs, métricas, trazas y eventos correlacionados en una vista.',
    description:
      'OpenTelemetry de primera clase. SLOs, error budgets y alertas que entienden tu negocio, no sólo tu infraestructura.',
    accent: '#22d3ee',
    icon: 'Activity',
    bullets: ['OpenTelemetry nativo', 'SLOs y error budgets', 'Trazas de extremo a extremo', 'Alertas semánticas'],
  },
  {
    id: 'security',
    title: 'Cloud Security Posture',
    short: 'Encuentra riesgos antes que tus auditores.',
    description:
      'CSPM, CIEM y vulnerabilidades de contenedores. Cumplimiento ENS, ISO 27001, PCI y DORA listo para auditar.',
    accent: '#ff5cb1',
    icon: 'ShieldCheck',
    bullets: ['CSPM + CIEM', 'Compliance ENS/ISO', 'Contenedores e IaC', 'Reportes auditables'],
  },
  {
    id: 'data',
    title: 'Data Platform',
    short: 'Pipelines, almacenes y catálogos sin equipos de plataforma enormes.',
    description:
      'Conectores gestionados, transformaciones SQL y un catálogo gobernado. Lakehouse moderno, sin la complejidad habitual.',
    accent: '#ff8a3d',
    icon: 'Database',
    bullets: ['Ingesta gestionada', 'Catálogo gobernado', 'dbt-friendly', 'Lakehouse moderno'],
  },
  {
    id: 'edge',
    title: 'Edge & Workloads',
    short: 'Lleva tus cargas más cerca de tus clientes sin reinventar tu stack.',
    description:
      'Despliegue de funciones serverless en el edge, caching inteligente y enrutado por geografía y carga.',
    accent: '#7c5cff',
    icon: 'Globe2',
    bullets: ['Serverless edge', 'Caching inteligente', 'Enrutado geo', 'Workers en Wasm'],
  },
];

export const offices = [
  {
    id: 'madrid',
    city: 'Madrid',
    role: 'Sede central',
    address: 'Paseo de la Castellana, 95 · 28046 Madrid',
    headcount: 184,
    timezone: 'CET',
    coords: { lat: 40.4378, lng: -3.6917 },
    pos: { x: 540, y: 360 },
    color: '#7c5cff',
    highlight:
      'El cuartel general — producto, ingeniería core, ventas EMEA y operaciones globales.',
  },
  {
    id: 'barcelona',
    city: 'Barcelona',
    role: 'Hub de Ingeniería',
    address: 'Avinguda Diagonal, 605 · 08028 Barcelona',
    headcount: 96,
    timezone: 'CET',
    coords: { lat: 41.3851, lng: 2.1734 },
    pos: { x: 770, y: 290 },
    color: '#22d3ee',
    highlight: 'Investigación en orquestación distribuida, observabilidad y plataforma de datos.',
  },
  {
    id: 'valencia',
    city: 'Valencia',
    role: 'Centro de Diseño & UX',
    address: 'Carrer de Colón, 28 · 46004 Valencia',
    headcount: 54,
    timezone: 'CET',
    coords: { lat: 39.4699, lng: -0.3763 },
    pos: { x: 700, y: 430 },
    color: '#ff5cb1',
    highlight: 'Diseño de producto, sistemas de diseño y experiencias para clientes enterprise.',
  },
  {
    id: 'sevilla',
    city: 'Sevilla',
    role: 'Customer Success',
    address: 'Avenida de la Constitución, 22 · 41001 Sevilla',
    headcount: 42,
    timezone: 'CET',
    coords: { lat: 37.3886, lng: -5.9823 },
    pos: { x: 380, y: 560 },
    color: '#c7ff5e',
    highlight: 'Onboarding, soporte 24/7 y servicios profesionales para LATAM y EMEA-South.',
  },
  {
    id: 'bilbao',
    city: 'Bilbao',
    role: 'Innovación & Seguridad',
    address: 'Gran Vía, 45 · 48011 Bilbao',
    headcount: 36,
    timezone: 'CET',
    coords: { lat: 43.263, lng: -2.935 },
    pos: { x: 520, y: 200 },
    color: '#ff8a3d',
    highlight: 'Laboratorios de seguridad, cumplimiento y crypto-engineering.',
  },
];

export const stats = [
  { value: 412, suffix: '+', label: 'Personas en plantilla', accent: '#7c5cff' },
  { value: 8, suffix: ' años', label: 'Construyendo cloud', accent: '#22d3ee' },
  { value: 5, suffix: '', label: 'Sedes operativas en España', accent: '#ff5cb1' },
  { value: 240, suffix: '+', label: 'Clientes enterprise activos', accent: '#c7ff5e' },
  { value: 38, suffix: '%', label: 'Ahorro medio en factura cloud', accent: '#ff8a3d' },
  { value: 99.99, suffix: '%', label: 'SLA de la plataforma', accent: '#7c5cff', decimals: 2 },
];

export const testimonials = [
  {
    quote:
      'Cloudium nos dio en seis semanas la visibilidad que llevábamos dos años buscando. La factura cloud cayó un 31% y dormimos mejor.',
    author: 'Marta Iglesias',
    role: 'CTO',
    company: 'BancaNova',
    accent: '#7c5cff',
  },
  {
    quote:
      'Pasamos de tickets eternos a despliegues autoservicio. Nuestro equipo de plataforma volvió a hacer plataforma.',
    author: 'Andrés Vega',
    role: 'VP Engineering',
    company: 'Lumen Retail',
    accent: '#22d3ee',
  },
  {
    quote:
      'La observabilidad de Cloudium correlaciona negocio e infraestructura como nadie. Ya no debatimos qué pasó, debatimos qué arreglar.',
    author: 'Sofía Renz',
    role: 'Head of SRE',
    company: 'Pulso Health',
    accent: '#ff5cb1',
  },
  {
    quote:
      'Nos auditaron ENS Alta sin preparación extra: los reportes de Cloudium hablaron solos.',
    author: 'Iván Carrasco',
    role: 'CISO',
    company: 'AdminTech Iberia',
    accent: '#c7ff5e',
  },
];

export const clients = [
  'BancaNova', 'Lumen Retail', 'Pulso Health', 'AdminTech Iberia', 'Vértice Energía',
  'Mareterra', 'Solara', 'Atocha Mobility', 'Norfolk Logistics', 'Quanta Pharma',
  'Acueducto', 'Foral Foods',
];

export const team = [
  { name: 'Lucía Bermúdez', role: 'CEO & Cofundadora', city: 'Madrid', initials: 'LB', accent: '#7c5cff' },
  { name: 'Hugo Salinas', role: 'CTO & Cofundador', city: 'Madrid', initials: 'HS', accent: '#22d3ee' },
  { name: 'Carla Ríos', role: 'VP Producto', city: 'Valencia', initials: 'CR', accent: '#ff5cb1' },
  { name: 'Pablo Méndez', role: 'VP Ingeniería', city: 'Barcelona', initials: 'PM', accent: '#c7ff5e' },
  { name: 'Naia Etxeberria', role: 'Head of Security', city: 'Bilbao', initials: 'NE', accent: '#ff8a3d' },
  { name: 'Ricardo Llorente', role: 'Head of Customer', city: 'Sevilla', initials: 'RL', accent: '#7c5cff' },
  { name: 'Aitana Vidal', role: 'Head of Design', city: 'Valencia', initials: 'AV', accent: '#22d3ee' },
  { name: 'Diego Otero', role: 'Head of FinOps', city: 'Madrid', initials: 'DO', accent: '#ff5cb1' },
  { name: 'Marina Calleja', role: 'Head of People', city: 'Madrid', initials: 'MC', accent: '#c7ff5e' },
  { name: 'Tomás Bauzá', role: 'Principal SRE', city: 'Barcelona', initials: 'TB', accent: '#ff8a3d' },
  { name: 'Elena Pinedo', role: 'Lead Data Platform', city: 'Barcelona', initials: 'EP', accent: '#7c5cff' },
  { name: 'Joel Tárrega', role: 'Lead Edge & Workloads', city: 'Valencia', initials: 'JT', accent: '#22d3ee' },
];

export const jobs = [
  { id: 'sre-lead', title: 'Staff SRE — Plataforma', team: 'Ingeniería', city: 'Barcelona', type: 'Indefinido', remote: 'Híbrido', level: 'Senior', tags: ['Kubernetes', 'OpenTelemetry', 'Go'] },
  { id: 'pe-fe', title: 'Principal Frontend Engineer', team: 'Producto', city: 'Madrid', type: 'Indefinido', remote: 'Remoto España', level: 'Principal', tags: ['React', 'TypeScript', 'Sistemas de Diseño'] },
  { id: 'finops-sa', title: 'FinOps Solutions Architect', team: 'Customer', city: 'Sevilla', type: 'Indefinido', remote: 'Híbrido', level: 'Senior', tags: ['AWS', 'GCP', 'FinOps'] },
  { id: 'security-eng', title: 'Senior Security Engineer', team: 'Seguridad', city: 'Bilbao', type: 'Indefinido', remote: 'Híbrido', level: 'Senior', tags: ['CSPM', 'CIEM', 'ENS'] },
  { id: 'pm-data', title: 'Product Manager — Data Platform', team: 'Producto', city: 'Barcelona', type: 'Indefinido', remote: 'Híbrido', level: 'Mid-Senior', tags: ['Lakehouse', 'dbt', 'B2B'] },
  { id: 'des-systems', title: 'Senior Product Designer (Design Systems)', team: 'Diseño', city: 'Valencia', type: 'Indefinido', remote: 'Híbrido', level: 'Senior', tags: ['Figma', 'Design Tokens', 'Accesibilidad'] },
  { id: 'cs-onb', title: 'Customer Success Manager — Enterprise', team: 'Customer', city: 'Madrid', type: 'Indefinido', remote: 'Híbrido', level: 'Mid', tags: ['Enterprise', 'Onboarding', 'EMEA'] },
  { id: 'go-eng', title: 'Backend Engineer — Orchestration', team: 'Ingeniería', city: 'Barcelona', type: 'Indefinido', remote: 'Remoto España', level: 'Mid-Senior', tags: ['Go', 'Distributed Systems', 'gRPC'] },
];

export const milestones = [
  { year: 2017, title: 'Nacimos en Madrid', text: 'Lucía y Hugo lanzan Cloudium Labs con una visión: hacer la nube comprensible.' },
  { year: 2019, title: 'Primer cliente enterprise', text: 'BancaNova confía en Cloudium para su migración multi-cloud.' },
  { year: 2020, title: 'Apertura de Barcelona', text: 'El hub de ingeniería en Diagonal arranca con 20 personas.' },
  { year: 2021, title: 'Lanzamiento de FinOps', text: 'Nuestro motor de costes ahorra el primer millón a un cliente.' },
  { year: 2022, title: 'Valencia y Sevilla', text: 'Diseño y Customer Success encuentran su sitio.' },
  { year: 2023, title: 'Plataforma de datos', text: 'Lanzamos Cloudium Data: lakehouse moderno gestionado.' },
  { year: 2024, title: 'Bilbao y seguridad', text: 'Laboratorio de seguridad y crypto-engineering en el norte.' },
  { year: 2025, title: '400+ Cloudiers', text: 'Cruzamos los 400 empleados, 5 sedes y 240+ clientes.' },
];
