export type ServiceId = 
  | 'CASE-SANTAFE-BI' 
  | 'CASE-ARES-GRID' 
  | 'CASE-COT-OPS' 
  | 'CASE-CPC-PULSE' 
  | 'CASE-PCD-PRICING'
  | 'LABORATORIO_INVESTIGACION'
  | 'SOFTWARE_FACTORY' 
  | 'DATA_ANALYTICS' 
  | 'NOVUX_MARKETPULSE' 
  | 'DATAOPS_RPA'
  | 'AI_DOCUMENT_NLP'
  | 'WEB_DATA_HARVESTING'
  | string;

export interface TechItem {
  name: string;
  category?: string;
  iconName: 'python' | 'pandas' | 'regex' | 'looker' | 'code' | 'database' | 'cpu' | 'chart' | 'selenium' | 'pywebview' | 'shield' | 'window';
}

export interface KeyServiceItem {
  title: string;
  detail?: string;
}

export interface CaseStudy {
  title: string;
  description: string;
  keyServices?: KeyServiceItem[];
}

export interface MetricItem {
  label: string;
  value: string;
  detail?: string;
}

export interface Service {
  id: ServiceId;
  categoryTitle: string;
  shortIdentifier?: string;
  tag?: string;
  statusTag?: string;
  caseBadge?: string;
  technicalArgument?: string;
  shortDescription: string;
  image?: string;
  videoSrc?: string;
  iframeSrc?: string;
  videoDemoUrl?: string;
  demoUrl?: string;
  heading: string;
  description: string;
  businessProblem?: string;
  businessValue?: string;
  targetAudience?: string;
  keyMetric?: string;
  metrics?: MetricItem[];
  derivedServiceTitle?: string;
  derivedServiceDescription?: string;
  derivedServices?: string[];
  keyServices?: KeyServiceItem[];
  caseStudy?: CaseStudy;
  techStack?: TechItem[];
  externalLink?: string;
  ctaText?: string;
  secondaryCtaText?: string;
  isLab?: boolean;
  catalogLineId?: string;
  pillar?: string;
  pricingBadge?: string;
  slaBadge?: string;
}

export interface DataPillar {
  id: string;
  title: string;
  description: string;
  linesCount: string;
}

export interface CatalogLineV2 {
  lineId: string;
  name: string;
  pillar: string;
  engineLabel: string;
  summary: string;
  priceCop: string;
  priceUsd: string;
  mrrLabel?: string;
  slaLabel: string;
  appUrl?: string;
  ctaLabel: string;
  isNew?: boolean;
  linkedServiceId?: ServiceId;
}

export interface DigitalAreaSummary {
  areaId: string;
  name: string;
  coordinator: string;
  focus: string;
  hitlRequired?: boolean;
}

export interface FounderSummary {
  name: string;
  role: string;
  legalNote?: string;
  bio: string;
  image: string;
  highlights: { label: string; value: string; detail?: string }[];
  cvCtaLabel: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  acronym?: string;
  category: 'Datos & Extracción' | 'IA & Costos' | 'Bases de Datos & BI' | 'Seguridad & Gobierno';
  shortDefinition: string;
  plainExample: string;
  businessImpact: string;
  relatedArticleSlug?: string;
  relatedArticleLabel?: string;
  ctaLineId: string;
  ctaLabel: string;
  ctaUrl: string;
  isExternal?: boolean;
  whatsappPrompt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  image?: string;
  videoUrl?: string;
  content: string;
  readingTime?: string;
  author?: {
    name: string;
    role: string;
  };
}

export type NewsCategory = 
  | 'Todas'
  | 'IA & Machine Learning'
  | 'Apps & Herramientas'
  | 'Avances Corporativos'
  | 'Recursos & Open Source'
  | 'Cloud & Datos';

export interface CodeSnippet {
  language: string;
  title: string;
  code: string;
  description?: string;
}

export interface ArchitectureDiagramStep {
  step: string;
  title: string;
  desc: string;
  highlight?: boolean;
}

export interface VideoDemo {
  youtubeId: string;
  title: string;
  caption: string;
}

export interface TechNewsItem {
  id: string;
  title: string;
  summary: string;
  category: 'IA & Machine Learning' | 'Apps & Herramientas' | 'Avances Corporativos' | 'Recursos & Open Source' | 'Cloud & Datos';
  date: string;
  source: string;
  impactBadge?:
    | 'LANZAMIENTO'
    | 'TENDENCIA'
    | 'AVANCE'
    | 'RECURSO'
    | 'DISRUPCIÓN'
    | 'DESPACHO TÉCNICO / ARQUITECTURA'
    | 'RELEASE'
    | 'TREND'
    | 'ENTERPRISE'
    | 'RESOURCE'
    | 'DISRUPTION'
    | 'TECHNICAL DISPATCH / ARCHITECTURE';
  tags: string[];
  externalUrl?: string;
  details?: string;
  content?: string[];
  keyTakeaways?: string[];
  architectureImpact?: string;
  readTime?: string;
  author?: string;
  videoDemo?: VideoDemo;
  codeSnippets?: CodeSnippet[];
  diagramSteps?: ArchitectureDiagramStep[];
}

