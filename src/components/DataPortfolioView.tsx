import { ArrowLeft, BarChart3, CheckCircle2, Database, ExternalLink, Layers, MessageSquare, ShieldCheck } from 'lucide-react';
import { DATA_PORTFOLIO_CASES } from '../dataPortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { sfx } from '../utils/soundEffects';

interface DataPortfolioViewProps {
  onBackToHome: () => void;
  onOpenCv?: () => void;
}

export function DataPortfolioView({ onBackToHome, onOpenCv }: DataPortfolioViewProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const makeWaUrl = (msg: string) =>
    `https://wa.me/573196300410?text=${encodeURIComponent(msg)}`;

  return (
    <div className="w-full min-h-screen text-zinc-100 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        {/* Barra superior de retorno */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <button
            type="button"
            onClick={() => {
              sfx.playBack();
              onBackToHome();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#0e0e13]/90 border border-[#C5A059]/40 hover:border-[#FFE066] text-[#FFE066] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>{isEn ? 'Back to NOVUX Home' : 'Volver al Inicio NOVUX'}</span>
          </button>

          {onOpenCv && (
            <button
              type="button"
              onClick={() => {
                sfx.playSelect();
                onOpenCv();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#C5A059]/10 hover:bg-[#C5A059]/20 border border-[#C5A059]/40 text-zinc-200 hover:text-white font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              <ShieldCheck size={14} className="text-[#FFE066]" />
              <span>{isEn ? 'Founder Technical Capabilities' : 'Capacidades Técnicas del Fundador'}</span>
            </button>
          )}
        </div>

        {/* Hero del Portafolio Digital de Datos */}
        <header className="bg-[#0b0b12]/92 border border-[#C5A059]/35 rounded-sm p-6 sm:p-10 mb-8 shadow-[0_12px_40px_rgba(0,0,0,0.75)]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#FFE066] font-mono text-[11px] uppercase tracking-widest mb-4">
            <Database size={13} />
            <span>
              {isEn
                ? 'NOVUX DIGITAL DATA PORTFOLIO · CONSULTING & OUTSOURCING'
                : 'PORTAFOLIO DIGITAL DE DATOS · CONSULTORÍA BI & OUTSOURCING'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-wide leading-tight mb-4">
            {isEn
              ? 'Real Data Architecture, BI Consulting & Outsourcing — Without Mandatory Custom Software Builds'
              : 'Consultoría de Datos, Automatización ETL y Outsourcing — Sin Exigir Desarrollo de Software a Medida'}
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 max-w-4xl leading-relaxed mb-6">
            {isEn
              ? 'Built for Operations Directors, CFOs, and US/LatAm teams who need clean pipelines, automated dashboards, competitor pricing intelligence, or dedicated EST-timezone data outsourcing in 3 to 6 business days.'
              : 'Diseñado para Gerentes Comerciales, CFOs y equipos en Colombia, LATAM y EE. UU. que necesitan limpiar hojas de Excel dispersas, automatizar tableros BI, monitorear precios de competencia o contratar outsourcing de datos en su misma zona horaria (EST/COT).'}
          </p>

          {/* Modalidades de Contratación Rápida (Consultoría + Outsourcing) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-5 border-t border-zinc-800">
            <div className="bg-[#060608]/80 border border-[#C5A059]/25 rounded-sm p-4 flex flex-col justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">
                  {isEn ? 'TURNKEY DATA CONSULTING' : 'CONSULTORÍA LLAVE EN MANO (3–6 DÍAS)'}
                </span>
                <h2 className="text-base font-serif font-bold text-white mt-1">
                  {isEn ? 'Data Radar 72h & ETL/BI Structuring' : 'Radar de Datos 72h & Ordenamiento ETL + BI'}
                </h2>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  {isEn
                    ? 'Fixed-scope delivery: competitor pricing datasets ($290 USD) or full Excel-to-BI automation ($1,200 USD). 50% upfront / 50% on live validation.'
                    : 'Entregas cerradas: Radar de precios/datos en 72h ($750,000 COP / $290 USD) u Ordenamiento ETL + Tablero Gerencial ($2,400,000 COP / $1,200 USD).'}
                </p>
              </div>
              <a
                href={makeWaUrl(
                  isEn
                    ? 'Hi NOVUX, I want to request a turnkey Data Consulting quote from your Data Portfolio.'
                    : 'Hola NOVUX, quiero cotizar una Consultoría de Datos / ETL desde el Portafolio Digital de Datos.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-[#C5A059]/15 hover:bg-[#C5A059] border border-[#C5A059]/60 text-[#FFE066] hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <MessageSquare size={13} />
                <span>{isEn ? 'Request Consulting Quote' : 'Cotizar Consultoría'}</span>
              </a>
            </div>

            <div className="bg-[#060608]/80 border border-emerald-500/35 rounded-sm p-4 flex flex-col justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#FFE066]">
                  {isEn ? 'DEDICATED NEARSHORE OUTSOURCING (EST)' : 'OUTSOURCING / BOLSA DE HORAS DE DATOS'}
                </span>
                <h2 className="text-base font-serif font-bold text-white mt-1">
                  {isEn ? 'Monthly Data Retainers (20h / 40h)' : 'Bolsas Mensuales de Datos (20h / 40h mes)'}
                </h2>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  {isEn
                    ? '20h/mo ($950 USD) or 40h/mo ($1,800 USD) of Python, SQL, BI maintenance, and pipeline engineering — EST timezone overlap, zero payroll overhead.'
                    : '20h/mes ($2,200,000 COP / $950 USD) o 40h/mes ($4,000,000 COP / $1,800 USD) de ingeniería Python, SQL y tableros BI sin costos fijos de nómina.'}
                </p>
              </div>
              <a
                href={makeWaUrl(
                  isEn
                    ? 'Hi NOVUX, I am interested in a monthly Data Outsourcing retainer (20h / 40h).'
                    : 'Hola NOVUX, me interesa cotizar una Bolsa Mensual de Outsourcing de Datos (20h / 40h).'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-emerald-500/15 hover:bg-emerald-400 border border-emerald-500/60 text-emerald-300 hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Layers size={13} />
                <span>{isEn ? 'Inquire About Outsourcing' : 'Cotizar Outsourcing Mensual'}</span>
              </a>
            </div>
          </div>
        </header>

        {/* Grid de los 4 Casos Ejecutivos Verificados */}
        <section aria-label={isEn ? 'Verified Data Case Studies' : 'Casos de Estudio de Datos Verificados'}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {DATA_PORTFOLIO_CASES.map((item) => (
              <article
                key={item.id}
                className="bg-[#0b0b12]/92 border border-[#C5A059]/30 hover:border-[#C5A059]/80 rounded-sm p-6 flex flex-col justify-between gap-5 transition-colors shadow-[0_8px_30px_rgba(0,0,0,0.65)]"
              >
                <div className="space-y-4">
                  {/* Header Caso */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10.5px] font-mono font-bold text-[#FFE066] bg-[#C5A059]/15 border border-[#C5A059]/40 px-2.5 py-0.5 rounded uppercase tracking-wider">
                      {item.code}
                    </span>
                    <span className="text-[10.5px] font-mono text-emerald-400 uppercase tracking-wider">
                      {isEn ? item.modality.en : item.modality.es}
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] font-mono text-zinc-400 mb-1">
                      {isEn ? item.industry.en : item.industry.es}
                    </p>
                    <h2 className="text-lg sm:text-xl font-serif font-bold text-white leading-snug">
                      {isEn ? item.title.en : item.title.es}
                    </h2>
                  </div>

                  {/* Métricas */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {item.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        className="bg-[#060608]/90 border border-zinc-800 rounded-sm p-2.5 text-center"
                      >
                        <div className="text-sm sm:text-base font-mono font-bold text-[#FFE066]">
                          {m.value}
                        </div>
                        <div className="text-[10px] font-mono text-zinc-400 uppercase mt-0.5">
                          {isEn ? m.label.en : m.label.es}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* El Desafío */}
                  <div>
                    <h3 className="text-[11px] font-mono uppercase tracking-widest text-[#C5A059] mb-1">
                      {isEn ? '1. Business Challenge' : '1. Desafío de Negocio'}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {isEn ? item.challenge.en : item.challenge.es}
                    </p>
                  </div>

                  {/* Arquitectura */}
                  <div>
                    <h3 className="text-[11px] font-mono uppercase tracking-widest text-[#C5A059] mb-1.5">
                      {isEn ? '2. Solution Architecture' : '2. Arquitectura de Solución'}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                      {item.architecture.map((step, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5">
                          <span className="px-2 py-1 rounded bg-zinc-900 border border-zinc-700 text-zinc-200">
                            {step}
                          </span>
                          {i < item.architecture.length - 1 && (
                            <span className="text-[#C5A059]">→</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Impacto */}
                  <div className="bg-emerald-950/25 border border-emerald-500/30 rounded-sm p-3 flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-emerald-100/90 leading-relaxed">
                      {isEn ? item.impact.en : item.impact.es}
                    </p>
                  </div>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900/90 border border-zinc-800 text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs del Caso */}
                <div className="flex flex-wrap gap-2.5 pt-4 border-t border-zinc-800/80">
                  {item.liveDemoUrl && (
                    <a
                      href={item.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sfx.playSelect()}
                      className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-[#C5A059]/15 hover:bg-[#C5A059] border border-[#C5A059]/60 text-[#FFE066] hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <BarChart3 size={13} />
                      <span>{isEn ? item.liveDemoLabel?.en : item.liveDemoLabel?.es}</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                  <a
                    href={makeWaUrl(isEn ? item.whatsappPrompt.en : item.whatsappPrompt.es)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sfx.playSelect()}
                    className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-emerald-500/15 hover:bg-emerald-400 border border-emerald-500/60 text-emerald-300 hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <MessageSquare size={13} />
                    <span>{isEn ? 'Request Similar Diagnosis' : 'Solicitar Diagnóstico Similar'}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
