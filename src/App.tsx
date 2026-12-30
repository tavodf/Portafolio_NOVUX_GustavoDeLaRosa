/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Home } from './components/Home';
import { MatrixRain } from './components/MatrixRain';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AccessibilityWidget } from './components/AccessibilityWidget';
import { services, getLocalizedServices } from './data';
import { useLanguage } from './context/LanguageContext';
import { blogPosts, getLocalizedBlogPosts } from './blogData';
import { ServiceId, BlogPost, TechNewsItem } from './types';
import { sfx } from './utils/soundEffects';
import { updatePageSeo } from './utils/seo';

const ServiceDetail = lazy(() =>
  import('./components/ServiceDetail').then((m) => ({ default: m.ServiceDetail }))
);
const BlogList = lazy(() =>
  import('./components/BlogList').then((m) => ({ default: m.BlogList }))
);
const BlogPostView = lazy(() =>
  import('./components/BlogPostView').then((m) => ({ default: m.BlogPostView }))
);
const Noticias = lazy(() =>
  import('./components/Noticias').then((m) => ({ default: m.Noticias }))
);
const FounderCapabilitiesView = lazy(() =>
  import('./components/FounderCapabilitiesView').then((m) => ({
    default: m.FounderCapabilitiesView,
  }))
);
const DataPortfolioView = lazy(() =>
  import('./components/DataPortfolioView').then((m) => ({
    default: m.DataPortfolioView,
  }))
);

type ViewMode = 'HOME' | 'BLOG' | 'BLOG_POST' | 'NOTICIAS' | 'PORTAFOLIO_DATOS' | ServiceId;

function ViewFallback() {
  return (
    <div className="w-full min-h-[60vh] flex items-center justify-center">
      <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-sm bg-[#0e0e13]/90 border border-[#C5A059]/40 text-[#FFE066] font-mono text-xs tracking-widest uppercase">
        <span className="w-2 h-2 rounded-full bg-[#FFE066] animate-ping" />
        <span>NOVUX // LOADING MODULE...</span>
      </div>
    </div>
  );
}

export default function App() {
  const { lang } = useLanguage();
  const [currentView, setCurrentView] = useState<ViewMode>('HOME');
  const [selectedPostId, setSelectedPostId] = useState<string>(blogPosts[0]?.id || '4');
  const [blogTab, setBlogTab] = useState<'articulos' | 'glosario'>('articulos');
  const [glossaryTermId, setGlossaryTermId] = useState<string | null>(null);
  const [isCvOpen, setIsCvOpen] = useState<boolean>(false);

  const localizedPosts = getLocalizedBlogPosts(lang);
  const selectedPost: BlogPost | null =
    localizedPosts.find((p) => p.id === selectedPostId) || localizedPosts[0] || null;

  const navigatePath = (path: string, replace = false) => {
    try {
      if (replace) {
        window.history.replaceState(null, '', path);
      } else {
        window.history.pushState(null, '', path);
      }
    } catch {
      // Fallback seguro en entornos restringidos
    }
  };

  // Enrutamiento limpio HTML5 History API (/blog/:slug, /servicios/:id, /noticias)
  // con retrocompatibilidad automática para enlaces legacy #hash
  useEffect(() => {
    const syncRouteFromLocation = () => {
      const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
      const hash = window.location.hash;

      // 1. Retrocompatibilidad con enlaces legacy #hash (normaliza a ruta limpia)
      if (hash && hash !== '#' && hash !== '#/' && hash !== '#home') {
        if (hash.startsWith('#noticias')) {
          const queryIdx = hash.indexOf('?');
          const search = queryIdx >= 0 ? hash.slice(queryIdx) : '';
          navigatePath(`/noticias${search}`, true);
          setCurrentView('NOTICIAS');
          return;
        }
        if (hash.startsWith('#blog')) {
          const match = hash.match(/id=([a-zA-Z0-9-_]+)/);
          if (match && match[1]) {
            const found = blogPosts.find((p) => p.id === match[1] || p.slug === match[1]);
            if (found) {
              setSelectedPostId(found.id);
              navigatePath(`/blog/${found.slug}`, true);
              setCurrentView('BLOG_POST');
              return;
            }
          }
          navigatePath('/blog', true);
          setCurrentView('BLOG');
          return;
        }
        if (hash.startsWith('#servicio-')) {
          const sId = hash.replace('#servicio-', '');
          if (services[sId as ServiceId]) {
            navigatePath(`/servicios/${sId}`, true);
            setCurrentView(sId as ServiceId);
            return;
          }
        }
      }

      // 2. Rutas limpias canónicas
      if (pathname === '/cv' || pathname === '/hoja-de-vida' || pathname === '/resume') {
        if (pathname !== '/cv') {
          navigatePath('/cv', true);
        }
        setCurrentView('HOME');
        setIsCvOpen(true);
        return;
      }

      setIsCvOpen(false);

      if (pathname === '/' || pathname === '/home') {
        setCurrentView('HOME');
        return;
      }

      if (pathname === '/noticias') {
        setCurrentView('NOTICIAS');
        return;
      }

      if (pathname === '/portafolio-datos' || pathname === '/data-portfolio') {
        if (pathname !== '/portafolio-datos') {
          navigatePath('/portafolio-datos', true);
        }
        setCurrentView('PORTAFOLIO_DATOS');
        return;
      }

      if (pathname === '/glosario') {
        const termSlug = hash && hash !== '#' ? hash.replace(/^#/, '') : null;
        setBlogTab('glosario');
        setGlossaryTermId(termSlug);
        setCurrentView('BLOG');
        return;
      }

      if (pathname === '/blog') {
        setBlogTab('articulos');
        setGlossaryTermId(null);
        setCurrentView('BLOG');
        return;
      }

      if (pathname.startsWith('/blog/')) {
        const slugOrId = decodeURIComponent(pathname.replace('/blog/', ''));
        const found = blogPosts.find((p) => p.slug === slugOrId || p.id === slugOrId);
        if (found) {
          setSelectedPostId(found.id);
          setCurrentView('BLOG_POST');
          return;
        }
        setCurrentView('BLOG');
        return;
      }

      if (pathname.startsWith('/servicios/')) {
        const sId = decodeURIComponent(pathname.replace('/servicios/', ''));
        if (services[sId as ServiceId]) {
          setCurrentView(sId as ServiceId);
          return;
        }
      }

      setCurrentView('HOME');
    };

    syncRouteFromLocation();
    window.addEventListener('popstate', syncRouteFromLocation);
    window.addEventListener('hashchange', syncRouteFromLocation);
    return () => {
      window.removeEventListener('popstate', syncRouteFromLocation);
      window.removeEventListener('hashchange', syncRouteFromLocation);
    };
  }, []);

  // SEO Dinámico: title, description, canonical, OpenGraph y JSON-LD por vista
  useEffect(() => {
    const isEn = lang === 'en';

    if (isCvOpen) {
      updatePageSeo({
        title: isEn
          ? 'Resume / CV | Gustavo Alberto De La Rosa Flórez — Python, Data & Operations'
          : 'Hoja de Vida | Gustavo Alberto De La Rosa Flórez — Python, Datos y Operaciones',
        description: isEn
          ? 'Verified resume of Gustavo Alberto De La Rosa Flórez: Operations leader (60+ staff), Python developer, Data Analytics (+131k records), +920h certified training (IBM, Google, Avianca, CCB).'
          : 'Hoja de Vida verificada de Gustavo Alberto De La Rosa Flórez: liderazgo de equipos (60 personas), desarrollo Python, analítica de datos (+131,000 registros) y +920h de formación certificada.',
        path: '/cv',
        type: 'website',
        image: '/assets/gustavo-congreso.jpg',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: 'https://www.novuxops.com/cv',
          mainEntity: {
            '@type': 'Person',
            name: 'Gustavo Alberto De La Rosa Flórez',
            jobTitle: isEn
              ? 'Operations Leader, Data & Automation Specialist & Python Developer'
              : 'Líder de Operaciones, Especialista en Datos y Automatización & Desarrollador Python',
            url: 'https://www.novuxops.com/cv',
            image: 'https://www.novuxops.com/assets/gustavo-congreso.jpg',
            email: 'mailto:Gustavodlr53@gmail.com',
            telephone: '+57-319-6300410',
            sameAs: [
              'https://www.linkedin.com/in/tavodelarosaf/',
              'https://github.com/tavodf',
            ],
          },
        },
      });
      return;
    }

    if (currentView === 'HOME') {
      updatePageSeo({
        title: isEn
          ? 'NOVUX | Digital Data Agency — Market Analysis, Data Structuring & Acquisition'
          : 'NOVUX | Agencia Digital de Datos — Análisis de Mercado, Estructuración y Obtención de Datos',
        description: isEn
          ? 'NOVUX Digital Data Agency: market intelligence, data structuring (SQL/ETL/BI), L7 web data harvesting, and open interactive B2B data apps.'
          : 'NOVUX es una Agencia Digital de Datos: análisis de mercado, estructuración de datos (SQL/ETL/BI), descarga y obtención de datos L7 y apps abiertas B2B.',
        path: '/',
        type: 'website',
      });
      return;
    }

    if (currentView === 'BLOG') {
      const isGlossary = blogTab === 'glosario';
      updatePageSeo({
        title: isGlossary
          ? isEn ? 'Technical Glossary (Data & AI) | NOVUX' : 'Glosario Técnico de Datos e IA | NOVUX'
          : isEn ? 'Technical Engineering Log | NOVUX' : 'Bitácora de Ingeniería y Arquitectura | NOVUX',
        description: isGlossary
          ? isEn
            ? '12 essential data and AI concepts explained in plain English (L7, Web Scraping, Token, LLM, ETL, SQL, DaaS, API, WAF, HITL, BI).'
            : '12 conceptos esenciales de datos e IA explicados en lenguaje claro (L7, Web Scraping, Token, LLM, ETL, SQL, DaaS, API, WAF, HITL, BI).'
          : isEn
            ? 'Deep-dive technical articles on AI token economics, L7 web scraping topologies, relational algebra, and B2B data engineering.'
            : 'Artículos técnicos profundos sobre economía de tokens IA, topología de web scraping L7, álgebra relacional e ingeniería de datos B2B.',
        path: isGlossary ? '/glosario' : '/blog',
        type: 'website',
      });
      return;
    }

    if (currentView === 'BLOG_POST' && selectedPost) {
      updatePageSeo({
        title: `${selectedPost.title} | NOVUX`,
        description: selectedPost.description,
        path: `/blog/${selectedPost.slug}`,
        type: 'article',
        image: selectedPost.image || '/assets/novux-og-card.png',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: selectedPost.title,
          description: selectedPost.description,
          datePublished: selectedPost.date,
          author: {
            '@type': 'Person',
            name: selectedPost.author?.name || 'Gustavo Alberto De La Rosa Flórez',
            url: 'https://www.linkedin.com/in/tavodelarosaf/',
          },
          publisher: {
            '@type': 'Organization',
            name: 'NOVUX',
            logo: {
              '@type': 'ImageObject',
              url: 'https://www.novuxops.com/assets/novux-logo.png',
            },
          },
          mainEntityOfPage: `https://www.novuxops.com/blog/${selectedPost.slug}`,
        },
      });
      return;
    }

    if (currentView === 'NOTICIAS') {
      updatePageSeo({
        title: isEn
          ? 'Tech Radar & Architecture Dispatches | NOVUX'
          : 'Radar Tecnológico y Despachos de Arquitectura | NOVUX',
        description: isEn
          ? 'Curated technical intelligence on AI infrastructure, cloud engineering, and enterprise automation by NOVUX.'
          : 'Inteligencia técnica curada sobre infraestructura de IA, ingeniería cloud y automatización empresarial por NOVUX.',
        path: '/noticias',
        type: 'website',
      });
      return;
    }

    const activeService = getLocalizedServices(lang)[currentView as ServiceId];
    if (activeService) {
      updatePageSeo({
        title: `${activeService.categoryTitle} | NOVUX`,
        description: activeService.shortDescription || activeService.description,
        path: `/servicios/${activeService.id}`,
        type: 'website',
        image: activeService.image || '/assets/novux-og-card.png',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: activeService.categoryTitle,
          description: activeService.shortDescription || activeService.description,
          provider: {
            '@type': 'Organization',
            name: 'NOVUX',
            url: 'https://www.novuxops.com/',
          },
          url: `https://www.novuxops.com/servicios/${activeService.id}`,
        },
      });
    }
  }, [currentView, selectedPost, lang, isCvOpen, blogTab]);

  const handleCvOpenChange = (open: boolean) => {
    setIsCvOpen(open);
    if (open) {
      navigatePath('/cv');
    } else if (window.location.pathname === '/cv') {
      navigatePath('/');
    }
  };

  const handleSelectService = (id: ServiceId) => {
    sfx.playWarp();
    navigatePath(`/servicios/${id}`);
    setCurrentView(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenBlog = () => {
    sfx.playWarp();
    setBlogTab('articulos');
    setGlossaryTermId(null);
    navigatePath('/blog');
    setCurrentView('BLOG');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenGlossary = (termId?: string) => {
    sfx.playWarp();
    setBlogTab('glosario');
    setGlossaryTermId(termId || null);
    navigatePath(termId ? `/glosario#${encodeURIComponent(termId)}` : '/glosario');
    setCurrentView('BLOG');
    if (!termId) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleOpenNoticias = () => {
    sfx.playWarp();
    navigatePath('/noticias');
    setCurrentView('NOTICIAS');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenDataPortfolio = () => {
    sfx.playWarp();
    navigatePath('/portafolio-datos');
    setCurrentView('PORTAFOLIO_DATOS');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectPost = (post: BlogPost) => {
    sfx.playSelect();
    setSelectedPostId(post.id);
    navigatePath(`/blog/${post.slug}`);
    setCurrentView('BLOG_POST');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectNewsItem = (item: TechNewsItem) => {
    sfx.playSelect();
    navigatePath(`/noticias?id=${encodeURIComponent(item.id)}`);
    setCurrentView('NOTICIAS');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToHome = () => {
    sfx.playBack();
    setCurrentView('HOME');
    navigatePath('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToBlog = () => {
    sfx.playBack();
    setCurrentView('BLOG');
    navigatePath('/blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full min-h-screen bg-[#060608] overflow-x-hidden relative">
      <MatrixRain />
      {/* Música de fondo y efectos de sonido desactivados por decisión de UX/accesibilidad */}
      <div className="relative z-10 w-full min-h-screen overflow-y-auto overflow-x-hidden">
        <Suspense fallback={<ViewFallback />}>
          <AnimatePresence mode="wait">
            {currentView === 'HOME' && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                <Home
                  onSelectService={handleSelectService}
                  onOpenBlog={handleOpenBlog}
                  onOpenGlossary={() => handleOpenGlossary()}
                  onOpenNoticias={handleOpenNoticias}
                  onOpenDataPortfolio={handleOpenDataPortfolio}
                  onSelectBlogPost={handleSelectPost}
                  onSelectNewsItem={handleSelectNewsItem}
                  onOpenCv={() => handleCvOpenChange(true)}
                />
              </motion.div>
            )}

            {currentView === 'PORTAFOLIO_DATOS' && (
              <motion.div
                key="portafolio-datos"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="w-full"
              >
                <DataPortfolioView
                  onBackToHome={handleBackToHome}
                  onOpenCv={() => handleCvOpenChange(true)}
                />
              </motion.div>
            )}

            {currentView === 'NOTICIAS' && (
              <motion.div
                key="noticias"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="w-full"
              >
                <Noticias onBackToHome={handleBackToHome} />
              </motion.div>
            )}

            {currentView === 'BLOG' && (
              <motion.div
                key="blog-list"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="w-full"
              >
                <BlogList
                  posts={localizedPosts}
                  onSelectPost={handleSelectPost}
                  onBackToHome={handleBackToHome}
                  initialTab={blogTab}
                  initialGlossaryTermId={glossaryTermId}
                  onTabChange={(tab) => {
                    setBlogTab(tab);
                    if (tab === 'glosario') {
                      navigatePath('/glosario');
                    } else {
                      setGlossaryTermId(null);
                      navigatePath('/blog');
                    }
                  }}
                />
              </motion.div>
            )}

            {currentView === 'BLOG_POST' && selectedPost && (
              <motion.div
                key={`blog-post-${selectedPost.id}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="w-full"
              >
                <BlogPostView
                  post={selectedPost}
                  onBack={handleBackToBlog}
                  onSelectTag={() => {
                    handleOpenBlog();
                  }}
                  onOpenGlossary={handleOpenGlossary}
                />
              </motion.div>
            )}

            {currentView !== 'HOME' &&
              currentView !== 'BLOG' &&
              currentView !== 'BLOG_POST' &&
              currentView !== 'NOTICIAS' &&
              currentView !== 'PORTAFOLIO_DATOS' && (
                <motion.div
                  key={currentView}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full"
                >
                  <ServiceDetail
                    service={
                      getLocalizedServices(lang)[currentView as ServiceId] ||
                      Object.values(getLocalizedServices(lang))[0]
                    }
                    onBack={handleBackToHome}
                  />
                </motion.div>
              )}
          </AnimatePresence>
        </Suspense>
      </div>

      {/* Dossier Ejecutivo de Dirección Técnica y Capacidades sincronizado con /cv */}
      <Suspense fallback={null}>
        <FounderCapabilitiesView
          isOpen={isCvOpen}
          onClose={() => handleCvOpenChange(false)}
          onOpenDataPortfolio={() => {
            setIsCvOpen(false);
            handleOpenDataPortfolio();
          }}
          onGoToPricing={() => {
            setIsCvOpen(false);
            setCurrentView('HOME');
            navigatePath('/');
            setTimeout(() => {
              document.getElementById('catalogo-datos')?.scrollIntoView({ behavior: 'smooth' });
            }, 120);
          }}
        />
      </Suspense>

      {/* Botón de Conversión Omnipresente WhatsApp B2B */}
      <FloatingWhatsApp />

      {/* Panel Flotante de Accesibilidad */}
      <AccessibilityWidget />
    </div>
  );
}
