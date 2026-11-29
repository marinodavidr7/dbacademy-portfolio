export const LANDING_OWNER = {
  name: 'DB Academy',
  role: 'Plataforma de portafolios técnicos',
  monogram: 'DB',
  availability: 'Disponible para estudiantes y egresados de DB Academy',
  email: '',
};

export const LANDING_METRICS = [
  { value: '1', label: 'Enlace público por perfil' },
  { value: '4', label: 'Bloques clave del perfil' },
  { value: '8', label: 'Tecnologías base del stack' },
  { value: '100%', label: 'Control de visibilidad del perfil' },
] as const;

export const LANDING_TOOLS = [
  'Next.js 16',
  'React 19',
  'TypeScript',
  'Tailwind CSS 4',
  'Firebase Auth',
  'Supabase',
  'Motion',
  'Lucide React',
] as const;

export const LANDING_PROCESS = [
  {
    title: 'Discover & Align',
    text: 'Define tu perfil, especialidad y objetivo profesional para orientar el portafolio.',
  },
  {
    title: 'Structure & Flow',
    text: 'Organiza bio, proyectos, experiencia y credenciales en una narrativa clara.',
  },
  {
    title: 'Craft & Prototype',
    text: 'Presenta casos técnicos con stack, arquitectura y resultados en un diseño editorial.',
  },
  {
    title: 'Validate & Ship',
    text: 'Revisa, publica tu URL y compártela con reclutadores o equipos técnicos.',
  },
] as const;

export const LANDING_PROJECTS = [
  {
    id: 'db-academy-portfolio',
    category: 'Producto web · Plataforma',
    title: 'DB Academy Portfolio',
    summary:
      'Plataforma para que estudiantes y egresados de DB Academy creen un perfil técnico público con proyectos, experiencia y credenciales verificables.',
    outcome: 'Ruta pública por slug con control de visibilidad',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4'],
    href: '/dashboard',
    cta: 'Abrir estudio',
  },
  {
    id: 'portfolio-public-profile',
    category: 'Funcionalidad · Perfil público',
    title: 'Perfil público por slug',
    summary:
      'Cada portafolio puede publicarse en una URL propia y mostrar identidad profesional, contacto público y secciones técnicas.',
    outcome: 'Enlace compartible para CV y procesos de selección',
    stack: ['Next.js App Router', 'Supabase', 'Validación de slug'],
    href: '/camila-mendoza',
    cta: 'Ver perfil de muestra',
    note: 'Ejemplo de ruta pública usando datos de muestra incluidos en el repo.',
  },
] as const;

export const LANDING_FAQS = [
  {
    q: '¿Quién puede crear un portafolio en DB Academy?',
    a: 'Estudiantes y egresados de DB Academy que quieran presentar su perfil técnico, proyectos y credenciales en un enlace público profesional.',
  },
  {
    q: '¿Qué tipo de proyectos puedo mostrar?',
    a: 'Proyectos de datos, backend, arquitectura, análisis, ETL, APIs y cualquier trabajo técnico donde puedas explicar el problema, la solución y el impacto.',
  },
  {
    q: '¿Las credenciales son verificables?',
    a: 'Sí. Los certificados de DB Academy pueden mostrarse con su código de credencial y un enlace de verificación para dar confianza a reclutadores.',
  },
  {
    q: '¿Puedo editar mi portafolio después de publicarlo?',
    a: 'Sí. Desde el estudio puedes actualizar tu perfil, proyectos, enlaces y visibilidad cuando lo necesites.',
  },
] as const;
