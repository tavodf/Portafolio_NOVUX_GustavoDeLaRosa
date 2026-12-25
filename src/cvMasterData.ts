export interface MasterPillar {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  color: string;
  metrics: string;
  description: string;
  bullets: string[];
}

export interface MasterExperienceRole {
  role: string;
  period: string;
  highlights: string[];
}

export interface MasterExperienceEntity {
  id: string;
  organization: string;
  location: string;
  badge: string;
  color: string;
  roles: MasterExperienceRole[];
  cpsContracts?: {
    code: string;
    period: string;
    role: string;
    impact: string;
    tag: string;
  }[];
}

export interface MasterCertificationItem {
  code: string;
  name: string;
  hours?: number;
  hoursDisplay?: string;
  issuer: string;
  category: 'LEGAL' | 'DATA' | 'DEV' | 'AGILE' | 'OPER' | 'MKT' | 'FOTO_ACAD';
  categoryLabel: string;
  categoryColor: string;
  gradeOrDetail?: string;
  validationUrl?: string;
}

export interface SpecializedCvProfile {
  id: string;
  number: number;
  shortTag: string;
  titleRole: string;
  targetRole: string;
  primaryColor: string;
  summary: string;
  docxFile: string;
  docxDownloadName: string;
  mdFile: string;
  mdDownloadName: string;
  experience: {
    company: string;
    role: string;
    dates: string;
    bullets: { prefix: string; text: string }[];
  }[];
  projects: {
    name: string;
    stack: string;
    desc: string;
  }[];
  skills: {
    category: string;
    items: string;
  }[];
}

export const MASTER_PROFILE_DATA = {
  name: 'GUSTAVO ALBERTO DE LA ROSA FLÓREZ',
  headline: 'Fundador & Director de Ingeniería de Datos — NOVUX (Python · SQL · ETL · BI · Automatización)',
  location: 'Bogotá D.C., Colombia (Operación LATAM / EE. UU. — Zona EST)',
  portfolioUrl: 'https://www.novuxops.com/',
  portfolioDisplay: 'novuxops.com',
  email: 'contact@novuxops.com',
  phone: '+57 319 6300410',
  phoneClean: '573196300410',
  github: 'github.com/tavodf',
  githubUrl: 'https://github.com/tavodf',
  linkedin: 'linkedin.com/in/tavodelarosaf',
  linkedinUrl: 'https://www.linkedin.com/in/tavodelarosaf',

  profileSummary: `En NOVUX construimos infraestructura de datos, pipelines ETL y automatización que opera en producción real. Como Fundador y Director Técnico, combino ingeniería de datos (Python, SQL, FastAPI, React) con experiencia comprobada liderando operaciones críticas de 60 personas, cumplimiento aeronáutico SMS/AVSEC (100%) y 8 semestres de Derecho para entregar soluciones sólidas y legalmente blindadas. Nuestros pipelines han procesado más de 131,000 registros reales reduciendo en más de un 70% los tiempos operativos de reporte, respaldados por 4 plataformas en vivo en novuxops.com y más de 920 horas certificadas con IBM, Google, Oracle/Alura, MinTIC y la Cámara de Comercio de Bogotá.`,

  kpiStats: [
    { label: 'EXPERIENCIA', value: '2 AÑOS', detail: 'Operación Continua Real', color: '#00F0FF' },
    { label: 'FORMACIÓN', value: '+920 HORAS', detail: 'IBM, Google, CCB, MinTIC', color: '#a855f7' },
    { label: 'EQUIPO LIDERADO', value: '60 PERSONAS', detail: 'Operación Centro de Bogotá', color: '#FFE066' },
    { label: 'DATOS GESTIONADOS', value: '+131,000', detail: 'Organizados en Python y SQL', color: '#38BDF8' },
    { label: 'IMPACTO EN CAMPO', value: '245,000 m²', detail: 'Espacio público gestionado', color: '#10B981' },
    { label: 'AHORRO DE TIEMPO', value: '>70%', detail: 'Menos tiempo en reportes', color: '#34D399' },
    { label: 'ESTÁNDAR AVIANCA', value: '100%', detail: 'Seguridad y cumplimiento', color: '#F59E0B' },
  ],

  pillars: [
    {
      id: 'OPERATIONS',
      title: 'Liderazgo y Coordinación en Campo',
      subtitle: 'Gestión de Equipos, Control Operativo y Servicio a la Comunidad',
      badge: 'PILAR 01',
      color: '#00F0FF',
      metrics: '60 personas lideradas · Centro de Bogotá',
      description: 'Experiencia coordinando equipos en campo en zonas de alta exigencia y flujo masivo diario en el centro de Bogotá.',
      bullets: [
        'Coordinación diaria de personal en terreno, seguimiento de metas y control de espacio público.',
        'Atención a ciudadanía, diálogo preventivo y mediación de situaciones complejas en calle.',
        'Articulación interinstitucional con entidades distritales y autoridades locales.',
        'Elaboración de informes ejecutivos, actas y gestión documental bajo estándares de calidad pública.'
      ]
    },
    {
      id: 'DATA_SOFTWARE',
      title: 'Desarrollo Python, Datos y Automatización',
      subtitle: 'Automatización de Procesos, Analítica de Datos y Tableros',
      badge: 'PILAR 02',
      color: '#FFE066',
      metrics: '+131,000 registros · >70% ahorro de tiempo',
      description: 'Creo herramientas prácticas y confiables para que los equipos dejen de perder horas cruzando archivos manualmente y decidan con datos reales.',
      bullets: [
        'Desarrollo y automatización de procesos en Python (FastAPI, Pandas y flujos de limpieza de datos).',
        'Recolección automatizada de información web con más del 98% de efectividad.',
        'Gestión de bases de datos SQL (PostgreSQL / SQLite) y tableros interactivos en Looker Studio.',
        'Soluciones funcionando en vivo en novuxops.com: NOVUX PCD, NOVUX ARES y NOVUX COT.'
      ]
    },
    {
      id: 'GOVERNANCE_LEGAL',
      title: 'Resolución de Conflictos y Cumplimiento',
      subtitle: 'Conciliación, Seguridad Operacional y Rigor Normativo',
      badge: 'PILAR 03',
      color: '#10B981',
      metrics: '120h Conciliación CCB · 100% Estándar Avianca',
      description: 'Criterio sólido para liderar personas, cumplir procedimientos críticos y proteger la información, forjado en aviación comercial y mediación.',
      bullets: [
        'Diplomado en Conciliación en Equidad (120h) certificado por la Cámara de Comercio de Bogotá.',
        'Cumplimiento perfecto (100%) en seguridad operacional (SMS) en Avianca Express.',
        'Seguridad aeroportuaria (AVSEC 100%) y ética corporativa bajo estándares internacionales.',
        'Buenas prácticas de contratación B2B, confidencialidad y protección de datos personales (Ley 1581).'
      ]
    }
  ] as MasterPillar[],

  competencies: {
    operations: [
      'Coordinación de personal en terreno (60 personas)',
      'Conciliación en equidad y mediación de conflictos (120h CCB)',
      'Inspección, Vigilancia y Control (IVC)',
      'Gestión documental pública (MIPG)',
      'Seguridad operacional aeronáutica y terrestre (SMS / AVSEC 100%)'
    ],
    programming: [
      'Python (Pandas, NumPy, FastAPI, Requests, Asyncio)',
      'SQL (PostgreSQL / PostGIS, SQLite, consultas avanzadas)',
      'Pipelines ETL automatizados de alta fidelidad',
      'Web Scraping Industrial resiliente con bypass antibot',
      'Looker Studio & Excel Avanzado (Power Query, macros, DAX)'
    ],
    strategy: [
      'Metodologías Ágiles (Scrum / Kanban estricto WIP = 1)',
      'E-Commerce & pasarelas WhatsApp Business API',
      'Branding & Comunicación Visual Profesional',
      'Soluciones Llave en Mano y Compliance Legal B2B'
    ]
  }
};

export const MASTER_EXPERIENCE_DATA: MasterExperienceEntity[] = [
  {
    id: 'SANTA_FE',
    organization: 'Fondo de Desarrollo Local de Santa Fe (Alcaldía Local de Santa Fe)',
    location: 'Bogotá D.C., Colombia',
    badge: 'SECTOR PÚBLICO // TERRITORIAL',
    color: '#FFE066',
    roles: [
      {
        role: 'Coordinador Técnico Operativo & Analista de Datos Territorial',
        period: 'Diciembre 2024 – Actualidad',
        highlights: [
          'Coordiné en terreno a un equipo de 60 gestores territoriales en labores de Inspección, Vigilancia y Control (IVC), convivencia y recuperación de espacio público en las UPZ 91, 92 y 93.',
          'Al ver que los reportes se consolidaban a mano, programé pipelines en Python (Pandas, Regex) que limpiaron más de 131.000 interacciones operativas y auditaron 245.000 m² recuperados, reduciendo en más del 70% el tiempo de cierre.',
          'Armé controles de calidad bajo lineamientos MIPG (depurando de 8.000 a 5.000 registros confiables) y tableros en Looker Studio y Excel para las mesas de seguimiento.'
        ]
      },
      {
        role: 'Gestor de Seguridad y Convivencia Ciudadana',
        period: 'Diciembre 2024 – Septiembre 2025',
        highlights: [
          'Realicé recorridos diarios de verificación y diálogo directo con comunidad y comerciantes para prevenir conflictos y apoyar el orden en espacio público.',
          'Levanté y sistematicé información primaria en calle que sirvió de base para diagnósticos preventivos y mapas de puntos críticos.'
        ]
      }
    ],
    cpsContracts: [
      {
        code: 'CPS 281-2026',
        period: '12/03/2026 – 01/10/2026',
        role: 'Técnico Operativo de Campo & Analista de Datos',
        impact: 'Creé flujos ETL en Python para limpiar datasets territoriales (de 8.000 registros con ruido a 5.000 confiables) y tableros geoespaciales que recortaron en >70% el tiempo de consolidación.',
        tag: 'FASE V: ANALÍTICA AVANZADA'
      },
      {
        code: 'CPS 425-2025',
        period: '01/10/2025 – 31/12/2025',
        role: 'Técnico Operativo de Campo & Analista de Datos',
        impact: 'Acompañamiento técnico a cuadrillas en calle, organización de bases geoespaciales y automatización de indicadores de espacio público.',
        tag: 'FASE IV: AUTOMATIZACIÓN'
      },
      {
        code: 'CPS 183-2025',
        period: '21/06/2025 – 20/09/2025',
        role: 'Gestor de Seguridad y Convivencia Local',
        impact: 'Consolidación operativa de reportes de campo, enlace con equipos de inspección y estandarización de formatos diarios.',
        tag: 'FASE III: CONSOLIDACIÓN'
      },
      {
        code: 'CPS 196-2025',
        period: '21/03/2025 – 20/06/2025',
        role: 'Gestor de Seguridad y Convivencia Local',
        impact: 'Seguimiento continuo en territorio e identificación temprana de puntos críticos en el centro de Bogotá.',
        tag: 'FASE II: CONTROL DE CAMPO'
      },
      {
        code: 'CPS 663-2024',
        period: '21/12/2024 – 20/03/2025',
        role: 'Gestor de Seguridad y Convivencia Local',
        impact: 'Trabajo directo en calle, captura ordenada de novedades operativas y detección de cuellos de botella en reportes.',
        tag: 'FASE I: DIAGNÓSTICO BASE'
      }
    ]
  },
  {
    id: 'AVIANCA',
    organization: 'Avianca Express | Aeropuerto Internacional El Dorado',
    location: 'Bogotá D.C., Colombia',
    badge: 'INDUSTRIA AERONÁUTICA // ALTA PRECISIÓN',
    color: '#00F0FF',
    roles: [
      {
        role: 'Agente de Operaciones Terrestres',
        period: 'Octubre 2022 – Mayo 2023',
        highlights: [
          'Ejecuté protocolos de seguridad operacional en rampa y atención en tierra bajo estándares aeronáuticos internacionales, obteniendo calificación del 100.00% en Safety Management System (SMS).',
          'Cumplí de forma estricta auditorías de seguridad aeroportuaria AVSEC (100%), normas anticorrupción FCPA y coordinación de pasajeros y equipajes especiales.'
        ]
      }
    ]
  },
  {
    id: 'NOVUX',
    organization: 'NOVUX D&D / Consultor Independiente',
    location: 'Bogotá D.C., Colombia',
    badge: 'SOFTWARE FACTORY & DATA CONSULTING',
    color: '#10B981',
    roles: [
      {
        role: 'Desarrollador de Software, Automatización y Soluciones Digitales',
        period: '2020 – Actualidad',
        highlights: [
          'Diseñé y puse en producción herramientas propias en Python, FastAPI y React: ARES Scraper (extracción web con 98.4% de efectividad), NOVUX PCD (comparador y normalizador de precios) y NOVUX COT (control operativo en campo).',
          'Implementé catálogos web ligeros y flujos conectados a WhatsApp Business API para comercios y operaciones que necesitan respuesta rápida.'
        ]
      }
    ]
  }
];

export const MASTER_CERTIFICATIONS_INVENTORY: MasterCertificationItem[] = [
  // Resolución & Institucional (+132 horas)
  {
    code: 'CERT-LEGAL-01',
    name: 'Diplomado de Conciliación en Equidad',
    hours: 120,
    hoursDisplay: '120h',
    issuer: 'Cámara de Comercio de Bogotá (Centro de Arbitraje y Conciliación)',
    category: 'LEGAL',
    categoryLabel: 'Resolución & Legal',
    categoryColor: '#38BDF8',
    gradeOrDetail: '120 horas lectivas y prácticas'
  },
  {
    code: 'CERT-LEGAL-02',
    name: 'IX Congreso Nacional de Justicia en Equidad',
    hours: 8,
    hoursDisplay: '8h',
    issuer: 'Cámara de Comercio de Bogotá',
    category: 'LEGAL',
    categoryLabel: 'Resolución & Legal',
    categoryColor: '#38BDF8',
    gradeOrDetail: 'Participación Oficial'
  },
  {
    code: 'CERT-LEGAL-03',
    name: 'Encuentro Antiextorsión y Autoprotección Ciudadana',
    hours: 4,
    hoursDisplay: '4h',
    issuer: 'GAULA Policía Nacional',
    category: 'LEGAL',
    categoryLabel: 'Resolución & Legal',
    categoryColor: '#38BDF8',
    gradeOrDetail: 'Protocolos de Seguridad'
  },

  // Ciencia de Datos & IA (+220 horas)
  {
    code: 'CERT-DATA-01',
    name: 'Python for Data Science, AI & Development',
    hours: 40,
    hoursDisplay: '40h',
    issuer: 'IBM SkillsBuild / Coursera',
    category: 'DATA',
    categoryLabel: 'Ciencia de Datos & IA',
    categoryColor: '#00F0FF',
    validationUrl: 'https://www.credly.com/users/gustavo-de-la-rosa.abf5f564/badges'
  },
  {
    code: 'CERT-DATA-02',
    name: 'Machine Learning with Python',
    hours: 40,
    hoursDisplay: '40h',
    issuer: 'IBM SkillsBuild / Coursera',
    category: 'DATA',
    categoryLabel: 'Ciencia de Datos & IA',
    categoryColor: '#00F0FF',
    validationUrl: 'https://www.credly.com/badges/9e8343b5-7f4e-4359-a657-5a33f0db5cb9'
  },
  {
    code: 'CERT-DATA-03',
    name: 'Introduction to Data Analytics',
    hours: 30,
    hoursDisplay: '30h',
    issuer: 'IBM SkillsBuild / Coursera',
    category: 'DATA',
    categoryLabel: 'Ciencia de Datos & IA',
    categoryColor: '#00F0FF',
    validationUrl: 'https://www.credly.com/users/gustavo-de-la-rosa.abf5f564/badges'
  },
  {
    code: 'CERT-DATA-04',
    name: 'Data Visualization and Dashboards with Excel and Cognos',
    hours: 35,
    hoursDisplay: '35h',
    issuer: 'IBM SkillsBuild / Coursera',
    category: 'DATA',
    categoryLabel: 'Ciencia de Datos & IA',
    categoryColor: '#00F0FF',
    validationUrl: 'https://www.credly.com/users/gustavo-de-la-rosa.abf5f564/badges'
  },
  {
    code: 'CERT-DATA-05',
    name: 'Excel Basics for Data Analysis',
    hours: 30,
    hoursDisplay: '30h',
    issuer: 'IBM SkillsBuild / Coursera',
    category: 'DATA',
    categoryLabel: 'Ciencia de Datos & IA',
    categoryColor: '#00F0FF',
    validationUrl: 'https://www.credly.com/users/gustavo-de-la-rosa.abf5f564/badges'
  },
  {
    code: 'CERT-DATA-06',
    name: 'Google AI Essentials',
    hours: 15,
    hoursDisplay: '15h',
    issuer: 'Google / Coursera',
    category: 'DATA',
    categoryLabel: 'Ciencia de Datos & IA',
    categoryColor: '#00F0FF',
    validationUrl: 'https://coursera.org/verify/specialization'
  },
  {
    code: 'CERT-DATA-07',
    name: 'Machine Learning y Data Science con Python',
    hours: 31,
    hoursDisplay: '31h',
    issuer: 'Udemy',
    category: 'DATA',
    categoryLabel: 'Ciencia de Datos & IA',
    categoryColor: '#00F0FF'
  },

  // Desarrollo & Programación (+185 horas)
  {
    code: 'CERT-DEV-01',
    name: 'Lenguaje de Programación Python',
    hours: 50,
    hoursDisplay: '50h',
    issuer: 'MinTIC & Universidad Distrital FJC',
    category: 'DEV',
    categoryLabel: 'Desarrollo & Backend',
    categoryColor: '#FFE066',
    gradeOrDetail: 'Certificación MinTIC Colombia'
  },
  {
    code: 'CERT-DEV-02',
    name: 'Principiante en Programación G7 - ONE (9 cursos)',
    hours: 70,
    hoursDisplay: '70h',
    issuer: 'Oracle Next Education + Alura',
    category: 'DEV',
    categoryLabel: 'Desarrollo & Backend',
    categoryColor: '#FFE066',
    gradeOrDetail: 'Programa ONE Oracle'
  },
  {
    code: 'CERT-DEV-03',
    name: 'Lógica de Programación con JavaScript (3 cursos)',
    hours: 24,
    hoursDisplay: '24h',
    issuer: 'Oracle Next Education + Alura',
    category: 'DEV',
    categoryLabel: 'Desarrollo & Backend',
    categoryColor: '#FFE066'
  },
  {
    code: 'CERT-DEV-04',
    name: 'HTML y CSS: Ambientes de desarrollo, estructura y tags',
    hours: 6,
    hoursDisplay: '6h',
    issuer: 'Oracle Next Education + Alura',
    category: 'DEV',
    categoryLabel: 'Desarrollo & Backend',
    categoryColor: '#FFE066'
  },
  {
    code: 'CERT-DEV-05',
    name: 'Web Development with Python',
    hours: 35,
    hoursDisplay: '35h',
    issuer: 'IBM SkillsBuild',
    category: 'DEV',
    categoryLabel: 'Desarrollo & Backend',
    categoryColor: '#FFE066',
    validationUrl: 'https://www.credly.com/badges/77abc3dd-4012-4943-98a6-2f3ad5f3a8dc/public_url'
  },

  // Agilidad & Ciberseguridad (+50 horas)
  {
    code: 'CERT-AGILE-01',
    name: 'Agile Explorer',
    hours: 15,
    hoursDisplay: '15h',
    issuer: 'IBM SkillsBuild / Credly',
    category: 'AGILE',
    categoryLabel: 'Agilidad & Seguridad',
    categoryColor: '#a855f7',
    validationUrl: 'https://www.credly.com/badges/602c8139-5374-4119-b51f-6a494403f64e'
  },
  {
    code: 'CERT-AGILE-02',
    name: 'Explore Emerging Tech',
    hours: 15,
    hoursDisplay: '15h',
    issuer: 'IBM SkillsBuild / Credly',
    category: 'AGILE',
    categoryLabel: 'Agilidad & Seguridad',
    categoryColor: '#a855f7',
    validationUrl: 'https://www.credly.com/badges/a1399f66-ca37-4f67-8850-fa5f6d54cf8e'
  },
  {
    code: 'CERT-AGILE-03',
    name: 'Cybersecurity Fundamentals',
    hours: 20,
    hoursDisplay: '20h',
    issuer: 'IBM SkillsBuild',
    category: 'AGILE',
    categoryLabel: 'Agilidad & Seguridad',
    categoryColor: '#a855f7',
    validationUrl: 'https://www.credly.com/badges/cb02eb3b-c3e6-4d02-943b-4eed3abce34d'
  },

  // Operaciones & Seguridad Aeronáutica
  {
    code: 'CERT-OPER-01',
    name: 'Safety Management System (SMS) Terrestre',
    hours: 10,
    hoursDisplay: 'SMS',
    issuer: 'Avianca Express',
    category: 'OPER',
    categoryLabel: 'Operaciones & Aero',
    categoryColor: '#F59E0B',
    gradeOrDetail: 'Calificación: 100.00%'
  },
  {
    code: 'CERT-OPER-02',
    name: 'Seguridad de la Aviación (AVSEC)',
    hours: 10,
    hoursDisplay: 'AVSEC',
    issuer: 'Avianca Express',
    category: 'OPER',
    categoryLabel: 'Operaciones & Aero',
    categoryColor: '#F59E0B',
    gradeOrDetail: 'Calificación: 100.00%'
  },
  {
    code: 'CERT-OPER-03',
    name: 'Familiarización AVEX Operaciones Terrestres',
    hours: 8,
    hoursDisplay: 'AVEX',
    issuer: 'Avianca Express',
    category: 'OPER',
    categoryLabel: 'Operaciones & Aero',
    categoryColor: '#F59E0B',
    gradeOrDetail: 'Calificación: 100.00%'
  },
  {
    code: 'CERT-OPER-04',
    name: 'Aceptación y Almacenaje de Sillas de Ruedas',
    hours: 4,
    hoursDisplay: 'LOG',
    issuer: 'Avianca Express',
    category: 'OPER',
    categoryLabel: 'Operaciones & Aero',
    categoryColor: '#F59E0B',
    gradeOrDetail: 'Calificación: 85.00%'
  },
  {
    code: 'CERT-OPER-05',
    name: 'Ley de Prácticas Corruptas en el Extranjero (FCPA / Ética)',
    hours: 4,
    hoursDisplay: 'FCPA',
    issuer: 'Avianca Express',
    category: 'OPER',
    categoryLabel: 'Operaciones & Aero',
    categoryColor: '#F59E0B',
    gradeOrDetail: 'Aprobado Ética Corporativa'
  },

  // E-Commerce & Negocios (+90 horas)
  {
    code: 'CERT-MKT-01',
    name: 'Comercio Electrónico Profesional',
    hours: 40,
    hoursDisplay: '40h',
    issuer: 'Google Actívate & EOI España',
    category: 'MKT',
    categoryLabel: 'E-Commerce & Negocios',
    categoryColor: '#10B981',
    gradeOrDetail: 'Acreditación EOI'
  },
  {
    code: 'CERT-MKT-02',
    name: 'Diseña una Estrategia Digital para tu Empresa',
    hours: 20,
    hoursDisplay: '20h',
    issuer: 'Cámara de Comercio de Bogotá',
    category: 'MKT',
    categoryLabel: 'E-Commerce & Negocios',
    categoryColor: '#10B981'
  },
  {
    code: 'CERT-MKT-03',
    name: 'Marketing Digital para E-Commerce',
    hours: 20,
    hoursDisplay: '20h',
    issuer: 'Cámara de Comercio de Bogotá',
    category: 'MKT',
    categoryLabel: 'E-Commerce & Negocios',
    categoryColor: '#10B981'
  },
  {
    code: 'CERT-MKT-04',
    name: 'Taller: Branding y Gestión de Marca',
    hours: 8,
    hoursDisplay: '8h',
    issuer: 'Cámara de Comercio de Bogotá',
    category: 'MKT',
    categoryLabel: 'E-Commerce & Negocios',
    categoryColor: '#10B981'
  },

  // Imagen Visual & Educación Formal (+216 horas)
  {
    code: 'CERT-FOTO-01',
    name: 'Curso Profesional de Fotografía: Técnica e Iluminación',
    hours: 72,
    hoursDisplay: '72h',
    issuer: 'Zona Cinco Escuela de Cine y Fotografía',
    category: 'FOTO_ACAD',
    categoryLabel: 'Visual & Educación',
    categoryColor: '#EC4899'
  },
  {
    code: 'CERT-FOTO-02',
    name: 'Curso Profesional de Fotografía: Laboratorio B/N',
    hours: 72,
    hoursDisplay: '72h',
    issuer: 'Zona Cinco Escuela de Cine y Fotografía',
    category: 'FOTO_ACAD',
    categoryLabel: 'Visual & Educación',
    categoryColor: '#EC4899'
  },
  {
    code: 'CERT-FOTO-03',
    name: 'Curso Profesional de Fotografía: Photoshop & Edición',
    hours: 72,
    hoursDisplay: '72h',
    issuer: 'Zona Cinco Escuela de Cine y Fotografía',
    category: 'FOTO_ACAD',
    categoryLabel: 'Visual & Educación',
    categoryColor: '#EC4899'
  },
  {
    code: 'CERT-ACAD-01',
    name: 'Bachiller Académico',
    hours: 0,
    hoursDisplay: 'Bachiller',
    issuer: 'Colegio Pío X',
    category: 'FOTO_ACAD',
    categoryLabel: 'Visual & Educación',
    categoryColor: '#EC4899',
    gradeOrDetail: 'Educación Secundaria Formal'
  }
];

export const SPECIALIZED_CV_PROFILES: SpecializedCvProfile[] = [
  {
    id: 'PERFIL_1',
    number: 1,
    shortTag: 'Lead Data & Automation',
    titleRole: 'Lead Data & Automation Solutions Architect | Python · SQL · FastAPI · ETL · AI Systems',
    targetRole: 'Arquitectura de Datos, Backend & Automatización',
    primaryColor: '#00F0FF',
    summary: 'Soy desarrollador Python y coordinador operativo en Bogotá. En casi dos años liderando equipos en campo y construyendo herramientas de datos (60 gestores en el centro de Bogotá), aprendí a resolver cuellos de botella reales con código: pipelines ETL en Python, APIs rápidas en FastAPI (<162 ms P95) y flujos que procesaron +131.000 registros reduciendo en más del 70% el trabajo manual. Todo mi trabajo es verificable en novuxops.com y respaldado por +920 horas de formación con IBM, Google y la Cámara de Comercio de Bogotá.',
    docxFile: '/cv-perfiles/CV_Gustavo_DeLaRosa_Perfil1_Lead_Data_Automation_Architect.docx',
    docxDownloadName: 'CV_Gustavo_DeLaRosa_Perfil1_Lead_Data_Automation_Architect.docx',
    mdFile: '/cv-perfiles/CV_Gustavo_DeLaRosa_Perfil1_Lead_Data_Automation_Architect.md',
    mdDownloadName: 'CV_Gustavo_DeLaRosa_Perfil1_Lead_Data_Automation_Architect.md',
    experience: [
      {
        company: 'Fondo de Desarrollo Local de Santa Fe',
        role: 'Coordinador Técnico Operativo & Analista de Datos Territorial',
        dates: 'Dic. 2024 – Actualidad',
        bullets: [
          { prefix: '', text: 'Coordiné en terreno a 60 gestores territoriales en labores de inspección, vigilancia y control (IVC) en un corredor urbano con más de 1.2M de población flotante.' },
          { prefix: '', text: 'Diseñé flujos en Python (Pandas, Regex) para capturar, limpiar y validar más de 131.000 registros de campo y auditar la recuperación de 245.000 m² de espacio público.' },
          { prefix: '', text: 'Armé matrices de control de calidad bajo marco MIPG (depurando de 8.000 a 5.000 registros confiables) y tableros en Looker Studio para decisiones semanales.' }
        ]
      },
      {
        company: 'Avianca Express',
        role: 'Agente de Operaciones Terrestres',
        dates: 'Octubre 2022 – Mayo 2023',
        bullets: [
          { prefix: '', text: 'Trabajé en rampa bajo normas estrictas de seguridad aérea SMS y AVSEC, logrando 100% de cumplimiento en auditorías operacionales.' }
        ]
      }
    ],
    projects: [
      { name: 'NOVUX COT', stack: 'Python, FastAPI, GeoPandas, WebGL', desc: 'Herramienta operativa C2 para asignar rutas y balancear turnos de 60 gestores en calle.' },
      { name: 'NOVUX CPC / Idealista', stack: 'FastAPI, React, SQL', desc: 'Servicios backend con latencia P95 de 162 ms que automatizaron el 62% del seguimiento normativo.' },
      { name: 'ARES Scraper L7 & PCD', stack: 'Python, Playwright, Asyncio', desc: 'Motores de extracción web con 98.4% de efectividad que filtraron 39.2% de ruido en catálogos comerciales.' }
    ],
    skills: [
      { category: 'Backend & Datos', items: 'Python (Pandas, FastAPI, Asyncio, Pydantic, SQLAlchemy), SQL (PostgreSQL, BigQuery, SQLite), ETL/ELT Pipelines, Regex' },
      { category: 'Visualización & Cloud', items: 'Looker Studio, Excel Avanzado (Power Query), Git/GitHub, Docker, WebGL 2.0, APIs REST' },
      { category: 'Gestión & Liderazgo', items: 'Metodologías Ágiles (Scrum/Kanban WIP=1), Conciliación en Equidad (CCB), Liderazgo de Equipos, Seguridad Operacional' }
    ]
  },
  {
    id: 'PERFIL_2',
    number: 2,
    shortTag: 'Data Engineer & ETL',
    titleRole: 'Data Engineer & ETL Pipeline Specialist | Python (Pandas/NumPy) · SQL · BigQuery · Data Quality',
    targetRole: 'Ingeniería de Datos, ETL/ELT & Data Quality',
    primaryColor: '#38BDF8',
    summary: 'Ingeniero de Datos enfocado en convertir información dispersa y sucia en bases limpias y listas para usar. Durante 1 año y 11 meses en el sector público diseñé pipelines ETL/ELT en Python (Pandas, NumPy, Pydantic) y modelos SQL (CTEs, Window Functions) que redujeron en más del 70% los tiempos de consolidación sobre +131.000 registros reales. Certificado por IBM en Python for Data Science & AI, Machine Learning with Python y Data Analytics.',
    docxFile: '/cv-perfiles/CV_Gustavo_DeLaRosa_Perfil2_Data_Engineer_ETL.docx',
    docxDownloadName: 'CV_Gustavo_DeLaRosa_Perfil2_Data_Engineer_ETL.docx',
    mdFile: '/cv-perfiles/CV_Gustavo_DeLaRosa_Perfil2_Data_Engineer_ETL.md',
    mdDownloadName: 'CV_Gustavo_DeLaRosa_Perfil2_Data_Engineer_ETL.md',
    experience: [
      {
        company: 'Fondo de Desarrollo Local de Santa Fe',
        role: 'Ingeniero de Datos & Coordinador Técnico Operativo',
        dates: 'Dic. 2024 – Actualidad',
        bullets: [
          { prefix: '', text: 'Construí flujos en Python que transformaron más de 131.000 mensajes y reportes informales en bases tabulares limpias y trazables.' },
          { prefix: '', text: 'Programé reglas de validación y deduplicación que depuraron lotes de 8.000 registros a 5.000 entradas verificadas para control territorial.' },
          { prefix: '', text: 'Automatizé la validación espacial de más de 245.000 m² intervenidos, reemplazando cruces manuales por reportes consistentes.' }
        ]
      }
    ],
    projects: [
      { name: 'Pipeline de Saneamiento NOVUX PCD', stack: 'Python, NumPy, Requests', desc: 'Normalización de precios y unidades (g/ml/ud) filtrando automáticamente el 39.2% de ruido en catálogos (8.420 a 5.118 registros limpios).' },
      { name: 'ARES Scraper Data Engine', stack: 'Python, AsyncIO, SQLite', desc: 'Extracción y carga por lotes con 98.4% de efectividad sin bloqueos.' },
      { name: 'Endpoints Analíticos NOVUX CPC', stack: 'FastAPI, PostgreSQL', desc: 'Servicios de consulta en tiempo real con latencia P95 de 162 ms.' }
    ],
    skills: [
      { category: 'Pipelines & ETL', items: 'Python 3.11 (Pandas, NumPy, Asyncio, Pydantic, SQLAlchemy 2.0), Ingesta Masiva, Data Cleaning, Regex/NLP' },
      { category: 'Bases de Datos & SQL', items: 'SQL Avanzado (Window Functions, CTEs, Particionamiento), PostgreSQL, BigQuery, SQLite' },
      { category: 'Herramientas & Entorno', items: 'Git/GitHub, Linux/Bash, Looker Studio, APIs REST, Metodología Ágil' }
    ]
  },
  {
    id: 'PERFIL_3',
    number: 3,
    shortTag: 'Senior Data Analyst & BI',
    titleRole: 'Senior Data Analyst & BI Lead | SQL · Python · Looker Studio · Excel Analítico · KPIs & Dashboarding',
    targetRole: 'Business Intelligence, Analítica & Dashboards',
    primaryColor: '#FFE066',
    summary: 'Analista de Datos y especialista en BI con casi 2 años traduciendo datos operativos complejos en tableros claros y métricas accionables. Trabajo el ciclo completo de análisis con SQL, Python (Pandas, Matplotlib), Excel avanzado y Looker Studio para ayudar a equipos directivos a ver qué está pasando en terreno (>1.2M de población flotante) sin esperar días por un informe. Certificado por IBM en Data Visualization, Excel y Machine Learning.',
    docxFile: '/cv-perfiles/CV_Gustavo_DeLaRosa_Perfil3_Senior_Data_Analyst_BI.docx',
    docxDownloadName: 'CV_Gustavo_DeLaRosa_Perfil3_Senior_Data_Analyst_BI.docx',
    mdFile: '/cv-perfiles/CV_Gustavo_DeLaRosa_Perfil3_Senior_Data_Analyst_BI.md',
    mdDownloadName: 'CV_Gustavo_DeLaRosa_Perfil3_Senior_Data_Analyst_BI.md',
    experience: [
      {
        company: 'Fondo de Desarrollo Local de Santa Fe',
        role: 'Analista de Datos Territorial & Coordinador Operativo',
        dates: 'Dic. 2024 – Actualidad',
        bullets: [
          { prefix: '', text: 'Diseñé tableros ejecutivos y mapas en Looker Studio que recortaron en más del 70% el tiempo necesario para entregar el balance semanal.' },
          { prefix: '', text: 'Definí indicadores claros para medir cobertura diaria y resultados de 60 gestores sobre 245.000 m² auditados.' },
          { prefix: '', text: 'Crucé bases dispersas con SQL y Python para encontrar inconsistencias tempranas y cuellos de botella en terreno.' }
        ]
      }
    ],
    projects: [
      { name: 'Command Center Analítico NOVUX CPC', stack: 'Python, Looker Studio, SQL', desc: 'Modelo de puntaje (0-100) para seguir el desempeño de 229 actores públicos con +62% de automatización.' },
      { name: 'Monitor de Precios Multitienda NOVUX PCD', stack: 'Python, Matplotlib, Excel', desc: 'Comparador visual de precios entre grandes superficies eliminando el 39.2% de datos ruidosos.' },
      { name: 'Matriz de Turnos y Cobertura NOVUX COT', stack: 'Pandas, GeoPandas, Looker Studio', desc: 'Modelo de distribución de personal con margen de respaldo del 10%-15%.' }
    ],
    skills: [
      { category: 'Analítica & BI', items: 'Looker Studio, Excel Analítico (Power Query, Modelos de Datos), IBM Cognos, Dashboards Ejecutivos, KPIs' },
      { category: 'Análisis Técnico', items: 'SQL (Consultas complejas, agrupaciones, Window Functions), Python (Pandas, Matplotlib, Scikit-learn)' },
      { category: 'Habilidades de Negocio', items: 'Google Data Analytics Framework, Metodología Agile, Presentación de Insights a Stakeholders' }
    ]
  },
  {
    id: 'PERFIL_4',
    number: 4,
    shortTag: 'Python Automation & Scraping',
    titleRole: 'Python Automation & Web Scraping Engineer | Playwright · Asyncio · FastAPI · Requests · Resilient Bots',
    targetRole: 'RPA, Scraping Industrial L7 & Microservicios',
    primaryColor: '#A855F7',
    summary: 'Desarrollador Python enfocado en automatización práctica, scraping web resistente a bloqueos y backends rápidos en FastAPI. Llevo más de 1.250 horas programando soluciones reales (12 repositorios y más de 200 scripts), incluyendo ARES Scraper (98.4% de efectividad) y servicios con latencia P95 de 162 ms, además de casi 2 años automatizando la captura y depuración de datos en la Alcaldía Local de Santa Fe.',
    docxFile: '/cv-perfiles/CV_Gustavo_DeLaRosa_Perfil4_Python_Automation_Scraping.docx',
    docxDownloadName: 'CV_Gustavo_DeLaRosa_Perfil4_Python_Automation_Scraping.docx',
    mdFile: '/cv-perfiles/CV_Gustavo_DeLaRosa_Perfil4_Python_Automation_Scraping.md',
    mdDownloadName: 'CV_Gustavo_DeLaRosa_Perfil4_Python_Automation_Scraping.md',
    experience: [
      {
        company: 'NOVUX D&D',
        role: 'Ingeniero de Automatización & Desarrollo Python',
        dates: '2020 – Actualidad',
        bullets: [
          { prefix: '', text: 'Construí ARES Scraper (Playwright, BS4, Asyncio) con rotación de sesiones y manejo de errores de red, logrando 98.4% de extracción exitosa.' },
          { prefix: '', text: 'Programé extractores de catálogos e-commerce en NOVUX PCD adaptables a cambios de estructura HTML sin romper la corrida.' },
          { prefix: '', text: 'Implementé APIs asíncronas en FastAPI y Uvicorn manteniendo tiempos de respuesta de 162 ms en percentil 95.' }
        ]
      },
      {
        company: 'Fondo de Desarrollo Local de Santa Fe',
        role: 'Especialista en Automatización de Reportes',
        dates: 'Dic. 2024 – Actualidad',
        bullets: [
          { prefix: '', text: 'Automatizé la captura, validación y clasificación de más de 131.000 registros y evidencias, eliminando >70% de digitación manual.' }
        ]
      }
    ],
    projects: [
      { name: 'ARES Scraper L7', stack: 'Python 3.11, Playwright, BS4', desc: 'Recolección web automatizada y estructuración limpia de prospectos y catálogos.' },
      { name: 'NOVUX PCD', stack: 'Python, Selenium, Requests', desc: 'Monitoreo multitienda en vivo y normalización automática de precios por unidad.' }
    ],
    skills: [
      { category: 'Lenguajes & Automatización', items: 'Python 3.11 (POO, AsyncIO, Playwright, Selenium, BeautifulSoup4, Requests), RPA, CLI Tooling' },
      { category: 'Backend & Persistencia', items: 'FastAPI, Uvicorn, Pydantic, SQLAlchemy, SQLite, PostgreSQL, Linux/Bash, Git' },
      { category: 'Prácticas de Código', items: 'Manejo Robusto de Excepciones de Red, Rotación de Headers, Control de Concurrencia' }
    ]
  },
  {
    id: 'PERFIL_5',
    number: 5,
    shortTag: 'Operaciones & Eficiencia Pública',
    titleRole: 'Coordinador de Operaciones & Eficiencia Pública | Gestión Territorial · Conciliación (120h CCB) · MIPG',
    targetRole: 'Liderazgo Territorial, Conciliación & MIPG',
    primaryColor: '#10B981',
    summary: 'Coordinador operativo acostumbrado a trabajar en calle con la gente y a poner orden con herramientas digitales. Llevo 1 año y 11 meses coordinando equipos territoriales en la Alcaldía Local de Santa Fe (hasta 60 gestores en el centro de Bogotá) y soy diplomado en Conciliación en Equidad (120h) por la Cámara de Comercio de Bogotá. Uno el trato humano, el manejo de conflictos y la normativa pública (MIPG) con automatización en datos para ahorrar más del 70% del tiempo en reportes.',
    docxFile: '/cv-perfiles/CV_Gustavo_DeLaRosa_Perfil5_Operaciones_Eficiencia_Publica.docx',
    docxDownloadName: 'CV_Gustavo_DeLaRosa_Perfil5_Operaciones_Eficiencia_Publica.docx',
    mdFile: '/cv-perfiles/CV_Gustavo_DeLaRosa_Perfil5_Operaciones_Eficiencia_Publica.md',
    mdDownloadName: 'CV_Gustavo_DeLaRosa_Perfil5_Operaciones_Eficiencia_Publica.md',
    experience: [
      {
        company: 'Fondo de Desarrollo Local de Santa Fe',
        role: 'Coordinador Técnico Operativo (UPZ 91, 92 y 93)',
        dates: 'Sept. 2025 – Actualidad',
        bullets: [
          { prefix: '', text: 'Coordiné diariamente a 60 gestores en espacio público para jornadas de inspección, vigilancia y control (IVC) y convivencia.' },
          { prefix: '', text: 'Apliqué técnicas de conciliación en equidad y diálogo directo con vendedores informales y juntas comunales para evitar choques y lograr acuerdos sostenibles.' },
          { prefix: '', text: 'Modernicé la entrega de informes y actas bajo marco MIPG, reduciendo los tiempos de consolidación en más del 70%.' }
        ]
      },
      {
        company: 'Fondo de Desarrollo Local de Santa Fe',
        role: 'Gestor de Seguridad y Convivencia Ciudadana',
        dates: 'Dic. 2024 – Sept. 2025',
        bullets: [
          { prefix: '', text: 'Verifiqué en calle ocupaciones de espacio público y levanté datos primarios confiables en puntos críticos del centro de Bogotá.' }
        ]
      },
      {
        company: 'Avianca Express',
        role: 'Agente de Operaciones Terrestres',
        dates: 'Octubre 2022 – Mayo 2023',
        bullets: [
          { prefix: '', text: 'Coordiné operaciones en tierra bajo estándares aeroportuarios exigentes con nota perfecta de 100% en seguridad SMS y AVSEC.' }
        ]
      }
    ],
    projects: [
      { name: 'Gestor Operativo NOVUX COT', stack: 'Software de Coordinación', desc: 'Sistema interno para equilibrar turnos y validar recorridos con evidencia fotográfica de 60 gestores.' },
      { name: 'Sistematización de Derechos de Petición', stack: 'LegalTech Asistido', desc: 'Flujos ordenados para preparar diagnósticos técnicos y respuestas oportunas bajo la Ley 1755 de 2015.' }
    ],
    skills: [
      { category: 'Liderazgo & Gestión', items: 'Coordinación de Personal en Terreno (60 personas), Conciliación en Equidad (CCB), Mediación de Conflictos' },
      { category: 'Marco Normativo Público', items: 'Modelo Integrado de Planeación y Gestión (MIPG), Ley 1801 (Código Convivencia), Ley 1755 (Petición), SECOP II' },
      { category: 'Herramientas & Métodos', items: 'Python Básico para Datos, Excel Avanzado, Looker Studio, Metodologías Ágiles (Agile Explorer IBM)' }
    ]
  }
];

export const MASTER_PROFILE_DATA_EN = {
  name: 'GUSTAVO ALBERTO DE LA ROSA FLÓREZ',
  headline: 'Operations Coordinator · Automation & Data Specialist · Python Developer',
  location: 'Bogota D.C., Colombia',
  portfolioUrl: 'https://www.novuxops.com/',
  portfolioDisplay: 'novuxops.com',
  email: 'Gustavodlr53@gmail.com',
  phone: '+57 319 6300410',
  phoneClean: '573196300410',
  github: 'github.com/tavodf',
  githubUrl: 'https://github.com/tavodf',
  linkedin: 'linkedin.com/in/tavodelarosaf',
  linkedinUrl: 'https://www.linkedin.com/in/tavodelarosaf',

  profileSummary: `I am a Python developer, data analyst, and operations coordinator based in Bogota. My background comes from hands-on field work —from airport ramp safety at Avianca Express to leading a team of 60 field agents in central Bogota— where I learned how to turn heavy manual reporting into practical software. I build Python ETL pipelines, FastAPI backends, and Looker Studio dashboards that cut reporting consolidation time by over 70% across +131,000 real records. Everything I build is verifiable live at novuxops.com and backed by 920+ hours of certified training from IBM, Google, Oracle/Alura, MinTIC, and the Bogota Chamber of Commerce.`,

  kpiStats: [
    { label: 'TRACK RECORD', value: '1 YEAR 11 MONTHS', detail: 'Continuous Operations (2 Yrs)', color: '#00F0FF' },
    { label: 'CERTIFIED TRAINING', value: '+920 HOURS', detail: 'IBM, Google, CCB, MinTIC', color: '#a855f7' },
    { label: 'FIELD LEADERSHIP', value: '60 AGENTS', detail: 'UPZ 91, 92, 93 (>1.2M pop.)', color: '#FFE066' },
    { label: 'PROCESSED DATA', value: '+131K REC.', detail: 'Python & PostGIS Pipelines', color: '#38BDF8' },
    { label: 'AUDITED SPACE', value: '245,000 m²', detail: 'Territorial recovery', color: '#10B981' },
    { label: 'OPERATIONAL EFFICIENCY', value: '>70%', detail: 'Reporting time reduction', color: '#34D399' },
    { label: 'SMS / AVSEC SAFETY', value: '100.00%', detail: 'Avianca Aviation Standard', color: '#F59E0B' },
  ],

  pillars: [
    {
      id: 'OPERATIONS',
      title: 'Field Leadership & Operations',
      subtitle: 'Daily Operations, Territorial Inspection (IVC) & Community Work',
      badge: 'PILLAR 01',
      color: '#00F0FF',
      metrics: '60 Field Agents Coordinated · UPZ 91, 92, 93',
      description: 'Hands-on experience coordinating field teams in demanding areas of central Bogota with over 1.2M daily commuters.',
      bullets: [
        'Inspection, Surveillance, and Control (IVC) of public space and urban order.',
        'Preventive street-level dialogue, community mediation, and peaceful coexistence.',
        'Day-to-day coordination with district agencies and local authorities.',
        'Official minutes, technical reports, and public records management under MIPG.'
      ]
    },
    {
      id: 'DATA_SOFTWARE',
      title: 'Python Development, Data & Automation',
      subtitle: 'Python Backend, Web Scraping & ETL Pipelines',
      badge: 'PILLAR 02',
      color: '#FFE066',
      metrics: '+131,000 Records · >70% Time Savings',
      description: 'I build clear, dependable tools so operations teams stop spending hours merging messy spreadsheets by hand and can act on real data.',
      bullets: [
        'Backend engineering and automation in Python (FastAPI, Pandas, Regex, Asyncio).',
        'Resilient web scraping (ARES Scraper at 98.4% success rate using native libxml2).',
        'Analytical and spatial databases with PostgreSQL, PostGIS, SQLite, and Looker Studio.',
        'Live production tools: ARES Scraper, NOVUX PCD, and NOVUX COT.'
      ]
    },
    {
      id: 'GOVERNANCE_LEGAL',
      title: 'Conflict Resolution & Compliance',
      subtitle: 'Equity Conciliation, Aviation SMS & Data Governance',
      badge: 'PILLAR 03',
      color: '#10B981',
      metrics: '120h Mediation CCB · 100% SMS Grade',
      description: 'Calm under pressure, strict with safety and data privacy — shaped in commercial aviation and Bogota Chamber of Commerce mediation training.',
      bullets: [
        'Certified in Equity Conciliation (120h) by the Bogota Chamber of Commerce.',
        'Safety Management System (SMS) with a perfect 100.00% rating at Avianca Express.',
        'Aviation Security (AVSEC 100%) and FCPA anti-corruption compliance.',
        'Practical B2B contract discipline, IP ownership, and Data Protection Law 1581.'
      ]
    }
  ] as MasterPillar[],

  competencies: {
    operations: [
      'Field personnel coordination (60 team members)',
      'Equity conciliation and conflict mediation (120h CCB)',
      'Inspection, Surveillance and Control (IVC)',
      'Public document management (MIPG framework)',
      'Aviation & ground operational safety (SMS / AVSEC 100%)'
    ],
    programming: [
      'Python (Pandas, NumPy, FastAPI, Requests, Asyncio)',
      'SQL (PostgreSQL / PostGIS, SQLite, advanced querying)',
      'High-fidelity automated ETL pipelines',
      'Resilient industrial Web Scraping with antibot bypass',
      'Looker Studio & Advanced Excel (Power Query, macros, DAX)'
    ],
    strategy: [
      'Agile Methodologies (Scrum / strict Kanban WIP = 1)',
      'E-Commerce & WhatsApp Business API gateways',
      'Professional Visual Identity & Branding',
      'Turnkey Solutions and B2B Legal Compliance'
    ]
  }
};

export const MASTER_EXPERIENCE_DATA_EN: MasterExperienceEntity[] = [
  {
    id: 'SANTA_FE',
    organization: 'Santa Fe Local Development Fund (Santa Fe Mayor\'s Office)',
    location: 'Bogota D.C., Colombia',
    badge: 'PUBLIC SECTOR // TERRITORIAL',
    color: '#FFE066',
    roles: [
      {
        role: 'Technical Operations Coordinator & Territorial Data Analyst',
        period: 'December 2024 – Present',
        highlights: [
          'Led a 60-person field team in Inspection, Surveillance, and Control (IVC), civic coexistence, and public space recovery across UPZ 91, 92, and 93.',
          'Built Python pipelines (Pandas, Regex) to clean over 131,000 unstructured field reports and audit 245,000 m² of recovered public space, cutting reporting turnaround time by over 70%.',
          'Set up data quality controls under MIPG guidelines (sanitizing 8,000 raw records down to 5,000 verified entries) and built Looker Studio & Excel dashboards for weekly reviews.'
        ]
      },
      {
        role: 'Security and Citizen Coexistence Agent',
        period: 'December 2024 – September 2025',
        highlights: [
          'Conducted daily field verification rounds and direct mediation with vendors and residents to prevent conflicts and keep public spaces orderly.',
          'Collected and organized street-level primary data that fed preventive diagnostics and hotspot mapping.'
        ]
      }
    ],
    cpsContracts: [
      {
        code: 'CPS 281-2026',
        period: '12/03/2026 – 01/10/2026',
        role: 'Field Operations Specialist & Data Analyst',
        impact: 'Built Python ETL scripts to clean territorial datasets (from 8,000 noisy entries to 5,000 verified records) and geospatial dashboards, cutting consolidation time by >70%.',
        tag: 'PHASE V: ADVANCED ANALYTICS'
      },
      {
        code: 'CPS 425-2025',
        period: '01/10/2025 – 31/12/2025',
        role: 'Field Operations Specialist & Data Analyst',
        impact: 'Technical support for field crews, geospatial database organization, and automated public-space occupancy metrics.',
        tag: 'PHASE IV: AUTOMATION'
      },
      {
        code: 'CPS 183-2025',
        period: '21/06/2025 – 20/09/2025',
        role: 'Local Security & Coexistence Agent',
        impact: 'Daily field reporting consolidation, coordination with inspection teams, and standardized data templates.',
        tag: 'PHASE III: CONSOLIDATION'
      },
      {
        code: 'CPS 196-2025',
        period: '21/03/2025 – 20/06/2025',
        role: 'Local Security & Coexistence Agent',
        impact: 'Ongoing territorial monitoring and early identification of critical public-space hotspots in central Bogota.',
        tag: 'PHASE II: FIELD CONTROL'
      },
      {
        code: 'CPS 663-2024',
        period: '21/12/2024 – 20/03/2025',
        role: 'Local Security & Coexistence Agent',
        impact: 'Direct field observation, structured incident logging in high-traffic zones, and reporting bottleneck diagnosis.',
        tag: 'PHASE I: BASELINE DIAGNOSTIC'
      }
    ]
  },
  {
    id: 'AVIANCA',
    organization: 'Avianca Express | El Dorado International Airport',
    location: 'Bogota D.C., Colombia',
    badge: 'AVIATION INDUSTRY // HIGH PRECISION',
    color: '#00F0FF',
    roles: [
      {
        role: 'Ground Operations Agent',
        period: 'Oct 2022 – May 2023',
        highlights: [
          'Carried out ramp safety protocols and ground operations under international aviation standards, earning a 100.00% rating in Safety Management Systems (SMS).',
          'Passed strict AVSEC airport security audits (100%), FCPA anti-corruption standards, and special passenger/baggage handling logistics.'
        ]
      }
    ]
  },
  {
    id: 'NOVUX',
    organization: 'NOVUX D&D / Independent Consultant',
    location: 'Bogota D.C., Colombia',
    badge: 'SOFTWARE FACTORY & DATA CONSULTING',
    color: '#10B981',
    roles: [
      {
        role: 'Software Developer, Automation & Digital Solutions',
        period: '2020 – Present',
        highlights: [
          'Designed and shipped live Python, FastAPI, and React tools: ARES Scraper (web extraction at 98.4% success rate), NOVUX PCD (price comparison and unit normalizer), and NOVUX COT (field team C2 tracker).',
          'Built lightweight web catalogs and WhatsApp Business API workflows for local businesses needing fast customer response.'
        ]
      }
    ]
  }
];

export const SPECIALIZED_CV_PROFILES_EN: SpecializedCvProfile[] = SPECIALIZED_CV_PROFILES.map((p) => {
  if (p.id === 'PERFIL_1') {
    return {
      ...p,
      shortTag: 'Lead Data & Automation',
      titleRole: 'Lead Data & Automation Solutions Architect | Python · SQL · FastAPI · ETL · AI Systems',
      targetRole: 'Data Architecture, Backend & Automation',
      summary: 'I am a Python developer and operations coordinator in Bogota. Over nearly two years leading field teams (60 agents) and building internal data tools, I learned how to fix operational bottlenecks with practical code: Python ETL pipelines, fast FastAPI services (<162 ms P95), and workflows that structured +131,000 records while cutting manual work by over 70%. Live portfolio at novuxops.com and 920+ certified hours from IBM, Google, and the Bogota Chamber of Commerce.',
      experience: [
        {
          company: 'Santa Fe Local Development Fund',
          role: 'Technical Operations Coordinator & Territorial Data Analyst',
          dates: 'Dec. 2024 – Present',
          bullets: [
            { prefix: '', text: 'Led 60 field agents in inspection, surveillance, and control (IVC) across an urban corridor with over 1.2M daily commuters.' },
            { prefix: '', text: 'Built Python workflows (Pandas, Regex) to ingest, clean, and validate over 131,000 records and audit 245,000 m² of recovered public space.' },
            { prefix: '', text: 'Created MIPG data quality controls (filtering 8,000 raw records to 5,000 verified entries) and Looker Studio dashboards for weekly leadership decisions.' }
          ]
        },
        {
          company: 'Avianca Express',
          role: 'Ground Operations Agent',
          dates: 'Oct 2022 – May 2023',
          bullets: [
            { prefix: '', text: 'Worked ramp operations under strict aviation safety (SMS) and AVSEC standards, achieving 100% compliance on audits.' }
          ]
        }
      ],
      projects: [
        { name: 'NOVUX COT', stack: 'Python, FastAPI, GeoPandas, WebGL', desc: 'C2 tool for route assignment and balanced shift scheduling across 60 territorial agents.' },
        { name: 'NOVUX CPC / Idealista', stack: 'FastAPI, React, SQL', desc: 'Low-latency backend services (162 ms P95) that automated 62% of regulatory review work.' },
        { name: 'ARES Scraper L7 & PCD', stack: 'Python, Playwright, Asyncio', desc: 'Web extraction engines at 98.4% success rate filtering 39.2% noise in retail pricing datasets.' }
      ],
      skills: [
        { category: 'Backend & Data', items: 'Python (Pandas, FastAPI, Asyncio, Pydantic, SQLAlchemy), SQL (PostgreSQL, BigQuery, SQLite), ETL/ELT Pipelines, Regex' },
        { category: 'Visualization & Cloud', items: 'Looker Studio, Advanced Excel (Power Query), Git/GitHub, Docker, WebGL 2.0, REST APIs' },
        { category: 'Management & Leadership', items: 'Agile Methodologies (Scrum/Kanban WIP=1), Equity Conciliation (CCB), Team Leadership, Operational Safety' }
      ]
    };
  }
  if (p.id === 'PERFIL_2') {
    return {
      ...p,
      shortTag: 'Data Engineer & ETL',
      titleRole: 'Data Engineer & ETL Pipeline Specialist | Python (Pandas/NumPy) · SQL · BigQuery · Data Quality',
      targetRole: 'Data Engineering, ETL/ELT & Data Quality',
      summary: 'Data Engineer focused on turning messy, scattered operational records into clean, reliable databases. Over 1 year and 11 months in the public sector I built Python ETL/ELT pipelines (Pandas, NumPy, Pydantic) and SQL models (CTEs, Window Functions) that reduced reporting turnaround times by over 70% across +131,000 real records. Certified by IBM in Python for Data Science & AI, Machine Learning, and Data Analytics.',
      experience: [
        {
          company: 'Santa Fe Local Development Fund',
          role: 'Data Engineer & Technical Operations Coordinator',
          dates: 'Dec. 2024 – Present',
          bullets: [
            { prefix: '', text: 'Built Python workflows that cleaned over 131,000 informal messages and field logs into traceable, structured tables.' },
            { prefix: '', text: 'Wrote deduplication and integrity scripts that filtered batches from 8,000 raw records down to 5,000 verified entries.' },
            { prefix: '', text: 'Automated spatial validation across 245,000 m² of public-space interventions, replacing slow manual checks.' }
          ]
        }
      ],
      projects: [
        { name: 'NOVUX PCD Sanitization Pipeline', stack: 'Python, NumPy, Requests', desc: 'Unit-price normalization (g/ml/unit) filtering 39.2% noise across commercial batches (8,420 to 5,118 clean records).' },
        { name: 'ARES Scraper Data Engine', stack: 'Python, AsyncIO, SQLite', desc: 'Batch web extraction and persistence at a 98.4% block-free success rate.' },
        { name: 'NOVUX CPC Analytical Endpoints', stack: 'FastAPI, PostgreSQL', desc: 'Optimized query services sustaining 162 ms P95 latency.' }
      ],
      skills: [
        { category: 'Pipelines & ETL', items: 'Python 3.11 (Pandas, NumPy, Asyncio, Pydantic, SQLAlchemy 2.0), Massive Ingestion, Data Cleaning, Regex/NLP' },
        { category: 'Databases & SQL', items: 'Advanced SQL (Window Functions, CTEs, Partitioning), PostgreSQL, BigQuery, SQLite' },
        { category: 'Tools & Environment', items: 'Git/GitHub, Linux/Bash, Looker Studio, REST APIs, Agile Methodology' }
      ]
    };
  }
  if (p.id === 'PERFIL_3') {
    return {
      ...p,
      shortTag: 'Senior Data Analyst & BI',
      titleRole: 'Senior Data Analyst & BI Lead | SQL · Python · Looker Studio · Analytical Excel · KPIs & Dashboarding',
      targetRole: 'Business Intelligence, Analytics & Dashboards',
      summary: 'Data Analyst & BI specialist with nearly 2 years translating busy field operations into clear dashboards and actionable KPIs. I work across the full analytics cycle using SQL, Python (Pandas, Matplotlib), advanced Excel, and Looker Studio so leadership can see real field status (>1.2M daily commuters) without waiting days for manual reports. Certified by IBM in Data Visualization, Excel, and Machine Learning.',
      experience: [
        {
          company: 'Santa Fe Local Development Fund',
          role: 'Territorial Data Analyst & Operations Coordinator',
          dates: 'Dec. 2024 – Present',
          bullets: [
            { prefix: '', text: 'Designed Looker Studio dashboards and interactive maps that cut weekly executive report preparation time by over 70%.' },
            { prefix: '', text: 'Defined clear KPIs to track daily coverage and performance for 60 field agents across 245,000 m².' },
            { prefix: '', text: 'Cross-checked dispersed datasets with SQL and Python to catch inconsistencies early and spot field bottlenecks.' }
          ]
        }
      ],
      projects: [
        { name: 'NOVUX CPC Analytical Command Center', stack: 'Python, Looker Studio, SQL', desc: 'Weighted scoring model (0-100) tracking 229 public actors with +62% process automation.' },
        { name: 'NOVUX PCD Multi-Store Price Monitor', stack: 'Python, Matplotlib, Excel', desc: 'Comparative price tracker across major retailers removing 39.2% noisy entries.' },
        { name: 'NOVUX COT Shift & Coverage Matrix', stack: 'Pandas, GeoPandas, Looker Studio', desc: 'Workforce scheduling model with a built-in 10%-15% coverage buffer.' }
      ],
      skills: [
        { category: 'Analytics & BI', items: 'Looker Studio, Analytical Excel (Power Query, Data Models), IBM Cognos, Executive Dashboards, KPIs' },
        { category: 'Technical Analysis', items: 'SQL (Complex queries, aggregations, Window Functions), Python (Pandas, Matplotlib, Scikit-learn)' },
        { category: 'Business Skills', items: 'Google Data Analytics Framework, Agile Methodology, Executive Stakeholder Presentations' }
      ]
    };
  }
  if (p.id === 'PERFIL_4') {
    return {
      ...p,
      shortTag: 'Python Automation & Scraping',
      titleRole: 'Python Automation & Web Scraping Engineer | Playwright · Asyncio · FastAPI · Requests · Resilient Bots',
      targetRole: 'RPA, L7 Industrial Scraping & Microservices',
      summary: 'Python developer focused on practical process automation, resilient web scraping, and fast FastAPI backends. I have logged 1,250+ hours building production scripts (12 Git repos, 200+ Python scripts), including ARES Scraper (98.4% success rate) and 162 ms P95 APIs, alongside nearly 2 years automating reporting and data validation at the Santa Fe Mayor\'s Office.',
      experience: [
        {
          company: 'NOVUX D&D',
          role: 'Automation & Python Development Engineer',
          dates: '2020 – Present',
          bullets: [
            { prefix: '', text: 'Built ARES Scraper (Playwright, BS4, Asyncio) with session rotation and clean retry handling, reaching 98.4% successful extraction.' },
            { prefix: '', text: 'Developed e-commerce catalog extractors in NOVUX PCD designed to tolerate minor DOM layout changes.' },
            { prefix: '', text: 'Shipped async APIs with FastAPI and Uvicorn sustaining 162 ms P95 response times.' }
          ]
        },
        {
          company: 'Santa Fe Local Development Fund',
          role: 'Reporting Automation Specialist',
          dates: 'Dec. 2024 – Present',
          bullets: [
            { prefix: '', text: 'Automated capture, validation, and sorting of over 131,000 messages and photo logs, removing >70% of manual typing.' }
          ]
        }
      ],
      projects: [
        { name: 'ARES Scraper L7', stack: 'Python 3.11, Playwright, BS4', desc: 'Automated web harvesting and structured organization of commercial leads and catalogs.' },
        { name: 'NOVUX PCD', stack: 'Python, Selenium, Requests', desc: 'Live multi-retailer monitoring and unit-based price normalization.' }
      ],
      skills: [
        { category: 'Languages & Automation', items: 'Python 3.11 (OOP, AsyncIO, Playwright, Selenium, BeautifulSoup4, Requests), RPA, CLI Tooling' },
        { category: 'Backend & Persistence', items: 'FastAPI, Uvicorn, Pydantic, SQLAlchemy, SQLite, PostgreSQL, Linux/Bash, Git' },
        { category: 'Code Practices', items: 'Robust Network Exception Handling, Header Rotation, Concurrency Control' }
      ]
    };
  }
  if (p.id === 'PERFIL_5') {
    return {
      ...p,
      shortTag: 'Operations & Public Efficiency',
      titleRole: 'Operations & Public Efficiency Coordinator | Territorial Management · Conciliation (120h CCB) · MIPG',
      targetRole: 'Territorial Leadership, Conciliation & MIPG',
      summary: 'Operations coordinator used to working directly with people in the field while keeping workflows organized with simple digital tools. Over 1 year and 11 months at the Santa Fe Mayor\'s Office I coordinated up to 60 field agents in central Bogota, backed by a 120-hour Equity Conciliation diploma from the Bogota Chamber of Commerce. I pair calm conflict resolution and MIPG compliance with data automation to cut reporting overhead by over 70%.',
      experience: [
        {
          company: 'Santa Fe Local Development Fund',
          role: 'Technical Operations Coordinator (UPZ 91, 92 & 93)',
          dates: 'Sept. 2025 – Present',
          bullets: [
            { prefix: '', text: 'Coordinated 60 field agents daily in public space inspection, surveillance, and control (IVC) and coexistence rounds.' },
            { prefix: '', text: 'Used equity conciliation and direct dialogue with informal vendors and neighborhood boards to de-escalate disputes.' },
            { prefix: '', text: 'Streamlined reporting and official minutes under MIPG standards, cutting consolidation time by over 70%.' }
          ]
        },
        {
          company: 'Santa Fe Local Development Fund',
          role: 'Security & Citizen Coexistence Agent',
          dates: 'Dec. 2024 – Sept. 2025',
          bullets: [
            { prefix: '', text: 'Verified public space occupancy on foot and collected reliable primary records in central Bogota hotspots.' }
          ]
        },
        {
          company: 'Avianca Express',
          role: 'Ground Operations Agent',
          dates: 'Oct 2022 – May 2023',
          bullets: [
            { prefix: '', text: 'Handled ground logistics under strict airport safety protocols with 100% audit scores in SMS and AVSEC.' }
          ]
        }
      ],
      projects: [
        { name: 'NOVUX COT Operations Manager', stack: 'Coordination Software', desc: 'Internal web tool to balance shift schedules and log field photo check-ins for 60 agents.' },
        { name: 'Petition Rights Systematization', stack: 'Assisted LegalTech', desc: 'Structured templates and workflows to prepare timely technical replies under Law 1755 of 2015.' }
      ],
      skills: [
        { category: 'Leadership & Management', items: 'Field Personnel Coordination (60 agents), Equity Conciliation (CCB), Conflict Mediation' },
        { category: 'Public Regulatory Framework', items: 'Integrated Planning and Management Model (MIPG), Law 1801 (Police Code), Law 1755 (Petitions), SECOP II' },
        { category: 'Tools & Methods', items: 'Python for Data Processing, Advanced Excel, Looker Studio, Agile Methodologies (IBM Agile Explorer)' }
      ]
    };
  }
  return p;
});

const CERT_CATEGORY_LABELS_EN: Record<MasterCertificationItem['category'], string> = {
  LEGAL: 'Conflict Resolution & Legal',
  DATA: 'Data Science & AI',
  DEV: 'Development & Backend',
  AGILE: 'Agility & Security',
  OPER: 'Operations & Aviation',
  MKT: 'E-Commerce & Business',
  FOTO_ACAD: 'Visual Media & Education'
};

const CERT_TRANSLATIONS_EN: Record<string, { name?: string; issuer?: string; gradeOrDetail?: string; hoursDisplay?: string }> = {
  'CERT-LEGAL-01': {
    name: 'Diploma in Equity Conciliation (MASC)',
    issuer: 'Bogota Chamber of Commerce (Arbitration & Conciliation Center)',
    gradeOrDetail: '120 academic & practical hours'
  },
  'CERT-LEGAL-02': {
    name: '9th National Congress on Equity Justice',
    issuer: 'Bogota Chamber of Commerce',
    gradeOrDetail: 'Official Participation'
  },
  'CERT-LEGAL-03': {
    name: 'Anti-Extortion & Citizen Self-Protection Summit',
    issuer: 'GAULA National Police',
    gradeOrDetail: 'Security Protocols'
  },
  'CERT-DATA-07': {
    name: 'Machine Learning & Data Science with Python'
  },
  'CERT-DEV-01': {
    name: 'Python Programming Language',
    issuer: 'MinTIC & Distrital University FJC',
    gradeOrDetail: 'MinTIC Colombia Certification'
  },
  'CERT-DEV-02': {
    name: 'Beginner in Programming G7 - ONE (9 courses)',
    gradeOrDetail: 'Oracle ONE Program'
  },
  'CERT-DEV-03': {
    name: 'Programming Logic with JavaScript (3 courses)'
  },
  'CERT-DEV-04': {
    name: 'HTML & CSS: Development Environments, Structure & Tags'
  },
  'CERT-OPER-01': {
    name: 'Ground Safety Management System (SMS)',
    gradeOrDetail: 'Score: 100.00%'
  },
  'CERT-OPER-02': {
    name: 'Aviation Security (AVSEC)',
    gradeOrDetail: 'Score: 100.00%'
  },
  'CERT-OPER-03': {
    name: 'AVEX Ground Operations Familiarization',
    gradeOrDetail: 'Score: 100.00%'
  },
  'CERT-OPER-04': {
    name: 'Wheelchair Acceptance & Stowing Procedures',
    gradeOrDetail: 'Score: 85.00%'
  },
  'CERT-OPER-05': {
    name: 'Foreign Corrupt Practices Act (FCPA / Corporate Ethics)',
    gradeOrDetail: 'Corporate Ethics Approved'
  },
  'CERT-MKT-01': {
    name: 'Professional E-Commerce',
    issuer: 'Google Activate & EOI Spain',
    gradeOrDetail: 'EOI Accreditation'
  },
  'CERT-MKT-02': {
    name: 'Design a Digital Strategy for Your Business',
    issuer: 'Bogota Chamber of Commerce'
  },
  'CERT-MKT-03': {
    name: 'Digital Marketing for E-Commerce',
    issuer: 'Bogota Chamber of Commerce'
  },
  'CERT-MKT-04': {
    name: 'Workshop: Branding & Brand Management',
    issuer: 'Bogota Chamber of Commerce'
  },
  'CERT-FOTO-01': {
    name: 'Professional Photography Course: Technique & Lighting',
    issuer: 'Zona Cinco Film & Photography School'
  },
  'CERT-FOTO-02': {
    name: 'Professional Photography Course: B&W Darkroom Lab',
    issuer: 'Zona Cinco Film & Photography School'
  },
  'CERT-FOTO-03': {
    name: 'Professional Photography Course: Photoshop & Digital Editing',
    issuer: 'Zona Cinco Film & Photography School'
  },
  'CERT-ACAD-01': {
    name: 'Academic High School Diploma',
    hoursDisplay: 'Diploma',
    issuer: 'Pio X School',
    gradeOrDetail: 'Formal Secondary Education'
  }
};

export const MASTER_CERTIFICATIONS_INVENTORY_EN: MasterCertificationItem[] = MASTER_CERTIFICATIONS_INVENTORY.map((cert) => {
  const tr = CERT_TRANSLATIONS_EN[cert.code];
  return {
    ...cert,
    name: tr?.name || cert.name,
    issuer: tr?.issuer || cert.issuer,
    hoursDisplay: tr?.hoursDisplay || cert.hoursDisplay,
    gradeOrDetail: tr?.gradeOrDetail || cert.gradeOrDetail,
    categoryLabel: CERT_CATEGORY_LABELS_EN[cert.category] || cert.categoryLabel
  };
});

export function getMasterProfileData(lang: 'es' | 'en') {
  return lang === 'en' ? MASTER_PROFILE_DATA_EN : MASTER_PROFILE_DATA;
}

export function getMasterExperienceData(lang: 'es' | 'en') {
  return lang === 'en' ? MASTER_EXPERIENCE_DATA_EN : MASTER_EXPERIENCE_DATA;
}

export function getSpecializedProfiles(lang: 'es' | 'en') {
  return lang === 'en' ? SPECIALIZED_CV_PROFILES_EN : SPECIALIZED_CV_PROFILES;
}

export function getMasterCertifications(lang: 'es' | 'en') {
  return lang === 'en' ? MASTER_CERTIFICATIONS_INVENTORY_EN : MASTER_CERTIFICATIONS_INVENTORY;
}
