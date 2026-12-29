import { motion } from 'motion/react';
import {
  Github,
  Linkedin,
  BookOpen,
  ChevronRight,
  Sparkles,
  Radio,
  FlaskConical,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
  Database,
  BarChart3,
  Globe,
  Clock,
  Layers,
  UserCheck,
  FileText,
  BookMarked
} from 'lucide-react';
import {
  getLocalizedServiceList,
  getLocalizedPillars,
  getLocalizedCatalogV2,
  getLocalizedCompanyAreas,
  getLocalizedFounderSummary,
  getWhatsAppUrl
} from '../data';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ProductReelsSection } from './ProductReelsSection';
import { getLocalizedBlogPosts } from '../blogData';
import { getLocalizedTechNews } from '../newsData';
import { ServiceId, BlogPost, TechNewsItem } from '../types';
import { sfx } from '../utils/soundEffects';
import { CredentialsCarousel } from './CredentialsCarousel';
import { ServicesCarousel } from './ServicesCarousel';
import { Novux3DLogo } from './Novux3DLogo';
import { ConversionAndLegalSection } from './ConversionAndLegalSection';

interface HomeProps {
  onSelectService: (id: ServiceId) => void;
  onOpenBlog?: () => void;
  onOpenGlossary?: () => void;
  onOpenNoticias?: () => void;
  onOpenDataPortfolio?: () => void;
  onSelectBlogPost?: (post: BlogPost) => void;
  onSelectNewsItem?: (item: TechNewsItem) => void;
  onOpenCv?: () => void;
}

export function Home({ 
  onSelectService, 
  onOpenBlog, 
  onOpenGlossary,
  onOpenNoticias, 
  onOpenDataPortfolio,
  onSelectBlogPost,
  onSelectNewsItem,
  onOpenCv
}: HomeProps) {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';
  const latestPost = getLocalizedBlogPosts(lang)[0];
  const latestNews = getLocalizedTechNews(lang)[0];
  const localizedServices = getLocalizedServiceList(lang);
  const b2bServices = localizedServices.filter(s => !s.isLab && s.id !== 'LABORATORIO_INVESTIGACION');
  const labService = localizedServices.find(s => s.isLab || s.id === 'LABORATORIO_INVESTIGACION');
  const pillars = getLocalizedPillars(lang);
  const catalogLines = getLocalizedCatalogV2(lang);
  const companyAreas = getLocalizedCompanyAreas(lang);
  const founder = getLocalizedFounderSummary(lang);

  const pillarIcons = [BarChart3, Database, Globe];

  const handleCardClick = (id: ServiceId) => {
    sfx.playSelect();
    onSelectService(id);
  };

  const handleOpenBlog = () => {
    sfx.playWarp();
    if (onOpenBlog) onOpenBlog();
  };

  const handleOpenNoticias = () => {
    sfx.playWarp();
    if (onOpenNoticias) onOpenNoticias();
  };

  const handleOpenLatestPost = () => {
    sfx.playSelect();
    if (onSelectBlogPost && latestPost) {
      onSelectBlogPost(latestPost);
    } else if (onOpenBlog) {
      onOpenBlog();
    }
  };

  const handleOpenLatestNews = () => {
    sfx.playSelect();
    if (onSelectNewsItem && latestNews) {
      onSelectNewsItem(latestNews);
    } else if (onOpenNoticias) {
      onOpenNoticias();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-b from-black/50 via-transparent to-black/70 text-white pt-16 sm:pt-20 pb-24 px-3 sm:px-6 md:px-8 xl:px-10 font-sans flex flex-col items-center justify-between"
    >
      <div className="w-full max-w-[1560px] 2xl:max-w-[1680px] flex flex-col items-center">
        {/* Barra Superior Táctica de Enlaces Oficiales */}
        <div className="w-full max-w-[1560px] 2xl:max-w-[1680px] px-3 sm:px-6 mb-6 flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="hidden sm:inline uppercase tracking-widest text-[#C5A059]/90 font-semibold">
              {t('topStatus')}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher />

            <a
              href="https://www.linkedin.com/in/tavodelarosaf/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sfx.playClick()}
              onMouseEnter={() => sfx.playHover()}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#0077b5]/15 hover:bg-[#0077b5]/30 border border-[#0077b5]/50 hover:border-[#0077b5] text-cyan-200 hover:text-white font-mono text-xs font-bold transition-all shadow-[0_0_15px_rgba(0,119,181,0.25)] cursor-pointer"
              title={isEn ? 'Official LinkedIn Profile of Gustavo De La Rosa' : 'Perfil Oficial de LinkedIn de Gustavo De La Rosa'}
            >
              <Linkedin size={13} className="text-[#0077b5]" />
              <span>LINKEDIN</span>
            </a>

            <a
              href={getWhatsAppUrl(
                isEn
                  ? 'Hello NOVUX, I am reaching out from the official platform.'
                  : 'Hola NOVUX, me comunico desde la plataforma oficial.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sfx.playSelect()}
              onMouseEnter={() => sfx.playHover()}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/50 hover:border-emerald-400 text-emerald-300 hover:text-white font-mono text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <MessageCircle size={13} />
              <span className="hidden sm:inline">WHATSAPP</span>
            </a>
          </div>
        </div>

        {/* Cabecera Principal con Logo 3D */}
        <div className="text-center mb-6 sm:mb-8 flex flex-col items-center">
          <h1 className="flex justify-center items-center">
            <span className="sr-only">
              {isEn
                ? 'NOVUX — Digital Data Agency: Market Analysis, Data Structuring & Web Data Acquisition'
                : 'NOVUX — Agencia Digital de Datos: Análisis de Mercado, Estructuración y Obtención de Datos'}
            </span>
            <Novux3DLogo 
              imageSrc="/assets/novux-logo.svg"
            />
          </h1>
          <p className="mt-4 text-xs sm:text-sm md:text-[15px] font-mono tracking-widest text-[#FFE066] uppercase font-bold">
            {t('heroTitleBadge')}
          </p>
          <p className="mt-2.5 text-xs sm:text-sm text-zinc-300 max-w-2xl text-center font-sans font-normal leading-relaxed px-4">
            {t('heroDescription')}
          </p>
        </div>

        {/* 3 Pilares Oficiales de la Agencia Digital de Datos (v2.0.0) */}
        <div className="w-full max-w-[1560px] 2xl:max-w-[1680px] px-3 sm:px-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] || Database;
              return (
                <div
                  key={pillar.id}
                  className="bg-[#0b0b12]/90 border border-[#C5A059]/30 rounded-sm p-4 sm:p-5 backdrop-blur-md flex flex-col gap-2 shadow-[0_8px_28px_rgba(0,0,0,0.65)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="inline-flex items-center gap-2 text-[#FFE066] font-mono text-xs font-bold uppercase tracking-wider">
                      <Icon size={15} className="text-[#C5A059] shrink-0" />
                      <span>{pillar.title}</span>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 bg-black/70 border border-zinc-800 px-2 py-0.5 rounded whitespace-nowrap shrink-0">
                      {pillar.linesCount}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Accesos Editoriales SEO de Alta Visibilidad (Noticias, Artículos y Glosario Técnico) */}
          <nav
            aria-label={isEn ? 'Editorial & SEO Knowledge Hub' : 'Centro Editorial y Conocimiento SEO'}
            className="mt-5 flex flex-wrap justify-center items-center gap-3 sm:gap-4"
          >
            <a
              href="/noticias"
              onClick={(e) => {
                e.preventDefault();
                handleOpenNoticias();
              }}
              onMouseEnter={() => sfx.playHover()}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-sm border border-zinc-700 hover:border-[#C5A059] bg-[#0e0e11]/90 hover:bg-[#C5A059]/15 backdrop-blur-md text-zinc-200 hover:text-white shadow-[0_4px_24px_rgba(0,0,0,0.7)] hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] transition-all duration-300 text-xs font-mono uppercase tracking-widest cursor-pointer font-semibold"
            >
              <Radio className="w-4 h-4 text-[#C5A059] group-hover:text-[#FFE066] transition-colors" />
              <span>{t('newsSectionBtn')}</span>
            </a>

            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                handleOpenBlog();
              }}
              onMouseEnter={() => sfx.playHover()}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-sm border border-zinc-700 hover:border-[#C5A059] bg-[#0e0e11]/90 hover:bg-[#C5A059]/15 backdrop-blur-md text-zinc-200 hover:text-white shadow-[0_4px_24px_rgba(0,0,0,0.7)] hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] transition-all duration-300 text-xs font-mono uppercase tracking-widest cursor-pointer font-semibold"
            >
              <BookOpen className="w-4 h-4 text-[#C5A059] group-hover:text-[#FFE066] transition-colors" />
              <span>{t('blogSectionBtn')}</span>
            </a>

            <a
              href="/glosario"
              onClick={(e) => {
                if (onOpenGlossary) {
                  e.preventDefault();
                  sfx.playWarp();
                  onOpenGlossary();
                }
              }}
              onMouseEnter={() => sfx.playHover()}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-sm border border-[#C5A059]/50 hover:border-[#FFE066] bg-[#C5A059]/10 hover:bg-[#C5A059]/20 backdrop-blur-md text-[#FFE066] hover:text-white shadow-[0_4px_24px_rgba(0,0,0,0.7)] hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] transition-all duration-300 text-xs font-mono uppercase tracking-widest cursor-pointer font-semibold"
            >
              <BookMarked className="w-4 h-4 text-[#FFE066] transition-colors" />
              <span>{isEn ? 'Technical Glossary' : 'Glosario Técnico'}</span>
            </a>

            <a
              href="/portafolio-datos"
              onClick={(e) => {
                if (onOpenDataPortfolio) {
                  e.preventDefault();
                  sfx.playWarp();
                  onOpenDataPortfolio();
                }
              }}
              onMouseEnter={() => sfx.playHover()}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-sm border border-emerald-500/60 hover:border-emerald-300 bg-emerald-950/40 hover:bg-emerald-500/20 backdrop-blur-md text-emerald-300 hover:text-white shadow-[0_4px_24px_rgba(0,0,0,0.7)] hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300 text-xs font-mono uppercase tracking-widest cursor-pointer font-semibold"
            >
              <Database className="w-4 h-4 text-emerald-400 transition-colors" />
              <span>{isEn ? 'Data Portfolio' : 'Portafolio de Datos'}</span>
            </a>
          </nav>
        </div>

        {/* Marcador Principal Estilo Terminal */}
        <div className="w-full max-w-[1560px] 2xl:max-w-[1680px] px-3 sm:px-6 mt-2 -mb-1 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#0e0e13]/90 border border-[#C5A059]/40 text-[#C5A059] font-mono text-xs tracking-widest uppercase shadow-[0_0_15px_rgba(197,160,89,0.15)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFE066] animate-pulse" />
            <span>{t('heroBannerLeft')}</span>
          </div>
          <span className="hidden sm:inline text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
            {t('heroBannerRight')}
          </span>
        </div>

        {/* Carrusel de los 4 Programas Insignia Desplegados (Primera Cara) */}
        <ServicesCarousel services={b2bServices} onSelectService={onSelectService} />

        {/* Catálogo Comercial v2.0.0 — 6 Líneas Oficiales (Apps Abiertas + Tarifas Transparentes) */}
        <section id="catalogo-datos" className="w-full max-w-[1560px] 2xl:max-w-[1680px] px-3 sm:px-6 mt-10 mb-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-t border-[#C5A059]/25 pt-8 mb-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0e0e13]/90 border border-[#C5A059]/40 text-[#C5A059] font-mono text-[11px] tracking-widest uppercase mb-2">
                <Layers size={12} className="text-[#FFE066]" />
                <span>{isEn ? 'COMMERCIAL CATALOG v2.0 · 6 DATA LINES' : 'CATÁLOGO COMERCIAL v2.0 · 6 LÍNEAS DE DATOS'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif text-white tracking-wide">
                {isEn ? 'Pricing' : 'Tarifas'}
              </h2>
            </div>
            <p className="text-[11px] font-mono text-zinc-400 max-w-md md:text-right leading-relaxed">
              {isEn
                ? '50% upfront / 50% on live validated delivery (COP, USD, EUR). Month 1 capacity cap: 3 active clients.'
                : 'Condición estándar: 50% anticipo / 50% contra entrega validada en vivo (COP, USD, EUR). Cupo Mes 1: 3 clientes activos.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {catalogLines.map((line) => (
              <div
                key={line.lineId}
                className="bg-[#0b0b12]/92 border border-[#C5A059]/30 hover:border-[#C5A059]/80 rounded-sm p-5 flex flex-col justify-between gap-4 transition-colors shadow-[0_8px_30px_rgba(0,0,0,0.65)]"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold text-[#FFE066] bg-[#C5A059]/15 border border-[#C5A059]/40 px-2 py-0.5 rounded uppercase tracking-wider">
                      {line.lineId} · {line.engineLabel}
                    </span>
                    {line.isNew ? (
                      <span className="text-[10px] font-mono font-bold text-emerald-300 bg-emerald-950/70 border border-emerald-500/50 px-2 py-0.5 rounded uppercase">
                        {isEn ? 'NEW' : 'NUEVA'}
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-zinc-400 inline-flex items-center gap-1">
                        <Clock size={11} className="text-[#C5A059]" />
                        {line.slaLabel}
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-[10.5px] font-mono text-[#C5A059] uppercase tracking-wider mb-0.5">
                      {line.pillar}
                    </p>
                    <h3 className="text-base font-bold text-white font-serif leading-snug">
                      {line.name}
                    </h3>
                  </div>

                  <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                    {line.summary}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-zinc-800/80">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 font-mono">
                      <span className="text-sm font-bold text-[#FFE066]">{line.priceCop}</span>
                      <span className="text-xs text-zinc-400">/ {line.priceUsd}</span>
                    </div>
                    {line.mrrLabel && (
                      <p className="text-[10.5px] font-mono text-emerald-400/90 mt-0.5">
                        {line.mrrLabel}
                      </p>
                    )}
                    {line.isNew && (
                      <p className="text-[10px] font-mono text-zinc-400 mt-0.5 inline-flex items-center gap-1">
                        <Clock size={10} className="text-[#C5A059]" />
                        {line.slaLabel}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {line.appUrl ? (
                      <a
                        href={line.appUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sfx.playSelect()}
                        className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm bg-[#C5A059]/15 hover:bg-[#C5A059] border border-[#C5A059]/60 text-[#FFE066] hover:text-black font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                      >
                        <span>{line.ctaLabel}</span>
                        <ExternalLink size={12} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (line.lineId === 'NVX-CAT-03' && onOpenDataPortfolio) {
                            onOpenDataPortfolio();
                          } else if (line.linkedServiceId) {
                            handleCardClick(line.linkedServiceId);
                          }
                        }}
                        className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm bg-[#C5A059]/15 hover:bg-[#C5A059] border border-[#C5A059]/60 text-[#FFE066] hover:text-black font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        <span>{line.ctaLabel}</span>
                      </button>
                    )}

                    <a
                      href={getWhatsAppUrl(
                        isEn
                          ? `Hello NOVUX, I want to quote ${line.lineId} (${line.name}).`
                          : `Hola NOVUX, quiero cotizar la línea ${line.lineId} (${line.name}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sfx.playSelect()}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm border border-zinc-700 hover:border-emerald-400 bg-black/60 hover:bg-emerald-950/50 text-zinc-200 hover:text-emerald-300 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <MessageCircle size={12} />
                      <span>{isEn ? 'Quote' : 'Cotizar'}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Vitrina Vertical 9:16 de 3 Reels de Producto (PCD · CPC · ARES) */}
        <ProductReelsSection />

        {/* Sección Independiente Centrada: LABORATORIO E INVESTIGACIÓN (Abajo en la mitad aparte de los servicios) */}
        {labService && (
          <div className="w-full max-w-xl mx-auto my-8 sm:my-10 flex flex-col items-center px-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#0e0e13]/90 border border-[#C5A059]/40 text-[#C5A059] font-mono text-xs tracking-widest uppercase mb-4 shadow-[0_0_15px_rgba(197,160,89,0.15)]">
              <FlaskConical size={13} className="text-[#FFE066] animate-pulse" />
              <span>{t('labBanner')}</span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => handleCardClick(labService.id)}
              className="group relative w-full bg-[#0a0a12]/95 backdrop-blur-md border border-[#C5A059]/40 hover:border-[#FFE066] rounded-sm p-6 sm:p-8 flex flex-col items-center justify-between shadow-[0_12px_45px_rgba(0,0,0,0.9)] hover:shadow-[0_0_40px_rgba(197,160,89,0.35)] transition-all duration-300 overflow-hidden cursor-pointer text-center select-none"
            >
              {/* Corner Cyber Brackets */}
              <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-[#C5A059]/50 group-hover:border-[#FFE066] transition-colors" />
              <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-[#C5A059]/50 group-hover:border-[#FFE066] transition-colors" />

              {/* Ambient Golden Glow on Hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#C5A059]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <h2 className="text-lg sm:text-xl font-serif tracking-widest uppercase text-zinc-100 group-hover:text-[#FFE066] transition-colors mb-2">
                {labService.categoryTitle}
              </h2>

              <div className="w-12 h-12 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/40 flex items-center justify-center my-3 text-[#FFE066] group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(197,160,89,0.25)]">
                <FlaskConical size={22} />
              </div>

              <p className="text-sm sm:text-base font-serif text-zinc-200 tracking-wide max-w-md leading-relaxed my-2 font-normal">
                {labService.shortDescription || t('labDescription')}
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/80 border border-zinc-800 text-[10.5px] font-mono text-zinc-400 my-3">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>{t('labBadge')}</span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardClick(labService.id);
                }}
                onMouseEnter={() => sfx.playHover()}
                className="mt-3 w-full sm:w-auto px-8 border border-[#C5A059] bg-[#C5A059]/10 hover:bg-[#C5A059] text-[#FFE066] hover:text-black py-2.5 text-xs font-mono uppercase tracking-widest font-bold rounded-sm transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(197,160,89,0.5)] cursor-pointer"
              >
                {t('exploreLabBtn')}
              </button>
            </motion.div>
          </div>
        )}

        {/* Bloque de Autoridad: Dirección Técnica & Fundador + Estructura de 5 Áreas */}
        <section id="direccion-tecnica" className="w-full max-w-5xl px-3 sm:px-6 mt-6 mb-4">
          <div className="bg-[#0b0b12]/92 border border-[#C5A059]/40 rounded-sm p-5 sm:p-7 shadow-[0_12px_40px_rgba(0,0,0,0.8)] flex flex-col gap-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
              <img
                src={founder.image}
                alt={founder.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-sm object-cover object-top border border-[#C5A059]/60 shrink-0 shadow-[0_0_20px_rgba(197,160,89,0.2)]"
              />
              <div className="flex-1 space-y-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono text-[#FFE066] uppercase tracking-widest font-bold">
                  <UserCheck size={13} className="text-[#C5A059]" />
                  <span>{isEn ? 'TECHNICAL DIRECTION & ACCOUNTABILITY' : 'DIRECCIÓN TÉCNICA & FUNDADOR'}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-serif text-white leading-tight">
                  {founder.name}
                </h2>
                <p className="text-xs font-mono text-[#C5A059]">
                  {founder.role}
                </p>
                <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                  {founder.bio}
                </p>
              </div>
              <div className="w-full md:w-auto flex flex-col gap-2 shrink-0">
                <a
                  href="/cv"
                  onClick={(e) => {
                    if (onOpenCv) {
                      e.preventDefault();
                      sfx.playSelect();
                      onOpenCv();
                    }
                  }}
                  onMouseEnter={() => sfx.playHover()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-[#C5A059]/15 hover:bg-[#C5A059] border border-[#C5A059] text-[#FFE066] hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileText size={14} />
                  <span>{founder.cvCtaLabel}</span>
                </a>
                <a
                  href={getWhatsAppUrl(
                    isEn
                      ? 'Hello Gustavo, I reviewed NOVUX on novuxops.com and would like to discuss a data project.'
                      : 'Hola Gustavo, revisé NOVUX en novuxops.com y quiero conversar sobre un proyecto de datos.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sfx.playSelect()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-sm border border-zinc-700 hover:border-emerald-400 text-zinc-200 hover:text-emerald-300 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                >
                  <MessageCircle size={13} />
                  <span>{isEn ? 'Direct WhatsApp' : 'Hablar Directamente'}</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-zinc-800/80">
              {founder.highlights.map((item) => (
                <div key={item.label} className="bg-black/70 border border-zinc-800 rounded-sm px-3.5 py-3 flex flex-col gap-1">
                  <span className="text-[9.5px] font-mono text-[#C5A059] block uppercase tracking-wider font-semibold">
                    {item.label}
                  </span>
                  <span className="text-sm font-sans font-bold text-white leading-snug">
                    {item.value}
                  </span>
                  {item.detail && (
                    <span className="text-[11px] font-sans text-zinc-400 leading-snug">
                      {item.detail}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Estructura de Trabajo con Supervisión Humana */}
            <div className="pt-4 border-t border-zinc-800/80 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-[#C5A059] uppercase tracking-widest font-bold inline-flex items-center gap-1.5">
                  <ShieldCheck size={13} />
                  {isEn ? 'HOW WE ORGANIZE YOUR PROJECT' : 'CÓMO ORGANIZAMOS TU PROYECTO'}
                </span>
                <span className="text-[10.5px] font-sans text-zinc-400">
                  {isEn ? 'Direct human review on proposals, contracts, and delivery' : 'Supervisión humana directa en propuestas, contratos y entregas'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                {companyAreas.map((area) => (
                  <div
                    key={area.areaId}
                    className="bg-black/60 border border-zinc-800/90 rounded-sm p-3 flex flex-col gap-1.5"
                  >
                    <div className="flex items-start justify-between gap-1.5">
                      <p className="text-xs font-semibold text-white leading-tight">
                        {area.name}
                      </p>
                      {area.hitlRequired && (
                        <span className="text-[9px] font-mono text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 px-1.5 py-0.5 rounded shrink-0">
                          {isEn ? 'Direct' : 'Directo'}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-400 font-sans leading-snug">
                      {area.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sección de Respaldo Institucional: Acreditaciones & Estándares de Ingeniería */}
        <div className="w-full max-w-5xl px-3 sm:px-6 mt-8 mb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-[#C5A059]/20 pt-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#0e0e13]/90 border border-[#C5A059]/40 text-[#C5A059] font-mono text-xs tracking-widest uppercase shadow-[0_0_15px_rgba(197,160,89,0.15)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFE066] animate-pulse" />
            <span>{t('standardsBanner')}</span>
          </div>
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
            {t('standardsBadge')}
          </span>
        </div>
        <p className="w-full max-w-5xl px-3 sm:px-6 mb-4 text-xs sm:text-sm text-zinc-400 font-sans text-left leading-relaxed">
          {t('standardsDescription')}
        </p>

        {/* Carrusel de Credenciales como Respaldo Institucional */}
        <CredentialsCarousel />

        {/* Dos Secciones Novedades: {t('newInBlogBadge')} & {t('newInNewsBadge')} */}
        <div className="w-full max-w-4xl flex flex-col gap-3.5 mb-6">
          {/* 1. Sección: {t('newInBlogBadge')} */}
          {latestPost && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="w-full"
            >
              <div 
                onClick={handleOpenLatestPost}
                onMouseEnter={() => sfx.playHover()}
                className="group relative bg-[#0e0e13]/90 hover:bg-[#151520] border border-[#C5A059]/40 hover:border-[#C5A059] rounded-sm p-4 sm:p-5 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.8)] hover:shadow-[0_0_30px_rgba(197,160,89,0.35)] transition-all duration-300 cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#C5A059]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="flex items-start sm:items-center gap-3.5 z-10">
                  <div className="p-2.5 rounded bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] shrink-0 mt-0.5 sm:mt-0 group-hover:scale-105 transition-transform">
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#C5A059] mb-1">
                      <span className="flex items-center gap-1 font-bold">
                        <Sparkles size={11} />
                        {t('newInBlogBadge')}
                      </span>
                      <span className="text-zinc-600">•</span>
                      <span className="text-zinc-400">{latestPost.date}</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#FFE066] transition-colors leading-snug">
                      {latestPost.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0 z-10">
                  <span className="text-xs font-mono text-[#C5A059] group-hover:text-[#FFE066] tracking-wider uppercase font-semibold">
                    {t('readEntryBtn')}
                  </span>
                  <ChevronRight size={15} className="text-[#C5A059] group-hover:translate-x-1 group-hover:text-[#FFE066] transition-transform" />
                </div>
              </div>
            </motion.div>
          )}

          {/* 2. Sección: {t('newInNewsBadge')} */}
          {latestNews && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              className="w-full"
            >
              <div 
                onClick={handleOpenLatestNews}
                onMouseEnter={() => sfx.playHover()}
                className="group relative bg-[#0e0e13]/90 hover:bg-[#151520] border border-[#C5A059]/40 hover:border-[#C5A059] rounded-sm p-4 sm:p-5 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.8)] hover:shadow-[0_0_30px_rgba(197,160,89,0.35)] transition-all duration-300 cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#C5A059]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="flex items-start sm:items-center gap-3.5 z-10">
                  <div className="p-2.5 rounded bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] shrink-0 mt-0.5 sm:mt-0 group-hover:scale-105 transition-transform">
                    <Radio size={18} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#C5A059] mb-1">
                      <span className="flex items-center gap-1 font-bold">
                        <Sparkles size={11} />
                        {t('newInNewsBadge')}
                      </span>
                      <span className="text-zinc-600">•</span>
                      <span className="text-zinc-400">{latestNews.date}</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#FFE066] transition-colors leading-snug">
                      {latestNews.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0 z-10">
                  <span className="text-xs font-mono text-[#C5A059] group-hover:text-[#FFE066] tracking-wider uppercase font-semibold">
                    {t('exploreNewsBtn')}
                  </span>
                  <ChevronRight size={15} className="text-[#C5A059] group-hover:translate-x-1 group-hover:text-[#FFE066] transition-transform" />
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Perfiles Externos Oficiales: GitHub y LinkedIn */}
        <div className="flex flex-wrap justify-center items-center gap-4 my-6">
          <a
            href="https://github.com/tavodf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sfx.playClick()}
            onMouseEnter={() => sfx.playHover()}
            className="group inline-flex items-center gap-3 px-6 py-3 rounded-sm border border-zinc-800 hover:border-[#C5A059]/60 bg-[#0e0e11]/85 hover:bg-[#18181f]/95 backdrop-blur-md text-zinc-300 hover:text-[#FFE066] shadow-[0_4px_24px_rgba(0,0,0,0.7)] transition-all duration-300 text-xs font-mono tracking-wider cursor-pointer"
            title={isEn ? 'Visit GitHub profile of Gustavo De La Rosa (tavodf)' : 'Visitar perfil de GitHub de Gustavo De La Rosa (tavodf)'}
          >
            <Github className="w-4 h-4 text-[#C5A059] group-hover:scale-110 transition-transform duration-200" />
            <span className="font-semibold tracking-wide">github.com/tavodf</span>
          </a>

          <a
            href="https://www.linkedin.com/in/tavodelarosaf/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sfx.playClick()}
            onMouseEnter={() => sfx.playHover()}
            className="group inline-flex items-center gap-3 px-6 py-3 rounded-sm border border-zinc-800 hover:border-[#0077b5]/80 bg-[#0e0e11]/85 hover:bg-[#0077b5]/15 backdrop-blur-md text-zinc-300 hover:text-white shadow-[0_4px_24px_rgba(0,0,0,0.7)] hover:shadow-[0_0_20px_rgba(0,119,181,0.35)] transition-all duration-300 text-xs font-mono tracking-wider cursor-pointer"
            title={isEn ? 'Visit LinkedIn profile of Gustavo De La Rosa' : 'Visitar perfil de LinkedIn de Gustavo De La Rosa'}
          >
            <Linkedin className="w-4 h-4 text-[#0077b5] group-hover:scale-110 transition-transform duration-200" />
            <span className="font-semibold tracking-wide">linkedin.com/in/tavodelarosaf</span>
          </a>
        </div>

        {/* Bloque de Conversión Directa & Kit Legal Compliance (sin alterar estética) */}
        <div id="contacto-radar" className="w-full flex justify-center px-2 sm:px-4">
          <ConversionAndLegalSection />
        </div>
      </div>

      {/* Footer info */}
      <footer className="w-full max-w-[1560px] 2xl:max-w-[1680px] pt-8 border-t border-[#C5A059]/15 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 font-mono gap-4">
        <span>© {new Date().getFullYear()} {t('footerRights')}</span>

        <div className="flex items-center gap-4 flex-wrap justify-center">
          <a
            href="https://www.linkedin.com/in/tavodelarosaf/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sfx.playClick()}
            onMouseEnter={() => sfx.playHover()}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#0077b5]/15 hover:bg-[#0077b5]/30 border border-[#0077b5]/50 hover:border-[#0077b5] text-cyan-200 hover:text-white transition-all shadow-[0_0_12px_rgba(0,119,181,0.2)] font-bold cursor-pointer"
          >
            <Linkedin size={13} className="text-[#0077b5]" />
            <span>{isEn ? 'OFFICIAL LINKEDIN' : 'LINKEDIN OFICIAL'}</span>
          </a>

          {/* Enlace Oficial a WhatsApp Corporativo */}
          <a
            href={getWhatsAppUrl(
              isEn
                ? 'Hello NOVUX, I am reaching out from the official platform.'
                : 'Hola NOVUX, me comunico desde la plataforma oficial.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sfx.playSelect()}
            onMouseEnter={() => sfx.playHover()}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/50 hover:border-emerald-400 text-emerald-300 hover:text-white transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)] font-bold cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <MessageCircle size={13} />
            <span>{t('whatsappCorporate')}</span>
          </a>
        </div>

        <span className="text-zinc-500">{t('footerLocation')}</span>
      </footer>
    </motion.div>
  );
}
