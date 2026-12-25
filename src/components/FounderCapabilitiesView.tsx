import { useEffect } from 'react';
import {
  ArrowLeft,
  Award,
  BarChart3,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  Globe,
  MessageSquare,
  Scale,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { sfx } from '../utils/soundEffects';

const FOUNDER_PHOTO_URL = '/assets/gustavo-congreso.jpg';

interface FounderCapabilitiesViewProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDataPortfolio: () => void;
  onGoToPricing: () => void;
}

const CAPABILITIES = [
  {
    code: 'CAP-01',
    title: {
      es: 'Estructuración de Datos & Automatización ETL',
      en: 'Data Engineering & Automated ETL Pipelines',
    },
    stack: 'Python · Pandas · SQL · Star-Schema',
    desc: {
      es: 'Transformamos archivos Excel dispersos y fuentes rotas en bases de datos limpias y tableros gerenciales automáticos sin cambiar tu ERP.',
      en: 'We turn fragmented Excel sheets and messy exports into clean dimensional databases and automated executive dashboards without replacing your ERP.',
    },
    metric: { es: '131,000+ registros · >70% ahorro', en: '131k+ records · >70% time saved' },
  },
  {
    code: 'CAP-02',
    title: {
      es: 'Extracción Web L7 & Obtención de Datos (DaaS)',
      en: 'Production Web Scraping L7 & Data Feeds (DaaS)',
    },
    stack: 'NOVUX ARES · Playwright · Asyncio · Python',
    desc: {
      es: 'Recolección automatizada y resiliente de catálogos, directorios y precios públicos entregados en Excel, CSV, Google Sheets o PostgreSQL.',
      en: 'Resilient automated harvesting of public catalogs, directories, and pricing feeds delivered cleanly to CSV, Google Sheets, or PostgreSQL.',
    },
    metric: { es: '98.4% efectividad · Radar 72h', en: '98.4% reliability · 72h Radar' },
  },
  {
    code: 'CAP-03',
    title: {
      es: 'Inteligencia de Mercado & Arbitraje de Precios',
      en: 'Market Intelligence & Multi-SKU Price Arbitrage',
    },
    stack: 'NOVUX PCD · FastAPI · Normalización g/ml/und',
    desc: {
      es: 'Normalización matemática de presentaciones por gramo, mililitro o unidad para monitorear hasta 5 competidores y proteger margen bruto.',
      en: 'Unit-level price normalization (g/ml/unit) tracking up to 5 competitors automatically to prevent silent 3%–5% margin leaks.',
    },
    metric: { es: 'Alertas en vivo · pricing.novuxops.com', en: 'Live alerts · pricing.novuxops.com' },
  },
  {
    code: 'CAP-04',
    title: {
      es: 'Auditoría Forense SECOP II & GovTech BI',
      en: 'Public Procurement Forensic BI & Open Data',
    },
    stack: 'NOVUX CPC · PostgreSQL Neon · SoQL · 19 Leyes',
    desc: {
      es: 'Cruce automatizado de contratación pública en SECOP II respaldado por Corpus Normativo (19 leyes / 747 artículos) con exportación PDF/CSV.',
      en: 'Automated public procurement auditing backed by a structured legal corpus (19 laws / 747 articles) with traceable PDF/CSV dossiers.',
    },
    metric: { es: '69 rutas SEO · cpc.novuxops.com', en: '69 SEO routes · cpc.novuxops.com' },
  },
  {
    code: 'CAP-05',
    title: {
      es: 'Control Operativo Territorial & Gemelo 3D',
      en: 'Territorial Field Operations & 3D Digital Twin',
    },
    stack: 'NOVUX COT · GeoPandas · Trazabilidad · CST Art. 23',
    desc: {
      es: 'Supervisión geográfica de cuadrillas, rutas y evidencia en campo con trazabilidad auditable y cumplimiento estricto de normativa laboral.',
      en: 'Geospatial field-team supervision, route tracking, and auditable operational evidence built with strict labor-compliance guardrails.',
    },
    metric: { es: '60+ personas lideradas en campo', en: '60+ field personnel led' },
  },
  {
    code: 'CAP-06',
    title: {
      es: 'Automatización Comercial & Agentes IA (HITL)',
      en: 'Commercial Automation & Human-in-the-Loop AI',
    },
    stack: 'NOVUX Sales Copilot · SQLite · OWASP · LLM APIs',
    desc: {
      es: 'Sistemas agénticos controlados por humano (HITL) para prospección, calificación de leads, control financiero y asistencia comercial multilingüe.',
      en: 'Human-in-the-loop (HITL) AI systems for B2B lead qualification, pipeline telemetry, treasury control, and multilingual sales enablement.',
    },
    metric: { es: 'Arquitectura H-MAS · 30/30 tests', en: 'H-MAS architecture · 30/30 tests' },
  },
];

const CREDENTIALS = [
  { issuer: 'IBM / Coursera', label: 'Python for Data Science & AI · Machine Learning · Data Analytics Essentials · Data Visualization · Cybersecurity · Agile', url: 'https://www.credly.com/go/8VsSMlCt' },
  { issuer: 'Universidad Distrital / MinTIC', label: 'Diploma Universitario: Python para Ciencia de Datos' },
  { issuer: 'Oracle / Alura Latam', label: 'Diplomas Consolidadores: Programación & Metodologías Ágiles' },
  { issuer: 'Google & Cámara de Comercio de Bogotá', label: 'Comercio Electrónico · Marketing Digital · Branding Estratégico · Conciliación (120h)' },
];

export function FounderCapabilitiesView({
  isOpen,
  onClose,
  onOpenDataPortfolio,
  onGoToPricing,
}: FounderCapabilitiesViewProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const waUrl = `https://wa.me/573196300410?text=${encodeURIComponent(
    isEn
      ? 'Hi Gustavo / NOVUX, I reviewed your Technical Capabilities Deck and want to discuss a Data Consulting or Outsourcing engagement.'
      : 'Hola Gustavo / NOVUX, revisé el Dossier de Capacidades Técnicas y quiero cotizar una Consultoría o Outsourcing de Datos.'
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'NOVUX Technical Leadership & Capabilities' : 'Dirección Técnica y Capacidades — NOVUX'}
      className="fixed inset-0 z-50 bg-[#060608]/95 backdrop-blur-md overflow-y-auto"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 sm:py-12 text-zinc-100">
        {/* Barra Superior */}
        <div className="flex items-center justify-between gap-3 mb-8">
          <button
            type="button"
            onClick={() => {
              sfx.playBack();
              onClose();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#0e0e13] border border-[#C5A059]/40 hover:border-[#FFE066] text-[#FFE066] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>{isEn ? 'Back to NOVUX' : 'Volver a NOVUX'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sfx.playBack();
              onClose();
            }}
            aria-label="Cerrar"
            className="p-2 rounded-sm bg-[#0e0e13] border border-zinc-700 hover:border-[#C5A059] text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* BLOQUE 1: Identidad de Dirección & Métricas de Negocio */}
        <section className="bg-[#0b0b12] border border-[#C5A059]/35 rounded-sm p-6 sm:p-8 mb-8 shadow-[0_12px_40px_rgba(0,0,0,0.75)]">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <img
              src={FOUNDER_PHOTO_URL}
              alt="Gustavo Alberto De La Rosa Flórez — Fundador de NOVUX"
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-sm object-cover border-2 border-[#C5A059]/70 shadow-[0_0_25px_rgba(197,160,89,0.25)] shrink-0"
            />
            <div className="flex-1 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#FFE066] font-mono text-[10.5px] uppercase tracking-widest">
                <Cpu size={12} />
                <span>
                  {isEn
                    ? 'TECHNICAL LEADERSHIP & CAPABILITY DECK · NOVUX'
                    : 'DIRECCIÓN TÉCNICA & CAPACIDADES · NOVUX'}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide">
                Gustavo Alberto De La Rosa Flórez
              </h1>
              <p className="text-xs sm:text-sm font-mono text-[#C5A059]">
                {isEn
                  ? 'Founder & Lead Data Engineer — NOVUX · Bogotá, Colombia (EST / COT Nearshore Overlap)'
                  : 'Fundador & Director de Ingeniería de Datos — NOVUX · Bogotá, Colombia (Zona EST · LATAM & EE. UU.)'}
              </p>
              <p className="text-sm text-zinc-300 leading-relaxed max-w-4xl pt-1">
                {isEn
                  ? 'We do not pitch theory — we ship production data infrastructure. Combining Python/SQL data engineering, real-world leadership of 60-person field operations, strict aviation safety standards (SMS/AVSEC 100%), and advanced legal training (8 semesters of Law), NOVUX delivers clean pipelines, BI dashboards, and competitive intelligence built for measurable ROI.'
                  : 'En NOVUX no vendemos teoría: construimos infraestructura de datos que opera en producción real. Combinando ingeniería de datos (Python/SQL/FastAPI), liderazgo comprobado de operaciones críticas de 60 personas, cumplimiento aeronáutico (SMS/AVSEC 100%) y 8 semestres de Derecho, entregamos pipelines, tableros BI e inteligencia comercial con retorno medible y blindaje normativo.'}
              </p>
            </div>
          </div>

          {/* 4 KPIs de Capacidad Empresarial */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6 pt-6 border-t border-zinc-800">
            {[
              {
                value: '131,000+',
                label: isEn ? 'Records Engineered' : 'Registros Depurados',
                sub: isEn ? 'Real production ETL' : 'ETL real en producción',
              },
              {
                value: '>70%',
                label: isEn ? 'Time Reduction' : 'Ahorro Operativo',
                sub: isEn ? 'Automated BI reporting' : 'Menos tiempo en reportes',
              },
              {
                value: '4 Suites',
                label: isEn ? 'Live Data Engines' : 'Plataformas en Vivo',
                sub: 'CPC · PCD · ARES · COT',
              },
              {
                value: '+920h',
                label: isEn ? 'Verified Training' : 'Respaldo Certificado',
                sub: 'IBM · Oracle · Google · CCB',
              },
            ].map((kpi, idx) => (
              <div
                key={idx}
                className="bg-[#060608] border border-[#C5A059]/25 rounded-sm p-4 text-center"
              >
                <div className="text-xl sm:text-2xl font-mono font-bold text-[#FFE066]">
                  {kpi.value}
                </div>
                <div className="text-xs font-mono text-white uppercase tracking-wider mt-1">
                  {kpi.label}
                </div>
                <div className="text-[11px] text-zinc-400 mt-0.5">{kpi.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* BLOQUE 2: Matriz de 6 Capacidades Técnicas */}
        <section className="mb-8">
          <div className="mb-4">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#C5A059]">
              {isEn ? 'WHAT WE CAN BUILD & DELIVER FOR YOUR COMPANY' : 'QUÉ PODEMOS LOGRAR PARA TU EMPRESA'}
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white mt-1">
              {isEn ? '6 Proven Technical Capabilities' : '6 Capacidades Técnicas Probadas en Producción'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="bg-[#0b0b12] border border-zinc-800 hover:border-[#C5A059]/70 rounded-sm p-5 flex flex-col justify-between gap-3 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold text-[#FFE066] bg-[#C5A059]/15 border border-[#C5A059]/40 px-2 py-0.5 rounded uppercase">
                      {cap.code}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400">
                      {isEn ? cap.metric.en : cap.metric.es}
                    </span>
                  </div>
                  <h3 className="text-base font-serif font-bold text-white leading-snug">
                    {isEn ? cap.title.en : cap.title.es}
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {isEn ? cap.desc.en : cap.desc.es}
                  </p>
                </div>
                <div className="pt-3 border-t border-zinc-800/80 text-[10.5px] font-mono text-zinc-400">
                  {cap.stack}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BLOQUE 3: 3 Pilares de Confianza Corporativa & Credenciales */}
        <section className="bg-[#0b0b12] border border-zinc-800 rounded-sm p-6 sm:p-8 mb-8">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-white mb-5">
            {isEn
              ? 'Operational Rigor, Legal Compliance & Verified Credentials'
              : 'Respaldo Operativo, Rigor Jurídico y Credenciales Verificadas'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-[#060608] border border-zinc-800 rounded-sm p-4 space-y-2">
              <div className="inline-flex items-center gap-2 text-[#FFE066] font-mono text-xs uppercase">
                <ShieldCheck size={15} />
                <span>{isEn ? 'Critical Operations' : 'Operación Crítica Real'}</span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {isEn
                  ? 'Hands-on coordination of 60 field specialists plus 100% certified compliance in aviation Safety Management Systems (SMS) and AVSEC.'
                  : 'Liderazgo real de 60 personas en terreno + certificación perfecta (100%) en Seguridad Operacional aeronáutica (SMS) y protocolos AVSEC.'}
              </p>
            </div>

            <div className="bg-[#060608] border border-zinc-800 rounded-sm p-4 space-y-2">
              <div className="inline-flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase">
                <Scale size={15} />
                <span>{isEn ? 'Legal & Data Compliance' : 'Blindaje Jurídico & Datos'}</span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {isEn
                  ? '8 semesters of Law + strict adherence to Habeas Data (Law 1581), B2B NDAs, ethical public-data extraction, and CST Art. 23 labor guardrails.'
                  : '8 semestres de Derecho + estricto cumplimiento de Ley 1581 (Habeas Data), NDAs B2B, extracción ética de datos públicos y blindaje CST Art. 23.'}
              </p>
            </div>

            <div className="bg-[#060608] border border-zinc-800 rounded-sm p-4 space-y-2">
              <div className="inline-flex items-center gap-2 text-sky-400 font-mono text-xs uppercase">
                <Globe size={15} />
                <span>{isEn ? 'Nearshore Delivery' : 'Operación LATAM & EE. UU.'}</span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {isEn
                  ? '100% EST/COT timezone alignment from Bogotá, fixed-scope 3–6 day sprints, and transparent milestone validation.'
                  : 'Misma zona horaria EST/COT desde Bogotá, entregas cerradas de 3 a 6 días hábiles y validación funcional en vivo (COP / USD).'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 border-t border-zinc-800">
            {CREDENTIALS.map((cred, i) => (
              <div
                key={i}
                className="flex items-start justify-between gap-3 bg-[#060608]/80 border border-zinc-800/90 rounded-sm p-3.5"
              >
                <div className="flex items-start gap-2.5">
                  <Award size={15} className="text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono font-bold text-[#FFE066]">{cred.issuer}</div>
                    <div className="text-xs text-zinc-300 mt-0.5">{cred.label}</div>
                  </div>
                </div>
                {cred.url && (
                  <a
                    href={cred.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-mono text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 shrink-0"
                  >
                    <span>Credly</span>
                    <ExternalLink size={11} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* BLOQUE 4: Cierre Comercial de 3 Puertas */}
        <section className="bg-gradient-to-r from-[#0e0e14] via-[#12101a] to-[#0e0e14] border border-[#C5A059]/45 rounded-sm p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
              <CheckCircle2 size={14} />
              <span>{isEn ? 'READY TO EXECUTE IN 3–6 DAYS' : 'LISTO PARA EJECUTAR EN 3 A 6 DÍAS'}</span>
            </div>
            <h2 className="text-xl font-serif font-bold text-white">
              {isEn
                ? 'Need Data Consulting, ETL Automation or Dedicated Outsourcing?'
                : '¿Necesitas Consultoría de Datos, Automatización ETL u Outsourcing?'}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300">
              {isEn
                ? 'Explore our 4 verified case studies or message us directly for a 15-minute technical diagnosis.'
                : 'Explora nuestros 4 casos ejecutivos verificados o escríbenos directo para un diagnóstico técnico de 15 minutos.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                sfx.playSelect();
                onOpenDataPortfolio();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-emerald-500/15 hover:bg-emerald-400 border border-emerald-500/60 text-emerald-300 hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Database size={14} />
              <span>{isEn ? 'Data Portfolio' : 'Portafolio de Datos'}</span>
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sfx.playSelect()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#C5A059] hover:bg-[#FFE066] text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <MessageSquare size={14} />
              <span>{isEn ? 'WhatsApp Diagnosis' : 'Cotizar por WhatsApp'}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                sfx.playSelect();
                onGoToPricing();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#060608] hover:bg-[#C5A059]/15 border border-[#C5A059]/50 text-[#FFE066] font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <BarChart3 size={14} />
              <span>{isEn ? 'Pricing & Suites' : 'Tarifas y Suites'}</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
