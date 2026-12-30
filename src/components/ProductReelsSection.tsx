import { useRef, useState } from 'react';
import { ExternalLink, MessageCircle, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../data';
import { sfx } from '../utils/soundEffects';

interface ProductReelItem {
  id: 'ares' | 'pcd' | 'cpc';
  tabEs: string;
  tabEn: string;
  badgeEs: string;
  badgeEn: string;
  titleEs: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  beforeEs: string;
  beforeEn: string;
  afterEs: string;
  afterEn: string;
  reelHeadlineEs: string;
  reelHeadlineEn: string;
  videoSrc: string;
  posterSrc: string;
  liveUrl: string;
  liveLabelEs: string;
  liveLabelEn: string;
  waMessageEs: string;
  waMessageEn: string;
}

const PRODUCT_REELS: ProductReelItem[] = [
  {
    id: 'ares',
    tabEs: 'ARES · Extracción',
    tabEn: 'ARES · Extraction',
    badgeEs: 'Extracción Web L7',
    badgeEn: 'L7 Web Extraction',
    titleEs: 'Deja de copiar catálogos web a mano',
    titleEn: 'Stop copying web catalogs manually',
    subtitleEs:
      'Recolectamos y estructuramos catálogos, precios y directorios B2B desde sitios complejos — listos para operar en 72 horas.',
    subtitleEn:
      'We harvest and structure catalogs, prices, and B2B directories from complex websites — ready to operate in 72 hours.',
    beforeEs: 'Días copiando datos a mano',
    beforeEn: 'Days copying data by hand',
    afterEs: 'Base limpia y automatizada',
    afterEn: 'Clean, automated database',
    reelHeadlineEs: 'Catálogos listos en 72h',
    reelHeadlineEn: 'Catalogs ready in 72h',
    videoSrc: '/videos/novux-ares-reel.mp4',
    posterSrc: '/videos/novux-ares-reel-poster.jpg',
    liveUrl: 'https://ares.novuxops.com/',
    liveLabelEs: 'Abrir NOVUX ARES',
    liveLabelEn: 'Open NOVUX ARES',
    waMessageEs: 'Hola NOVUX, vi la demo de NOVUX ARES y quiero cotizar extracción de datos L7.',
    waMessageEn: 'Hello NOVUX, I reviewed the NOVUX ARES demo and want to quote L7 data extraction.',
  },
  {
    id: 'pcd',
    tabEs: 'PCD · Precios',
    tabEn: 'PCD · Pricing',
    badgeEs: 'Inteligencia de Precios',
    badgeEn: 'Pricing Intelligence',
    titleEs: 'Compara precios reales en segundos',
    titleEn: 'Compare real unit prices in seconds',
    subtitleEs:
      'Homologación unitaria en tiempo real (COP/g, COP/ml, COP/unidad) frente a tu competencia y el retail colombiano.',
    subtitleEn:
      'Real-time unit-price normalization (COP/g, COP/ml, COP/unit) against competitors and retail markets.',
    beforeEs: 'Presentaciones difíciles de comparar',
    beforeEn: 'Hard-to-compare pack sizes',
    afterEs: 'Precio unitario exacto en vivo',
    afterEn: 'Exact live unit pricing',
    reelHeadlineEs: 'Precios unitarios en vivo',
    reelHeadlineEn: 'Live unit pricing',
    videoSrc: '/videos/novux-pcd-reel.mp4',
    posterSrc: '/videos/novux-pcd-reel-poster.jpg',
    liveUrl: 'https://pricing.novuxops.com/',
    liveLabelEs: 'Abrir NOVUX PCD',
    liveLabelEn: 'Open NOVUX PCD',
    waMessageEs: 'Hola NOVUX, vi la demo de NOVUX PCD y quiero cotizar inteligencia de precios.',
    waMessageEn: 'Hello NOVUX, I reviewed the NOVUX PCD demo and want to quote pricing intelligence.',
  },
  {
    id: 'cpc',
    tabEs: 'CPC · Control Político',
    tabEn: 'CPC · Political Oversight',
    badgeEs: 'Control Político Colombiano',
    badgeEn: 'Colombian Political Oversight',
    titleEs: 'Control Político Colombiano en tiempo real',
    titleEn: 'Colombian Political Oversight in real time',
    subtitleEs:
      'Seguimiento de votaciones, actas electorales y contratos públicos para fiscalizar decisiones en minutos.',
    subtitleEn:
      'Track legislative votes, electoral records, and public contracts to audit decisions in minutes.',
    beforeEs: 'Semanas de revisión manual dispersa',
    beforeEn: 'Weeks of scattered manual review',
    afterEs: 'Fiscalización y alertas en vivo',
    afterEn: 'Live oversight and alerts',
    reelHeadlineEs: 'Control Político en vivo',
    reelHeadlineEn: 'Live Political Oversight',
    videoSrc: '/videos/novux-cpc-reel.mp4',
    posterSrc: '/videos/novux-cpc-reel-poster.jpg',
    liveUrl: 'https://cpc.novuxops.com/',
    liveLabelEs: 'Abrir NOVUX CPC',
    liveLabelEn: 'Open NOVUX CPC',
    waMessageEs: 'Hola NOVUX, vi la demo de NOVUX CPC (Control Político Colombiano) y quiero cotizar.',
    waMessageEn: 'Hello NOVUX, I reviewed the NOVUX CPC (Colombian Political Oversight) demo and want to quote.',
  },
];

export function ProductReelsSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [selectedId, setSelectedId] = useState<'ares' | 'pcd' | 'cpc'>('ares');
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const active = PRODUCT_REELS.find((item) => item.id === selectedId) || PRODUCT_REELS[0];

  const handleSelect = (id: 'ares' | 'pcd' | 'cpc') => {
    if (id === selectedId) return;
    sfx.playSelect();
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
    setSelectedId(id);
  };

  const handleStartPlayback = () => {
    sfx.playClick();
    setIsPlaying(true);
    setTimeout(() => {
      videoRef.current?.play().catch(() => {
        // User can use native controls if autoplay is blocked
      });
    }, 30);
  };

  return (
    <section
      id="plataformas"
      aria-labelledby="product-reels-heading"
      className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-20 border-t border-white/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#C5A059] mb-2">
            {isEn ? 'Live demos' : 'Demos en vivo'}
          </p>
          <h2
            id="product-reels-heading"
            className="font-serif text-2xl sm:text-4xl text-zinc-100 leading-tight"
          >
            {isEn ? 'Explore each platform separately' : 'Mira cada plataforma por separado'}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label={isEn ? 'Select NOVUX platform' : 'Seleccionar plataforma NOVUX'}
          className="flex flex-wrap gap-2"
        >
          {PRODUCT_REELS.map((reel) => {
            const isActive = reel.id === selectedId;
            return (
              <button
                key={reel.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(reel.id)}
                onMouseEnter={() => sfx.playHover()}
                className={`px-4 py-2.5 rounded-sm font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#C5A059] text-black shadow-[0_0_20px_rgba(197,160,89,0.28)]'
                    : 'border border-zinc-700 bg-black/50 text-zinc-300 hover:border-[#C5A059] hover:text-white'
                }`}
              >
                {isEn ? reel.tabEn : reel.tabEs}
              </button>
            );
          })}
        </div>
      </div>

      <article className="nvx-panel nvx-brackets rounded-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center shadow-[0_16px_48px_rgba(0,0,0,0.8)]">
        {/* Columna de texto clara y amplia */}
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-block px-3 py-1 rounded-sm border border-[#C5A059]/45 bg-black/60 text-xs font-mono uppercase tracking-wider text-[#FFE066]">
            {isEn ? active.badgeEn : active.badgeEs}
          </span>

          <h3 className="font-serif text-3xl sm:text-4xl text-white leading-tight">
            {isEn ? active.titleEn : active.titleEs}
          </h3>

          <p className="text-base sm:text-lg text-zinc-300 font-sans leading-relaxed max-w-xl">
            {isEn ? active.subtitleEn : active.subtitleEs}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="border-l-2 border-[#C5A059] pl-4">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                {isEn ? 'Before' : 'Antes'}
              </p>
              <p className="text-sm sm:text-base font-medium text-zinc-100 mt-0.5">
                {isEn ? active.beforeEn : active.beforeEs}
              </p>
            </div>
            <div className="border-l-2 border-emerald-400 pl-4">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                {isEn ? 'With NOVUX' : 'Con NOVUX'}
              </p>
              <p className="text-sm sm:text-base font-medium text-emerald-300 mt-0.5">
                {isEn ? active.afterEn : active.afterEs}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={active.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sfx.playSelect()}
              onMouseEnter={() => sfx.playHover()}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-[#C5A059] hover:bg-[#FFE066] text-black font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shadow-[0_0_24px_rgba(197,160,89,0.28)]"
            >
              <span>{isEn ? active.liveLabelEn : active.liveLabelEs}</span>
              <ExternalLink size={15} />
            </a>

            <a
              href={getWhatsAppUrl(isEn ? active.waMessageEn : active.waMessageEs)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sfx.playSelect()}
              onMouseEnter={() => sfx.playHover()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-zinc-700 hover:border-emerald-400 bg-black/50 hover:bg-emerald-950/50 text-zinc-100 hover:text-emerald-300 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
            >
              <MessageCircle size={15} />
              <span>{isEn ? 'Quote this solution' : 'Cotizar esta solución'}</span>
            </a>
          </div>
        </div>

        {/* Marco Reel 9:16 con portada limpia antes de reproducir */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[270px] aspect-[9/16] rounded-sm overflow-hidden border border-[#C5A059]/55 bg-[#07070c] shadow-[0_20px_50px_rgba(0,0,0,0.88)] relative">
            {!isPlaying ? (
              <button
                type="button"
                onClick={handleStartPlayback}
                aria-label={isEn ? `Play ${active.tabEn} demo` : `Reproducir demo de ${active.tabEs}`}
                className="w-full h-full flex flex-col justify-between p-5 text-left relative cursor-pointer group"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(197,160,89,0.22),transparent_68%)] pointer-events-none" />

                <div className="relative z-10 flex items-center justify-between w-full">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFE066]">
                    {active.id.toUpperCase()}
                  </span>
                  <span className="text-xs font-mono text-zinc-300">
                    {isEn ? 'Demo 60s' : 'Demo 60s'}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col items-center text-center gap-5">
                  <p className="font-serif text-2xl text-white leading-snug">
                    {isEn ? active.reelHeadlineEn : active.reelHeadlineEs}
                  </p>
                  <span className="w-16 h-16 rounded-full bg-[#C5A059] group-hover:bg-[#FFE066] text-black flex items-center justify-center shadow-[0_0_30px_rgba(197,160,89,0.45)] transition-transform group-hover:scale-105">
                    <Play size={24} className="fill-current ml-1" />
                  </span>
                  <span className="text-xs font-sans text-zinc-300">
                    {isEn ? 'Tap to watch video' : 'Toca para ver el video'}
                  </span>
                </div>

                <div className="relative z-10 h-1 w-full bg-zinc-800 rounded-sm overflow-hidden">
                  <div className="h-full w-1/3 bg-[#FFE066]" />
                </div>
              </button>
            ) : (
              <video
                ref={videoRef}
                key={active.id}
                src={active.videoSrc}
                poster={active.posterSrc}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain bg-black"
              >
                {isEn
                  ? 'Your browser does not support HTML5 video.'
                  : 'Tu navegador no soporta reproducción de video HTML5.'}
              </video>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
