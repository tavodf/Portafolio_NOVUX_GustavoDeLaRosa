import { motion } from 'motion/react';
import {
  Github,
  Linkedin,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Radio,
  FlaskConical,
  MessageCircle,
  ExternalLink,
  Clock,
  FileText,
  BookMarked,
  Database,
} from 'lucide-react';
import {
  getLocalizedServiceList,
  getLocalizedPillars,
  getLocalizedCatalogV2,
  getLocalizedFounderSummary,
  getWhatsAppUrl,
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
  onOpenCv,
}: HomeProps) {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';
  const latestPost = getLocalizedBlogPosts(lang)[0];
  const latestNews = getLocalizedTechNews(lang)[0];
  const localizedServices = getLocalizedServiceList(lang);
  const b2bServices = localizedServices.filter(
    (s) => !s.isLab && s.id !== 'LABORATORIO_INVESTIGACION'
  );
  const labService = localizedServices.find(
    (s) => s.isLab || s.id === 'LABORATORIO_INVESTIGACION'
  );
  const pillars = getLocalizedPillars(lang);
  const catalogLines = getLocalizedCatalogV2(lang);
  const founder = getLocalizedFounderSummary(lang);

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
      id="top"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-b from-black/55 via-black/35 to-black/75 text-white pt-4 sm:pt-6 pb-20 font-sans flex flex-col items-center"
    >
      {/* 1. Barra de navegación táctica de 1 fila limpia */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-8 pt-2 pb-4 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-3 text-white hover:text-[#FFE066] transition-colors shrink-0"
        >
          <span className="w-8 h-8 rounded-sm border border-[#C5A059] bg-black/70 flex items-center justify-center overflow-hidden p-1">
            <img
              src="/assets/novux-isotipo.svg"
              alt="NOVUX"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-serif text-lg tracking-[0.14em] uppercase">NOVUX</span>
        </a>

        <nav
          aria-label={isEn ? 'Primary navigation' : 'Navegación principal'}
          className="hidden md:flex items-center gap-7 text-xs font-mono uppercase tracking-wider text-zinc-300"
        >
          <a href="#plataformas" className="hover:text-[#FFE066] transition-colors">
            {isEn ? 'Platforms' : 'Plataformas'}
          </a>
          <a href="#servicios" className="hover:text-[#FFE066] transition-colors">
            {isEn ? 'Services' : 'Servicios'}
          </a>
          <a href="#direccion" className="hover:text-[#FFE066] transition-colors">
            {isEn ? 'Leadership' : 'Dirección'}
          </a>
          <a href="#recursos" className="hover:text-[#FFE066] transition-colors">
            {isEn ? 'Pricing & resources' : 'Tarifas y recursos'}
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <LanguageSwitcher />
          <a
            href={getWhatsAppUrl(
              isEn
                ? 'Hello NOVUX, I am reaching out from novuxops.com.'
                : 'Hola NOVUX, me comunico desde novuxops.com.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sfx.playSelect()}
            onMouseEnter={() => sfx.playHover()}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-emerald-950/60 hover:bg-emerald-900/75 border border-emerald-500/60 text-emerald-200 hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
          >
            <MessageCircle size={14} />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </header>

      {/* 2. HERO: Logo original 3D + Titular enfocado + 2 CTAs claros */}
      <section className="w-full max-w-4xl mx-auto px-4 sm:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16 text-center flex flex-col items-center">
        <div className="mb-5">
          <Novux3DLogo imageSrc="/assets/novux-logo.svg" />
        </div>

        <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#FFE066] font-semibold mb-5">
          {isEn ? 'B2B Digital Data Agency' : 'Agencia Digital de Datos B2B'}
        </p>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-[3.4rem] text-white leading-[1.15] tracking-tight mb-6 max-w-3xl">
          {isEn
            ? 'We turn scattered sources into decision-ready data.'
            : 'Convertimos fuentes dispersas en datos listos para decidir.'}
        </h1>

        <p className="text-base sm:text-lg text-zinc-200 font-sans leading-relaxed max-w-2xl mb-10">
          {isEn
            ? 'Market analysis, data structuring, and automated web extraction — with real live applications.'
            : 'Análisis de mercado, estructuración y extracción web automatizada — con aplicaciones reales en vivo.'}
        </p>

        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#plataformas"
            onClick={() => sfx.playClick()}
            onMouseEnter={() => sfx.playHover()}
            className="w-full sm:w-auto px-8 py-4 rounded-sm bg-[#C5A059] hover:bg-[#FFE066] text-black font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shadow-[0_0_28px_rgba(197,160,89,0.3)]"
          >
            {isEn ? 'Explore live platforms' : 'Explorar plataformas en vivo'}
          </a>
          <a
            href="#contacto"
            onClick={() => sfx.playClick()}
            onMouseEnter={() => sfx.playHover()}
            className="w-full sm:w-auto px-8 py-4 rounded-sm border border-[#C5A059]/60 bg-black/55 hover:border-[#FFE066] hover:bg-[#C5A059]/15 text-[#FFE066] font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
          >
            {isEn ? 'Quote a project' : 'Cotizar proyecto'}
          </a>
        </div>
      </section>

      {/* 3. VITRINA: 1 plataforma a la vez con pestañas (ARES / PCD / CPC) */}
      <ProductReelsSection />

      {/* 4. 3 PILARES: Limpios y escaneables */}
      <section
        id="servicios"
        className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-20 border-t border-white/10"
      >
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#C5A059] mb-2">
            {isEn ? 'What we do' : 'Qué hacemos'}
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl text-zinc-100">
            {isEn ? 'Three clear pillars, zero fluff' : 'Tres pilares claros, sin relleno'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <article
              key={pillar.id}
              className="nvx-panel rounded-sm p-7 flex flex-col gap-3 shadow-[0_10px_32px_rgba(0,0,0,0.65)]"
            >
              <span className="text-sm font-mono font-bold text-[#FFE066]">
                0{idx + 1}
              </span>
              <h3 className="font-serif text-xl text-white leading-snug">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 font-sans leading-relaxed">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. DIRECCIÓN TÉCNICA: Bloque humano y limpio */}
      <section
        id="direccion"
        className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-16 sm:py-20 border-t border-white/10"
      >
        <div className="nvx-panel nvx-brackets rounded-sm p-7 sm:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.8)] flex flex-col md:flex-row items-start md:items-center gap-7">
          <img
            src={founder.image}
            alt={founder.name}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-sm object-cover object-top border border-[#C5A059]/70 shrink-0"
          />

          <div className="flex-1 space-y-2.5">
            <p className="text-xs font-mono uppercase tracking-wider text-[#C5A059]">
              {isEn ? 'Technical Direction & Founder' : 'Dirección Técnica & Fundador'}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-white leading-tight">
              {founder.name}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 font-sans leading-relaxed">
              {founder.bio}
            </p>
          </div>

          <div className="w-full md:w-auto flex flex-col gap-2.5 shrink-0">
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
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-[#C5A059]/15 hover:bg-[#C5A059] border border-[#C5A059] text-[#FFE066] hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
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
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm border border-zinc-700 hover:border-emerald-400 text-zinc-200 hover:text-emerald-300 font-mono text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              <MessageCircle size={14} />
              <span>{isEn ? 'Direct WhatsApp' : 'Hablar directo'}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. PROFUNDIDAD BAJO DEMANDA (Acordeones: conserva SEO y catálogo sin saturar) */}
      <section
        id="recursos"
        className="w-full max-w-5xl mx-auto px-4 sm:px-8 pb-16 space-y-4"
      >
        <div className="mb-6">
          <h2 className="font-serif text-2xl sm:text-3xl text-zinc-100">
            {isEn ? 'Pricing, credentials & resources' : 'Tarifas, credenciales y recursos'}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 mt-2">
            {isEn
              ? 'Expand any section below to inspect detailed pricing, case studies, credentials, or articles.'
              : 'Abre cualquier sección para ver tarifas detalladas, casos, acreditaciones o artículos.'}
          </p>
        </div>

        {/* Acordeón 1: Catálogo Comercial y Programas Insignia */}
        <details id="catalogo-datos" className="nvx-panel nvx-accordion rounded-sm">
          <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer font-mono text-sm uppercase tracking-wider text-[#FFE066]">
            <span>
              {isEn
                ? 'Catalog, pricing & live case studies'
                : 'Catálogo, tarifas transparentes y casos'}
            </span>
            <ChevronDown size={18} className="nvx-chevron shrink-0" />
          </summary>

          <div className="px-6 pb-8 pt-2 border-t border-zinc-800 space-y-8">
            <p className="text-sm font-sans text-zinc-300">
              {isEn
                ? 'Standard terms: 50% upfront / 50% on live validated delivery (COP, USD, EUR).'
                : 'Condición estándar: 50% anticipo / 50% contra entrega validada en vivo (COP, USD, EUR).'}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {catalogLines.map((line) => (
                <div
                  key={line.lineId}
                  className="bg-black/60 border border-[#C5A059]/30 hover:border-[#C5A059]/75 rounded-sm p-5 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-2">
                    <span className="inline-block text-xs font-mono text-[#C5A059] uppercase tracking-wider">
                      {line.pillar}
                    </span>
                    <h3 className="text-base font-bold text-white font-serif leading-snug">
                      {line.name}
                    </h3>
                    <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                      {line.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-zinc-800">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 font-mono">
                        <span className="text-sm font-bold text-[#FFE066]">{line.priceCop}</span>
                        <span className="text-xs text-zinc-300">/ {line.priceUsd}</span>
                      </div>
                      <p className="text-xs font-mono text-zinc-400 mt-1 inline-flex items-center gap-1.5">
                        <Clock size={12} className="text-[#C5A059]" />
                        {line.slaLabel}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {line.appUrl ? (
                        <a
                          href={line.appUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => sfx.playSelect()}
                          className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm bg-[#C5A059]/15 hover:bg-[#C5A059] border border-[#C5A059]/60 text-[#FFE066] hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors"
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
                          className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm bg-[#C5A059]/15 hover:bg-[#C5A059] border border-[#C5A059]/60 text-[#FFE066] hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          <span>{line.ctaLabel}</span>
                        </button>
                      )}

                      <a
                        href={getWhatsAppUrl(
                          isEn
                            ? `Hello NOVUX, I want to quote ${line.name}.`
                            : `Hola NOVUX, quiero cotizar ${line.name}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sfx.playSelect()}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm border border-zinc-700 hover:border-emerald-400 bg-black/60 text-zinc-200 hover:text-emerald-300 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        <MessageCircle size={12} />
                        <span>{isEn ? 'Quote' : 'Cotizar'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-zinc-800">
              <p className="text-xs font-mono uppercase tracking-wider text-[#C5A059] mb-4">
                {t('heroBannerLeft')}
              </p>
              <ServicesCarousel services={b2bServices} onSelectService={onSelectService} />
            </div>
          </div>
        </details>

        {/* Acordeón 2: Acreditaciones y Laboratorio */}
        <details className="nvx-panel nvx-accordion rounded-sm">
          <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer font-mono text-sm uppercase tracking-wider text-[#FFE066]">
            <span>
              {isEn
                ? 'Credentials & Research Lab'
                : 'Acreditaciones y Laboratorio de Investigación'}
            </span>
            <ChevronDown size={18} className="nvx-chevron shrink-0" />
          </summary>

          <div className="px-6 pb-8 pt-5 border-t border-zinc-800 space-y-6">
            <p className="text-sm text-zinc-300 leading-relaxed">
              {t('standardsDescription')}
            </p>
            <CredentialsCarousel />

            {labService && (
              <div className="bg-black/60 border border-[#C5A059]/40 rounded-sm p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-sm bg-[#C5A059]/15 border border-[#C5A059]/45 flex items-center justify-center text-[#FFE066] shrink-0">
                    <FlaskConical size={20} />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-white">
                      {labService.categoryTitle}
                    </h3>
                    <p className="text-sm text-zinc-300 mt-1">
                      {labService.shortDescription || t('labDescription')}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCardClick(labService.id)}
                  className="px-5 py-2.5 rounded-sm border border-[#C5A059] bg-[#C5A059]/15 hover:bg-[#C5A059] text-[#FFE066] hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer"
                >
                  {t('exploreLabBtn')}
                </button>
              </div>
            )}
          </div>
        </details>

        {/* Acordeón 3: Blog, Noticias, Glosario y Portafolio de Datos */}
        <details className="nvx-panel nvx-accordion rounded-sm">
          <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer font-mono text-sm uppercase tracking-wider text-[#FFE066]">
            <span>
              {isEn
                ? 'Blog, news, glossary & data portfolio'
                : 'Blog, noticias, glosario y portafolio de datos'}
            </span>
            <ChevronDown size={18} className="nvx-chevron shrink-0" />
          </summary>

          <div className="px-6 pb-8 pt-5 border-t border-zinc-800 space-y-5">
            <nav
              aria-label={isEn ? 'Editorial links' : 'Enlaces editoriales'}
              className="flex flex-wrap gap-3"
            >
              <a
                href="/noticias"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenNoticias();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-zinc-700 hover:border-[#C5A059] bg-black/50 text-zinc-200 hover:text-[#FFE066] font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <Radio size={14} className="text-[#C5A059]" />
                <span>{t('newsSectionBtn')}</span>
              </a>

              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenBlog();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-zinc-700 hover:border-[#C5A059] bg-black/50 text-zinc-200 hover:text-[#FFE066] font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <BookOpen size={14} className="text-[#C5A059]" />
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
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#C5A059]/50 hover:border-[#FFE066] bg-[#C5A059]/10 text-[#FFE066] font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <BookMarked size={14} />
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
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-emerald-500/60 bg-emerald-950/40 text-emerald-300 hover:text-white font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <Database size={14} />
                <span>{isEn ? 'Data Portfolio' : 'Portafolio de Datos'}</span>
              </a>
            </nav>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {latestPost && (
                <button
                  type="button"
                  onClick={handleOpenLatestPost}
                  className="text-left bg-black/55 border border-zinc-800 hover:border-[#C5A059] rounded-sm p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-mono text-[#C5A059] mb-1">
                      {t('newInBlogBadge')} · {latestPost.date}
                    </p>
                    <p className="text-sm font-bold text-white leading-snug">
                      {latestPost.title}
                    </p>
                  </div>
                  <ChevronRight size={16} className="text-[#C5A059] shrink-0" />
                </button>
              )}

              {latestNews && (
                <button
                  type="button"
                  onClick={handleOpenLatestNews}
                  className="text-left bg-black/55 border border-zinc-800 hover:border-[#C5A059] rounded-sm p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-mono text-[#C5A059] mb-1">
                      {t('newInNewsBadge')} · {latestNews.date}
                    </p>
                    <p className="text-sm font-bold text-white leading-snug">
                      {latestNews.title}
                    </p>
                  </div>
                  <ChevronRight size={16} className="text-[#C5A059] shrink-0" />
                </button>
              )}
            </div>
          </div>
        </details>

        {/* Acordeón 4: Contacto detallado y cumplimiento legal */}
        <details className="nvx-panel nvx-accordion rounded-sm">
          <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer font-mono text-sm uppercase tracking-wider text-[#FFE066]">
            <span>
              {isEn
                ? 'Contact form & legal compliance'
                : 'Formulario de contacto y cumplimiento legal'}
            </span>
            <ChevronDown size={18} className="nvx-chevron shrink-0" />
          </summary>

          <div id="contacto-radar" className="px-2 sm:px-4 pb-6 pt-3 border-t border-zinc-800">
            <ConversionAndLegalSection />
          </div>
        </details>
      </section>

      {/* 7. CIERRE: 1 acción principal clara */}
      <section
        id="contacto"
        className="w-full max-w-4xl mx-auto px-4 sm:px-8 pb-20 text-center"
      >
        <div className="border-t border-[#C5A059]/30 pt-16 space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl text-white">
            {isEn
              ? 'Which data process do you want to automate?'
              : '¿Qué proceso de datos quieres automatizar?'}
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 max-w-xl mx-auto">
            {isEn
              ? 'Tell us about your case and we will reply with a concrete path.'
              : 'Cuéntanos tu caso y te respondemos con una ruta concreta.'}
          </p>
          <a
            href={getWhatsAppUrl(
              isEn
                ? 'Hello NOVUX, I want to automate a data process.'
                : 'Hola NOVUX, quiero automatizar un proceso de datos.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sfx.playSelect()}
            onMouseEnter={() => sfx.playHover()}
            className="inline-flex items-center gap-2 px-9 py-4 rounded-sm bg-[#C5A059] hover:bg-[#FFE066] text-black font-mono text-sm font-bold uppercase tracking-wider transition-colors shadow-[0_0_28px_rgba(197,160,89,0.3)]"
          >
            <MessageCircle size={16} />
            <span>{t('whatsappCorporate')}</span>
          </a>
        </div>
      </section>

      {/* Footer limpio */}
      <footer className="w-full max-w-6xl mx-auto px-4 sm:px-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-300 font-mono gap-4">
        <span>
          © {new Date().getFullYear()} {t('footerRights')}
        </span>

        <div className="flex items-center gap-6 uppercase tracking-wider">
          <a
            href="https://www.linkedin.com/in/tavodelarosaf/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#FFE066] transition-colors"
          >
            <Linkedin size={14} />
            <span>LinkedIn</span>
          </a>
          <a
            href="https://github.com/tavodf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#FFE066] transition-colors"
          >
            <Github size={14} />
            <span>GitHub</span>
          </a>
          <a
            href={getWhatsAppUrl(
              isEn
                ? 'Hello NOVUX, I am reaching out from novuxops.com.'
                : 'Hola NOVUX, me comunico desde novuxops.com.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-white transition-colors"
          >
            <MessageCircle size={14} />
            <span>WhatsApp</span>
          </a>
        </div>

        <span className="text-zinc-400">{t('footerLocation')}</span>
      </footer>
    </motion.div>
  );
}
