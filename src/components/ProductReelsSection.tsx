import { useRef, useState } from 'react';
import { ExternalLink, Film, MessageCircle, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../data';
import { sfx } from '../utils/soundEffects';

interface ProductReelItem {
  id: string;
  code: string;
  titleEs: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  badgeEs: string;
  badgeEn: string;
  videoSrc: string;
  posterSrc: string;
  liveUrl: string;
  liveLabelEs: string;
  liveLabelEn: string;
  waMessageEs: string;
  waMessageEn: string;
  accentClass: string;
}

const PRODUCT_REELS: ProductReelItem[] = [
  {
    id: 'pcd',
    code: 'NVX-VID-01',
    titleEs: 'NOVUX PCD — Motor de Precios',
    titleEn: 'NOVUX PCD — Market Pricing Engine',
    subtitleEs:
      'Homologación unitaria en tiempo real (COP/g, COP/ml, COP/pulgada) frente a competidores y retail colombiano.',
    subtitleEn:
      'Real-time unit-price normalization (COP/g, COP/ml, COP/inch) across retail competitors.',
    badgeEs: 'PRICING EN VIVO',
    badgeEn: 'LIVE PRICING',
    videoSrc: '/videos/novux-pcd-reel.mp4',
    posterSrc: '/videos/novux-pcd-reel-poster.jpg',
    liveUrl: 'https://pricing.novuxops.com/',
    liveLabelEs: 'Abrir NOVUX PCD',
    liveLabelEn: 'Open NOVUX PCD',
    waMessageEs: 'Hola NOVUX, vi el Reel de NOVUX PCD y quiero cotizar inteligencia de precios.',
    waMessageEn: 'Hello NOVUX, I watched the NOVUX PCD Reel and want to quote pricing intelligence.',
    accentClass: 'border-amber-500/40 text-[#FFE066]',
  },
  {
    id: 'cpc',
    code: 'NVX-VID-03',
    titleEs: 'NOVUX CPC — Contratación SECOP II',
    titleEn: 'NOVUX CPC — SECOP II Procurement',
    subtitleEs:
      'Radar automatizado de licitaciones, presupuestos públicos y señales territoriales actualizadas a diario.',
    subtitleEn:
      'Automated public tender radar, procurement budgets, and daily territorial signals.',
    badgeEs: 'SECOP II DIARIO',
    badgeEn: 'DAILY SECOP II',
    videoSrc: '/videos/novux-cpc-reel.mp4',
    posterSrc: '/videos/novux-cpc-reel-poster.jpg',
    liveUrl: 'https://cpc.novuxops.com/',
    liveLabelEs: 'Abrir NOVUX CPC',
    liveLabelEn: 'Open NOVUX CPC',
    waMessageEs: 'Hola NOVUX, vi el Reel de NOVUX CPC y me interesa inteligencia de contratación SECOP II.',
    waMessageEn: 'Hello NOVUX, I watched the NOVUX CPC Reel and want SECOP II procurement intelligence.',
    accentClass: 'border-emerald-500/40 text-emerald-300',
  },
  {
    id: 'ares',
    code: 'NVX-VID-04',
    titleEs: 'NOVUX ARES — Extracción Web L7',
    titleEn: 'NOVUX ARES — L7 Web Extraction',
    subtitleEs:
      'Recolección estructurada de catálogos, directorios B2B y fuentes complejas listas para operar en 72h.',
    subtitleEn:
      'Structured extraction of catalogs, B2B directories, and complex sources ready to operate in 72h.',
    badgeEs: 'EXTRACTOR L7',
    badgeEn: 'L7 EXTRACTOR',
    videoSrc: '/videos/novux-ares-reel.mp4',
    posterSrc: '/videos/novux-ares-reel-poster.jpg',
    liveUrl: 'https://ares.novuxops.com/',
    liveLabelEs: 'Abrir NOVUX ARES',
    liveLabelEn: 'Open NOVUX ARES',
    waMessageEs: 'Hola NOVUX, vi el Reel de NOVUX ARES y quiero cotizar extracción de datos L7.',
    waMessageEn: 'Hello NOVUX, I watched the NOVUX ARES Reel and want to quote L7 data extraction.',
    accentClass: 'border-sky-500/40 text-sky-300',
  },
];

export function ProductReelsSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [activeId, setActiveId] = useState<string | null>(null);

  const handlePlay = (id: string) => {
    setActiveId(id);
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (key !== id && el && !el.paused) {
        el.pause();
      }
    });
  };

  return (
    <section
      id="demos-reels"
      aria-labelledby="product-reels-heading"
      className="w-full max-w-[1560px] 2xl:max-w-[1680px] px-3 sm:px-6 mt-10 mb-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0e0e13]/90 border border-[#C5A059]/40 text-[#C5A059] font-mono text-[11px] tracking-widest uppercase mb-2">
            <Film size={13} className="text-[#FFE066]" />
            <span>{isEn ? 'LIVE PRODUCT REELS // 9:16 VERTICAL' : 'DEMOS EN 60 SEGUNDOS // REELS DE PRODUCTO'}</span>
          </div>
          <h2
            id="product-reels-heading"
            className="text-lg sm:text-xl font-serif uppercase tracking-wider text-zinc-100"
          >
            {isEn
              ? 'Watch NOVUX Platforms Operating Live'
              : 'Mira las Plataformas NOVUX Operando en Vivo'}
          </h2>
        </div>
        <p className="text-xs font-mono text-zinc-400 max-w-md">
          {isEn
            ? 'Vertical 9:16 executive demos of PCD, CPC, and ARES with direct access to each live app.'
            : 'Demos verticales 9:16 de PCD, CPC y ARES optimizadas para carga rápida con acceso directo a cada app.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PRODUCT_REELS.map((reel) => {
          const isPlayingThis = activeId === reel.id;
          return (
            <article
              key={reel.id}
              className={`bg-[#0b0b12]/92 border rounded-sm p-4 backdrop-blur-md flex flex-col justify-between gap-4 shadow-[0_12px_36px_rgba(0,0,0,0.75)] transition-all duration-300 ${
                isPlayingThis
                  ? 'border-[#FFE066]/80 shadow-[0_0_28px_rgba(197,160,89,0.28)]'
                  : 'border-[#C5A059]/30 hover:border-[#C5A059]/65'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono text-zinc-400 tracking-widest uppercase">
                    {reel.code}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-black/75 border whitespace-nowrap shrink-0 ${reel.accentClass}`}
                  >
                    <Play size={9} className="fill-current" />
                    {isEn ? reel.badgeEn : reel.badgeEs}
                  </span>
                </div>

                {/* Marco Vertical 9:16 real sin recortes */}
                <div className="w-full max-w-[300px] mx-auto aspect-[9/16] rounded-sm overflow-hidden border border-zinc-800 bg-black shadow-2xl relative">
                  <video
                    ref={(el) => {
                      videoRefs.current[reel.id] = el;
                    }}
                    src={reel.videoSrc}
                    poster={reel.posterSrc}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => handlePlay(reel.id)}
                    onPause={() => {
                      if (activeId === reel.id) setActiveId(null);
                    }}
                    className="w-full h-full object-contain bg-black"
                  >
                    {isEn
                      ? 'Your browser does not support HTML5 video.'
                      : 'Tu navegador no soporta reproducción de video HTML5.'}
                  </video>
                </div>

                <div className="space-y-1.5 pt-1">
                  <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#FFE066]">
                    {isEn ? reel.titleEn : reel.titleEs}
                  </h3>
                  <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                    {isEn ? reel.subtitleEn : reel.subtitleEs}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-800/80">
                <a
                  href={reel.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sfx.playSelect()}
                  onMouseEnter={() => sfx.playHover()}
                  className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm bg-[#C5A059]/15 hover:bg-[#C5A059] border border-[#C5A059]/60 text-[#FFE066] hover:text-black font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                >
                  <span>{isEn ? reel.liveLabelEn : reel.liveLabelEs}</span>
                  <ExternalLink size={12} />
                </a>
                <a
                  href={getWhatsAppUrl(isEn ? reel.waMessageEn : reel.waMessageEs)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sfx.playSelect()}
                  onMouseEnter={() => sfx.playHover()}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm border border-zinc-700 hover:border-emerald-400 bg-black/60 hover:bg-emerald-950/50 text-zinc-200 hover:text-emerald-300 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                >
                  <MessageCircle size={12} />
                  <span>{isEn ? 'Quote' : 'Cotizar'}</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
