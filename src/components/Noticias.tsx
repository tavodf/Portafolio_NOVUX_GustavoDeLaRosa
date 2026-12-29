import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  Tag, 
  Calendar, 
  Clock, 
  ExternalLink, 
  Radio, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Share2, 
  Cpu, 
  Layers, 
  Building2, 
  Code2, 
  Database,
  BookOpen,
  CheckCircle2,
  Bookmark,
  Play,
  Copy,
  Check,
  Video,
  Workflow,
  FileCode,
  Linkedin
} from 'lucide-react';
import { getLocalizedTechNews } from '../newsData';
import { TechNewsItem, NewsCategory } from '../types';
import { sfx } from '../utils/soundEffects';
import { getWhatsAppUrl } from '../data';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NoticiasProps {
  onBackToHome: () => void;
}

const CATEGORIES: NewsCategory[] = [
  'Todas',
  'IA & Machine Learning',
  'Apps & Herramientas',
  'Avances Corporativos',
  'Recursos & Open Source',
  'Cloud & Datos'
];

const CATEGORY_LABELS_EN: Record<NewsCategory, string> = {
  'Todas': 'All',
  'IA & Machine Learning': 'AI & Machine Learning',
  'Apps & Herramientas': 'Apps & Tools',
  'Avances Corporativos': 'Enterprise Advances',
  'Recursos & Open Source': 'Resources & Open Source',
  'Cloud & Datos': 'Cloud & Data'
};

export function Noticias({ onBackToHome }: NoticiasProps) {
  const { lang } = useLanguage();
  const localizedNews = getLocalizedTechNews(lang);
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(localizedNews[0]?.id || null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedCodeKey, setCopiedCodeKey] = useState<string | null>(null);

  // Deep linking: detectar si la URL trae un parámetro de artículo específico
  useEffect(() => {
    const handleHashCheck = () => {
      const hash = window.location.hash;
      const match = hash.match(/id=([a-zA-Z0-9-_]+)/);
      if (match && match[1]) {
        const targetId = match[1];
        const exists = localizedNews.some(n => n.id === targetId);
        if (exists) {
          setExpandedId(targetId);
          setTimeout(() => {
            const el = document.getElementById(`article-${targetId}`);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 300);
        }
      }
    };

    handleHashCheck();
    window.addEventListener('hashchange', handleHashCheck);
    return () => window.removeEventListener('hashchange', handleHashCheck);
  }, [localizedNews]);

  const filteredNews = localizedNews.filter((item) => {
    const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
    const matchesQuery = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.content && item.content.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()))) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesQuery;
  });

  const handleToggleExpand = (id: string) => {
    sfx.playClick();
    setExpandedId(prev => (prev === id ? null : id));
  };

  const handleSelectCategory = (cat: NewsCategory) => {
    sfx.playSelect();
    setSelectedCategory(cat);
  };

  const handleShare = (item: TechNewsItem) => {
    sfx.playPowerUp();
    if (navigator.clipboard) {
      const directUrl = `${window.location.origin}${window.location.pathname}#noticias?id=${item.id}`;
      navigator.clipboard.writeText(
        lang === 'en'
          ? `${item.title}\n\n${item.summary}\n\n🔗 Direct link to Dispatch: ${directUrl}\n\nAuthor: ${item.author || 'Gustavo De La Rosa'}`
          : `${item.title}\n\n${item.summary}\n\n🔗 Enlace directo al Despacho: ${directUrl}\n\nAutor: ${item.author || 'Gustavo De La Rosa'}`
      );
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  const handleCopyCode = (key: string, code: string) => {
    sfx.playPowerUp();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCodeKey(key);
      setTimeout(() => setCopiedCodeKey(null), 2500);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'IA & Machine Learning':
        return <Cpu size={14} className="text-[#C5A059]" />;
      case 'Apps & Herramientas':
        return <Layers size={14} className="text-cyan-400" />;
      case 'Avances Corporativos':
        return <Building2 size={14} className="text-emerald-400" />;
      case 'Recursos & Open Source':
        return <Code2 size={14} className="text-amber-400" />;
      case 'Cloud & Datos':
        return <Database size={14} className="text-blue-400" />;
      default:
        return <Radio size={14} className="text-[#C5A059]" />;
    }
  };

  const getImpactBadgeColor = (badge?: string) => {
    switch (badge) {
      case 'DESPACHO TÉCNICO / ARQUITECTURA':
      case 'TECHNICAL DISPATCH / ARCHITECTURE':
        return 'bg-[#C5A059]/25 text-[#FFE066] border-[#C5A059] shadow-[0_0_15px_rgba(197,160,89,0.35)] font-bold';
      case 'DISRUPCIÓN':
      case 'DISRUPTION':
        return 'bg-red-500/20 text-red-400 border-red-500/40';
      case 'LANZAMIENTO':
      case 'RELEASE':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      case 'TENDENCIA':
      case 'TREND':
        return 'bg-[#C5A059]/25 text-[#FFE066] border-[#C5A059]/50';
      case 'AVANCE':
      case 'ENTERPRISE':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'RECURSO':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      default:
        return 'bg-zinc-800 text-zinc-300 border-zinc-700';
    }
  };

  return (
    <div className="w-full min-h-screen py-10 px-4 sm:px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-5xl">
        
        {/* Barra superior de navegación */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#C5A059]/20">
          <button
            onClick={() => {
              sfx.playBack();
              onBackToHome();
            }}
            onMouseEnter={() => sfx.playHover()}
            className="group inline-flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-[#FFE066] px-4 py-2 rounded-sm bg-[#101017]/90 border border-zinc-800 hover:border-[#C5A059] transition-all duration-300 cursor-pointer shadow-md hover:shadow-[0_0_20px_rgba(197,160,89,0.35)]"
          >
            <ArrowLeft size={14} className="text-[#C5A059] group-hover:-translate-x-1 transition-transform" />
            <span>{lang === 'en' ? 'Back to Main Menu' : 'Volver al Menú Principal'}</span>
          </button>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <a
              href="https://www.linkedin.com/in/tavodelarosaf/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sfx.playClick()}
              onMouseEnter={() => sfx.playHover()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#0077b5]/15 hover:bg-[#0077b5]/30 border border-[#0077b5]/50 hover:border-[#0077b5] text-cyan-200 hover:text-white font-mono text-xs font-bold transition-all shadow-sm cursor-pointer"
              title={lang === 'en' ? 'Official LinkedIn Profile of Gustavo De La Rosa' : 'Perfil Oficial de LinkedIn de Gustavo De La Rosa'}
            >
              <Linkedin size={13} className="text-[#0077b5]" />
              <span className="hidden sm:inline">LINKEDIN</span>
            </a>

            <div className="flex items-center gap-2 text-xs font-mono text-[#C5A059]">
              <Radio size={14} className="animate-pulse text-[#FFE066]" />
              <span className="hidden sm:inline tracking-wider font-semibold">{lang === "en" ? "TECH RADAR & DISPATCHES" : "RADAR TÉCNICO & DESPACHOS"}</span>
            </div>
          </div>
        </div>

        {/* Caja de Lectura Principal con Resplandor Dorado */}
        <div className="bg-[#0c0c12] border border-[#C5A059]/40 hover:border-[#C5A059] rounded-sm p-6 sm:p-8 md:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.95)] hover:shadow-[0_0_40px_rgba(197,160,89,0.25)] transition-all duration-300 relative overflow-hidden">
          
          {/* Acentos de esquina */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#C5A059]" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#C5A059]" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#C5A059]" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#C5A059]" />

          {/* Encabezado editorial */}
          <div className="mb-8 border-b border-[#C5A059]/20 pb-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/novux-isotipo.svg"
                  alt="NOVUX"
                  className="h-9 w-auto drop-shadow-[0_0_12px_rgba(212,175,55,0.35)] select-none"
                />
                <div className="flex items-center gap-2 text-xs font-mono text-[#C5A059] uppercase tracking-widest font-bold">
                  <Sparkles size={14} className="text-[#FFE066]" />
                  <span>
                    {lang === 'en'
                      ? 'NOVUX Editorial // Technology Observatory & Deep-Dive Articles'
                      : 'NOVUX Editorial // Observatorio Tecnológico & Artículos de Profundidad'}
                  </span>
                </div>
              </div>
              <span className="hidden md:inline-block text-[10px] font-mono tracking-widest uppercase text-[#C5A059]/80 border border-[#C5A059]/25 bg-[#C5A059]/5 px-2.5 py-1 rounded-sm">
                novuxops.com
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white tracking-wide font-bold leading-tight">
              {lang === 'en'
                ? 'Engineering News & Technical Dispatches'
                : 'Noticias & Despachos de Ingeniería'}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-zinc-300 font-sans leading-relaxed font-light">
              {lang === 'en'
                ? 'In-depth analysis, technology radar, and systems architecture curated by Gustavo De La Rosa. Critical coverage of applied AI, data engineering, and high-scale software development.'
                : 'Análisis exhaustivos, investigación de tendencias y arquitectura de sistemas curados por Gustavo De La Rosa. Cobertura crítica de avances en IA aplicada, ingeniería de datos y desarrollo de software de alta escala.'}
            </p>
          </div>

          {/* Controles de Búsqueda y Categorías */}
          <div className="space-y-4 mb-8">
            {/* Buscador */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sfx.playSelect();
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C5A059]" />
                <input
                  type="text"
                  placeholder={
                    lang === 'en'
                      ? 'Search by technology, impact, or concept (e.g., Python, Rust, WebGPU, Agents)...'
                      : 'Buscar por tecnología, impacto o concepto (ej: Python, Rust, WebGPU, Agentes)...'
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-20 py-2.5 rounded-sm bg-[#111118] border border-zinc-800 focus:border-[#C5A059] focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-sm text-zinc-200 placeholder-zinc-500 font-mono transition-all shadow-inner"
                />
                {searchQuery && (
                  <button 
                    type="button"
                    onClick={() => {
                      sfx.playBack();
                      setSearchQuery('');
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white font-mono cursor-pointer"
                  >
                    {lang === 'en' ? '[ Clear ]' : '[ Limpiar ]'}
                  </button>
                )}
              </div>

              <button
                type="submit"
                onClick={() => sfx.playSelect()}
                className="px-4 py-2.5 bg-[#C5A059] hover:bg-[#FFE066] text-black font-mono font-bold text-xs rounded-sm transition-all cursor-pointer shadow-md flex items-center justify-center gap-1.5 shrink-0"
              >
                <Search size={13} className="stroke-[2.5]" />
                <span>{lang === 'en' ? 'Search' : 'Buscar'}</span>
              </button>
            </form>

            {/* Filtros de Categoría */}
            <div className="flex flex-wrap gap-2 pt-1">
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => handleSelectCategory(category)}
                    onMouseEnter={() => sfx.playHover()}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm text-xs font-mono transition-all duration-200 cursor-pointer border ${
                      isSelected
                        ? 'bg-[#C5A059] text-black border-[#FFE066] font-bold shadow-[0_0_15px_rgba(197,160,89,0.4)]'
                        : 'bg-[#12121a] text-zinc-400 border-zinc-800 hover:border-[#C5A059]/60 hover:text-white hover:shadow-[0_0_12px_rgba(197,160,89,0.2)]'
                    }`}
                  >
                    {category !== 'Todas' && getCategoryIcon(category)}
                    <span>{lang === 'en' ? CATEGORY_LABELS_EN[category] : category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Listado de Noticias */}
          {filteredNews.length === 0 ? (
            <div className="p-12 text-center border border-zinc-800 rounded-sm bg-[#07070a] text-zinc-400 font-mono text-sm">
              <Radio size={28} className="mx-auto mb-3 text-zinc-600" />
              <p>
                {lang === 'en'
                  ? 'No dispatches matched your search criteria.'
                  : 'No se encontraron despachos que coincidan con la búsqueda.'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Todas');
                }}
                className="mt-3 text-xs text-[#C5A059] hover:underline cursor-pointer"
              >
                {lang === 'en' ? 'Reset all filters' : 'Restablecer todos los filtros'}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredNews.map((item, idx) => {
                const isExpanded = expandedId === item.id;

                return (
                  <motion.article
                    key={item.id}
                    id={`article-${item.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group relative border border-zinc-800/90 hover:border-[#C5A059] bg-[#09090e]/95 rounded-sm p-5 sm:p-7 transition-all duration-300 shadow-md hover:shadow-[0_0_30px_rgba(197,160,89,0.35)] scroll-mt-6"
                  >
                    <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#C5A059]/40 group-hover:border-[#FFE066] transition-colors" />
                    <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#C5A059]/40 group-hover:border-[#FFE066] transition-colors" />

                    {/* Metadatos superiores */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        {item.impactBadge && (
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider border ${getImpactBadgeColor(item.impactBadge)}`}>
                            {item.impactBadge}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-[#C5A059] font-medium bg-[#C5A059]/10 px-2 py-0.5 rounded border border-[#C5A059]/20">
                          {getCategoryIcon(item.category)}
                          {lang === 'en' ? (CATEGORY_LABELS_EN[item.category as NewsCategory] || item.category) : item.category}
                        </span>
                        <span className="text-zinc-600">•</span>
                        <span className="text-zinc-400 flex items-center gap-1">
                          <Calendar size={11} />
                          {item.date}
                        </span>
                        {item.readTime && (
                          <>
                            <span className="text-zinc-600">•</span>
                            <span className="text-[#FFE066] flex items-center gap-1 font-semibold">
                              <Clock size={11} />
                              {item.readTime}
                            </span>
                          </>
                        )}
                      </div>

                      {/* Fuente & Autor */}
                      <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500">
                        <span className="bg-black/50 px-2.5 py-0.5 rounded border border-zinc-800">
                          {lang === 'en' ? 'Source:' : 'Fuente:'} <strong className="text-zinc-300">{item.source}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Título de la noticia */}
                    <h2 
                      className="text-lg sm:text-xl font-bold text-white mb-2 leading-snug hover:text-[#FFE066] transition-colors cursor-pointer font-serif"
                      onClick={() => handleToggleExpand(item.id)}
                    >
                      {item.title}
                    </h2>

                    {/* Resumen ejecutivo */}
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans mb-4">
                      {item.summary}
                    </p>

                    {/* Lectura Profunda Ampliada */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden space-y-4 pt-3"
                        >
                          {/* Párrafos de desarrollo profundo */}
                          {item.content && item.content.length > 0 && (
                            <div className="space-y-3.5 pt-2 text-zinc-200 text-sm sm:text-[15px] font-sans leading-relaxed border-t border-zinc-800/80">
                              {item.content.map((paragraph, pIdx) => (
                                <p key={pIdx} className="text-gray-300 font-light">
                                  {paragraph}
                                </p>
                              ))}
                            </div>
                          )}

                          {/* Puntos clave / Takeaways */}
                          {item.keyTakeaways && item.keyTakeaways.length > 0 && (
                            <div className="my-4 p-4 sm:p-5 rounded-sm bg-[#040408] border border-[#C5A059]/30 shadow-inner">
                              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C5A059] font-bold mb-3">
                                <Bookmark size={14} className="text-[#FFE066]" />
                                <span>
                                  {lang === 'en'
                                    ? 'Key Executive Takeaways:'
                                    : 'Puntos Clave para la Toma de Decisiones:'}
                                </span>
                              </div>
                              <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                                {item.keyTakeaways.map((takeaway, tIdx) => (
                                  <li key={tIdx} className="flex items-start gap-2.5">
                                    <CheckCircle2 size={15} className="text-[#C5A059] shrink-0 mt-0.5" />
                                    <span>{takeaway}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Impacto en Arquitectura */}
                          {item.architectureImpact && (
                            <div className="p-4 rounded-sm bg-[#12121c]/80 border-l-2 border-[#C5A059] text-xs sm:text-sm text-zinc-200 leading-relaxed font-mono">
                              <span className="text-[#C5A059] text-[11px] block mb-1 uppercase font-bold tracking-wider">
                                {lang === 'en'
                                  ? '// ARCHITECTURE & SOFTWARE FACTORY IMPACT:'
                                  : '// IMPACTO EN ARQUITECTURA & SOFTWARE FACTORY:'}
                              </span>
                              {item.architectureImpact}
                            </div>
                          )}

                          {/* Sub-sección: Diagrama de Arquitectura & Pipeline de Datos */}
                          {item.diagramSteps && item.diagramSteps.length > 0 && (
                            <div className="my-6 p-4 sm:p-6 rounded-sm bg-[#06060c] border border-[#C5A059]/30">
                              <div className="flex items-center justify-between mb-4 pb-2 border-b border-zinc-800">
                                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFE066] font-bold">
                                  <Workflow size={15} className="text-[#C5A059]" />
                                  <span>
                                    {lang === 'en'
                                      ? 'Enterprise Data Flow & Topology (Vertex AI / RAG):'
                                      : 'Topología & Flujo de Datos Corporativo (Vertex AI / RAG):'}
                                  </span>
                                </div>
                                <span className="text-[10px] font-mono text-zinc-500 bg-black/60 px-2 py-0.5 rounded border border-zinc-800">
                                  {lang === 'en' ? 'Perimeter Isolation' : 'Aislamiento Perimetral'}
                                </span>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                                {item.diagramSteps.map((step, sIdx) => (
                                  <div 
                                    key={sIdx}
                                    className="p-3.5 rounded bg-[#0d0d16] border border-zinc-800 hover:border-[#C5A059]/60 transition-all flex flex-col justify-between relative group hover:shadow-[0_0_15px_rgba(197,160,89,0.18)]"
                                  >
                                    <div>
                                      <div className="flex items-center justify-between mb-2">
                                        <span className="text-[10px] font-mono font-bold text-[#C5A059] bg-[#C5A059]/10 px-1.5 py-0.5 rounded">
                                          {lang === 'en' ? `Step ${step.step}` : `Paso ${step.step}`}
                                        </span>
                                        {sIdx < item.diagramSteps!.length - 1 && (
                                          <span className="text-zinc-600 text-xs hidden md:inline">→</span>
                                        )}
                                      </div>
                                      <h4 className="text-xs font-bold text-white mb-1.5 leading-snug group-hover:text-[#FFE066] transition-colors">
                                        {step.title}
                                      </h4>
                                    </div>
                                    <p className="text-[11px] text-zinc-400 font-sans leading-relaxed mt-2 pt-2 border-t border-zinc-800/60">
                                      {step.desc}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Sub-sección: Ejemplos de Funciones & Código de Implementación */}
                          {item.codeSnippets && item.codeSnippets.length > 0 && (
                            <div className="my-6 space-y-4">
                              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFE066] font-bold">
                                <FileCode size={15} className="text-[#C5A059]" />
                                <span>
                                  {lang === 'en'
                                    ? 'Implementation Code & Function Examples:'
                                    : 'Ejemplos de Función & Código de Implementación:'}
                                </span>
                              </div>

                              {item.codeSnippets.map((snippet, snIdx) => {
                                const snippetKey = `${item.id}-snippet-${snIdx}`;
                                const isCopied = copiedCodeKey === snippetKey;

                                return (
                                  <div 
                                    key={snIdx} 
                                    className="rounded-sm bg-[#050509] border border-zinc-800 hover:border-[#C5A059]/50 transition-colors overflow-hidden"
                                  >
                                    <div className="flex items-center justify-between px-3.5 py-2 bg-[#0c0c14] border-b border-zinc-800">
                                      <div className="flex items-center gap-2">
                                        <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-[#C5A059]/20 text-[#FFE066] border border-[#C5A059]/30">
                                          {snippet.language}
                                        </span>
                                        <span className="text-xs font-mono text-zinc-300 font-medium">
                                          {snippet.title}
                                        </span>
                                      </div>
                                      <button
                                        onClick={() => handleCopyCode(snippetKey, snippet.code)}
                                        className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-white bg-black/60 hover:bg-zinc-800 px-2 py-1 rounded border border-zinc-800 transition-colors cursor-pointer"
                                        title={lang === 'en' ? 'Copy code' : 'Copiar código'}
                                      >
                                        {isCopied ? (
                                          <>
                                            <Check size={12} className="text-emerald-400" />
                                            <span className="text-emerald-400">{lang === 'en' ? 'Copied!' : '¡Copiado!'}</span>
                                          </>
                                        ) : (
                                          <>
                                            <Copy size={12} />
                                            <span>{lang === 'en' ? 'Copy' : 'Copiar'}</span>
                                          </>
                                        )}
                                      </button>
                                    </div>

                                    {snippet.description && (
                                      <p className="px-4 pt-3 text-xs text-zinc-400 font-sans">
                                        {snippet.description}
                                      </p>
                                    )}

                                    <div className="p-4 overflow-x-auto">
                                      <pre className="text-xs font-mono text-zinc-200 leading-relaxed whitespace-pre selection:bg-[#C5A059] selection:text-black">
                                        <code>{snippet.code}</code>
                                      </pre>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* Sub-sección: Demostración en Video */}
                          {item.videoDemo && (
                            <div className="my-6 p-4 sm:p-6 rounded-sm bg-[#06060c] border border-[#C5A059]/35 shadow-lg">
                              <div className="flex items-center justify-between mb-3 pb-2 border-b border-zinc-800">
                                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFE066] font-bold">
                                  <Video size={15} className="text-[#C5A059]" />
                                  <span>
                                    {lang === 'en'
                                      ? 'Video Demonstration & Console Walkthrough:'
                                      : 'Demostración en Video & Recorrido de Consola:'}
                                  </span>
                                </div>
                                <span className="flex items-center gap-1 text-[10px] font-mono text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 rounded border border-[#C5A059]/20">
                                  <Play size={10} className="fill-[#C5A059]" />
                                  {lang === 'en' ? 'Official YouTube' : 'YouTube Oficial'}
                                </span>
                              </div>

                              <h4 className="text-sm sm:text-base font-bold text-white mb-2 font-serif">
                                {item.videoDemo.title}
                              </h4>
                              
                              <p className="text-xs text-zinc-400 font-sans mb-4 leading-relaxed">
                                {item.videoDemo.caption}
                              </p>

                              <div className="relative aspect-video w-full rounded overflow-hidden border border-zinc-800 group-hover:border-[#C5A059]/60 shadow-[0_10px_30px_rgba(0,0,0,0.8)] bg-black">
                                <iframe
                                  src={`https://www.youtube.com/embed/${item.videoDemo.youtubeId}?rel=0`}
                                  title={item.videoDemo.title}
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                  allowFullScreen
                                  className="w-full h-full border-0"
                                />
                              </div>
                            </div>
                          )}

                          {/* Firma de Autor */}
                          <div className="flex items-center justify-between text-xs font-mono text-zinc-500 pt-3 border-t border-zinc-900">
                            <span>
                              {lang === 'en' ? 'Author:' : 'Autor:'}{' '}
                              <strong className="text-zinc-300">{item.author || 'Gustavo De La Rosa'}</strong>
                            </span>
                            <span className="text-emerald-400 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              {lang === 'en' ? 'Verified Dispatch' : 'Despacho validado'}
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Acciones y Tags */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-800/80 mt-4">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            onClick={() => setSearchQuery(tag)}
                            className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-[#FFE066] bg-[#121218] px-2 py-0.5 rounded border border-zinc-800 hover:border-[#C5A059]/40 cursor-pointer transition-colors"
                          >
                            <Tag size={9} />
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Botones de acción */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleToggleExpand(item.id)}
                          onMouseEnter={() => sfx.playHover()}
                          className="group inline-flex items-center gap-1.5 text-xs font-mono text-[#C5A059] hover:text-black bg-[#C5A059]/10 hover:bg-[#C5A059] px-3.5 py-1.5 rounded-sm border border-[#C5A059]/40 hover:border-[#FFE066] transition-all duration-200 cursor-pointer shadow-sm hover:shadow-[0_0_15px_rgba(197,160,89,0.5)] font-semibold"
                        >
                          <BookOpen size={13} className="text-[#C5A059] group-hover:text-black" />
                          <span>
                            {isExpanded
                              ? (lang === 'en' ? 'Collapse Dispatch' : 'Contraer Despacho')
                              : (lang === 'en' ? 'Read Full Dispatch' : 'Leer Despacho Completo')}
                          </span>
                          {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                        </button>

                        <button
                          onClick={() => handleShare(item)}
                          onMouseEnter={() => sfx.playHover()}
                          className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400 hover:text-white px-2.5 py-1.5 rounded-sm bg-black/40 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer"
                          title={lang === 'en' ? 'Copy dispatch link to clipboard' : 'Copiar despacho al portapapeles'}
                        >
                          <Share2 size={12} />
                          <span>
                            {copiedId === item.id
                              ? (lang === 'en' ? 'Copied!' : '¡Copiado!')
                              : (lang === 'en' ? 'Share' : 'Compartir')}
                          </span>
                        </button>

                        {item.externalUrl && (
                          <a
                            href={item.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => sfx.playSelect()}
                            onMouseEnter={() => sfx.playHover()}
                            className="inline-flex items-center gap-1 text-xs font-mono text-zinc-300 hover:text-[#FFE066] bg-black/60 px-2.5 py-1.5 rounded-sm border border-zinc-800 hover:border-[#C5A059]/50 transition-colors cursor-pointer"
                            title={lang === 'en' ? 'Visit official resource' : 'Visitar recurso oficial'}
                          >
                            <span>{lang === 'en' ? 'Source' : 'Fuente'}</span>
                            <ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}

          {/* Pie informativo de la sección */}
          <div className="mt-10 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-500 gap-4">
            <span>
              {lang === 'en'
                ? '// Dispatches & Tech Radar • Curated by Gustavo De La Rosa'
                : '// Despachos & Radar de Vanguardia • Curaduría por Gustavo De La Rosa'}
            </span>

            <a
              href={getWhatsAppUrl(
                lang === 'en'
                  ? 'Hello Gustavo / NOVUX, I read your Tech Radar dispatches and would like to inquire about technology consulting.'
                  : 'Hola Gustavo / NOVUX, vi el radar de noticias y deseo contactar para consultoría tecnológica.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sfx.playSelect()}
              onMouseEnter={() => sfx.playHover()}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/50 hover:border-emerald-400 text-emerald-300 hover:text-white transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)] font-bold cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{lang === 'en' ? 'B2B WHATSAPP DESK' : 'ATENCIÓN WHATSAPP B2B'}</span>
            </a>

            <span className="text-[#C5A059] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-ping" />
              {lang === 'en' ? 'New dispatches in preparation' : 'Nuevos despachos en preparación'}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
