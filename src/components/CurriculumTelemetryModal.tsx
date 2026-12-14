import { useState, useId, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, Award, Briefcase, Calculator, CheckCircle2, ChevronRight, 
  Clock, Cpu, Download, ExternalLink, FileText, Layers, ShieldCheck, 
  Sparkles, Terminal, TrendingUp, User, X, DollarSign, Send, MapPin, 
  Database, RefreshCw, Gauge, BarChart3, Layers2, Table2, LayoutGrid, CheckCircle,
  Users, Target, Zap, ArrowRight, ShieldAlert
} from 'lucide-react';
import { sfx } from '../utils/soundEffects';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { getWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../data';
import { VERIFIED_CREDENTIALS, CREDLY_PROFILE_URL, VerifiedCredential } from './CredentialsCarousel';
import { 
  MASTER_PROFILE_DATA, 
  MASTER_EXPERIENCE_DATA, 
  MASTER_CERTIFICATIONS_INVENTORY, 
  MasterCertificationItem,
  SPECIALIZED_CV_PROFILES,
  SpecializedCvProfile,
  getMasterProfileData,
  getMasterExperienceData,
  getSpecializedProfiles,
  getMasterCertifications
} from '../cvMasterData';

type TabKey = 'TELEMETRY' | 'PROJECTS_DASHBOARD' | 'EXPERIENCE' | 'BADGES' | 'CALCULATOR';

interface ProjectTelemetryData {
  id: string;
  tag: string;
  shortName: string;
  fullName: string;
  primaryColor: string;
  secondaryColor: string;
  conceptHours: number;
  materializeHours: number;
  totalHours: number;
  badgeEfficiency: string;
  conceptDetails: string;
  materializeDetails: string;
  techStack: string[];
  deliverable: string;
}

const PROJECTS_TELEMETRY: ProjectTelemetryData[] = [
  {
    id: 'COT',
    tag: 'COT',
    shortName: 'Novux COT',
    fullName: 'Control de Equipos en Campo en Tiempo Real',
    primaryColor: '#00F0FF',
    secondaryColor: '#38BDF8',
    conceptHours: 68,
    materializeHours: 182,
    totalHours: 250,
    badgeEfficiency: 'Entrega 66% más rápida',
    conceptDetails: 'Diseñamos cómo ubicar con precisión a los equipos en terreno y registrar cada visita con respaldo verificable.',
    materializeDetails: 'Construimos un mapa interactivo fluido en navegador con seguimiento en vivo y fotos validadas con fecha y ubicación.',
    techStack: ['Mapa 3D', 'Ubicación en Vivo', 'Evidencia Fotográfica', 'Web Rápida'],
    deliverable: 'Plataforma para supervisar personal en calle en tiempo real, recibir fotos verificadas y evitar reclamos operativos.'
  },
  {
    id: 'PCD',
    tag: 'PCD',
    shortName: 'Novux PCD',
    fullName: 'Monitoreo de Precios de la Competencia',
    primaryColor: '#F59E0B',
    secondaryColor: '#D97706',
    conceptHours: 52,
    materializeHours: 138,
    totalHours: 190,
    badgeEfficiency: '61% menos tiempo de análisis',
    conceptDetails: 'Definimos una fórmula justa para comparar productos de distinto tamaño o presentación (por gramo, mililitro o unidad).',
    materializeDetails: 'Creamos un tablero visual que revisa varias tiendas al tiempo (Éxito, Falabella, Adidas, Dafiti) y sugiere el precio ideal.',
    techStack: ['Python', 'Comparación Automática', 'Gráficas de Precios', 'Alertas'],
    deliverable: 'Herramienta comercial que vigila precios de competidores a diario y ayuda a vender más sin regalar margen.'
  },
  {
    id: 'ARES',
    tag: 'ARES',
    shortName: 'Novux ARES',
    fullName: 'Recolección Automática de Datos Web',
    primaryColor: '#EF4444',
    secondaryColor: '#DC2626',
    conceptHours: 58,
    materializeHours: 152,
    totalHours: 210,
    badgeEfficiency: '63% menos trabajo manual',
    conceptDetails: 'Planeamos cómo recolectar grandes volúmenes de información pública de internet de forma ordenada y sin errores.',
    materializeDetails: 'Programamos un recolector automático rápido en Python que entrega los datos limpios y listos para Excel o reportes.',
    techStack: ['Python', 'Automatización Web', 'Datos Limpios', 'Exportación Excel'],
    deliverable: 'Sistema que recopila catálogos, precios y directorios de internet 24/7 para ahorrar horas de copia manual.'
  },
  {
    id: 'CPC',
    tag: 'CPC',
    shortName: 'Novux CPC',
    fullName: 'Inteligencia Territorial y Contratos Públicos',
    primaryColor: '#E5A93C',
    secondaryColor: '#B45309',
    conceptHours: 62,
    materializeHours: 148,
    totalHours: 210,
    badgeEfficiency: '62% menos tiempo de revisión',
    conceptDetails: 'Organizamos cómo cruzar información pública de votaciones, proyectos y contratos estatales para detectar hallazgos rápido.',
    materializeDetails: 'Desarrollamos una vista interactiva de 45 curules y paneles de consulta rápida sobre contratos y datos territoriales.',
    techStack: ['Panel Interactivo', 'Datos Públicos', 'Python', 'Visualización 3D'],
    deliverable: 'Plataforma clara para analizar contratación pública, votaciones y territorio en minutos en lugar de semanas.'
  },
  {
    id: 'TAZARTE',
    tag: 'TAZARTE',
    shortName: 'TazArte',
    fullName: 'Tienda Online, Galería y Reservas',
    primaryColor: '#10B981',
    secondaryColor: '#059669',
    conceptHours: 34,
    materializeHours: 96,
    totalHours: 130,
    badgeEfficiency: '68% más fácil de reservar',
    conceptDetails: 'Diseñamos una experiencia cálida y sencilla para mostrar obras de arte y agendar experiencias sin fricción.',
    materializeDetails: 'Construimos un sitio rápido con galería visual, carrito de compras directo y reservas automáticas para clientes.',
    techStack: ['React', 'Diseño Web', 'Reservas Online', 'E-Commerce'],
    deliverable: 'Sitio web comercial completo para exhibir productos, vender en línea y recibir reservas automáticamente.'
  },
  {
    id: 'IA-LOCAL',
    tag: 'IA-LOCAL',
    shortName: 'IA Privada Local',
    fullName: 'Asistente de Inteligencia Artificial Propio ($0 en Nube)',
    primaryColor: '#8B5CF6',
    secondaryColor: '#6D28D9',
    conceptHours: 44,
    materializeHours: 106,
    totalHours: 150,
    badgeEfficiency: '100% ahorro en cuotas de IA',
    conceptDetails: 'Evaluamos cómo usar inteligencia artificial sin enviar documentos confidenciales a servidores externos ni pagar mensualidades.',
    materializeDetails: 'Instalamos un modelo de IA funcionando directamente en equipo propio para leer y resumir información con privacidad total.',
    techStack: ['IA Local', 'Privacidad Total', 'Costo $0 Mensual', 'Análisis de Textos'],
    deliverable: 'Asistente de inteligencia artificial privado que trabaja sin pagar tokens en la nube y protege los datos internos.'
  }
];

const PROJECTS_TELEMETRY_EN: ProjectTelemetryData[] = [
  {
    id: 'COT',
    tag: 'COT',
    shortName: 'Novux COT',
    fullName: 'Tactical Digital Twin C2 // WebGL 2.0 (demo-c2.novuxops.com)',
    primaryColor: '#00F0FF',
    secondaryColor: '#38BDF8',
    conceptHours: 68,
    materializeHours: 182,
    totalHours: 250,
    badgeEfficiency: '+66% Agile Delivery',
    conceptDetails: 'Sub-meter Gauss-Haversine geodesic modeling, orbital dispersion calculation, and C2 protocols.',
    materializeDetails: 'WebGL 2.0 3D engine with Three.js at sustained 60 GPU FPS, MapLibre GL, and SHA-256 cryptographic sealing.',
    techStack: ['WebGL 2.0', 'Three.js 3D', 'Gauss-Haversine', 'MapLibre GL', 'SHA-256 Hash'],
    deliverable: '3D Field Command Digital Twin with 360° radar, sub-meter geopositioning, and cryptographic chain of custody.'
  },
  {
    id: 'PCD',
    tag: 'PCD',
    shortName: 'Novux PCD',
    fullName: 'Market Pricing & Trading Terminal (Adidas, Dafiti, Falabella, Éxito)',
    primaryColor: '#F59E0B',
    secondaryColor: '#D97706',
    conceptHours: 52,
    materializeHours: 138,
    totalHours: 190,
    badgeEfficiency: '+61% Faster Time-to-Market',
    conceptDetails: 'Mathematical demand elasticity modeling, dimensional unit normalization ($/g, $/ml), and fuzzy SKU matching.',
    materializeDetails: 'Dimensional regex normalizer, multi-node parallel auditing, Buy-Box simulator, and dynamic Recharts ticker.',
    techStack: ['Python Core', 'Dimensional Regex', 'Dynamic Elasticity', 'Recharts Ticker'],
    deliverable: 'B2B commercial arbitrage engine with unit normalization and algorithmic margin & Buy-Box optimization.'
  },
  {
    id: 'ARES',
    tag: 'ARES',
    shortName: 'Novux ARES SCRAP',
    fullName: 'Resilient L7 Data Harvesting // Paper NOVUX-ENG-001',
    primaryColor: '#EF4444',
    secondaryColor: '#DC2626',
    conceptHours: 58,
    materializeHours: 152,
    totalHours: 210,
    badgeEfficiency: '+63% Pipeline Acceleration',
    conceptDetails: 'Distributed harvesting topology, strongly typed Pydantic data contracts, and SSRF mitigation.',
    materializeDetails: 'Native C parser (libxml2) in RAM, L7 WAF evasion, and high-concurrency FastAPI microservices.',
    techStack: ['Async Python', 'libxml2 in RAM', 'Pydantic', 'FastAPI', '99.98% SLA'],
    deliverable: '24/7 high-availability massive extraction infrastructure streaming into Data Lakes with zero WAF blocks.'
  },
  {
    id: 'CPC',
    tag: 'CPC',
    shortName: 'Novux CPC',
    fullName: 'Political & LegalTech Intelligence // IDL-RADAR',
    primaryColor: '#E5A93C',
    secondaryColor: '#B45309',
    conceptHours: 62,
    materializeHours: 148,
    totalHours: 210,
    badgeEfficiency: '+62% Audit Automation',
    conceptDetails: 'Kahn DAG topological sorting mathematical modeling for legislative dependency resolution and E-14 / E-24 cross-auditing.',
    materializeDetails: '3D legislative chamber (45 seats) in Three.js, IDL-RADAR regulatory monitor, and automated forensic electoral auditing.',
    techStack: ['Kahn DAG', 'Three.js 3D', 'FastAPI', 'E-14/E-24 Audit'],
    deliverable: 'Political intelligence platform, cycle-free legislative traceability, and real-time technical oversight.'
  },
  {
    id: 'TAZARTE',
    tag: 'TAZARTE',
    shortName: 'TazArte',
    fullName: 'Interactive E-Commerce, Gallery & Booking Engine',
    primaryColor: '#10B981',
    secondaryColor: '#059669',
    conceptHours: 34,
    materializeHours: 96,
    totalHours: 130,
    badgeEfficiency: '+68% Frictionless Conversion',
    conceptDetails: 'Interactive UX architecture for art commercialization, curated catalog, and commercial booking engine.',
    materializeDetails: 'High-speed reactive frontend, immersive high-resolution gallery, direct conversion cart, and automated booking flow.',
    techStack: ['React 19', 'Tailwind CSS', 'Booking Engine', 'Conversion UX'],
    deliverable: 'End-to-end e-commerce platform, digital exhibition, and commercial booking management in production.'
  },
  {
    id: 'IA-LOCAL',
    tag: 'IA-LOCAL',
    shortName: 'Qwen 3.8-9B Local Engine',
    fullName: 'Hybrid Vulkan Inference (:1234 // 10.03 tok/s)',
    primaryColor: '#8B5CF6',
    secondaryColor: '#6D28D9',
    conceptHours: 44,
    materializeHours: 106,
    totalHours: 150,
    badgeEfficiency: '100% API Token Savings ($0 USD)',
    conceptDetails: 'Sovereign local inference specification with zero external cloud data leakage and hybrid GPU/Vulkan acceleration.',
    materializeDetails: 'Local inference server on port :1234 sustaining 10.03 tok/s, local RAG integration, and 100% elimination of external API billing.',
    techStack: ['Qwen 3.8-9B', 'Vulkan GPU', 'Local Server :1234', 'Zero Cloud Cost'],
    deliverable: 'Sovereign local AI engine running at 10.03 tok/s with absolute privacy and $0 cost per token.'
  }
];

// Modelos de Inversión y Retorno (ROI & Capital Optimization Engine)
interface InvestmentMode {
  id: 'FULL_TIME' | 'CONTRACTOR' | 'PARTNER';
  title: string;
  badge: string;
  targetCompensation: string;
  usdEquivalent: string;
  savingsOrAdvantage: string;
  color: string;
  keyHighlights: string[];
  operationalImpact: string;
  whatsappMessage: string;
}

const INVESTMENT_MODES: InvestmentMode[] = [
  {
    id: 'FULL_TIME',
    title: '01. EMPLEADO FULL-TIME',
    badge: 'ROL INTEGRADOR & LIDERAZGO',
    targetCompensation: '$6.500.000 – $9.000.000 COP / mes',
    usdEquivalent: '$1.800 – $2.800 USD / mes (Remoto / On-site)',
    savingsOrAdvantage: '+70% Velocidad de Entrega & Sinergia Transversal de Equipos',
    color: '#00F0FF',
    keyHighlights: [
      'Puente articulador entre Equipos de Campo, Datos, TI y Dirección',
      'Automatiza carga repetitiva para liberar tiempo de alto valor al equipo',
      'Propiedad intelectual y transferencia de conocimiento 100% in-house',
      'Aceleración desde el Día 1 con +1.140h de librerías y pipelines listos'
    ],
    operationalImpact: 'Liderazgo colaborativo in situ que articula al talento existente: elimina cuellos de botella manuales, conecta la operación territorial/comercial con la ingeniería de datos y acelera los entregables institucionales desde la primera semana.',
    whatsappMessage: 'Hola Gustavo, revisé tu perfil profesional y el simulador de impacto en novuxops.com y nos interesa evaluar una vinculación como Empleado Full-Time para articular proyectos de Operaciones, Datos e Ingeniería de Software.'
  },
  {
    id: 'CONTRACTOR',
    title: '02. CONTRATISTA / PRESTACIÓN DE SERVICIOS',
    badge: 'FLEXIBILIDAD & ALTO IMPACTO',
    targetCompensation: '$7.500.000 – $10.500.000 COP / mes',
    usdEquivalent: 'Facturación Directa / Ejecución por Objetivos e Hitos',
    savingsOrAdvantage: 'Deducción tributaria 100% como gasto operativo B2B',
    color: '#F59E0B',
    keyHighlights: [
      '2 años de trayectoria real demostrable en Santa Fe (Bogotá)',
      'Interlocución con entidades públicas, equipos técnicos y comités',
      'Arquitectura de datos y automatización con entrega por hitos',
      'Cumplimiento estricto de estándares MIPG y Ley 1581/2012'
    ],
    operationalImpact: 'Agilidad de vinculación inmediata para reforzar equipos en proyectos críticos, auditoría de calidad de datos, automatización de reportes y entregables verificables con transferencia técnica completa.',
    whatsappMessage: 'Hola Gustavo, me pongo en contacto desde novuxops.com para explorar una contratación por Prestación de Servicios / Consultoría Técnica para apoyar a nuestro equipo en un proyecto estratégico.'
  },
  {
    id: 'PARTNER',
    title: '03. SOCIO TECNOLÓGICO / CONSULTOR B2B',
    badge: 'ALIANZA ESTRATÉGICA & REVENUE SHARE',
    targetCompensation: '$2.800.000 – $6.500.000 COP por Sprint',
    usdEquivalent: 'O Revenue Share sobre Novux PCD, Novux COT y Novux ARES SCRAP',
    savingsOrAdvantage: 'Acceso inmediato a $68.4M COP en módulos pre-construidos',
    color: '#10B981',
    keyHighlights: [
      'Time-to-market récord (despliegue en 2 a 4 semanas)',
      'Blindaje legal SAS con actas de confidencialidad y co-desarrollo',
      'Soporte técnico y acompañamiento continuo al equipo interno',
      'Ecosistema activo con más de 1.140 horas de I+D lista'
    ],
    operationalImpact: 'Lanzamiento acelerado de soluciones de software o integración comercial de los motores NOVUX (Novux PCD, Novux COT y Novux ARES SCRAP) para potenciar las capacidades de su organización en licitaciones o mercados B2B.',
    whatsappMessage: 'Hola Gustavo, me interesa coordinar una reunión ejecutiva para evaluar una alianza como Socio Tecnológico / Consultor B2B sobre las tecnologías del ecosistema NOVUX.'
  }
];

const INVESTMENT_MODES_EN: InvestmentMode[] = [
  {
    id: 'FULL_TIME',
    title: '01. FULL-TIME EMPLOYEE',
    badge: 'INTEGRATIVE & LEADERSHIP ROLE',
    targetCompensation: '$6,500,000 – $9,000,000 COP / mo',
    usdEquivalent: '$1,800 – $2,800 USD / mo (Remote / On-site)',
    savingsOrAdvantage: '+70% Faster Delivery & Cross-Functional Team Synergy',
    color: '#00F0FF',
    keyHighlights: [
      'Active bridge connecting Field Ops, Data, Engineering & Executive Boards',
      'Automates repetitive bottlenecks so your team focuses on high-value goals',
      '100% in-house intellectual property & continuous knowledge transfer',
      'Day-1 acceleration backed by +1,140h of pre-built libraries & pipelines'
    ],
    operationalImpact: 'Collaborative on-site leadership that empowers existing talent: eliminates manual bottlenecks, connects field/commercial operations with data engineering, and accelerates institutional deliverables from week one.',
    whatsappMessage: 'Hello Gustavo, I reviewed your profile and the impact simulator on novuxops.com and we are interested in evaluating a Full-Time position to integrate Operations, Data, and Software Engineering projects.'
  },
  {
    id: 'CONTRACTOR',
    title: '02. CONTRACTOR / PROFESSIONAL SERVICES',
    badge: 'FLEXIBILITY & HIGH IMPACT',
    targetCompensation: '$7,500,000 – $10,500,000 COP / mo',
    usdEquivalent: 'Direct Invoicing / Milestone & Goal-Oriented Execution',
    savingsOrAdvantage: '100% Tax deductible as B2B operating expense',
    color: '#F59E0B',
    keyHighlights: [
      '2 years of verifiable track record in Santa Fe (Bogota)',
      'Seamless collaboration with public entities, tech teams & boards',
      'Data architecture & process automation with milestone deliverables',
      'Strict compliance with MIPG standards and Data Privacy Law 1581'
    ],
    operationalImpact: 'Immediate onboarding agility to reinforce your internal teams during critical sprints, data quality audits, report automation, and verifiable deliverables with full technical handoff.',
    whatsappMessage: 'Hello Gustavo, I am reaching out from novuxops.com to explore a Professional Services / Technical Consulting contract to support our team on a strategic project.'
  },
  {
    id: 'PARTNER',
    title: '03. TECH PARTNER / B2B CONSULTANT',
    badge: 'STRATEGIC ALLIANCE & REVENUE SHARE',
    targetCompensation: '$2,800,000 – $6,500,000 COP per Sprint',
    usdEquivalent: 'Or Revenue Share on Novux PCD, Novux COT, and Novux ARES SCRAP',
    savingsOrAdvantage: 'Immediate access to $68.4M COP in pre-built modules',
    color: '#10B981',
    keyHighlights: [
      'Record time-to-market (deployment in 2 to 4 weeks)',
      'Corporate legal shielding with NDAs and co-development agreements',
      'Continuous technical support and enablement for your internal team',
      'Active ecosystem with over 1,140 hours of turnkey R&D'
    ],
    operationalImpact: 'Accelerated rollout of software solutions or commercial integration of NOVUX engines to strengthen your organization in government tenders or private B2B markets.',
    whatsappMessage: 'Hello Gustavo, I would like to schedule an executive meeting to evaluate an alliance as Tech Partner / B2B Consultant on the NOVUX ecosystem.'
  }
];

interface CurriculumTelemetryModalProps {
  forceOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function CurriculumTelemetryModal({
  forceOpen = false,
  onOpenChange,
}: CurriculumTelemetryModalProps = {}) {
  const { lang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(forceOpen);

  useEffect(() => {
    setIsOpen(forceOpen);
  }, [forceOpen]);
  const [activeTab, setActiveTab] = useState<TabKey>('TELEMETRY');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('COT');
  const [badgeFilter, setBadgeFilter] = useState<'ALL' | 'IBM' | 'COURSERA' | 'MINTIC' | 'GOOGLE'>('ALL');
  const [masterCertFilter, setMasterCertFilter] = useState<'ALL' | 'DATA' | 'DEV' | 'LEGAL' | 'OPER' | 'AGILE' | 'MKT' | 'FOTO_ACAD'>('ALL');

  // Datos adaptados al idioma activo (ES / EN)
  const masterProfile = getMasterProfileData(lang);
  const masterExperience = getMasterExperienceData(lang);
  const specializedProfiles = getSpecializedProfiles(lang);
  const masterCertifications = getMasterCertifications(lang);
  const projectsTelemetry = lang === 'en' ? PROJECTS_TELEMETRY_EN : PROJECTS_TELEMETRY;
  const investmentModes = lang === 'en' ? INVESTMENT_MODES_EN : INVESTMENT_MODES;

  const filteredMasterCertifications = masterCertifications.filter((item) => {
    if (masterCertFilter === 'ALL') return true;
    return item.category === masterCertFilter;
  });

  const handleDownloadMarkdown = () => {
    sfx.playPowerUp();
    const link = document.createElement('a');
    link.href = '/perfil-maestro-gustavo-delarosa.md';
    link.download = 'Gustavo_De_La_Rosa_Perfil_Maestro.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const [selectedProfileId, setSelectedProfileId] = useState<'MASTER' | 'PERFIL_1' | 'PERFIL_2' | 'PERFIL_3' | 'PERFIL_4' | 'PERFIL_5'>('MASTER');

  const handleDownloadSpecialized = (fileUrl: string, fileName: string) => {
    sfx.playPowerUp();
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Estado del Motor de Retorno de Inversión (Modalidades de Inversión y ROI)
  const [selectedInvestmentMode, setSelectedInvestmentMode] = useState<'FULL_TIME' | 'CONTRACTOR' | 'PARTNER'>('FULL_TIME');

  const handleOpen = () => {
    sfx.playWarp();
    setIsOpen(true);
    if (onOpenChange) onOpenChange(true);
  };

  const handleClose = () => {
    sfx.playBack();
    setIsOpen(false);
    if (onOpenChange) onOpenChange(false);
  };

  const handleTabChange = (tab: TabKey) => {
    sfx.playSelect();
    setActiveTab(tab);
  };

  // Totales de la 2ª Pantalla: Dashboard de Proyectos
  const totalConceptHours = projectsTelemetry.reduce((acc, p) => acc + p.conceptHours, 0);
  const totalMaterializeHours = projectsTelemetry.reduce((acc, p) => acc + p.materializeHours, 0);
  const totalCoreProjectsHours = totalConceptHours + totalMaterializeHours;
  const activeProject = projectsTelemetry.find(p => p.id === selectedProjectId) || projectsTelemetry[0];

  // Modalidades de Inversión y ROI
  const activeInvestment = investmentModes.find(m => m.id === selectedInvestmentMode) || investmentModes[0];
  const getInvestmentWhatsAppMsg = () => encodeURIComponent(activeInvestment.whatsappMessage);

  // Credenciales Verificadas Oficiales (12 Certificaciones Credly / IBM / Coursera / MinTIC / Google)
  const filteredCredentials = VERIFIED_CREDENTIALS.filter((item) => {
    if (badgeFilter === 'ALL') return true;
    if (badgeFilter === 'IBM') return item.type === 'IBM SkillsBuild';
    if (badgeFilter === 'COURSERA') return item.type === 'Coursera';
    if (badgeFilter === 'MINTIC') return item.type === 'MinTIC';
    if (badgeFilter === 'GOOGLE') return item.type === 'Google';
    return true;
  });

  // Experiencia Demostrable en Alcaldía Local de Santa Fe (5 Contratos CPS)
  const contractsList = masterExperience[0]?.cpsContracts || [];

  return (
    <>
      {/* ========================================================================= */}
      {/* DISPARADOR 3D FLOTANTE ("NOVUX C2 CURRICULUM TELEMETRY")                   */}
      {/* Ubicado verticalmente sobre el botón de WhatsApp: bottom + 85px; right: 20px*/}
      {/* ========================================================================= */}
      <div 
        style={{
          position: 'fixed',
          bottom: 'calc(env(safe-area-inset-bottom, 20px) + 85px)',
          right: '20px',
          zIndex: 50
        }}
        className="select-none pointer-events-auto font-sans"
      >
        <div className="relative group">
          {/* Tooltip Táctico Flotante */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap hidden sm:block">
            <div className="bg-[#070914]/95 border border-[#00f0ff]/50 text-white text-xs font-mono px-3 py-1.5 rounded shadow-[0_0_25px_rgba(0,240,255,0.35)] backdrop-blur-md flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-ping" />
              <span>{t('cvTooltip')}</span>
            </div>
          </div>

          {/* Botón Circular 3D Isométrico de CV y Telemetría */}
          <motion.button
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpen}
            onMouseEnter={() => sfx.playHover()}
            className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#060814] via-[#121329] to-[#060814] text-white shadow-[0_12px_28px_rgba(0,0,0,0.85),0_0_25px_rgba(0,240,255,0.4)] flex items-center justify-center cursor-pointer border-2 border-[#00f0ff]/80 hover:border-[#FFE066] relative transition-colors duration-300"
            aria-label={lang === 'en' ? 'Open Gustavo De La Rosa Resume' : 'Ver Hoja de Vida de Gustavo De La Rosa'}
          >
            {/* Brillo Isométrico Superior */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/20 via-transparent to-transparent pointer-events-none" />

            {/* Anillo de Pulso Telemétrico */}
            <span className="absolute -inset-1 rounded-full border border-[#00f0ff]/50 animate-ping opacity-75 pointer-events-none" />

            {/* Icono Central: CV Profesional */}
            <div className="relative z-10 flex flex-col items-center justify-center">
              <FileText size={19} className="text-[#00f0ff] group-hover:text-[#FFE066] transition-colors" />
              <span className="text-[9px] font-mono uppercase font-bold text-white tracking-wider mt-0.5">CV</span>
            </div>
          </motion.button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL COMPLETO: DASHBOARD TÁCTICO EJECUTIVO (5 PANTALLAS)                 */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200 font-sans select-none overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-5xl bg-[#060810] border border-[#00f0ff]/50 rounded-xl shadow-[0_0_70px_rgba(0,240,255,0.25)] flex flex-col max-h-[92vh] overflow-hidden text-left relative"
            >
              {/* Corner Cyber Brackets */}
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#00f0ff] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#a855f7] pointer-events-none" />

              {/* Cabecera Principal del Dashboard — AVATAR HUD & PRIVACIDAD HARDENED */}
              <div className="p-4 sm:p-6 border-b border-zinc-800 bg-[#0a0d18]/95 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {/* Avatar Ejecutivo sin elementos invasivos en el rostro */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="relative w-20 h-20 sm:w-[88px] sm:h-[88px] rounded-lg p-0.5 bg-black/90 border-2 border-[#00F0FF] shadow-[0_0_18px_rgba(0,240,255,0.35)] overflow-hidden group">
                      <img
                        src="/assets/gustavo-congreso.jpg"
                        alt="Gustavo Alberto De La Rosa Flórez"
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.src !== '/assets/gustavo-congreso.jpg') {
                            target.src = '/assets/gustavo-congreso.jpg';
                          }
                        }}
                        className="w-full h-full object-cover rounded"
                        style={{
                          objectPosition: 'center 15%',
                          filter: 'contrast(1.08)'
                        }}
                      />
                      <div className="absolute inset-0 border border-[#00F0FF]/30 rounded pointer-events-none" />
                    </div>
                    <span className="font-mono text-[8.5px] font-bold text-[#00F0FF] tracking-wider text-center mt-1 block uppercase">
                      {lang === 'en' ? 'DATA & OPS' : 'DATOS Y OPS'}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="px-2 py-0.5 rounded bg-[#00f0ff]/15 border border-[#00f0ff]/50 font-mono text-[10px] font-bold text-[#00f0ff] uppercase tracking-wider">
                        {t('authorBadge')}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/40 font-mono text-[10px] text-emerald-400 font-bold flex items-center gap-1 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {lang === 'en' ? 'AVAILABLE · BOGOTA & REMOTE' : 'DISPONIBLE · BOGOTÁ Y REMOTO'}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-wide">
                      Gustavo Alberto De La Rosa Flórez
                    </h2>
                    <p className="text-xs sm:text-sm text-[#FFE066] font-mono font-medium mt-0.5">
                      {masterProfile.headline}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5 font-mono text-[10.5px] text-zinc-300">
                      <span className="text-[#00F0FF]">{masterProfile.location}</span>
                      <span className="text-zinc-600">•</span>
                      <a href={`tel:${masterProfile.phoneClean}`} className="text-zinc-300 hover:text-white transition-colors">{masterProfile.phone}</a>
                      <span className="text-zinc-600">•</span>
                      <a href={`mailto:${masterProfile.email}`} className="text-cyan-300 hover:text-white transition-colors">{masterProfile.email}</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center flex-wrap">
                  {selectedProfileId === 'MASTER' ? (
                    <button
                      onClick={handleDownloadMarkdown}
                      onMouseEnter={() => sfx.playHover()}
                      className="px-3 py-1.5 rounded-lg bg-[#00F0FF]/15 hover:bg-[#00F0FF]/30 border border-[#00F0FF]/60 text-[#00F0FF] hover:text-white font-mono text-xs font-bold flex items-center gap-1.5 transition-all shadow-[0_0_15px_rgba(0,240,255,0.25)] cursor-pointer"
                      title={lang === 'en' ? 'Download Master Resume in Markdown (.md)' : 'Descargar Perfil Profesional Maestro en formato Markdown (.md)'}
                    >
                      <Download size={13} />
                      <span className="hidden sm:inline">{lang === 'en' ? 'DOWNLOAD RESUME' : 'DESCARGAR CV'}</span>
                      <span>(.MD)</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          const cur = specializedProfiles.find(p => p.id === selectedProfileId);
                          if (cur) handleDownloadSpecialized(cur.mdFile, cur.mdDownloadName);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-[#00F0FF]/15 hover:bg-[#00F0FF]/30 border border-[#00F0FF]/60 text-[#00F0FF] hover:text-white font-mono text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                        title={lang === 'en' ? 'Download specialized profile in Markdown (.md)' : 'Descargar este perfil especializado en formato Markdown (.md)'}
                      >
                        <Download size={12} />
                        <span>.MD</span>
                      </button>
                      <button
                        onClick={() => {
                          const cur = specializedProfiles.find(p => p.id === selectedProfileId);
                          if (cur) handleDownloadSpecialized(cur.docxFile, cur.docxDownloadName);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-[#10b981]/15 hover:bg-[#10b981]/30 border border-[#10b981]/60 text-[#10b981] hover:text-white font-mono text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                        title={lang === 'en' ? 'Download specialized profile in ATS Word (.docx)' : 'Descargar este perfil especializado en formato ATS Word (.docx)'}
                      >
                        <Download size={12} />
                        <span>.DOCX ATS</span>
                      </button>
                    </div>
                  )}
                  <LanguageSwitcher />
                  <button
                    onClick={handleClose}
                    className="p-2 rounded-lg bg-zinc-900 border border-zinc-700 hover:border-red-400 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    title={lang === 'en' ? 'Close Resume' : 'Cerrar Hoja de Vida'}
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Barra de Navegación de las 4 Pestañas — Orden ejecutivo para reclutadores */}
              <div className="grid grid-cols-4 border-b border-zinc-800 bg-[#05060b] px-2 sm:px-6 gap-1 sm:gap-2">
                <button
                  onClick={() => handleTabChange('TELEMETRY')}
                  title={lang === 'en' ? 'Professional Summary & Key Strengths' : 'Resumen Profesional y Fortalezas Clave'}
                  className={`py-2.5 px-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'TELEMETRY'
                      ? 'border-[#00f0ff] text-[#00f0ff] bg-[#00f0ff]/10'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                  }`}
                >
                  <Cpu size={13} className="shrink-0" />
                  <span>{lang === 'en' ? '1. PROFILE' : '1. PERFIL'}</span>
                </button>

                <button
                  onClick={() => handleTabChange('EXPERIENCE')}
                  title={lang === 'en' ? 'Work Experience (Santa Fe, Avianca Express, NOVUX)' : 'Experiencia Laboral (Alcaldía Santa Fe, Avianca Express, NOVUX)'}
                  className={`py-2.5 px-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'EXPERIENCE'
                      ? 'border-[#FFE066] text-[#FFE066] bg-[#FFE066]/10'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                  }`}
                >
                  <Briefcase size={13} className="shrink-0" />
                  <span>{lang === 'en' ? '2. EXPERIENCE' : '2. EXPERIENCIA'}</span>
                </button>

                <button
                  onClick={() => handleTabChange('BADGES')}
                  title={lang === 'en' ? 'Certified Training (+920 Hours)' : 'Formación y Certificaciones (+920 Horas)'}
                  className={`py-2.5 px-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'BADGES'
                      ? 'border-[#a855f7] text-[#a855f7] bg-[#a855f7]/10'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                  }`}
                >
                  <Award size={13} className="shrink-0" />
                  <span>{lang === 'en' ? '3. TRAINING' : '3. FORMACIÓN'}</span>
                </button>

                <button
                  onClick={() => handleTabChange('PROJECTS_DASHBOARD')}
                  title={lang === 'en' ? 'Real Projects Built & Results' : 'Proyectos Reales Desarrollados y Resultados'}
                  className={`py-2.5 px-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'PROJECTS_DASHBOARD'
                      ? 'border-[#38bdf8] text-[#38bdf8] bg-[#38bdf8]/10'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                  }`}
                >
                  <BarChart3 size={13} className="shrink-0" />
                  <span>{lang === 'en' ? '4. PROJECTS' : '4. PROYECTOS'}</span>
                </button>
              </div>

              {/* Contenido Dinámico de las 5 Pestañas */}
              <div className="p-4 sm:p-6 overflow-y-auto flex-1 font-sans space-y-6">

                {/* ================================================================= */}
                {/* PESTAÑA 1: PERFIL PROFESIONAL, LOGROS Y HERRAMIENTAS              */}
                {/* ================================================================= */}
                {activeTab === 'TELEMETRY' && (
                  <div className="space-y-6 animate-in fade-in duration-200 text-left">
                    {/* SELECTOR DE PERFILES PARA RECLUTADORES */}
                    <div className="p-3 rounded-lg bg-black/80 border border-zinc-800 space-y-2.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-zinc-800/80 pb-2">
                        <div className="flex items-center gap-2">
                          <Layers2 size={15} className="text-[#00F0FF]" />
                          <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                            {lang === 'en' ? 'KEY ROLES' : 'ROLES CLAVE'}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-400">
                          {selectedProfileId === 'MASTER'
                            ? (lang === 'en' ? 'General Overview' : 'Vista General')
                            : (lang === 'en' ? `Role 0${selectedProfileId.replace('PERFIL_', '')}` : `Rol 0${selectedProfileId.replace('PERFIL_', '')}`)}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 font-mono text-[10.5px]">
                        <button
                          type="button"
                          onClick={() => {
                            sfx.playSelect();
                            setSelectedProfileId('MASTER');
                          }}
                          className={`p-2 rounded border text-left transition-all cursor-pointer flex flex-col justify-between ${
                            selectedProfileId === 'MASTER'
                              ? 'bg-[#00f0ff]/15 border-[#00f0ff] text-[#00f0ff] shadow-[0_0_12px_rgba(0,240,255,0.25)] font-bold'
                              : 'bg-black/50 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                          }`}
                        >
                          <span className="text-white font-bold truncate">★ {lang === 'en' ? 'GENERAL CV' : 'CV GENERAL'}</span>
                          <span className="text-[9px] text-[#00F0FF] mt-1">{lang === 'en' ? '3 Pillars + KPIs' : '3 Pilares + KPIs'}</span>
                        </button>

                        {specializedProfiles.map((p) => {
                          const isSelected = selectedProfileId === p.id;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => {
                                sfx.playSelect();
                                setSelectedProfileId(p.id as any);
                              }}
                              className={`p-2 rounded border text-left transition-all cursor-pointer flex flex-col justify-between ${
                                isSelected
                                  ? 'bg-white/10 font-bold shadow-sm'
                                  : 'bg-black/50 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                              }`}
                              style={isSelected ? { borderColor: p.primaryColor, color: p.primaryColor } : {}}
                            >
                              <span className="text-white font-bold truncate" title={p.targetRole}>
                                {p.shortTag}
                              </span>
                              <span className="text-[9px] mt-1 truncate" style={{ color: p.primaryColor }}>
                                {p.targetRole}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* VISTA SEGÚN PERFIL SELECCIONADO */}
                    {selectedProfileId === 'MASTER' ? (
                      /* 0. PANEL EJECUTIVO // PERFIL PROFESIONAL MAESTRO */
                      <div className="p-4 sm:p-5 rounded-lg bg-gradient-to-br from-[#0a0d18] via-[#070912] to-[#04060a] border border-[#00f0ff]/40 shadow-[0_0_35px_rgba(0,240,255,0.15)] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00f0ff]" />
                        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#FFE066]" />

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-2.5 mb-3.5">
                          <div className="flex items-center gap-2">
                            <User size={15} className="text-[#00f0ff]" />
                            <h2 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                              {lang === 'en' ? 'PROFESSIONAL SUMMARY · MULTIDISCIPLINARY PROFILE' : 'RESUMEN PROFESIONAL · PERFIL MULTIDISCIPLINARIO'}
                            </h2>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/40 text-emerald-400 font-bold">
                              {lang === 'en' ? '2 YEARS CONTINUOUS EXPERIENCE' : '2 AÑOS DE EXPERIENCIA CONTINUA'}
                            </span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#a855f7]/20 border border-[#a855f7]/50 text-[#a855f7] font-bold">
                              {lang === 'en' ? '+920H CERTIFIED TRAINING' : '+920H FORMACIÓN CERTIFICADA'}
                            </span>
                          </div>
                        </div>

                        <p className="text-xs sm:text-[13px] text-zinc-200 font-sans leading-relaxed mb-4">
                          {masterProfile.profileSummary}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-800/80">
                          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-zinc-300">
                            <span className="inline-flex items-center gap-1 text-[#00F0FF]">
                              <MapPin size={12} />
                              <span>{masterProfile.location}</span>
                            </span>
                            <span className="text-zinc-600">•</span>
                            <a href={`tel:${masterProfile.phoneClean}`} className="text-zinc-300 hover:text-white transition-colors">
                              {masterProfile.phone}
                            </a>
                            <span className="text-zinc-600">•</span>
                            <a href={`mailto:${masterProfile.email}`} className="text-cyan-300 hover:underline">
                              {masterProfile.email}
                            </a>
                          </div>

                          <button
                            onClick={handleDownloadMarkdown}
                            onMouseEnter={() => sfx.playHover()}
                            className="px-3.5 py-1.5 rounded bg-[#00F0FF]/20 hover:bg-[#00F0FF]/35 border border-[#00F0FF]/60 text-[#00F0FF] hover:text-white font-mono text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                          >
                            <Download size={13} />
                            <span>{lang === 'en' ? 'Download Master Profile (.MD)' : 'Descargar Perfil Maestro (.MD)'}</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* VISTA DE PERFIL ESPECIALIZADO POR SKILL (ATS 1-PÁGINA) */
                      (() => {
                        const activeProfile = specializedProfiles.find((p) => p.id === selectedProfileId);
                        if (!activeProfile) return null;
                        return (
                          <div 
                            className="p-4 sm:p-5 rounded-lg bg-[#080b14] border shadow-lg space-y-4 animate-in fade-in duration-150"
                            style={{ borderColor: `${activeProfile.primaryColor}60` }}
                          >
                            {/* Cabecera del Perfil Especializado */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 border-b border-zinc-800 pb-3">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <span 
                                    className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border"
                                    style={{
                                      color: activeProfile.primaryColor,
                                      borderColor: `${activeProfile.primaryColor}50`,
                                      backgroundColor: `${activeProfile.primaryColor}15`
                                    }}
                                  >
                                    {lang === 'en' ? `ROLE 0${activeProfile.number} · 1-PAGE RESUME (ATS)` : `ROL 0${activeProfile.number} · HOJA DE VIDA (1 PÁGINA)`}
                                  </span>
                                  <span className="text-[10.5px] font-mono text-zinc-400">
                                    {activeProfile.targetRole}
                                  </span>
                                </div>
                                <h3 className="text-sm sm:text-base font-serif font-bold text-white leading-snug">
                                  {activeProfile.titleRole}
                                </h3>
                              </div>

                              {/* Acciones de Descarga Directa */}
                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleDownloadSpecialized(activeProfile.mdFile, activeProfile.mdDownloadName)}
                                  className="px-3 py-1.5 rounded bg-[#00F0FF]/15 hover:bg-[#00F0FF]/30 border border-[#00F0FF]/50 text-[#00F0FF] hover:text-white font-mono text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                                  title={lang === 'en' ? 'Download Markdown version (.md)' : 'Descargar versión Markdown (.md)'}
                                >
                                  <Download size={12} />
                                  <span>{lang === 'en' ? 'Download .MD' : 'Descargar .MD'}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDownloadSpecialized(activeProfile.docxFile, activeProfile.docxDownloadName)}
                                  className="px-3 py-1.5 rounded bg-[#10b981]/15 hover:bg-[#10b981]/30 border border-[#10b981]/50 text-[#10b981] hover:text-white font-mono text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                                  title={lang === 'en' ? 'Download ATS Word version (.docx)' : 'Descargar versión ATS Word (.docx)'}
                                >
                                  <Download size={12} />
                                  <span>{lang === 'en' ? 'Download .DOCX ATS' : 'Descargar .DOCX ATS'}</span>
                                </button>
                              </div>
                            </div>

                            {/* Resumen Profesional Focalizado */}
                            <div className="p-3.5 rounded bg-black/60 border border-zinc-800/80">
                              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block mb-1.5 font-bold">
                                {lang === 'en' ? 'FOCUSED EXECUTIVE SUMMARY:' : 'RESUMEN PROFESIONAL ENFOCADO:'}
                              </span>
                              <p className="text-xs sm:text-[12.5px] text-zinc-200 font-sans leading-relaxed">
                                {activeProfile.summary}
                              </p>
                            </div>

                            {/* Grilla: Experiencia Focalizada & Proyectos Destacados */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                              {/* Experiencia Focalizada */}
                              <div className="p-3.5 rounded bg-black/60 border border-zinc-800/80 space-y-3">
                                <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#FFE066] flex items-center gap-1.5">
                                  <Briefcase size={13} />
                                  <span>{lang === 'en' ? 'WORK EXPERIENCE & FIELD MANAGEMENT:' : 'EXPERIENCIA LABORAL & GESTIÓN EN CAMPO:'}</span>
                                </span>
                                <div className="space-y-3">
                                  {activeProfile.experience.map((exp, eIdx) => (
                                    <div key={eIdx} className="border-l-2 border-zinc-700 pl-2.5 space-y-1">
                                      <div className="text-xs font-bold text-white">{exp.role}</div>
                                      <div className="text-[10px] font-mono text-zinc-400">{exp.company} • {exp.dates}</div>
                                      <ul className="space-y-1 mt-1 text-[11px] text-zinc-300 font-sans">
                                        {exp.bullets.map((b, bIdx) => (
                                          <li key={bIdx} className="leading-snug">
                                            <strong className="text-zinc-100">{b.prefix}</strong> {b.text}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Proyectos Técnicos & Competencias */}
                              <div className="space-y-3">
                                <div className="p-3.5 rounded bg-black/60 border border-zinc-800/80 space-y-2.5">
                                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#38BDF8] flex items-center gap-1.5">
                                    <Cpu size={13} />
                                    <span>{lang === 'en' ? 'PRODUCTION PROJECTS & ARCHITECTURES:' : 'PROYECTOS & ARQUITECTURAS EN PRODUCCIÓN:'}</span>
                                  </span>
                                  <div className="space-y-2">
                                    {activeProfile.projects.map((proj, pIdx) => (
                                      <div key={pIdx} className="p-2 rounded bg-zinc-900/60 border border-zinc-800 text-xs">
                                        <div className="font-bold text-white flex items-center justify-between">
                                          <span>{proj.name}</span>
                                          <span className="text-[9.5px] font-mono text-emerald-400">{proj.stack}</span>
                                        </div>
                                        <p className="text-[11px] text-zinc-300 mt-1 leading-snug">{proj.desc}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="p-3.5 rounded bg-black/60 border border-zinc-800/80">
                                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#A855F7] flex items-center gap-1.5 mb-2">
                                    <Terminal size={13} />
                                    <span>{lang === 'en' ? 'CORE ROLE COMPETENCIES:' : 'COMPETENCIAS CLAVE DEL ROL:'}</span>
                                  </span>
                                  <div className="space-y-1.5">
                                    {activeProfile.skills.map((sk, sIdx) => (
                                      <div key={sIdx} className="text-[11px] font-sans">
                                        <strong className="text-zinc-200 font-mono text-[10px] uppercase block sm:inline sm:mr-1">
                                          • {sk.category}:
                                        </strong>
                                        <span className="text-zinc-300">{sk.items}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })()
                    )}

                    {/* KPI STATS GRID (7 INDICADORES) */}
                    <div>
                      <div className="border-b border-zinc-800 pb-2 mb-3">
                        <span className="font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Gauge size={14} className="text-[#FFE066]" />
                          <span>{lang === 'en' ? 'CONSOLIDATED KEY METRICS (DATA & OPERATIONS)' : 'MÉTRICAS CLAVE CONSOLIDADAS (DATA & OPERACIONES)'}</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5 font-mono">
                        {masterProfile.kpiStats.map((kpi, idx) => (
                          <div 
                            key={idx} 
                            className="p-2.5 rounded-lg bg-black/60 border border-zinc-800 flex flex-col justify-between hover:border-zinc-700 transition-colors"
                          >
                            <span className="text-[9px] text-zinc-400 uppercase tracking-wider block mb-1 leading-tight">
                              {kpi.label}
                            </span>
                            <div className="text-sm sm:text-[15px] font-bold leading-tight" style={{ color: kpi.color }}>
                              {kpi.value}
                            </div>
                            <span className="text-[9.5px] text-zinc-400 font-sans mt-1 leading-tight">
                              {kpi.detail}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* LOS 3 PILARES ESTRATÉGICOS MAESTROS */}
                    <div>
                      <div className="border-b border-zinc-800 pb-2 mb-3">
                        <span className="font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Layers size={14} className="text-[#00F0FF]" />
                          <span>{lang === 'en' ? 'THE THREE STRATEGIC CAREER PILLARS' : 'LOS TRES PILARES ESTRATÉGICOS DE TRAYECTORIA'}</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 font-sans">
                        {masterProfile.pillars.map((pillar) => (
                          <div 
                            key={pillar.id}
                            className="p-4 rounded-lg bg-black/60 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col justify-between"
                            style={{ borderTopColor: pillar.color, borderTopWidth: '2px' }}
                          >
                            <div>
                              <div className="flex flex-col items-start gap-2 mb-3">
                                <span
                                  className="text-[10.5px] font-mono font-bold px-2.5 py-1 rounded border tracking-widest whitespace-nowrap"
                                  style={{
                                    color: pillar.color,
                                    borderColor: `${pillar.color}50`,
                                    backgroundColor: `${pillar.color}15`
                                  }}
                                >
                                  {pillar.badge}
                                </span>
                                <span className="text-[11px] font-mono text-emerald-400 font-semibold leading-snug">
                                  {pillar.metrics}
                                </span>
                              </div>

                              <h3 className="font-serif text-sm font-bold text-white mb-0.5">
                                {pillar.title}
                              </h3>
                              <p className="text-[11px] font-mono text-[#FFE066] mb-2">
                                {pillar.subtitle}
                              </p>
                              <p className="text-xs text-zinc-300 leading-relaxed mb-3">
                                {pillar.description}
                              </p>

                              <div className="space-y-1.5 pt-2 border-t border-zinc-800/80">
                                {pillar.bullets.map((bullet, bIdx) => (
                                  <div key={bIdx} className="flex items-start gap-1.5 text-xs text-zinc-300">
                                    <CheckCircle2 size={12} className="text-emerald-400 shrink-0 mt-0.5" />
                                    <span>{bullet}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* MATRIZ DE COMPETENCIAS TÉCNICAS */}
                    <div className="p-4 rounded-lg bg-[#070912] border border-zinc-800">
                      <div className="border-b border-zinc-800 pb-2 mb-3">
                        <span className="font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <CheckCircle size={14} className="text-[#10b981]" />
                          <span>{lang === 'en' ? 'VERIFIED TECHNICAL SKILLS & COMPETENCIES' : 'HABILIDADES Y COMPETENCIAS TÉCNICAS VERIFICADAS'}</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
                        {/* Liderazgo */}
                        <div className="p-3 rounded bg-black/50 border border-zinc-800/80">
                          <span className="font-mono text-[11px] font-bold text-[#00F0FF] block mb-2 uppercase">
                            • {lang === 'en' ? 'Leadership & Operations' : 'Liderazgo & Operaciones'}
                          </span>
                          <ul className="space-y-1 text-zinc-300">
                            {masterProfile.competencies.operations.map((c, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="text-[#00F0FF]">•</span>
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Datos & Programación */}
                        <div className="p-3 rounded bg-black/50 border border-zinc-800/80">
                          <span className="font-mono text-[11px] font-bold text-[#FFE066] block mb-2 uppercase">
                            • {lang === 'en' ? 'Data & Programming' : 'Datos & Programación'}
                          </span>
                          <ul className="space-y-1 text-zinc-300">
                            {masterProfile.competencies.programming.map((c, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="text-[#FFE066]">•</span>
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Estrategia & Negocios */}
                        <div className="p-3 rounded bg-black/50 border border-zinc-800/80">
                          <span className="font-mono text-[11px] font-bold text-[#10b981] block mb-2 uppercase">
                            • {lang === 'en' ? 'Strategy & Business' : 'Estrategia & Negocios'}
                          </span>
                          <ul className="space-y-1 text-zinc-300">
                            {masterProfile.competencies.strategy.map((c, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="text-[#10b981]">•</span>
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    {/* 1. TELEMETRÍA DE RITMO Y CAPACIDAD OPERATIVA DE TRABAJO */}
                    <div>
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-3">
                        <span className="font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Clock size={14} className="text-[#00f0ff]" />
                          <span>{lang === 'en' ? 'AVAILABILITY & WORK CAPACITY' : 'DISPONIBILIDAD Y DEDICACIÓN LABORAL'}</span>
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/70 border border-emerald-500/40 px-2 py-0.5 rounded">
                          {lang === 'en' ? 'IMMEDIATE AVAILABILITY' : 'DISPONIBILIDAD INMEDIATA'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                        {/* Semanal */}
                        <div className="p-3.5 rounded-lg bg-[#0a0d18] border border-[#00f0ff]/40">
                          <span className="text-[9.5px] text-zinc-400 uppercase block mb-1">
                            {lang === 'en' ? 'WEEKLY DEDICATION:' : 'DEDICACIÓN SEMANAL:'}
                          </span>
                          <div className="text-2xl font-bold text-[#00f0ff]">
                            44h – 48h <span className="text-xs text-zinc-400 font-normal">/ {lang === 'en' ? 'wk' : 'sem'}</span>
                          </div>
                          <p className="text-[11px] text-zinc-300 font-sans mt-1.5 leading-snug">
                            {lang === 'en'
                              ? 'Python development, report automation, data analysis, and operational coordination.'
                              : 'Desarrollo en Python, automatización de reportes, análisis de datos y coordinación operativa.'}
                          </p>
                        </div>

                        {/* Mensual */}
                        <div className="p-3.5 rounded-lg bg-[#0a0d18] border border-[#FFE066]/40">
                          <span className="text-[9.5px] text-zinc-400 uppercase block mb-1">
                            {lang === 'en' ? 'MONTHLY DELIVERY:' : 'ENTREGA MENSUAL:'}
                          </span>
                          <div className="text-2xl font-bold text-[#FFE066]">
                            ~180h – 195h <span className="text-xs text-zinc-400 font-normal">/ {lang === 'en' ? 'mo' : 'mes'}</span>
                          </div>
                          <p className="text-[11px] text-zinc-300 font-sans mt-1.5 leading-snug">
                            {lang === 'en'
                              ? 'Delivery of key improvements, database support, and measurable operational results.'
                              : 'Implementación de mejoras clave, soporte sobre bases de datos y entrega continua de resultados.'}
                          </p>
                        </div>

                        {/* Anual */}
                        <div className="p-3.5 rounded-lg bg-[#0a0d18] border border-[#10b981]/40">
                          <span className="text-[9.5px] text-zinc-400 uppercase block mb-1">
                            {lang === 'en' ? 'ANNUAL TRACK RECORD:' : 'COMPROMISO ANUAL:'}
                          </span>
                          <div className="text-2xl font-bold text-[#10b981]">
                            +2,160h <span className="text-xs text-zinc-400 font-normal">/ {lang === 'en' ? 'yr' : 'año'}</span>
                          </div>
                          <p className="text-[11px] text-zinc-300 font-sans mt-1.5 leading-snug">
                            {lang === 'en'
                              ? 'Proven track record in public operations, aviation standards, and custom software.'
                              : 'Experiencia continua comprobable en sector público, operaciones aeronáuticas y desarrollo de software.'}
                          </p>
                        </div>
                      </div>

                      {/* Banner de Impacto de Automatización */}
                      <div className="mt-3 p-2.5 rounded bg-emerald-950/20 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono">
                        <span className="text-zinc-300 flex items-center gap-1.5">
                          <Zap size={13} className="text-emerald-400" />
                          <span>{lang === 'en' ? 'MEASURABLE IMPACT:' : 'IMPACTO COMPROBADO:'}</span>
                        </span>
                        <span className="text-emerald-400 font-bold">
                          {lang === 'en'
                            ? 'Over 70% time saved on manual reporting through Python automation'
                            : 'Más del 70% de ahorro en tiempos de reporte gracias a la automatización de datos'}
                        </span>
                      </div>
                    </div>

                    {/* 2. SKILLS TÉCNICAS CON MÉTRICAS AUDITABLES Y VERIFICABLES */}
                    <div className="space-y-3">
                      <div className="border-b border-zinc-800 pb-2">
                        <span className="font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Target size={14} className="text-[#FFE066]" />
                          <span>{lang === 'en' ? 'CORE COMPETENCIES WITH PRODUCTION OUTCOME METRICS' : 'COMPETENCIAS CLAVE CON MÉTRICAS DE RESULTADOS EN PRODUCCIÓN'}</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 font-sans">
                        {/* Skill 1: Data Engineering */}
                        <div className="p-4 rounded-lg bg-black/60 border border-zinc-800 hover:border-[#00f0ff]/50 transition-colors">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-mono text-xs font-bold text-[#00f0ff]">
                              {lang === 'en' ? 'DATA ENGINEERING & ETL PIPELINES' : 'INGENIERÍA DE DATOS & PIPELINES ETL'}
                            </span>
                            <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">
                              {lang === 'en' ? '+131K RECORDS' : '+131K REGISTROS'}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-300 leading-relaxed mb-2.5">
                            {lang === 'en'
                              ? 'Design and deployment of ingestion, cleaning, and sanitization pipelines for territorial and commercial data. Query latency optimized to <180ms via spatial indexing in PostgreSQL/PostGIS.'
                              : 'Diseño y ejecución de pipelines de absorción, limpieza y depuración de datos territoriales y comerciales. Latencia de consulta optimizada a <180ms mediante indexación espacial en PostgreSQL/PostGIS.'}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {(lang === 'en'
                              ? ['Python Core', 'PostgreSQL / PostGIS', 'Pandas', 'Pydantic', 'Asyncio', 'Automated ETL']
                              : ['Python Core', 'PostgreSQL / PostGIS', 'Pandas', 'Pydantic', 'Asyncio', 'ETL Automatizado']
                            ).map((t, idx) => (
                              <span key={idx} className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Skill 2: Scraping & Harvesting */}
                        <div className="p-4 rounded-lg bg-black/60 border border-zinc-800 hover:border-red-400/50 transition-colors">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-mono text-xs font-bold text-red-400">
                              {lang === 'en' ? 'WEB SCRAPING & MARKET INTELLIGENCE' : 'WEB SCRAPING & MINERÍA DE MERCADO'}
                            </span>
                            <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">
                              99.98% UPTIME
                            </span>
                          </div>
                          <p className="text-xs text-zinc-300 leading-relaxed mb-2.5">
                            {lang === 'en'
                              ? 'Continuous commercial data collection infrastructure across domains shielded by Cloudflare and anti-bot systems. Native C parser (libxml2) in RAM for minimal resource footprint and zero blocks.'
                              : 'Infraestructura de recolección continua de datos comerciales sobre sitios protegidos por Cloudflare/DataDome. Parser nativo en C (libxml2) en memoria RAM para consumo mínimo de recursos y 0 bloqueos.'}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {(lang === 'en'
                              ? ['libxml2 in RAM', 'Selenium Headless', 'FastAPI', 'Stealth Proxies', 'L7 Data Lake']
                              : ['libxml2 en RAM', 'Selenium Headless', 'FastAPI', 'Stealth Proxies', 'Data Lake L7']
                            ).map((t, idx) => (
                              <span key={idx} className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Skill 3: Frontend & 3D WebGL */}
                        <div className="p-4 rounded-lg bg-black/60 border border-zinc-800 hover:border-[#38bdf8]/50 transition-colors">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-mono text-xs font-bold text-[#38bdf8]">
                              {lang === 'en' ? 'REACT FRONTEND & INTERACTIVE 3D VISUALIZATION' : 'FRONTEND REACT & VISUALIZACIÓN INTERACTIVA'}
                            </span>
                            <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">
                              {lang === 'en' ? 'SUSTAINED 60 FPS' : '60 FPS CONSTANTES'}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-300 leading-relaxed mb-2.5">
                            {lang === 'en'
                              ? 'Engineering high-speed analytical dashboards and executive interfaces in React 19 and TypeScript. Digital twins and 3D hemicycles rendered at stable 60 FPS over WebGL 2.0 and Three.js.'
                              : 'Construcción de interfaces tácticas y tableros analíticos de alta velocidad en React 19 y TypeScript. Gemelos digitales y hemiciclos 3D renderizados a 60 FPS estables sobre WebGL 2.0 y Three.js.'}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {['React 19', 'TypeScript', 'Three.js 3D', 'WebGL 2.0', 'Vite 8', 'Tailwind CSS'].map((t, idx) => (
                              <span key={idx} className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Skill 4: Territorial & BI */}
                        <div className="p-4 rounded-lg bg-black/60 border border-zinc-800 hover:border-emerald-400/50 transition-colors">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-mono text-xs font-bold text-emerald-400">
                              {lang === 'en' ? 'BUSINESS INTELLIGENCE & TERRITORIAL ANALYTICS' : 'BUSINESS INTELLIGENCE & ANALÍTICA TERRITORIAL'}
                            </span>
                            <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">
                              {lang === 'en' ? '245K m² AUDITED' : '245K m² AUDITADOS'}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-300 leading-relaxed mb-2.5">
                            {lang === 'en'
                              ? 'Hands-on field experience coordinating operational crews and centralizing +131,000 logs in Looker Studio dashboards with sub-meter geocoding for leadership decision-making.'
                              : 'Experiencia real en campo coordinando equipos y centralizando más de 131.000 reportes en cuadros de mando de Looker Studio con georreferenciación sub-métrica para decisiones gerenciales.'}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {(lang === 'en'
                              ? ['Looker Studio', 'Territorial Analytics', 'Geocoding', 'Institutional Auditing']
                              : ['Looker Studio', 'Analítica Territorial', 'Georreferenciación', 'Auditoría Institucional']
                            ).map((t, idx) => (
                              <span key={idx} className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 3. STACK TECNOLÓGICO DOMINADO (ORGANIZADO POR CAPAS PROFESIONALES) */}
                    <div className="space-y-3">
                      <div className="border-b border-zinc-800 pb-2">
                        <span className="font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Terminal size={14} className="text-[#a855f7]" />
                          <span>{lang === 'en' ? 'PRODUCTION TECH STACK (TOOLS & ENVIRONMENT)' : 'STACK TECNOLÓGICO DE PRODUCCIÓN (HERRAMIENTAS & ENTORNO)'}</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 font-mono text-xs">
                        {/* Capa 1 */}
                        <div className="p-3 rounded bg-[#0a0d18] border border-zinc-800">
                          <span className="text-[10px] text-[#00f0ff] font-bold block mb-1.5">{lang === 'en' ? 'CORE LANGUAGES:' : 'LENGUAJES CORE:'}</span>
                          <ul className="space-y-1 text-zinc-300 text-[11px]">
                            <li>• {lang === 'en' ? 'Python (Advanced)' : 'Python (Avanzado)'}</li>
                            <li>• SQL (PostgreSQL)</li>
                            <li>• TypeScript / JS</li>
                            <li>• {lang === 'en' ? 'C (native libxml2)' : 'C (libxml2 nativo)'}</li>
                          </ul>
                        </div>

                        {/* Capa 2 */}
                        <div className="p-3 rounded bg-[#0a0d18] border border-zinc-800">
                          <span className="text-[10px] text-[#FFE066] font-bold block mb-1.5">FRAMEWORKS &amp; UI:</span>
                          <ul className="space-y-1 text-zinc-300 text-[11px]">
                            <li>• React 19 &amp; Vite 8</li>
                            <li>• Three.js (WebGL 2.0)</li>
                            <li>• Tailwind CSS</li>
                            <li>• Recharts / D3.js</li>
                          </ul>
                        </div>

                        {/* Capa 3 */}
                        <div className="p-3 rounded bg-[#0a0d18] border border-zinc-800">
                          <span className="text-[10px] text-emerald-400 font-bold block mb-1.5">BACKEND &amp; DATA:</span>
                          <ul className="space-y-1 text-zinc-300 text-[11px]">
                            <li>• FastAPI &amp; Asyncio</li>
                            <li>• Pandas &amp; NumPy</li>
                            <li>• {lang === 'en' ? 'Spatial PostGIS' : 'PostGIS Espacial'}</li>
                            <li>• Selenium &amp; Pydantic</li>
                          </ul>
                        </div>

                        {/* Capa 4 */}
                        <div className="p-3 rounded bg-[#0a0d18] border border-zinc-800">
                          <span className="text-[10px] text-[#a855f7] font-bold block mb-1.5">{lang === 'en' ? 'TOOLS & AI:' : 'HERRAMIENTAS & IA:'}</span>
                          <ul className="space-y-1 text-zinc-300 text-[11px]">
                            <li>• Git &amp; GitHub</li>
                            <li>• Looker Studio BI</li>
                            <li>• Qwen Local (Vulkan)</li>
                            <li>• Linux / Bash CLI</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'PROJECTS_DASHBOARD' && (
                  <div className="space-y-6 animate-in fade-in duration-200 text-left">
                    {/* 1. PRIMERO: LOS 6 PROYECTOS EXPLICADOS EN LENGUAJE CLARO */}
                    <div className="space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-2">
                        <div className="flex items-center gap-2">
                          <Layers2 size={15} className="text-[#38bdf8]" />
                          <h3 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                            {lang === 'en' ? 'LIVE PROJECTS EXPLAINED (CLICK ONE TO SEE DETAILS)' : 'PROYECTOS REALES EXPLICADOS (HAZ CLIC PARA VER EL DETALLE)'}
                          </h3>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/70 border border-emerald-500/40 px-2 py-0.5 rounded">
                          {lang === 'en' ? '6 LIVE SOLUTIONS' : '6 SOLUCIONES FUNCIONANDO'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 font-sans">
                        {projectsTelemetry.map((p) => {
                          const isSelected = selectedProjectId === p.id;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => {
                                sfx.playSelect();
                                setSelectedProjectId(p.id);
                              }}
                              className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                                isSelected
                                  ? 'bg-[#0e1224] border-[#38bdf8] shadow-[0_0_18px_rgba(56,189,248,0.22)]'
                                  : 'bg-black/60 border-zinc-800 hover:border-zinc-600'
                              }`}
                              style={{ borderTopColor: p.primaryColor, borderTopWidth: '2px' }}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                  <span className="font-serif text-sm font-bold text-white">
                                    {p.shortName}
                                  </span>
                                  <span
                                    className="font-mono text-[9.5px] font-bold px-1.5 py-0.5 rounded border whitespace-nowrap"
                                    style={{
                                      color: p.primaryColor,
                                      borderColor: `${p.primaryColor}50`,
                                      backgroundColor: `${p.primaryColor}15`
                                    }}
                                  >
                                    {p.totalHours} h
                                  </span>
                                </div>
                                <p className="text-[11px] font-mono text-[#FFE066] mb-1.5">
                                  {p.fullName}
                                </p>
                                <p className="text-xs text-zinc-300 leading-relaxed">
                                  {p.deliverable}
                                </p>
                              </div>
                              <span className="text-[10px] font-mono text-emerald-400 font-semibold pt-2 border-t border-zinc-800/80 block">
                                ✓ {p.badgeEfficiency}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2. DETALLE EXPLICADO DEL PROYECTO SELECCIONADO */}
                    <div className="p-4 rounded-lg bg-[#070914] border border-zinc-800 text-left space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span 
                            className="font-mono text-xs font-bold px-2 py-0.5 rounded border whitespace-nowrap"
                            style={{
                              color: activeProject.primaryColor,
                              borderColor: `${activeProject.primaryColor}50`,
                              backgroundColor: `${activeProject.primaryColor}15`
                            }}
                          >
                            {activeProject.shortName}
                          </span>
                          <h4 className="font-serif text-sm font-bold text-white">
                            {activeProject.fullName}
                          </h4>
                        </div>
                        <span className="font-mono text-[10px] text-emerald-400 font-bold bg-emerald-950/70 border border-emerald-500/40 px-2 py-0.5 rounded self-start sm:self-auto">
                          {activeProject.badgeEfficiency}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
                        <div className="p-3 rounded bg-black/60 border border-zinc-800">
                          <span className="font-mono text-[10px] text-[#FFE066] font-bold block mb-1 uppercase">
                            {lang === 'en' ? `1. HOW WE PLANNED IT (${activeProject.conceptHours} Hours)` : `1. CÓMO SE PLANEÓ (${activeProject.conceptHours} Horas)`}
                          </span>
                          <p className="text-zinc-300 leading-relaxed">
                            {activeProject.conceptDetails}
                          </p>
                        </div>

                        <div className="p-3 rounded bg-black/60 border border-zinc-800">
                          <span className="font-mono text-[10px] text-[#00f0ff] font-bold block mb-1 uppercase">
                            {lang === 'en' ? `2. HOW WE BUILT IT (${activeProject.materializeHours} Hours)` : `2. CÓMO SE CONSTRUYÓ (${activeProject.materializeHours} Horas)`}
                          </span>
                          <p className="text-zinc-300 leading-relaxed">
                            {activeProject.materializeDetails}
                          </p>
                        </div>
                      </div>

                      <div className="p-3 rounded bg-black/60 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
                        <div>
                          <span className="text-[10px] text-zinc-400 block uppercase mb-1">
                            {lang === 'en' ? 'MAIN RESULT DELIVERED:' : 'QUÉ LOGRA ESTE PROYECTO:'}
                          </span>
                          <span className="text-zinc-200 font-sans font-medium">
                            {activeProject.deliverable}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1 shrink-0">
                          {activeProject.techStack.map((tech, tIdx) => (
                            <span key={tIdx} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-300 font-mono">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* 3. ABAJO: RESUMEN DE TIEMPO INVERTIDO Y GRÁFICA COMPARATIVA (LENGUAJE AMIGABLE) */}
                    <div className="p-4 rounded-lg bg-[#070914] border border-[#38bdf8]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <BarChart3 size={15} className="text-[#38bdf8]" />
                          <h3 className="font-mono text-xs font-bold text-[#38bdf8] uppercase tracking-wider">
                            {lang === 'en' ? 'TIME & DEDICATION SUMMARY · 6 LIVE PROJECTS' : 'RESUMEN DE TIEMPO Y DEDICACIÓN · 6 PROYECTOS EN VIVO'}
                          </h3>
                        </div>
                        <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                          {lang === 'en'
                            ? <span>Real hours invested in <b>Planning &amp; Design</b> vs. <b>Development &amp; Launch</b> across all 6 solutions.</span>
                            : <span>Horas reales dedicadas a <b>Diseño y Planeación</b> frente a <b>Desarrollo y Puesta en Marcha</b> en las 6 soluciones.</span>}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 font-mono text-[10.5px]">
                        <span className="bg-emerald-950/70 border border-emerald-500/40 text-emerald-400 px-2 py-1 rounded font-bold">
                          {lang === 'en' ? '100% BUILT & RUNNING' : '100% EN FUNCIONAMIENTO'}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono">
                      <div className="p-3 rounded bg-black/70 border border-zinc-800">
                        <span className="text-[9.5px] text-zinc-400 block uppercase">
                          {lang === 'en' ? 'HOURS INVESTED:' : 'HORAS INVERTIDAS:'}
                        </span>
                        <strong className="text-white text-lg font-bold block mt-0.5">{totalCoreProjectsHours} h</strong>
                        <span className="text-[9.5px] text-zinc-400">
                          {lang === 'en' ? '6 Solutions Built End-to-End' : '6 soluciones creadas desde cero'}
                        </span>
                      </div>

                      <div className="p-3 rounded bg-black/70 border border-zinc-800">
                        <span className="text-[9.5px] text-[#FFE066] block uppercase">
                          {lang === 'en' ? 'PLANNING & DESIGN:' : 'DISEÑO Y PLANEACIÓN:'}
                        </span>
                        <strong className="text-[#FFE066] text-lg font-bold block mt-0.5">{totalConceptHours} h</strong>
                        <span className="text-[9.5px] text-zinc-400">
                          {lang === 'en' ? '27.9% Research & Solution Design' : '27.9% investigación y diseño'}
                        </span>
                      </div>

                      <div className="p-3 rounded bg-black/70 border border-zinc-800">
                        <span className="text-[9.5px] text-[#00f0ff] block uppercase">
                          {lang === 'en' ? 'DEVELOPMENT & LAUNCH:' : 'DESARROLLO Y PRUEBAS:'}
                        </span>
                        <strong className="text-[#00f0ff] text-lg font-bold block mt-0.5">{totalMaterializeHours} h</strong>
                        <span className="text-[9.5px] text-zinc-400">
                          {lang === 'en' ? '72.1% Coding, Testing & Delivery' : '72.1% programación y publicación'}
                        </span>
                      </div>

                      <div className="p-3 rounded bg-black/70 border border-zinc-800">
                        <span className="text-[9.5px] text-emerald-400 block uppercase">
                          {lang === 'en' ? 'TIME SAVED:' : 'MEJORA EN TIEMPOS:'}
                        </span>
                        <strong className="text-emerald-400 text-lg font-bold block mt-0.5">+64.8%</strong>
                        <span className="text-[9.5px] text-zinc-400">
                          {lang === 'en' ? 'Faster Delivery, Less Manual Work' : 'Entregas más rápidas y ordenadas'}
                        </span>
                      </div>
                    </div>

                    {/* GRÁFICA COMPARATIVA DE HORAS */}
                    <div className="p-4 rounded-lg bg-[#070912] border border-zinc-800 relative overflow-hidden">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800/80 pb-2 mb-4 font-mono text-xs">
                        <span className="text-white font-bold flex items-center gap-1.5">
                          <Layers2 size={13} className="text-[#38bdf8]" />
                          <span>
                            {lang === 'en'
                              ? 'TIME SPENT PER PROJECT: PLANNING VS. DEVELOPMENT'
                              : 'TIEMPO POR PROYECTO: DISEÑO VS. DESARROLLO'}
                          </span>
                        </span>
                        <div className="flex items-center gap-3 text-[10px]">
                          <span className="flex items-center gap-1 text-[#FFE066]">
                            <span className="w-2.5 h-2.5 rounded-sm bg-[#FFE066]/80" />
                            <span>{lang === 'en' ? 'Planning & Design' : 'Diseño'}</span>
                          </span>
                          <span className="flex items-center gap-1 text-[#00f0ff]">
                            <span className="w-2.5 h-2.5 rounded-sm bg-[#00f0ff]/80" />
                            <span>{lang === 'en' ? 'Development' : 'Desarrollo'}</span>
                          </span>
                        </div>
                      </div>

                      <div className="space-y-3 font-mono">
                        {projectsTelemetry.map((p) => {
                          const isSelected = selectedProjectId === p.id;
                          const maxHours = 250;
                          const conceptWidthPct = (p.conceptHours / maxHours) * 100;
                          const materializeWidthPct = (p.materializeHours / maxHours) * 100;

                          return (
                            <div 
                              key={p.id}
                              onClick={() => {
                                sfx.playSelect();
                                setSelectedProjectId(p.id);
                              }}
                              className={`p-2.5 rounded transition-all cursor-pointer border ${
                                isSelected 
                                  ? 'bg-[#0e1224] border-[#38bdf8] shadow-[0_0_20px_rgba(56,189,248,0.2)]' 
                                  : 'bg-black/50 border-zinc-900 hover:border-zinc-700'
                              }`}
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs mb-1.5 gap-1">
                                <div className="flex items-center gap-2">
                                  <span className={`font-bold ${isSelected ? 'text-white' : 'text-zinc-300'}`}>
                                    {p.shortName}
                                  </span>
                                  <span className="text-[10px] text-zinc-400 hidden md:inline truncate max-w-xs">
                                    — {p.fullName}
                                  </span>
                                </div>

                                <div className="flex items-center gap-3 text-[10px] text-zinc-400">
                                  <span>{lang === 'en' ? 'Design:' : 'Diseño:'} <b className="text-[#FFE066]">{p.conceptHours}h</b></span>
                                  <span>{lang === 'en' ? 'Build:' : 'Desarrollo:'} <b className="text-[#00f0ff]">{p.materializeHours}h</b></span>
                                  <span className="text-white font-bold">Total: {p.totalHours}h</span>
                                </div>
                              </div>

                              <div className="w-full h-3 bg-zinc-950 rounded overflow-hidden flex border border-zinc-800">
                                <div 
                                  style={{ width: `${conceptWidthPct}%` }}
                                  className="h-full bg-gradient-to-r from-amber-500 to-amber-400 transition-all duration-500"
                                  title={`${lang === 'en' ? 'Planning & Design' : 'Diseño y Planeación'}: ${p.conceptHours}h`}
                                />
                                <div 
                                  style={{ 
                                    width: `${materializeWidthPct}%`,
                                    backgroundColor: p.primaryColor
                                  }}
                                  className="h-full opacity-90 transition-all duration-500"
                                  title={`${lang === 'en' ? 'Development' : 'Desarrollo'}: ${p.materializeHours}h`}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* ================================================================= */}
                {/* PESTAÑA 3: EXPERIENCIA DEMOSTRABLE (ALCALDÍA LOCAL SANTA FE)       */}
                {/* ================================================================= */}
                {activeTab === 'EXPERIENCE' && (
                  <div className="space-y-6 animate-in fade-in duration-200 text-left">
                    {/* ENTIDAD 1: ALCALDÍA LOCAL DE SANTA FE */}
                    <div className="p-4 sm:p-5 rounded-lg bg-[#0e101a] border border-[#FFE066]/40 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                        <div className="flex items-center gap-2">
                          <MapPin size={16} className="text-[#FFE066]" />
                          <div>
                            <h3 className="font-mono text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                              {lang === 'en'
                                ? 'Santa Fe Local Development Fund (Santa Fe Mayor\'s Office)'
                                : 'Fondo de Desarrollo Local de Santa Fe (Alcaldía Local de Santa Fe)'}
                            </h3>
                            <span className="text-[10px] font-mono text-zinc-400">
                              {lang === 'en'
                                ? 'Bogota D.C., Colombia • Official Filing No. 20265320571351'
                                : 'Bogotá D.C., Colombia • Radicado Oficial No. 20265320571351'}
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-[#FFE066] font-bold bg-[#FFE066]/10 border border-[#FFE066]/30 px-2.5 py-1 rounded w-fit">
                          {lang === 'en' ? 'Total: 1 Year, 11 Months & 11 Days' : 'Total: 1 Año, 11 Meses y 11 Días'}
                        </span>
                      </div>

                      {/* Roles en Santa Fe */}
                      <div className="space-y-3.5">
                        {/* Rol 1: Coordinador y Analista */}
                        <div className="p-3.5 rounded bg-black/50 border border-zinc-800">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                            <h4 className="text-sm font-serif font-bold text-white">
                              {lang === 'en'
                                ? 'Technical Operations Coordinator & Territorial Data Analyst'
                                : 'Coordinador Técnico Operativo & Analista de Datos Territorial'}
                            </h4>
                            <span className="text-[10.5px] font-mono text-[#FFE066] font-bold">
                              {lang === 'en' ? 'December 2024 – Present' : 'Diciembre 2024 – Actualidad'}
                            </span>
                          </div>
                          <ul className="space-y-2 text-xs text-zinc-300 font-sans">
                            <li className="flex items-start gap-2">
                              <span className="text-[#FFE066] font-bold mt-0.5">•</span>
                              {lang === 'en' ? (
                                <span><strong className="text-white">Human &amp; Territorial Leadership:</strong> Coordinated 60 field agents for Inspection, Surveillance, and Control (IVC), civic coexistence, and public space recovery across UPZ 91, 92, and 93 (urban corridor with over 1.2M daily commuting population).</span>
                              ) : (
                                <span><strong className="text-white">Liderazgo Humano y Territorial:</strong> Coordiné en terreno a 60 gestores territoriales para acciones de Inspección, Vigilancia y Control (IVC), convivencia ciudadana y recuperación de espacio público en las UPZ 91, 92 y 93 (área con más de 1.2M de población flotante diaria).</span>
                              )}
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-[#FFE066] font-bold mt-0.5">•</span>
                              {lang === 'en' ? (
                                <span><strong className="text-white">Data Engineering &amp; ETL Automation:</strong> Designed and implemented Python pipelines (Pandas, Regex) that processed and structured over 131,000 unstructured operational interactions and audited the recovery of 245,000 m² of public space, reducing technical consolidation times by over 70%.</span>
                              ) : (
                                <span><strong className="text-white">Ingeniería de Datos y Automatización ETL:</strong> Diseñé e implementé pipelines en Python (Pandas, Regex) que procesaron y estructuraron más de 131.000 interacciones operativas no estructuradas y auditaron la recuperación de 245.000 m² de espacio público, reduciendo los tiempos de consolidación técnica en más de un 70%.</span>
                              )}
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-[#FFE066] font-bold mt-0.5">•</span>
                              {lang === 'en' ? (
                                <span><strong className="text-white">BI Monitoring &amp; Data Quality (MIPG):</strong> Structured sanitization matrices that reduced operational inconsistencies from 8,000 raw records to 5,000 clean entries and built Looker Studio &amp; Advanced Excel dashboards for institutional decision-making.</span>
                              ) : (
                                <span><strong className="text-white">Monitoreo BI &amp; Calidad de Datos (MIPG):</strong> Estructuré matrices de depuración que redujeron inconsistencias operativas de 8.000 a 5.000 registros saneados y desarrollé tableros en Looker Studio y Excel Avanzado para la toma de decisiones en mesas institucionales.</span>
                              )}
                            </li>
                          </ul>
                        </div>

                        {/* Rol 2: Gestor */}
                        <div className="p-3.5 rounded bg-black/50 border border-zinc-800">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                            <h4 className="text-sm font-serif font-bold text-white">
                              {lang === 'en'
                                ? 'Security & Citizen Coexistence Agent'
                                : 'Gestor de Seguridad y Convivencia Ciudadana'}
                            </h4>
                            <span className="text-[10.5px] font-mono text-zinc-400">
                              {lang === 'en' ? 'December 2024 – September 2025' : 'Diciembre 2024 – Septiembre 2025'}
                            </span>
                          </div>
                          <ul className="space-y-1.5 text-xs text-zinc-300 font-sans">
                            <li className="flex items-start gap-2">
                              <span className="text-[#FFE066] font-bold mt-0.5">•</span>
                              {lang === 'en' ? (
                                <span><strong className="text-white">Field Inspection &amp; Mediation:</strong> Direct execution of verification tours and community mediation to preserve public order, field census, and prevention of unauthorized occupation.</span>
                              ) : (
                                <span><strong className="text-white">Inspección en Terreno y Mediación:</strong> Ejecución directa de recorridos de verificación y mediación comunitaria para la preservación del orden, censo en campo y prevención de ocupaciones indebidas.</span>
                              )}
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-[#FFE066] font-bold mt-0.5">•</span>
                              {lang === 'en' ? (
                                <span><strong className="text-white">Primary Data Collection:</strong> Street-level data gathering and systematization that fed preventive risk diagnostics and territorial risk maps.</span>
                              ) : (
                                <span><strong className="text-white">Levantamiento de Información Primaria:</strong> Recolección y sistematización de datos en calle que nutrieron los diagnósticos preventivos y mapas de riesgo territorial de la localidad.</span>
                              )}
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Desglose de los 5 Contratos CPS */}
                      <div className="pt-2">
                        <span className="text-[10.5px] font-mono text-zinc-400 uppercase tracking-wider block mb-2 font-bold">
                          {lang === 'en' ? 'CONTRACTUAL TRACEABILITY BY CPS (5 AUDITABLE PHASES):' : 'TRAZABILIDAD CONTRACTUAL POR CPS (5 FASES AUDITABLES):'}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2">
                          {contractsList.map((c, idx) => (
                            <div key={idx} className="p-2.5 rounded bg-black/70 border border-zinc-800/80 text-left flex flex-col justify-between">
                              <div>
                                <div className="text-[11px] font-mono font-bold text-[#FFE066]">{c.code}</div>
                                <div className="text-[9.5px] font-mono text-zinc-400 mb-1">{c.period}</div>
                                <div className="text-[10px] font-bold text-white mb-1 leading-snug">{c.role}</div>
                                <div className="text-[9.5px] text-zinc-300 leading-snug line-clamp-3">{c.impact}</div>
                              </div>
                              <div className="text-[9px] font-mono text-emerald-400 mt-1.5 pt-1 border-t border-zinc-800/80 truncate">{c.tag}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* ENTIDAD 2: AVIANCA EXPRESS */}
                    <div className="p-4 sm:p-5 rounded-lg bg-[#0a0d18] border border-[#00f0ff]/40 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                        <div className="flex items-center gap-2">
                          <ShieldCheck size={16} className="text-[#00f0ff]" />
                          <div>
                            <h3 className="font-mono text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                              {lang === 'en'
                                ? 'Avianca Express | El Dorado International Airport'
                                : 'Avianca Express | Aeropuerto Internacional El Dorado'}
                            </h3>
                            <span className="text-[10px] font-mono text-zinc-400">
                              {lang === 'en'
                                ? 'Bogota D.C., Colombia • High-Precision Aviation Operations'
                                : 'Bogotá D.C., Colombia • Operaciones Aeronáuticas de Alta Precisión'}
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-[#00f0ff] font-bold bg-[#00f0ff]/10 border border-[#00f0ff]/30 px-2.5 py-1 rounded w-fit">
                          {lang === 'en' ? 'Oct 2022 – May 2023' : 'Octubre 2022 – Mayo 2023'}
                        </span>
                      </div>

                      <div className="p-3.5 rounded bg-black/50 border border-zinc-800">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                          <h4 className="text-sm font-serif font-bold text-white">
                            {lang === 'en'
                              ? 'Ground Operations Agent'
                              : 'Agente de Operaciones Terrestres'}
                          </h4>
                          <span className="text-[10.5px] font-mono text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                            {lang === 'en' ? '100.00% SMS / AVSEC SCORE' : 'CALIFICACIÓN 100.00% SMS / AVSEC'}
                          </span>
                        </div>
                        <ul className="space-y-2 text-xs text-zinc-300 font-sans">
                          <li className="flex items-start gap-2">
                            <span className="text-[#00f0ff] font-bold mt-0.5">•</span>
                            {lang === 'en' ? (
                              <span><strong className="text-white">Operational Safety (SMS):</strong> Strict management of ramp safety protocols and ground operations under international aviation standards, certified with a 100.00% score in Safety Management Systems.</span>
                            ) : (
                              <span><strong className="text-white">Seguridad Operacional (SMS):</strong> Gestión estricta de protocolos de seguridad en rampa y operaciones terrestres bajo estándares aeronáuticos internacionales, certificado con calificación de 100.00% en Safety Management System.</span>
                            )}
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-[#00f0ff] font-bold mt-0.5">•</span>
                            {lang === 'en' ? (
                              <span><strong className="text-white">Regulatory Compliance &amp; Corporate Ethics:</strong> Strict application of anti-corruption regulations (FCPA), AVSEC airport security protocols (100% score), and special passenger/baggage logistics.</span>
                            ) : (
                              <span><strong className="text-white">Cumplimiento Normativo y Ética Corporativa:</strong> Aplicación estricta de normatividad anticorrupción (FCPA), protocolos de seguridad aeroportuaria AVSEC (100% calificación) y manejo logístico de pasajeros y equipajes especiales.</span>
                            )}
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* ENTIDAD 3: NOVUX D&D */}
                    <div className="p-4 sm:p-5 rounded-lg bg-[#070c10] border border-[#10b981]/40 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                        <div className="flex items-center gap-2">
                          <Cpu size={16} className="text-[#10b981]" />
                          <div>
                            <h3 className="font-mono text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                              {lang === 'en' ? 'NOVUX D&D / Independent Consultant' : 'NOVUX D&D / Consultor Independiente'}
                            </h3>
                            <span className="text-[10px] font-mono text-zinc-400">
                              {lang === 'en' ? 'Software Factory, Data Analytics & Digital Automation' : 'Software Factory, Data Analytics & Automatización Digital'}
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-[#10b981] font-bold bg-[#10b981]/10 border border-[#10b981]/30 px-2.5 py-1 rounded w-fit">
                          {lang === 'en' ? '2020 – Present' : '2020 – Actualidad'}
                        </span>
                      </div>

                      <div className="p-3.5 rounded bg-black/50 border border-zinc-800">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                          <h4 className="text-sm font-serif font-bold text-white">
                            {lang === 'en'
                              ? 'Software Developer, Automation & Digital Solutions'
                              : 'Desarrollador de Software, Automatización y Soluciones Digitales'}
                          </h4>
                          <span className="text-[10.5px] font-mono text-cyan-300 font-bold">
                            {lang === 'en' ? '3 PLATFORMS IN PRODUCTION' : '3 PLATAFORMAS EN PRODUCCIÓN'}
                          </span>
                        </div>
                        <ul className="space-y-2 text-xs text-zinc-300 font-sans">
                          <li className="flex items-start gap-2">
                            <span className="text-[#10b981] font-bold mt-0.5">•</span>
                            {lang === 'en' ? (
                              <span><strong className="text-white">Production Systems Engineering:</strong> Design and deployment of modular platforms: ARES Scraper (resilient web extraction with 98.4% effectiveness and anti-bot bypass), NOVUX PCD (multi-store commercial pricing normalizer terminal), and NOVUX COT (logistics control tool and tactical personnel digital twin).</span>
                            ) : (
                              <span><strong className="text-white">Construcción de Sistemas en Producción:</strong> Diseño y despliegue de plataformas modulares: ARES Scraper (extracción web resiliente con 98.4% de efectividad y bypass antibot), NOVUX PCD (terminal de normalización de datos comerciales multitienda) y NOVUX COT (herramienta de control logístico y gemelo digital táctico de personal).</span>
                            )}
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-[#10b981] font-bold mt-0.5">•</span>
                            {lang === 'en' ? (
                              <span><strong className="text-white">E-Commerce &amp; Digital Strategy:</strong> Structuring commercial platforms and lightweight interactive catalogs integrated with conversational gateways (WhatsApp Business API).</span>
                            ) : (
                              <span><strong className="text-white">Desarrollo E-Commerce y Estrategia Digital:</strong> Estructuración de plataformas comerciales y catálogos interactivos ligeros con conexión a pasarelas conversacionales (WhatsApp Business API).</span>
                            )}
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* ================================================================= */}
                {/* PESTAÑA 4: INVENTARIO MAESTRO DE CERTIFICACIONES (+920 HORAS)      */}
                {/* ================================================================= */}
                {activeTab === 'BADGES' && (
                  <div className="space-y-4 animate-in fade-in duration-200 text-left">
                    {/* Header Oficial Verificado */}
                    <div className="p-4 rounded-lg bg-[#0e101a] border border-[#a855f7]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Award size={16} className="text-[#a855f7]" />
                          <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                            {lang === 'en'
                              ? 'CERTIFICATIONS & CONTINUOUS TRAINING INVENTORY'
                              : 'INVENTARIO DE CERTIFICACIONES Y FORMACIÓN CONTINUA'}
                          </h3>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/40 text-emerald-400 font-bold">
                            {lang === 'en' ? '+920 TOTAL HOURS' : '+920 HORAS TOTALES'}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                          {lang === 'en' ? (
                            <span>Credentials classified under unified nomenclature <b>CERT-[AREA]-[NN]</b> (IBM, Google, Oracle/Alura, MinTIC, Avianca Express, and Bogota Chamber of Commerce).</span>
                          ) : (
                            <span>Acreditaciones clasificadas bajo nomenclatura unificada <b>CERT-[ÁREA]-[NN]</b> (IBM, Google, Oracle/Alura, MinTIC, Avianca Express y Cámara de Comercio de Bogotá).</span>
                          )}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={CREDLY_PROFILE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => sfx.playClick()}
                          className="px-3 py-1.5 rounded bg-[#a855f7]/20 hover:bg-[#a855f7]/40 border border-[#a855f7]/60 text-white font-mono text-xs font-bold flex items-center gap-1.5 transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)] shrink-0 cursor-pointer no-underline"
                        >
                          <span>{lang === 'en' ? 'Credly Profile' : 'Perfil Credly'}</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>

                    {/* GRÁFICA TOTAL DE CONOCIMIENTO + ÍNDICE DE APRENDIZAJE + TABLA ESTADÍSTICA COMPACTA */}
                    {(() => {
                      const knowledgeDomains = [
                        {
                          area: lang === 'en' ? 'Data Analytics & AI' : 'Datos, Analítica e IA',
                          courses: 7,
                          hours: 220,
                          pct: 24.6,
                          orgs: 'IBM · Google · MinTIC',
                          color: '#00F0FF',
                        },
                        {
                          area: lang === 'en' ? 'Visual & Communication' : 'Visual y Fotografía',
                          courses: 4,
                          hours: 216,
                          pct: 24.2,
                          orgs: 'Zona Cinco · Politécnico',
                          color: '#EC4899',
                        },
                        {
                          area: lang === 'en' ? 'Python & Software Dev' : 'Desarrollo Python y Web',
                          courses: 5,
                          hours: 185,
                          pct: 20.7,
                          orgs: 'Oracle / Alura · IBM',
                          color: '#FFE066',
                        },
                        {
                          area: lang === 'en' ? 'Mediation & Leadership' : 'Conciliación y Liderazgo',
                          courses: 3,
                          hours: 132,
                          pct: 14.8,
                          orgs: 'Cámara de Comercio de Bogotá',
                          color: '#38BDF8',
                        },
                        {
                          area: lang === 'en' ? 'Digital Business & E-Commerce' : 'Negocios Digitales y E-Commerce',
                          courses: 4,
                          hours: 90,
                          pct: 10.1,
                          orgs: 'Google · CCB',
                          color: '#10B981',
                        },
                        {
                          area: lang === 'en' ? 'Agile & Cybersecurity' : 'Agilidad y Ciberseguridad',
                          courses: 3,
                          hours: 50,
                          pct: 5.6,
                          orgs: 'IBM SkillsBuild · Coursera',
                          color: '#a855f7',
                        },
                        {
                          area: lang === 'en' ? 'Aviation Safety (SMS / AVSEC)' : 'Seguridad Aeronáutica (SMS / AVSEC)',
                          courses: 5,
                          hours: 0,
                          hoursLabel: '100% Nota',
                          pct: 100,
                          orgs: 'Avianca Express',
                          color: '#F59E0B',
                        },
                      ];

                      const totalCertHours = 920;
                      const totalPracticeHours = totalCoreProjectsHours;
                      const totalCombinedHours = totalCertHours + totalPracticeHours;
                      const practiceRatio = (totalPracticeHours / totalCertHours).toFixed(2);

                      return (
                        <div className="p-4 rounded-lg bg-[#070912] border border-zinc-800 space-y-4">
                          {/* Índice de Aprendizaje Continuo (3 indicadores auditables) */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-2.5">
                            <span className="font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                              <BarChart3 size={14} className="text-[#a855f7]" />
                              <span>
                                {lang === 'en'
                                  ? 'KNOWLEDGE CHART'
                                  : 'GRÁFICA DE CONOCIMIENTO'}
                              </span>
                            </span>
                            <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/70 border border-emerald-500/40 px-2 py-0.5 rounded w-fit">
                              {lang === 'en' ? 'VERIFIED DATA · 0 ESTIMATIONS' : 'DATOS REALES VERIFICABLES'}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                            <div className="p-3 rounded bg-black/70 border border-[#00F0FF]/35">
                              <span className="text-[9.5px] text-zinc-400 uppercase block">
                                {lang === 'en' ? 'TOTAL KNOWLEDGE INVESTED' : 'CONOCIMIENTO TOTAL ACUMULADO'}
                              </span>
                              <strong className="text-[#00F0FF] text-lg font-bold block mt-0.5">
                                +{totalCombinedHours.toLocaleString()} h
                              </strong>
                              <span className="text-[10px] text-zinc-400 font-sans">
                                {lang === 'en'
                                  ? `${totalCertHours}h certified study + ${totalPracticeHours}h real projects`
                                  : `${totalCertHours}h de formación + ${totalPracticeHours}h en proyectos reales`}
                              </span>
                            </div>

                            <div className="p-3 rounded bg-black/70 border border-[#a855f7]/40">
                              <span className="text-[9.5px] text-zinc-400 uppercase block">
                                {lang === 'en' ? 'LEARNING PACE' : 'RITMO DE APRENDIZAJE'}
                              </span>
                              <strong className="text-[#a855f7] text-lg font-bold block mt-0.5">
                                ~38 h / {lang === 'en' ? 'month' : 'mes'}
                              </strong>
                              <span className="text-[10px] text-zinc-400 font-sans">
                                {lang === 'en'
                                  ? '31 verified certifications over 2 continuous years'
                                  : '31 certificaciones verificables en 2 años continuos'}
                              </span>
                            </div>

                            <div className="p-3 rounded bg-black/70 border border-emerald-500/40">
                              <span className="text-[9.5px] text-zinc-400 uppercase block">
                                {lang === 'en' ? 'PRACTICE-TO-THEORY INDEX' : 'ÍNDICE PRÁCTICA VS. TEORÍA'}
                              </span>
                              <strong className="text-emerald-400 text-lg font-bold block mt-0.5">
                                {practiceRatio}x
                              </strong>
                              <span className="text-[10px] text-zinc-400 font-sans">
                                {lang === 'en'
                                  ? 'More hours building real software than studying'
                                  : 'Más horas construyendo software real que solo estudiando'}
                              </span>
                            </div>
                          </div>

                          {/* Gráfica Visual + Tabla Estadística Compacta (7 filas) */}
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
                            {/* Gráfica de Barras Horizontales */}
                            <div className="p-3.5 rounded bg-black/60 border border-zinc-800/90 space-y-2.5">
                              <span className="text-[10.5px] font-mono font-bold text-zinc-300 uppercase block">
                                {lang === 'en' ? 'Hours by Knowledge Area' : 'Distribución visual por área'}
                              </span>
                              {knowledgeDomains.filter((d) => d.hours > 0).map((d) => (
                                <div key={d.area} className="space-y-1">
                                  <div className="flex items-center justify-between text-[11px] font-sans">
                                    <span className="text-zinc-200 font-medium">{d.area}</span>
                                    <span className="font-mono text-[10.5px] font-bold" style={{ color: d.color }}>
                                      {d.hours}h ({d.pct}%)
                                    </span>
                                  </div>
                                  <div className="w-full h-2.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                                    <div
                                      className="h-full rounded-full transition-all duration-500"
                                      style={{
                                        width: `${Math.min(100, (d.hours / 220) * 100)}%`,
                                        backgroundColor: d.color,
                                      }}
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Tabla Estadística Ejecutiva (7 áreas) */}
                            <div className="overflow-x-auto rounded bg-black/60 border border-zinc-800/90">
                              <table className="w-full text-left text-[11px]">
                                <thead className="bg-zinc-950/90 border-b border-zinc-800 font-mono text-[9.5px] text-zinc-400 uppercase">
                                  <tr>
                                    <th className="py-2 px-2.5">{lang === 'en' ? 'Area' : 'Área'}</th>
                                    <th className="py-2 px-2 text-center">{lang === 'en' ? 'Courses' : 'Cursos'}</th>
                                    <th className="py-2 px-2 text-right">{lang === 'en' ? 'Hours' : 'Horas'}</th>
                                    <th className="py-2 px-2.5">{lang === 'en' ? 'Institutions' : 'Entidades'}</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-800/60 font-sans">
                                  {knowledgeDomains.map((d) => (
                                    <tr key={d.area} className="hover:bg-white/[0.02]">
                                      <td className="py-1.5 px-2.5 font-medium text-zinc-200 flex items-center gap-1.5">
                                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                                        <span>{d.area}</span>
                                      </td>
                                      <td className="py-1.5 px-2 text-center font-mono text-zinc-300">{d.courses}</td>
                                      <td className="py-1.5 px-2 text-right font-mono font-bold" style={{ color: d.color }}>
                                        {d.hoursLabel || `${d.hours}h`}
                                      </td>
                                      <td className="py-1.5 px-2.5 text-zinc-400 text-[10.5px]">{d.orgs}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Botones de Dominio + Filtro Unificado (sin redundancia) */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2 font-mono text-center">
                      {[
                        {
                          key: 'ALL',
                          title: lang === 'en' ? 'ALL' : 'TODAS',
                          metric: '+920h',
                          sub: `${masterCertifications.length} ${lang === 'en' ? 'Certs' : 'Certs'}`,
                          color: '#ffffff',
                        },
                        {
                          key: 'DATA',
                          title: lang === 'en' ? 'DATA & AI' : 'DATA & IA',
                          metric: '+220h',
                          sub: lang === 'en' ? '7 Courses' : '7 Cursos',
                          color: '#00F0FF',
                        },
                        {
                          key: 'DEV',
                          title: 'DEV PYTHON',
                          metric: '+185h',
                          sub: lang === 'en' ? '5 Courses' : '5 Cursos',
                          color: '#FFE066',
                        },
                        {
                          key: 'LEGAL',
                          title: lang === 'en' ? 'MEDIATION' : 'RESOLUCIÓN',
                          metric: '+132h',
                          sub: 'CCB 120h',
                          color: '#38BDF8',
                        },
                        {
                          key: 'FOTO_ACAD',
                          title: lang === 'en' ? 'PHOTOGRAPHY' : 'FOTOGRAFÍA',
                          metric: '+216h',
                          sub: 'Zona Cinco',
                          color: '#EC4899',
                        },
                        {
                          key: 'MKT',
                          title: 'E-COMMERCE',
                          metric: '+90h',
                          sub: 'Google/CCB',
                          color: '#10B981',
                        },
                        {
                          key: 'AGILE',
                          title: lang === 'en' ? 'AGILE/SEC' : 'AGILIDAD/SEC',
                          metric: '+50h',
                          sub: 'IBM Skills',
                          color: '#a855f7',
                        },
                        {
                          key: 'OPER',
                          title: lang === 'en' ? 'AVIATION' : 'AERONÁUTICA',
                          metric: '100%',
                          sub: 'SMS/AVSEC',
                          color: '#F59E0B',
                        },
                      ].map((cat) => {
                        const isActive = masterCertFilter === cat.key;
                        return (
                          <button
                            key={cat.key}
                            type="button"
                            onClick={() => {
                              sfx.playSelect();
                              setMasterCertFilter(
                                isActive && cat.key !== 'ALL' ? 'ALL' : (cat.key as any)
                              );
                            }}
                            className={`p-2 rounded transition-all cursor-pointer border text-center ${
                              isActive
                                ? 'bg-white/10 scale-[1.02]'
                                : 'bg-black/60 hover:bg-white/5 opacity-85 hover:opacity-100'
                            }`}
                            style={{
                              borderColor: isActive ? cat.color : `${cat.color}40`,
                              boxShadow: isActive ? `0 0 14px ${cat.color}35` : undefined,
                            }}
                          >
                            <span
                              className={`text-[8.5px] block uppercase ${
                                isActive ? 'text-white font-bold' : 'text-zinc-400'
                              }`}
                            >
                              {cat.title}
                            </span>
                            <strong
                              className="text-xs font-bold block"
                              style={{ color: cat.color }}
                            >
                              {cat.metric}
                            </strong>
                            <span className="text-[8px] text-zinc-400 block">
                              {cat.sub}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Tarjetas de Certificaciones */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                        {filteredMasterCertifications.map((item) => (
                          <div 
                            key={item.code}
                            className="p-3.5 rounded-lg bg-black/60 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col justify-between text-left"
                            style={{ borderTopColor: item.categoryColor, borderTopWidth: '2px' }}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-1 mb-1.5">
                                <span 
                                  className="text-[9.5px] font-mono font-bold px-1.5 py-0.2 rounded border"
                                  style={{
                                    color: item.categoryColor,
                                    borderColor: `${item.categoryColor}40`,
                                    backgroundColor: `${item.categoryColor}15`
                                  }}
                                >
                                  [{item.code}]
                                </span>
                                <span className="text-emerald-400 font-mono text-[10.5px] font-bold">
                                  {item.hours ? `${item.hours}h` : item.hoursDisplay}
                                </span>
                              </div>
                              <h4 className="font-serif text-sm font-bold text-white mb-1 leading-snug">
                                {item.name}
                              </h4>
                              <p className="text-[10.5px] text-zinc-400 font-mono mb-1">
                                {item.issuer}
                              </p>
                              {item.gradeOrDetail && (
                                <p className="text-[10px] text-[#FFE066] font-sans">
                                  {item.gradeOrDetail}
                                </p>
                              )}
                            </div>

                            <div className="mt-2.5 pt-2 border-t border-zinc-900 flex items-center justify-between text-[10px] font-mono">
                              <span className="text-zinc-500">{item.categoryLabel}</span>
                              {item.validationUrl && (
                                <a
                                  href={item.validationUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[#00F0FF] hover:underline flex items-center gap-1"
                                >
                                  <span>{lang === 'en' ? 'Credential' : 'Credencial'}</span>
                                  <ExternalLink size={9} />
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {/* ================================================================= */}
                {/* PESTAÑA 5: SIMULADOR DE VALORACIÓN FINANCIERA & RETORNO DE INVERSIÓN (ROI) */}
                {/* ================================================================= */}
                {activeTab === 'CALCULATOR' && (
                  <div className="space-y-6 animate-in fade-in duration-200 text-left">
                    {/* Header del Simulador Financiero */}
                    <div className="p-4 rounded-lg bg-[#070914] border border-[#10b981]/50">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-1">
                        <h3 className="text-xs font-mono font-bold text-[#10b981] uppercase tracking-wider flex items-center gap-1.5">
                          <Calculator size={14} />
                          <span>{lang === 'en' ? 'VALUE & ROI SIMULATOR // VERSATILITY ACROSS 4 TECHNICAL DISCIPLINES' : 'SIMULADOR DE VALOR & RETORNO (ROI) // VERSATILIDAD EN 4 DISCIPLINAS TÉCNICAS'}</span>
                        </h3>
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-500/40 px-2 py-0.5 rounded font-bold">
                          {lang === 'en' ? 'VALIDATED TECHNICAL VERSATILITY' : 'VERSATILIDAD TÉCNICA VALIDADA'}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                        {lang === 'en'
                          ? <span>Technical value &amp; operational synergy model: details the <b>4 critical engineering disciplines</b> that Gustavo De La Rosa masters and can actively execute, providing your organization with the versatility to cover multiple technical fronts and over <b>1,140 hours of pre-built software and pipelines</b> from day one.</span>
                          : <span>Modelo de valoración técnica y sinergia operativa: detalla las <b>4 disciplinas clave de ingeniería</b> que Gustavo De La Rosa domina y puede desempeñar operativamente, brindando a su organización la versatilidad de cubrir múltiples frentes técnicos con más de <b>1.140 horas de software y pipelines pre-construidos</b> desde el primer día.</span>}
                      </p>
                    </div>

                    {/* BLOQUE A: VERSATILIDAD 4 EN 1 (COBERTURA DE 4 FUNCIONES TÉCNICAS ESTRATÉGICAS) */}
                    <div className="p-4 sm:p-5 rounded-lg bg-[#070a14] border border-zinc-800 space-y-4">
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                        <span className="font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Users size={14} className="text-[#38bdf8]" />
                          <span>{lang === 'en' ? 'BLOCK A: 4-IN-1 VERSATILITY — COVERAGE ACROSS 4 STRATEGIC TECHNICAL DISCIPLINES' : 'BLOQUE A: VERSATILIDAD 4 EN 1 — COBERTURA DE 4 FUNCIONES TÉCNICAS ESTRATÉGICAS'}</span>
                        </span>
                        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-500/40 px-2 py-0.5 rounded">
                          {lang === 'en' ? 'MARKET BENCHMARK: ~$22.3M COP' : 'VALOR DE MERCADO: ~$22.3M COP'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {/* Tarjeta 1: Las 4 Disciplinas Técnicas Cubiertas (Referencia de Mercado) */}
                        <div className="p-3.5 rounded bg-blue-950/20 border border-blue-500/35 space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-bold text-blue-400 uppercase">
                              {lang === 'en' ? '4 TECHNICAL DISCIPLINES COVERED' : '4 DISCIPLINAS TÉCNICAS CUBIERTAS'}
                            </span>
                            <span className="text-[10px] font-mono text-blue-300/80 bg-blue-950/70 border border-blue-500/30 px-1.5 py-0.5 rounded">
                              {lang === 'en' ? 'Market Reference' : 'Referencia de Mercado'}
                            </span>
                          </div>

                          <div className="space-y-1.5 font-mono text-xs text-zinc-300">
                            <div className="flex justify-between py-1 border-b border-zinc-800/60 gap-2">
                              <span>• {lang === 'en' ? 'Data Analyst & BI Specialist (SQL / Looker)' : 'Analista de Datos & BI (SQL / Looker Studio)'}</span>
                              <span className="text-zinc-200 font-bold text-right shrink-0">$5.500.000 COP</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-zinc-800/60 gap-2">
                              <span>• {lang === 'en' ? 'Web Scraping & L7 Bypass Engineer' : 'Ingeniero de Scraping & Bypass WAF L7'}</span>
                              <span className="text-zinc-200 font-bold text-right shrink-0">$7.200.000 COP</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-zinc-800/60 gap-2">
                              <span>• {lang === 'en' ? 'Frontend React & 3D WebGL Developer' : 'Desarrollador Frontend React & 3D WebGL'}</span>
                              <span className="text-zinc-200 font-bold text-right shrink-0">$6.000.000 COP</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-zinc-800/60 gap-2">
                              <span>• {lang === 'en' ? 'Automation Architect & Backend Engineer' : 'Arquitecto de Automatización & Backend FastAPI'}</span>
                              <span className="text-zinc-200 font-bold text-right shrink-0">$8.000.000 COP</span>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-blue-500/30 flex items-baseline justify-between font-mono gap-2">
                            <span className="text-xs text-zinc-400">{lang === 'en' ? 'MARKET VALUE BENCHMARK:' : 'VALOR TÉCNICO DE REFERENCIA:'}</span>
                            <span className="text-sm sm:text-base font-bold text-blue-300 text-right">{lang === 'en' ? '~$22,300,000 COP / mo' : '~$22.300.000 COP / mes'}</span>
                          </div>
                          <p className="text-[11px] text-zinc-400 font-sans leading-snug">
                            {lang === 'en'
                              ? '* Represents the benchmark market valuation of these 4 high-demand technical capabilities that converge in Gustavo’s profile.'
                              : '* Representa el valor de mercado referencial de estas 4 funciones técnicas de alta demanda que convergen en la experiencia de Gustavo.'}
                          </p>
                        </div>

                        {/* Tarjeta 2: Gustavo De La Rosa (Dominio y Ejecución de las 4 Funciones) */}
                        <div className="p-3.5 rounded bg-emerald-950/20 border border-emerald-500/40 space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-bold text-emerald-400 uppercase">
                              {lang === 'en' ? 'GUSTAVO: EXECUTION ACROSS ALL 4 DISCIPLINES' : 'GUSTAVO: DOMINIO Y COBERTURA DE LAS 4 FUNCIONES'}
                            </span>
                            <span className="text-[10px] font-mono text-emerald-300 font-bold bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-500/40">
                              {lang === 'en' ? '4-IN-1 VERSATILITY' : 'VERSATILIDAD 4 EN 1'}
                            </span>
                          </div>

                          <div className="space-y-1.5 text-xs text-zinc-200 font-sans">
                            <div className="flex items-start gap-1.5">
                              <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                              <span><b>{lang === 'en' ? 'Capacity to fulfill all 4 functions:' : 'Capacidad de cumplir las 4 funciones:'}</b> {lang === 'en' ? 'Can step in and execute directly across data, backend, scraping, or frontend according to the organization’s tactical priorities.' : 'Puede asumir y desarrollar tareas directamente en cualquiera de estas cuatro áreas según las prioridades tácticas de la organización.'}</span>
                            </div>
                            <div className="flex items-start gap-1.5">
                              <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                              <span><b>{lang === 'en' ? 'Team Catalyst & Bridge (Does Not Replace People):' : 'Potenciador del Equipo (No reemplaza personas):'}</b> {lang === 'en' ? 'Empowers existing specialists by speaking their technical language, eliminating manual roadblocks, and connecting field with IT.' : 'Potencia a los especialistas del equipo al hablar su mismo lenguaje técnico, eliminando reprocesos manuales y conectando campo con TI.'}</span>
                            </div>
                            <div className="flex items-start gap-1.5">
                              <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                              <span><b>{lang === 'en' ? '+1,140 Hours of Ready Assets:' : 'Aporte de +1.140h de Software Listo:'}</b> {lang === 'en' ? 'Brings pre-built C parsers, resilient scrapers, and ETL pipelines that accelerate delivery from day one.' : 'Aporta parsers en C, motores de extracción resilientes y pipelines ETL pre-construidos que aceleran entregables desde el primer día.'}</span>
                            </div>
                            <div className="flex items-start gap-1.5">
                              <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                              <span><b>{lang === 'en' ? 'High Agility & Capital Efficiency:' : 'Alta Agilidad y Retorno de Inversión:'}</b> {lang === 'en' ? 'Enables agile coverage across multiple technical fronts with investment ranges starting from $6.5M – $9.0M COP/mo.' : 'Permite resolver múltiples frentes con máxima agilidad bajo esquemas de vinculación desde $6.5M – $9.0M COP/mes o sprints.'}</span>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-emerald-500/30 flex items-baseline justify-between font-mono gap-2">
                            <span className="text-xs text-zinc-300">{lang === 'en' ? 'COVERAGE & AGILITY IMPACT:' : 'IMPACTO EN COBERTURA & AGILIDAD:'}</span>
                            <span className="text-sm sm:text-base font-bold text-emerald-400 text-right">{lang === 'en' ? '+70% Faster Delivery & Full Coverage' : '+70% Velocidad & Cobertura Integral'}</span>
                          </div>
                          <p className="text-[11px] text-zinc-400 font-sans leading-snug">
                            {lang === 'en'
                              ? '* A versatile, collaborative profile designed to solve end-to-end technical challenges without creating departmental bottlenecks.'
                              : '* Un perfil versátil y colaborativo diseñado para resolver desafíos técnicos de punta a punta sin generar cuellos de botella.'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* BLOQUE B: SELECTOR TÁCTICO DE 3 MODALIDADES DE INVERSIÓN */}
                    <div className="p-4 sm:p-5 rounded-lg bg-[#070a14] border border-zinc-800 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-2">
                        <span className="font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Target size={14} className="text-[#FFE066]" />
                          <span>{lang === 'en' ? 'BLOCK B: CHOOSE YOUR HIRING OR PARTNERSHIP MODEL' : 'BLOQUE B: ESCOJA SU MODALIDAD DE VINCULACIÓN O ASOCIACIÓN'}</span>
                        </span>
                        <span className="text-[10px] font-mono text-zinc-400">
                          {lang === 'en' ? 'SELECTED:' : 'SELECCIONADA:'} <b className="text-white">{activeInvestment.title}</b>
                        </span>
                      </div>

                      {/* 3 Botones de Selección */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {investmentModes.map((mode) => {
                          const isSelected = selectedInvestmentMode === mode.id;
                          return (
                            <button
                              key={mode.id}
                              onClick={() => {
                                sfx.playSelect();
                                setSelectedInvestmentMode(mode.id);
                              }}
                              className={`p-3 rounded-lg border text-left transition-all cursor-pointer font-mono ${
                                isSelected
                                  ? 'bg-[#0f1428] shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                                  : 'bg-black/60 border-zinc-800 hover:border-zinc-700 text-zinc-400'
                              }`}
                              style={{
                                borderColor: isSelected ? mode.color : undefined
                              }}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span 
                                  className="text-[9px] font-bold px-1.5 py-0.5 rounded border"
                                  style={{
                                    color: mode.color,
                                    borderColor: `${mode.color}40`,
                                    backgroundColor: `${mode.color}15`
                                  }}
                                >
                                  {mode.badge}
                                </span>
                              </div>
                              <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-zinc-300'}`}>
                                {mode.title}
                              </h4>
                              <p className="text-[11px] font-mono font-bold mt-1" style={{ color: mode.color }}>
                                {mode.targetCompensation}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      {/* Panel de Detalle Dinámico de la Modalidad Activa */}
                      <div className="p-4 rounded-lg bg-black/70 border border-zinc-800 space-y-3.5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800/80 pb-2">
                          <div>
                            <span className="text-[10px] font-mono text-zinc-500 uppercase block">
                              {lang === 'en' ? 'ACTIVE MODEL:' : 'MODALIDAD ACTIVA:'}
                            </span>
                            <h3 className="font-serif text-sm font-bold text-white">
                              {activeInvestment.title}
                            </h3>
                          </div>
                          <div className="text-right font-mono">
                            <span className="text-sm font-bold block" style={{ color: activeInvestment.color }}>
                              {activeInvestment.targetCompensation}
                            </span>
                            <span className="text-[10px] text-zinc-400 block">
                              {activeInvestment.usdEquivalent}
                            </span>
                          </div>
                        </div>

                        {/* Ventaja de Ahorro */}
                        <div className="p-3 rounded bg-emerald-950/30 border border-emerald-500/30 flex items-center justify-between text-xs font-mono">
                          <span className="text-zinc-300">
                            {lang === 'en' ? 'DIRECT ADVANTAGE / SAVINGS:' : 'VENTAJA DIRECTA / AHORRO:'}
                          </span>
                          <span className="text-emerald-400 font-bold">{activeInvestment.savingsOrAdvantage}</span>
                        </div>

                        {/* Competencias y Diferenciales Clave */}
                        <div className="space-y-2">
                          <span className="text-[10.5px] font-mono text-zinc-400 uppercase tracking-wider block">
                            {lang === 'en' ? 'GUARANTEED VALUE & KEY DIFFERENTIATORS:' : 'DIFERENCIALES & VALOR AGREGADO GARANTIZADO:'}
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {activeInvestment.keyHighlights.map((hl, idx) => (
                              <div key={idx} className="flex items-start gap-2 p-2 rounded bg-black/50 border border-zinc-800/80 text-xs text-zinc-200">
                                <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                                <span>{hl}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Impacto Operativo */}
                        <div className="p-3 rounded bg-black/60 border border-zinc-800 text-xs font-sans text-zinc-300">
                          <strong className="text-white font-mono block mb-1">
                            {lang === 'en' ? 'IMMEDIATE OPERATIONAL IMPACT:' : 'IMPACTO OPERATIVO INMEDIATO:'}
                          </strong>
                          {activeInvestment.operationalImpact}
                        </div>

                        {/* Botón CTA Dinámico a WhatsApp B2B */}
                        <a
                          href={`https://wa.me/573196300410?text=${getInvestmentWhatsAppMsg()}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => sfx.playPowerUp()}
                          className="w-full py-3.5 px-4 rounded text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer no-underline shadow-lg"
                          style={{
                            background: `linear-gradient(135deg, ${activeInvestment.color}, #059669)`,
                            boxShadow: `0 0 25px ${activeInvestment.color}35`
                          }}
                        >
                          <Send size={15} />
                          <span>
                            {lang === 'en'
                              ? `Schedule Technical Session on ${activeInvestment.title} via WhatsApp B2B`
                              : `Agendar Sesión Técnica sobre ${activeInvestment.title} vía WhatsApp B2B`}
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Footer de la Consola Modal */}
              <div className="p-3 sm:p-4 border-t border-zinc-800 bg-[#060810] flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 font-mono gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>
                    {lang === 'en'
                      ? 'Gustavo Alberto De La Rosa Flórez · Verified Professional Resume'
                      : 'Gustavo Alberto De La Rosa Flórez · Hoja de Vida Verificada'}
                  </span>
                </div>
                <span>{lang === 'en' ? 'BOGOTA D.C. • YEAR 2026' : 'BOGOTÁ D.C. • AÑO 2026'}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
