import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Clock, Tag, BookOpen, ChevronRight, Search, X, MessageCircle, Linkedin, BookMarked, ExternalLink } from 'lucide-react';
import { BlogPost } from '../types';
import { getLocalizedGlossaryTerms } from '../glossaryData';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { sfx } from '../utils/soundEffects';
import { getWhatsAppUrl } from '../data';

interface BlogListProps {
  posts: BlogPost[];
  onSelectPost: (post: BlogPost) => void;
  onBackToHome: () => void;
  initialTag?: string | null;
  initialTab?: 'articulos' | 'glosario';
  initialGlossaryTermId?: string | null;
  onTabChange?: (tab: 'articulos' | 'glosario') => void;
}

export function BlogList({
  posts,
  onSelectPost,
  onBackToHome,
  initialTag = null,
  initialTab = 'articulos',
  initialGlossaryTermId = null,
  onTabChange
}: BlogListProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [activeTab, setActiveTab] = useState<'articulos' | 'glosario'>(initialTab);
  const [selectedTag, setSelectedTag] = useState<string | null>(initialTag);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [highlightedTermId, setHighlightedTermId] = useState<string | null>(initialGlossaryTermId);

  const glossaryTerms = getLocalizedGlossaryTerms(lang);
  const glossaryCategories = Array.from(new Set(glossaryTerms.map((t) => t.category)));

  const categoryLabelsEn: Record<string, string> = {
    'Datos & Extracción': 'Data & Extraction',
    'IA & Costos': 'AI & Costs',
    'Bases de Datos & BI': 'Databases & BI',
    'Seguridad & Gobierno': 'Security & Governance'
  };

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (initialGlossaryTermId) {
      setActiveTab('glosario');
      setHighlightedTermId(initialGlossaryTermId);
      setGlossaryQuery('');
      setSelectedCategory(null);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(`glosario-${initialGlossaryTermId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [initialGlossaryTermId]);

  const handleSwitchTab = (tab: 'articulos' | 'glosario') => {
    sfx.playSelect();
    setActiveTab(tab);
    if (onTabChange) onTabChange(tab);
  };

  const filteredGlossary = glossaryTerms.filter((item) => {
    const matchesCat = selectedCategory ? item.category === selectedCategory : true;
    const q = glossaryQuery.trim().toLowerCase();
    const matchesQuery =
      q === '' ||
      item.term.toLowerCase().includes(q) ||
      (item.acronym || '').toLowerCase().includes(q) ||
      item.shortDefinition.toLowerCase().includes(q) ||
      item.plainExample.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  // Extraer todos los tags únicos
  const allTags = Array.from(
    new Set(posts.flatMap((p) => p.tags))
  );

  const filteredPosts = posts.filter((post) => {
    const matchesTag = selectedTag ? post.tags.includes(selectedTag) : true;
    const matchesSearch = searchQuery.trim() === '' ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesTag && matchesSearch;
  });

  const handlePostClick = (post: BlogPost) => {
    sfx.playSelect();
    onSelectPost(post);
  };

  const handleTagFilter = (tag: string | null) => {
    sfx.playClick();
    setSelectedTag(tag);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12"
    >
      {/* Barra de Regreso al Home y Enlace LinkedIn */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <button
          onClick={() => {
            sfx.playBack();
            onBackToHome();
          }}
          onMouseEnter={() => sfx.playHover()}
          className="group inline-flex items-center gap-2 border border-[#C5A059]/40 hover:border-[#C5A059] bg-[#0e0e12]/80 hover:bg-[#C5A059]/15 text-[#C5A059] px-4 py-2 rounded-sm text-xs font-mono uppercase tracking-widest transition-all cursor-pointer shadow-md"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>{lang === 'en' ? 'Back to Home' : 'Volver al Inicio'}</span>
        </button>

        <div className="flex items-center gap-2.5">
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
        </div>
      </div>

      {/* Cabecera del Blog / Radar */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        {/* Sello Editorial Oficial NOVUX */}
        <div className="flex flex-col items-center justify-center mb-4">
          <img
            src="/assets/novux-isotipo.svg"
            alt="NOVUX Editorial"
            className="h-11 w-auto mb-3 drop-shadow-[0_0_16px_rgba(212,175,55,0.35)] select-none"
          />
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] text-xs font-mono">
            <BookOpen size={12} />
            <span>{lang === 'en' ? 'NOVUX EDITORIAL // TECHNICAL RADAR & PAPERS' : 'NOVUX EDITORIAL // RADAR TÉCNICO & DISPATCHES'}</span>
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
          {activeTab === 'glosario'
            ? isEn ? 'Technical Glossary (Data & AI)' : 'Glosario Técnico (Datos e IA)'
            : isEn ? 'Engineering Log & Technical Papers' : 'Bitácora & Artículos'}
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 font-light">
          {activeTab === 'glosario'
            ? isEn
              ? '12 core concepts explained in plain English—each linked directly to real NOVUX data tools and open demos.'
              : '12 conceptos clave explicados en lenguaje claro, cada uno conectado a nuestras herramientas y apps abiertas.'
            : isEn
              ? 'Essays on data engineering, AI token economics, SQL relational modeling, and L7 web extraction.'
              : 'Guías prácticas sobre ingeniería de datos, costos de IA, SQL, extracción L7 y gobierno operativo.'}
        </p>

        {/* Selector de Pestañas: Artículos vs Glosario Técnico */}
        <div className="mt-6 inline-flex items-center p-1 rounded-lg bg-[#0e0e14] border border-zinc-800 gap-1">
          <button
            type="button"
            onClick={() => handleSwitchTab('articulos')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'articulos'
                ? 'bg-[#C5A059] text-black shadow-[0_0_15px_rgba(197,160,89,0.4)]'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <BookOpen size={13} />
            <span>{isEn ? `Articles (${posts.length})` : `Artículos (${posts.length})`}</span>
          </button>
          <button
            type="button"
            onClick={() => handleSwitchTab('glosario')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'glosario'
                ? 'bg-[#C5A059] text-black shadow-[0_0_15px_rgba(197,160,89,0.4)]'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <BookMarked size={13} />
            <span>{isEn ? `Glossary (${glossaryTerms.length})` : `Glosario Técnico (${glossaryTerms.length})`}</span>
          </button>
        </div>
      </div>

      {activeTab === 'articulos' ? (
        <>
          {/* Barra de Búsqueda y Filtros de Tags */}
      <div className="mb-10 space-y-4 bg-[#0e0e14]/90 border border-zinc-800 p-5 sm:p-6 rounded-xl backdrop-blur-md shadow-2xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sfx.playSelect();
          }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full"
        >
          <div className="relative flex-1">
            <button
              type="button"
              onClick={() => sfx.playClick()}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C5A059] hover:text-[#FFE066] transition-colors cursor-pointer"
              title={lang === 'en' ? 'Search log' : 'Buscar en la bitácora'}
            >
              <Search size={16} />
            </button>
            <input
              type="text"
              placeholder={
                lang === 'en'
                  ? 'Search by title, topic, or technology (e.g., BPE, SQL, L7, Python, AI Costs)...'
                  : 'Buscar por título, temática, tecnología (ej: BPE, SQL, L7, Python, Costos IA)...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/85 border border-zinc-800 focus:border-[#C5A059] text-zinc-100 text-xs sm:text-sm font-mono rounded-lg pl-10 pr-10 py-3 outline-none transition-all shadow-inner placeholder:text-zinc-500 focus:shadow-[0_0_20px_rgba(197,160,89,0.25)]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  sfx.playBack();
                  setSearchQuery('');
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1 rounded-md hover:bg-zinc-800 transition-colors cursor-pointer"
                title={lang === 'en' ? 'Clear search' : 'Borrar búsqueda'}
              >
                <X size={15} />
              </button>
            )}
          </div>

          <button
            type="submit"
            onClick={() => sfx.playSelect()}
            className="px-5 py-3 bg-[#C5A059] hover:bg-[#FFE066] text-black font-mono font-bold text-xs sm:text-sm rounded-lg transition-all cursor-pointer shadow-[0_0_15px_rgba(197,160,89,0.4)] flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(197,160,89,0.7)] shrink-0"
          >
            <Search size={14} className="stroke-[2.5]" />
            <span>{lang === 'en' ? 'Search' : 'Buscar'}</span>
          </button>
        </form>

        {/* Barra de Filtros de Etiquetas */}
        <div className="pt-3 border-t border-zinc-800/80 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono text-zinc-400 mr-1 uppercase tracking-wider flex items-center gap-1 font-semibold">
            <Tag size={11} className="text-[#C5A059]" />
            {lang === 'en' ? 'Tags:' : 'Etiquetas:'}
          </span>

          <button
            onClick={() => handleTagFilter(null)}
            onMouseEnter={() => sfx.playHover()}
            className={`px-3 py-1 rounded text-xs font-mono transition-all cursor-pointer font-bold ${
              selectedTag === null
                ? 'bg-[#C5A059] text-black shadow-[0_0_12px_rgba(197,160,89,0.4)]'
                : 'bg-zinc-900/90 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700'
            }`}
          >
            {lang === 'en' ? `All (${posts.length})` : `Todos (${posts.length})`}
          </button>

          {allTags.map((tag) => {
            const count = posts.filter(p => p.tags.includes(tag)).length;
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                onClick={() => handleTagFilter(isSelected ? null : tag)}
                onMouseEnter={() => sfx.playHover()}
                className={`px-2.5 py-1 rounded text-xs font-mono transition-all cursor-pointer flex items-center gap-1 ${
                  isSelected
                    ? 'bg-[#C5A059] text-black font-bold shadow-[0_0_12px_rgba(197,160,89,0.4)]'
                    : 'bg-zinc-900/80 text-zinc-400 hover:text-[#FFE066] border border-zinc-800 hover:border-[#C5A059]/40'
                }`}
              >
                <span>#{tag}</span>
                <span className={`text-[10px] ${isSelected ? 'text-black/70 font-semibold' : 'text-zinc-600'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lista de Artículos */}
      <div className="grid grid-cols-1 gap-6">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 text-zinc-500 font-mono text-sm border border-zinc-900 rounded-lg">
            {lang === 'en'
              ? 'No articles found matching the selected criteria.'
              : 'No se encontraron artículos con los criterios seleccionados.'}
          </div>
        ) : (
          filteredPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.35 }}
              onClick={() => handlePostClick(post)}
              onMouseEnter={() => sfx.playHover()}
              className="group relative bg-[#0e0e13]/85 hover:bg-[#13131c] border border-zinc-800 hover:border-[#C5A059] rounded-lg p-6 sm:p-7 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-[0_0_35px_rgba(197,160,89,0.38)] flex flex-col md:flex-row gap-6 items-start overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#C5A059]/40 group-hover:border-[#FFE066] transition-colors" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#C5A059]/40 group-hover:border-[#FFE066] transition-colors" />
              {post.image && (
                <div className="w-full md:w-48 h-44 rounded overflow-hidden border border-zinc-800 shrink-0 bg-black/80">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src.includes('googleusercontent.com/d/')) {
                        const match = target.src.match(/googleusercontent\.com\/d\/([^=]+)/);
                        if (match && match[1]) {
                          target.src = `https://drive.google.com/thumbnail?id=${match[1]}&sz=w600`;
                        }
                      }
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              <div className="flex-1 flex flex-col justify-between h-full">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-500 mb-2">
                    <span className="flex items-center gap-1 text-[#C5A059]">
                      <Calendar size={12} />
                      {post.date}
                    </span>
                    {post.readingTime && (
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {post.readingTime}
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#FFE066] transition-colors mb-2.5 leading-snug">
                    {post.title}
                  </h2>

                  <p className="text-zinc-300 text-sm leading-relaxed line-clamp-3 mb-4 font-light">
                    {post.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono text-zinc-400 bg-zinc-900/90 border border-zinc-800 px-2 py-0.5 rounded"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[#C5A059] group-hover:translate-x-1 transition-transform">
                    <span>{lang === 'en' ? 'Read Article' : 'Leer Artículo'}</span>
                    <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))
        )}
      </div>
        </>
      ) : (
        <div className="space-y-6">
          {/* Búsqueda y filtros del Glosario Técnico */}
          <div className="space-y-4 bg-[#0e0e14]/90 border border-zinc-800 p-5 sm:p-6 rounded-xl backdrop-blur-md shadow-2xl">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C5A059]" />
              <input
                type="text"
                placeholder={
                  isEn
                    ? 'Search glossary term (e.g., L7, Token, ETL, SQL, WAF, HITL)...'
                    : 'Buscar término en el glosario (ej: L7, Token, ETL, SQL, WAF, HITL)...'
                }
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                className="w-full bg-black/85 border border-zinc-800 focus:border-[#C5A059] text-zinc-100 text-xs sm:text-sm font-mono rounded-lg pl-10 pr-10 py-3 outline-none transition-all placeholder:text-zinc-500"
              />
              {glossaryQuery && (
                <button
                  type="button"
                  onClick={() => setGlossaryQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1 cursor-pointer"
                  aria-label={isEn ? 'Clear search' : 'Limpiar búsqueda'}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="pt-3 border-t border-zinc-800/80 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  sfx.playClick();
                  setSelectedCategory(null);
                }}
                className={`px-3 py-1 rounded text-xs font-mono transition-all cursor-pointer font-bold ${
                  selectedCategory === null
                    ? 'bg-[#C5A059] text-black'
                    : 'bg-zinc-900/90 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {isEn ? `All (${glossaryTerms.length})` : `Todos (${glossaryTerms.length})`}
              </button>
              {glossaryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    sfx.playClick();
                    setSelectedCategory(selectedCategory === cat ? null : cat);
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-mono transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#C5A059] text-black font-bold'
                      : 'bg-zinc-900/80 text-zinc-400 hover:text-[#FFE066] border border-zinc-800'
                  }`}
                >
                  {isEn ? (categoryLabelsEn[cat] || cat) : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Tarjetas del Glosario (cada término = definición clara + CTA comercial/app) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGlossary.length === 0 ? (
              <div className="md:col-span-2 text-center py-12 text-zinc-500 font-mono text-sm border border-zinc-900 rounded-lg">
                {isEn ? 'No glossary terms match your filter.' : 'No se encontraron términos con ese filtro.'}
              </div>
            ) : (
              filteredGlossary.map((item) => {
                const isHighlighted = highlightedTermId === item.id;
                const relatedPost = item.relatedArticleSlug
                  ? posts.find((p) => p.slug === item.relatedArticleSlug)
                  : undefined;
                return (
                  <article
                    key={item.id}
                    id={`glosario-${item.id}`}
                    className={`rounded-lg p-5 flex flex-col justify-between gap-4 border transition-all ${
                      isHighlighted
                        ? 'bg-[#14121b] border-[#FFE066] shadow-[0_0_28px_rgba(255,224,102,0.28)]'
                        : 'bg-[#0e0e13]/90 border-zinc-800 hover:border-[#C5A059]/60'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono font-bold text-[#FFE066] bg-[#C5A059]/15 border border-[#C5A059]/40 px-2 py-0.5 rounded uppercase">
                          {item.acronym || item.id.toUpperCase()}
                        </span>
                        <span className="text-[10px] font-mono text-zinc-400">
                          {isEn ? (categoryLabelsEn[item.category] || item.category) : item.category}
                        </span>
                      </div>

                      <h2 className="text-lg font-bold text-white leading-snug">
                        {item.term}
                      </h2>

                      <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                        {item.shortDefinition}
                      </p>

                      <div className="bg-black/60 border-l-2 border-[#C5A059]/70 px-3 py-2 rounded-r text-xs text-zinc-300 leading-relaxed">
                        <span className="font-mono text-[10px] uppercase text-[#C5A059] block mb-0.5 font-bold">
                          {isEn ? 'Plain-English Example' : 'Ejemplo en lenguaje claro'}
                        </span>
                        {item.plainExample}
                      </div>

                      <p className="text-xs text-emerald-300/90 leading-relaxed">
                        <strong className="font-mono text-[10px] uppercase text-emerald-400 mr-1">
                          {isEn ? 'Business Impact:' : 'Para tu negocio:'}
                        </strong>
                        {item.businessImpact}
                      </p>

                      {relatedPost && (
                        <button
                          type="button"
                          onClick={() => handlePostClick(relatedPost)}
                          className="text-left text-[11px] font-mono text-[#C5A059] hover:text-[#FFE066] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <BookOpen size={11} />
                          <span>{isEn ? 'Read article:' : 'Profundizar:'} {item.relatedArticleLabel || relatedPost.title}</span>
                        </button>
                      )}
                    </div>

                    <div className="pt-3 border-t border-zinc-800/80 flex flex-wrap items-center gap-2">
                      <a
                        href={item.ctaUrl}
                        target={item.isExternal ? '_blank' : undefined}
                        rel={item.isExternal ? 'noopener noreferrer' : undefined}
                        onClick={() => sfx.playSelect()}
                        className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm bg-[#C5A059]/15 hover:bg-[#C5A059] border border-[#C5A059]/60 text-[#FFE066] hover:text-black font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                      >
                        <span>{item.ctaLabel}</span>
                        {item.isExternal && <ExternalLink size={11} />}
                      </a>
                      <a
                        href={getWhatsAppUrl(item.whatsappPrompt)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sfx.playSelect()}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm border border-zinc-700 hover:border-emerald-400 text-zinc-200 hover:text-emerald-300 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                        title={isEn ? 'Ask via WhatsApp' : 'Consultar por WhatsApp'}
                      >
                        <MessageCircle size={12} />
                        <span>{item.ctaLineId}</span>
                      </a>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Barra de Contacto Directo WhatsApp Oficial en Bitácora */}
      <div className="mt-12 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400">
        <div className="flex items-center gap-2 text-zinc-500">
          <span>{lang === 'en' ? '// Engineering Log & Technical Papers • NOVUX D&D' : '// Bitácora Técnica & Ensayos • NOVUX D&D'}</span>
        </div>
        <a
          href={getWhatsAppUrl(
            lang === 'en'
              ? 'Hello Gustavo / NOVUX, I was reading your Engineering Log and would like to inquire about a project.'
              : 'Hola Gustavo / NOVUX, estuve leyendo la Bitácora técnica y deseo consultar sobre un proyecto.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sfx.playSelect()}
          onMouseEnter={() => sfx.playHover()}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/50 hover:border-emerald-400 text-emerald-300 hover:text-white transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)] font-bold cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <MessageCircle size={13} />
          <span>{lang === 'en' ? 'OFFICIAL WHATSAPP SUPPORT CHANNEL' : 'CANAL OFICIAL DE ATENCIÓN WHATSAPP'}</span>
        </a>
      </div>
    </motion.div>
  );
}
