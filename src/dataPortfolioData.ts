export interface DataPortfolioCase {
  id: string;
  code: string;
  industry: { es: string; en: string };
  modality: { es: string; en: string };
  title: { es: string; en: string };
  challenge: { es: string; en: string };
  architecture: string[];
  stack: string[];
  metrics: { label: { es: string; en: string }; value: string }[];
  impact: { es: string; en: string };
  liveDemoUrl?: string;
  liveDemoLabel?: { es: string; en: string };
  whatsappPrompt: { es: string; en: string };
}

export const DATA_PORTFOLIO_CASES: DataPortfolioCase[] = [
  {
    id: 'novux-ares-data-harvesting',
    code: 'CASE-01 · NOVUX ARES L7',
    industry: {
      es: 'Mayoristas, E-commerce, Directorios B2B & Equipos Comerciales',
      en: 'Wholesalers, E-commerce, B2B Directories & Commercial Teams',
    },
    modality: {
      es: 'Obtención de Datos (DaaS) & Extracción Web L7',
      en: 'Data Harvesting (DaaS) & Automated Web Extraction',
    },
    title: {
      es: 'Motor de Extracción Web L7 y Radar de Datos 72h (NOVUX ARES)',
      en: 'Automated L7 Web Data Harvesting & 72h Data Radar Engine (NOVUX ARES)',
    },
    challenge: {
      es: 'Recolectar manualmente catálogos, directorios B2B y precios públicos en internet consume días de trabajo repetitivo, sufre bloqueos constantes y entrega hojas de cálculo sucias e incompletas.',
      en: 'Manually collecting public catalogs, B2B directories, and pricing feeds takes days of repetitive work, breaks on anti-bot checks, and produces messy, incomplete spreadsheets.',
    },
    architecture: [
      'Fuentes Web Públicas Objetivo',
      'Motor Asíncrono Playwright / Python',
      'Normalización & Deduplicación L7',
      'Entrega Limpia Excel / CSV / PostgreSQL',
    ],
    stack: ['Python', 'Playwright', 'Asyncio', 'ETL', 'PostgreSQL', 'DaaS 72h'],
    metrics: [
      { label: { es: 'Efectividad L7', en: 'Extraction Rate' }, value: '98.4%' },
      { label: { es: 'Entrega Radar', en: 'Radar Turnaround' }, value: '72 Horas' },
      { label: { es: 'Formato Salida', en: 'Clean Delivery' }, value: 'SQL / CSV / BI' },
    ],
    impact: {
      es: 'Elimina horas de captura manual y entrega bases B2B o catálogos estructurados listos para análisis comercial o alimentación automática de CRM/BI.',
      en: 'Eliminates hours of manual data collection and delivers structured B2B datasets or product catalogs ready for immediate BI and CRM ingestion.',
    },
    liveDemoUrl: 'https://ares.novuxops.com',
    liveDemoLabel: { es: 'Abrir NOVUX ARES en Vivo', en: 'Launch Live NOVUX ARES' },
    whatsappPrompt: {
      es: 'Hola NOVUX, vi el Caso 01 (NOVUX ARES) en el Portafolio de Datos y quiero cotizar un Radar de Datos 72h.',
      en: 'Hi NOVUX, I saw Case 01 (NOVUX ARES) in your Data Portfolio and would like a quote for a 72h Data Radar.',
    },
  },
  {
    id: 'star-schema-etl-warehouse',
    code: 'CASE-02 · ETL & BI WAREHOUSE',
    industry: {
      es: 'Operaciones Territoriales & Gestión de Campo (Anonimizado · Cero PII)',
      en: 'Field Operations & Multi-Team Analytics (Anonymized · Zero PII)',
    },
    modality: {
      es: 'Estructuración de Datos, ETL & Outsourcing BI',
      en: 'Data Engineering, ETL & BI Consulting',
    },
    title: {
      es: 'Arquitectura Data Warehouse (Star-Schema) y Automatización ETL sobre 131,000+ Registros',
      en: 'Star-Schema Data Warehouse & Automated Python/SQL ETL (131k+ Records)',
    },
    challenge: {
      es: 'Una operación de 60 personas en campo generaba reportes diarios dispersos en hojas no estructuradas, acumulando más de 8,000 inconsistencias y decenas de horas semanales de consolidación manual.',
      en: 'A 60-person field operation generated fragmented daily spreadsheets with 8,000+ inconsistent records and dozens of hours wasted weekly on manual Excel consolidation.',
    },
    architecture: [
      'Fuentes Crudas Dispersas (131k+)',
      '15 Scripts Modulares ETL Python',
      'Modelo Star-Schema (dim_* / fact_*)',
      'Tablero Gerencial Automático (BI)',
    ],
    stack: ['Python', 'Pandas', 'SQL', 'Star-Schema', 'Looker Studio', 'Power Query'],
    metrics: [
      { label: { es: 'Registros Saneados', en: 'Cleaned Records' }, value: '131,000+' },
      { label: { es: 'Ahorro en Reportes', en: 'Reporting Time Saved' }, value: '>70%' },
      { label: { es: 'Scripts ETL', en: 'Modular ETL Scripts' }, value: '15' },
    ],
    impact: {
      es: 'Reducción superior al 70% en tiempos de consolidación semanal y creación de una fuente única de verdad auditable sin cambiar el software base.',
      en: 'Cut weekly management reporting time by over 70% and established a single auditable source of truth without replacing existing software.',
    },
    whatsappPrompt: {
      es: 'Hola NOVUX, vi el Caso 02 (ETL Star-Schema) y quiero ordenar/automatizar los reportes y Excels de mi empresa.',
      en: 'Hi NOVUX, I saw Case 02 (Star-Schema ETL) and would like to automate our fragmented Excel/BI reporting.',
    },
  },
  {
    id: 'novux-pcd-price-engine',
    code: 'CASE-03 · MOTOR NOVUX PCD',
    industry: {
      es: 'Distribuidoras, Mayoristas & E-commerce Multi-SKU',
      en: 'Distributors, Wholesalers & Multi-SKU E-commerce',
    },
    modality: {
      es: 'Inteligencia de Mercado & Arbitraje de Precios',
      en: 'Market Pricing & Unit-Arbitrage Engine',
    },
    title: {
      es: 'Motor de Normalización Multi-SKU y Arbitraje por Unidad/Gramaje (NOVUX PCD)',
      en: 'Live Multi-SKU Unit-Normalization & Margin Arbitrage Engine (NOVUX PCD)',
    },
    challenge: {
      es: 'Comparar precios entre competidores falla cuando cada tienda vende presentaciones distintas (500g, 1kg, combos x3), generando pérdidas silenciosas del 3%–5% en los SKUs de mayor rotación.',
      en: 'Direct price comparisons break when competitors sell different pack sizes (500g, 1kg, 3-packs), causing silent 3%–5% margin leaks on top-selling SKUs.',
    },
    architecture: [
      'Catálogo Propio + Competidores',
      'Motor Matemático (g / ml / und)',
      'Guardas OWASP & Alertas de Margen',
      'Trading Desk en Vivo (pricing.novuxops.com)',
    ],
    stack: ['Python', 'FastAPI', 'TypeScript', 'React', 'Normalización SKU', 'OWASP'],
    metrics: [
      { label: { es: 'Precisión Unidad', en: 'Unit Normalization' }, value: 'g / ml / und' },
      { label: { es: 'Alertas Margen', en: 'Margin Spread Alerts' }, value: 'En Vivo' },
      { label: { es: 'SLA Setup', en: 'Deployment SLA' }, value: '5 Días' },
    ],
    impact: {
      es: 'Detecta desfases competitivos por unidad de medida antes de perder ventas o erosionar rentabilidad.',
      en: 'Detects unit-level pricing gaps before losing customers or eroding profitability.',
    },
    liveDemoUrl: 'https://pricing.novuxops.com',
    liveDemoLabel: { es: 'Abrir Motor PCD en Vivo', en: 'Launch Live PCD Engine' },
    whatsappPrompt: {
      es: 'Hola NOVUX, probé el Motor NOVUX PCD y quiero cotizar monitoreo de precios competitivos para mi catálogo.',
      en: 'Hi NOVUX, I explored NOVUX PCD and would like a quote for automated competitor price monitoring.',
    },
  },
  {
    id: 'novux-cpc-govtech-secop',
    code: 'CASE-04 · GOVTECH SECOP II',
    industry: {
      es: 'Contratistas del Estado, Consultores SECOP II & Auditoría Forense',
      en: 'Public Procurement, Forensic Auditing & Open Data BI',
    },
    modality: {
      es: 'Inteligencia de Datos Públicos & Dossiers Forenses',
      en: 'Public Data Intelligence & Compliance BI',
    },
    title: {
      es: 'Auditoría Forense de Contratación Pública SECOP II con Corpus Normativo (NOVUX CPC)',
      en: 'PostgreSQL Public Procurement Forensic BI & Legal Cross-Referencing (NOVUX CPC)',
    },
    challenge: {
      es: 'Auditar miles de contratos públicos en SECOP II y cruzar cada hallazgo con la normativa colombiana vigente tomaba entre 2 y 4 semanas de analistas revisando datos abiertos manualmente.',
      en: 'Auditing thousands of public procurement contracts and cross-referencing findings against legal statutes manually took 2 to 4 weeks of analyst time.',
    },
    architecture: [
      'Datos Abiertos SECOP II (datos.gov.co)',
      'PostgreSQL Neon + Cron Diario',
      'Corpus Normativo (19 Leyes / 747 Arts.)',
      'Plataforma Prod + Export PDF/CSV',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL (Neon)', 'SoQL', 'React', 'PDF/CSV Export'],
    metrics: [
      { label: { es: 'Corpus Normativo', en: 'Legal Corpus' }, value: '19 Leyes · 747 Arts.' },
      { label: { es: 'Rutas SEO Prod', en: 'Indexed Prod URLs' }, value: '69 URLs' },
      { label: { es: 'Dossier Forense', en: 'Forensic Dossier SLA' }, value: '5 Días' },
    ],
    impact: {
      es: 'Comprime semanas de auditoría manual en horas de análisis trazable y jurídicamente sustentado.',
      en: 'Compresses weeks of manual procurement auditing into hours of traceable, compliance-backed reporting.',
    },
    liveDemoUrl: 'https://cpc.novuxops.com',
    liveDemoLabel: { es: 'Abrir NOVUX CPC en Vivo', en: 'Launch Live NOVUX CPC' },
    whatsappPrompt: {
      es: 'Hola NOVUX, vi el Caso 04 (NOVUX CPC) y quiero cotizar un Dossier Forense SECOP II o licencia.',
      en: 'Hi NOVUX, I saw Case 04 (NOVUX CPC) and would like to inquire about public procurement analytics.',
    },
  },
];
