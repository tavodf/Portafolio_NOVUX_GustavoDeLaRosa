/**
 * Post-build SEO Meta Prerenderer for NOVUX (www.novuxops.com)
 * Generates route-specific static HTML files in dist/<route>/index.html
 * with accurate <title>, <meta description>, canonical, OpenGraph, Twitter Card,
 * and Schema.org JSON-LD tags while keeping the Vite SPA bundle intact.
 *
 * Compatible with existing vercel.json without modifying rewrite rules
 * (Vercel serves static files from dist/ before applying fallback rewrites).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const templatePath = path.join(distDir, 'index.html');

const SITE_URL = 'https://www.novuxops.com';
const DEFAULT_IMAGE = `${SITE_URL}/assets/novux-og-card.png`;

const ORGANIZATION_PUBLISHER = {
  '@type': 'Organization',
  name: 'NOVUX',
  alternateName: 'NOVUX — Agencia Digital de Datos',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: DEFAULT_IMAGE,
  },
};

/** @type {Array<{route: string, title: string, description: string, type: 'website'|'article', image?: string, jsonLd: Record<string, unknown>}>} */
const ROUTES = [
  {
    route: '/cv',
    title: 'Capacidades Técnicas & Dirección | Gustavo De La Rosa — Fundador de NOVUX',
    description:
      'Perfil de capacidades técnicas del Fundador de NOVUX: ingeniería de datos (Python/SQL/ETL), liderazgo operativo (60+ personas), >70% ahorro en reportes sobre 131,000+ registros y +920h certificadas.',
    type: 'website',
    image: `${SITE_URL}/assets/gustavo-congreso.jpg`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: `${SITE_URL}/cv`,
      mainEntity: {
        '@type': 'Person',
        name: 'Gustavo Alberto De La Rosa Flórez',
        jobTitle: 'Director Técnico & Fundador de NOVUX — Datos, Automatización y Python',
        url: `${SITE_URL}/cv`,
        image: `${SITE_URL}/assets/gustavo-congreso.jpg`,
        email: 'mailto:contact@novuxops.com',
        telephone: '+57-319-6300410',
        sameAs: [
          'https://www.linkedin.com/in/tavodelarosaf/',
          'https://github.com/tavodf',
        ],
      },
    },
  },
  {
    route: '/portafolio-datos',
    title: 'Portafolio Digital de Datos | Consultoría BI, ETL y Outsourcing — NOVUX',
    description:
      '4 casos ejecutivos verificados de Consultoría de Datos, Automatización ETL Star-Schema (131k+ registros), Inteligencia de Precios (NOVUX PCD) y Auditoría SECOP II (NOVUX CPC) + Outsourcing mensual.',
    type: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Portafolio Digital de Datos — NOVUX',
      url: `${SITE_URL}/portafolio-datos`,
      description:
        'Casos reales de consultoría de datos, pipelines ETL, inteligencia de precios y outsourcing de analítica por NOVUX.',
      publisher: ORGANIZATION_PUBLISHER,
    },
  },
  {
    route: '/blog',
    title: 'Bitácora de Ingeniería y Arquitectura de Datos | NOVUX',
    description:
      'Artículos técnicos en lenguaje claro sobre economía de tokens IA, extracción web L7, SQL, álgebra relacional e ingeniería de datos B2B.',
    type: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Bitácora Técnica NOVUX',
      url: `${SITE_URL}/blog`,
      description:
        'Artículos y guías técnicas de NOVUX — Agencia Digital de Datos sobre extracción L7, economía de tokens IA, SQL y pipelines ETL.',
      publisher: ORGANIZATION_PUBLISHER,
    },
  },
  {
    route: '/glosario',
    title: 'Glosario Técnico de Datos e IA (12 Conceptos Clave) | NOVUX',
    description:
      '12 conceptos esenciales explicados en lenguaje claro: L7, Web Scraping, Token, LLM, ETL, SQL, Álgebra Relacional, DaaS, API, WAF, HITL y BI.',
    type: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      name: 'Glosario Técnico NOVUX — Agencia Digital de Datos',
      url: `${SITE_URL}/glosario`,
      description:
        'Definiciones prácticas y ejemplos reales de L7, Web Scraping, Token, LLM, ETL, SQL, Álgebra Relacional, DaaS, API, WAF, HITL y Business Intelligence.',
      hasDefinedTerm: [
        'L7',
        'Web Scraping',
        'Token',
        'LLM',
        'ETL',
        'SQL',
        'Álgebra Relacional',
        'DaaS',
        'API',
        'WAF',
        'HITL',
        'BI',
      ].map((name) => ({ '@type': 'DefinedTerm', name })),
    },
  },
  {
    route: '/noticias',
    title: 'Radar Tecnológico y Despachos de Arquitectura | NOVUX',
    description:
      'Inteligencia técnica curada sobre infraestructura de IA, ingeniería cloud, automatización y datos empresariales por NOVUX.',
    type: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Radar Tecnológico NOVUX',
      url: `${SITE_URL}/noticias`,
      publisher: ORGANIZATION_PUBLISHER,
    },
  },
  // --- Artículos de la Bitácora ---
  {
    route: '/blog/optimizacion-financiera-token-costos-ia',
    title: 'Optimización Financiera y Física del Token: Guía Ejecutiva de Costos en IA | NOVUX',
    description:
      'Desglose de primeros principios sobre la física del token, Byte Pair Encoding (BPE), facturación por tokens y el impuesto lingüístico en español para empresas B2B.',
    type: 'article',
    image: `${SITE_URL}/ai-arcade-cabinets.svg`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Optimización Financiera y Física del Token: Guía Ejecutiva de Costos en Inteligencia Artificial',
      description:
        'Guía práctica sobre tokenización BPE, costos de APIs LLM en español y optimización previa de datos antes de inferencia.',
      datePublished: '2026-10-05',
      author: {
        '@type': 'Person',
        name: 'Gustavo Alberto De La Rosa Flórez',
        url: `${SITE_URL}/cv`,
      },
      publisher: ORGANIZATION_PUBLISHER,
      mainEntityOfPage: `${SITE_URL}/blog/optimizacion-financiera-token-costos-ia`,
    },
  },
  {
    route: '/blog/novux-eng-001-realidad-extraccion-datos-l7-web-scraping',
    title: 'La Realidad de la Extracción de Datos L7 y Topología del Web Scraping | NOVUX',
    description:
      'Desglose de la Capa 7 del modelo OSI, pipelines ETL de baja memoria en C (libxml2), deduplicación MinHash/LSH y entregas DaaS frente a bloqueos WAF.',
    type: 'article',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'La Realidad de la Extracción de Datos L7 — Topología del Web Scraping y Pipelines de Ingesta Masiva',
      description:
        'Análisis técnico de extracción de datos públicos en Capa 7, respeto a WAFs, tipado con Pydantic y deduplicación MinHash/LSH.',
      datePublished: '2026-10-01',
      author: {
        '@type': 'Person',
        name: 'Gustavo Alberto De La Rosa Flórez',
        url: `${SITE_URL}/cv`,
      },
      publisher: ORGANIZATION_PUBLISHER,
      mainEntityOfPage: `${SITE_URL}/blog/novux-eng-001-realidad-extraccion-datos-l7-web-scraping`,
    },
  },
  {
    route: '/blog/desmitificando-sql-del-cubo-al-algebra-relacional',
    title: 'Desmitificando SQL: De la Intuición del Cubo al Álgebra Relacional | NOVUX',
    description:
      'Modelo mental completo de SQL, procesamiento lógico de consultas (FROM, JOIN, WHERE, GROUP BY, SELECT) y propiedad de clausura para analítica y BI.',
    type: 'article',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1200&auto=format&fit=crop',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Desmitificando SQL: De la intuición del cubo al Álgebra Relacional',
      description:
        'Cómo conectar la teoría de conjuntos y el álgebra relacional con consultas SQL rápidas y tableros ejecutivos BI.',
      datePublished: '2026-09-24',
      author: {
        '@type': 'Person',
        name: 'Gustavo Alberto De La Rosa Flórez',
        url: `${SITE_URL}/cv`,
      },
      publisher: ORGANIZATION_PUBLISHER,
      mainEntityOfPage: `${SITE_URL}/blog/desmitificando-sql-del-cubo-al-algebra-relacional`,
    },
  },
  {
    route: '/blog/el-teclado-como-piano-en-la-matriz',
    title: 'El Teclado como Piano en la Matriz: Python desde el Álgebra Lineal | NOVUX',
    description:
      'Reflexión sobre pensamiento estructurado, álgebra lineal en NumPy y la disciplina metodológica detrás de nuestros pipelines ETL, SQL y BI.',
    type: 'article',
    image: `${SITE_URL}/assets/novux-og-card.png`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'El Teclado como Piano en la Matriz: Cómo Aprendí Python desde el Álgebra Lineal',
      description:
        'Descomposición lógica y representación vectorial en Python como base del método de ingeniería de datos de NOVUX.',
      datePublished: '2026-09-17',
      author: {
        '@type': 'Person',
        name: 'Gustavo Alberto De La Rosa Flórez',
        url: `${SITE_URL}/cv`,
      },
      publisher: ORGANIZATION_PUBLISHER,
      mainEntityOfPage: `${SITE_URL}/blog/el-teclado-como-piano-en-la-matriz`,
    },
  },
  // --- Servicios y Casos Reales (v2.0.0) ---
  {
    route: '/servicios/CASE-PCD-PRICING',
    title: 'NOVUX PCD — Inteligencia de Mercado y Monitoreo de Precios (NVX-CAT-04) | NOVUX',
    description:
      'Compara hasta 5 competidores por gramo, mililitro o unidad con recomendación de margen en tiempo real. App abierta en pricing.novuxops.com ($2.2M COP / $1,100 USD).',
    type: 'website',
    image: `${SITE_URL}/thumbnails/thumbnail-pcd.png`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'NVX-CAT-04 — Inteligencia de Mercado & Precios (NOVUX PCD)',
      description:
        'Normalización métrica unitaria ($/g, $/ml, $/ud) y auditoría paralela de hasta 5 competidores para proteger margen bruto.',
      provider: ORGANIZATION_PUBLISHER,
      url: `${SITE_URL}/servicios/CASE-PCD-PRICING`,
    },
  },
  {
    route: '/servicios/CASE-ARES-GRID',
    title: 'NOVUX ARES — Radar de Datos 72h y Extracción Web L7 (NVX-CAT-01 / 02) | NOVUX',
    description:
      'Recolección automatizada de catálogos, directorios y precios listos en Excel/CSV/SQL. Radar 72h ($750k COP / $290 USD) y pipelines a medida ($2.2M COP / $950 USD).',
    type: 'website',
    image: `${SITE_URL}/thumbnails/thumbnail-ares.png`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'NVX-CAT-01 / 02 — Radar de Datos 72h y Extracción L7 (NOVUX ARES)',
      description:
        'Motor de extracción web L7 y entrega DaaS de bases limpias y verificadas listas para operación comercial y analítica.',
      provider: ORGANIZATION_PUBLISHER,
      url: `${SITE_URL}/servicios/CASE-ARES-GRID`,
    },
  },
  {
    route: '/servicios/CASE-SANTAFE-BI',
    title: 'SANTA FE BI — Ordenamiento, Estructuración de Datos ETL y BI (NVX-CAT-03) | NOVUX',
    description:
      'Caso verificado con +131,000 registros territoriales normalizados en PostgreSQL/PostGIS y tablero ejecutivo en vivo. Servicio NVX-CAT-03 ($2.4M COP / $1,200 USD).',
    type: 'website',
    image: `${SITE_URL}/thumbnails/thumbnail-santafe.png`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'NVX-CAT-03 — Ordenamiento & Estructuración de Datos (ETL / SQL / BI)',
      description:
        'Depuración de hojas de cálculo dispersas, modelado SQL/PostgreSQL, pipelines ETL y tableros ejecutivos BI en tiempo real.',
      provider: ORGANIZATION_PUBLISHER,
      url: `${SITE_URL}/servicios/CASE-SANTAFE-BI`,
    },
  },
  {
    route: '/servicios/CASE-COT-OPS',
    title: 'NOVUX COT — Control Operativo Territorial 3D (NVX-CAT-06) | NOVUX',
    description:
      'Gemelo digital 3D a 60 FPS para supervisión de cuadrillas en terreno con evidencia fotográfica sellada SHA-256. App abierta en cot.novuxops.com ($3.8M COP / $1,650 USD).',
    type: 'website',
    image: `${SITE_URL}/thumbnails/thumbnail-cot.png`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'NVX-CAT-06 — Control Operativo Territorial 3D (NOVUX COT)',
      description:
        'Centro de comando táctico 3D en WebGL/Three.js con cálculo geodésico submétrico y cadena de custodia fotográfica criptográfica.',
      provider: ORGANIZATION_PUBLISHER,
      url: `${SITE_URL}/servicios/CASE-COT-OPS`,
    },
  },
  {
    route: '/servicios/CASE-CPC-PULSE',
    title: 'NOVUX CPC — Inteligencia Territorial y SECOP II (NVX-CAT-05) | NOVUX',
    description:
      'Análisis de contratación pública SECOP II, auditoría electoral y seguimiento legislativo en tiempo real. App abierta en cpc.novuxops.com ($1.5M Dossier / $7.5M Plataforma).',
    type: 'website',
    image: `${SITE_URL}/thumbnails/thumbnail-cpc.png`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'NVX-CAT-05 — Inteligencia Territorial & Datos Públicos SECOP II (NOVUX CPC)',
      description:
        'Plataforma de inteligencia territorial, análisis de contratación pública y auditoría algorítmica para compliance e investigación.',
      provider: ORGANIZATION_PUBLISHER,
      url: `${SITE_URL}/servicios/CASE-CPC-PULSE`,
    },
  },
  {
    route: '/servicios/LABORATORIO_INVESTIGACION',
    title: 'Laboratorio de Innovación e IA Aplicada (R&D Lab) | NOVUX',
    description:
      'Investigación técnica en interpretabilidad de modelos, eficiencia de tokens, parsing en C y arquitecturas multi-agente con control humano.',
    type: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ResearchProject',
      name: 'NOVUX R&D Lab — Laboratorio de Innovación e IA',
      url: `${SITE_URL}/servicios/LABORATORIO_INVESTIGACION`,
      sponsor: ORGANIZATION_PUBLISHER,
    },
  },
];

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaByName(html, name, content) {
  const escaped = escapeAttr(content);
  const regex = new RegExp(`<meta\\s+name="${name}"\\s+content="[^"]*"\\s*/?>`, 'i');
  if (regex.test(html)) {
    return html.replace(regex, `<meta name="${name}" content="${escaped}" />`);
  }
  return html.replace('</head>', `    <meta name="${name}" content="${escaped}" />\n  </head>`);
}

function replaceMetaByProperty(html, property, content) {
  const escaped = escapeAttr(content);
  const regex = new RegExp(`<meta\\s+property="${property}"\\s+content="[^"]*"\\s*/?>`, 'i');
  if (regex.test(html)) {
    return html.replace(regex, `<meta property="${property}" content="${escaped}" />`);
  }
  return html.replace('</head>', `    <meta property="${property}" content="${escaped}" />\n  </head>`);
}

function renderRouteHtml(template, entry) {
  const canonicalUrl = `${SITE_URL}${entry.route}`;
  const imageUrl = entry.image || DEFAULT_IMAGE;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeText(entry.title)}</title>`);
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
  );

  html = replaceMetaByName(html, 'description', entry.description);
  html = replaceMetaByProperty(html, 'og:type', entry.type);
  html = replaceMetaByProperty(html, 'og:url', canonicalUrl);
  html = replaceMetaByProperty(html, 'og:title', entry.title);
  html = replaceMetaByProperty(html, 'og:description', entry.description);
  html = replaceMetaByProperty(html, 'og:image', imageUrl);
  html = replaceMetaByName(html, 'twitter:title', entry.title);
  html = replaceMetaByName(html, 'twitter:description', entry.description);
  html = replaceMetaByName(html, 'twitter:image', imageUrl);

  const safeJsonLd = JSON.stringify(entry.jsonLd, null, 2).replace(/</g, '\\u003c');
  const jsonLdScript = `<script type="application/ld+json">\n${safeJsonLd}\n    </script>`;
  if (/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i.test(html)) {
    html = html.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, jsonLdScript);
  } else {
    html = html.replace('</head>', `    ${jsonLdScript}\n  </head>`);
  }

  return html;
}

function main() {
  if (!fs.existsSync(templatePath)) {
    console.error(`[prerender_meta] Error: ${templatePath} does not exist. Run "vite build" first.`);
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  let generated = 0;

  for (const entry of ROUTES) {
    const cleanRel = entry.route.replace(/^\/+/, '');
    const outDir = path.join(distDir, cleanRel);
    const outFile = path.join(outDir, 'index.html');
    fs.mkdirSync(outDir, { recursive: true });
    const rendered = renderRouteHtml(template, entry);
    fs.writeFileSync(outFile, rendered, 'utf-8');
    generated += 1;
  }

  console.log(`[prerender_meta] OK: generated ${generated} static SEO HTML routes in dist/.`);
}

main();
