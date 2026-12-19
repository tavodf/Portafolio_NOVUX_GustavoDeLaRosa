import { useState } from 'react';
import {
  CheckCircle2, Send, ArrowUpRight, MessageSquare
} from 'lucide-react';
import { sfx } from '../utils/soundEffects';
import { getWhatsAppUrl } from '../data';
import { useLanguage } from '../context/LanguageContext';

export function ConversionAndLegalSection() {
  const { lang } = useLanguage();
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceChoice, setServiceChoice] = useState('NVX-CAT-01');
  const [habeasDataAccepted, setHabeasDataAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [crmSynced, setCrmSynced] = useState(false);

  const packLabels: Record<string, { es: string; en: string }> = {
    'NVX-CAT-01': {
      es: 'NVX-CAT-01 · Radar de Datos 72h — ARES ($750k COP / $290 USD)',
      en: 'NVX-CAT-01 · 72h Data Radar — ARES ($290 USD / $750k COP)',
    },
    'NVX-CAT-02': {
      es: 'NVX-CAT-02 · Pipeline de Extracción a Medida — ARES ($2.2M COP / $950 USD)',
      en: 'NVX-CAT-02 · Custom Extraction Pipeline — ARES ($950 USD / $2.2M COP)',
    },
    'NVX-CAT-03': {
      es: 'NVX-CAT-03 · Ordenamiento & Estructuración de Datos — ETL/BI ($2.4M COP / $1,200 USD)',
      en: 'NVX-CAT-03 · Data Structuring & Cleaning — ETL/BI ($1,200 USD / $2.4M COP)',
    },
    'NVX-CAT-04': {
      es: 'NVX-CAT-04 · Inteligencia de Mercado & Precios — PCD ($2.2M COP / $1,100 USD)',
      en: 'NVX-CAT-04 · Market & Pricing Intelligence — PCD ($1,100 USD / $2.2M COP)',
    },
    'NVX-CAT-05': {
      es: 'NVX-CAT-05 · Inteligencia Territorial & SECOP II — CPC ($1.5M Dossier / $7.5M Plataforma / $2,500 USD)',
      en: 'NVX-CAT-05 · Territorial & SECOP II Intelligence — CPC ($2,500 USD)',
    },
    'NVX-CAT-06': {
      es: 'NVX-CAT-06 · Control Operativo Territorial 3D — COT ($3.8M COP / $1,650 USD)',
      en: 'NVX-CAT-06 · 3D Territorial Operations Control — COT ($1,650 USD / $3.8M COP)',
    },
  };

  const selectedLabel =
    packLabels[serviceChoice]?.[lang === 'en' ? 'en' : 'es'] || serviceChoice;

  const whatsAppMessage =
    lang === 'en'
      ? `Hello NOVUX, I am reaching out from ${companyName || 'Interested Company'} (${email}). I would like to start a B2B inquiry regarding ${selectedLabel}.`
      : `Hola NOVUX, soy de la empresa ${companyName || 'Interesada'} (${email}). Deseo iniciar contacto comercial para el servicio: ${selectedLabel}.`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!habeasDataAccepted) {
      alert(
        lang === 'en'
          ? 'You must accept the Data Processing Policy (Law 1581 of 2012) to continue.'
          : 'Debe aceptar la Política de Tratamiento de Datos (Ley 1581 de 2012) para continuar.'
      );
      return;
    }

    sfx.playPowerUp();
    setIsSubmitting(true);

    // Captura UTM si el visitante llegó desde campaña o artículo compartido
    const params = new URLSearchParams(window.location.search);
    const utm = {
      source: params.get('utm_source') || undefined,
      medium: params.get('utm_medium') || undefined,
      campaign: params.get('utm_campaign') || undefined,
    };

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          email,
          serviceChoice,
          serviceLabel: selectedLabel,
          lang,
          sourcePath: window.location.pathname,
          utm,
          habeasDataAccepted,
          timestamp: new Date().toISOString(),
        }),
      });
      if (response.ok) {
        const data = await response.json();
        setCrmSynced(Boolean(data?.forwarded || data?.captured));
      }
    } catch {
      // No bloqueamos al visitante si /api/lead no está activo en preview estático
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      window.open(getWhatsAppUrl(whatsAppMessage), '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section className="w-full max-w-2xl mx-auto my-12">
      {/* Formulario Radar de Cotización Inmediata */}
      <div className="bg-[#0b0b12] border border-[#C5A059]/40 rounded-xl p-6 sm:p-8 shadow-2xl relative">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
            <div>
              <span className="text-xs font-mono text-[#C5A059] block uppercase tracking-wider">
                {lang === 'en' ? 'LET’S TALK ABOUT YOUR PROJECT' : 'HABLEMOS DE TU PROYECTO'}
              </span>
              <h3 className="text-lg font-bold text-white font-serif">
                {lang === 'en' ? 'Get a Clear Proposal in Under 24 Hours' : 'Recibe una Propuesta Clara en Menos de 24 Horas'}
              </h3>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/50 flex items-center justify-center text-[#FFE066]">
              <MessageSquare size={16} />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            <div>
              <label className="text-zinc-300 block mb-1">
                {lang === 'en' ? 'Company / Contact Name:' : 'Nombre de la Empresa / Contacto:'}
              </label>
              <input
                type="text"
                required
                placeholder={lang === 'en' ? 'E.g., Andean Logistics Corp. / Carlos Ramos' : 'Ej: Distribuidora Andina S.A.S. / Carlos Ramos'}
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full bg-black/80 border border-zinc-800 focus:border-[#C5A059] text-zinc-100 rounded px-3 py-2.5 outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-zinc-300 block mb-1">
                {lang === 'en' ? 'Corporate Email:' : 'Correo Corporativo:'}
              </label>
              <input
                type="email"
                required
                placeholder={lang === 'en' ? 'carlos@yourcompany.com' : 'carlos@tuempresa.com'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/80 border border-zinc-800 focus:border-[#C5A059] text-zinc-100 rounded px-3 py-2.5 outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-zinc-300 block mb-1">
                {lang === 'en' ? 'What do you need help with?' : '¿Qué solución te interesa?'}
              </label>
              <select
                value={serviceChoice}
                onChange={(e) => setServiceChoice(e.target.value)}
                className="w-full bg-black/80 border border-zinc-800 focus:border-[#C5A059] text-zinc-100 rounded px-3 py-2.5 outline-none transition-colors"
              >
                <option value="NVX-CAT-01">
                  {packLabels['NVX-CAT-01'][lang === 'en' ? 'en' : 'es']}
                </option>
                <option value="NVX-CAT-02">
                  {packLabels['NVX-CAT-02'][lang === 'en' ? 'en' : 'es']}
                </option>
                <option value="NVX-CAT-03">
                  {packLabels['NVX-CAT-03'][lang === 'en' ? 'en' : 'es']}
                </option>
                <option value="NVX-CAT-04">
                  {packLabels['NVX-CAT-04'][lang === 'en' ? 'en' : 'es']}
                </option>
                <option value="NVX-CAT-05">
                  {packLabels['NVX-CAT-05'][lang === 'en' ? 'en' : 'es']}
                </option>
                <option value="NVX-CAT-06">
                  {packLabels['NVX-CAT-06'][lang === 'en' ? 'en' : 'es']}
                </option>
              </select>
            </div>

            {/* Checkbox Obligatorio Ley 1581 de 2012 */}
            <div className="pt-2 border-t border-zinc-800/80">
              <label className="flex items-start gap-2.5 cursor-pointer text-[11px] text-zinc-400 font-sans leading-relaxed">
                <input
                  type="checkbox"
                  checked={habeasDataAccepted}
                  onChange={(e) => setHabeasDataAccepted(e.target.checked)}
                  className="mt-0.5 accent-[#C5A059] rounded cursor-pointer"
                />
                {lang === 'en' ? (
                  <span>
                    I authorize the processing of my contact details in accordance with <strong className="text-zinc-200">Data Protection Law 1581 of 2012</strong> and the Information Processing Policy (PTI) of NOVUX (Gustavo Alberto De La Rosa Flórez — Natural Person with RUT) exclusively for quoting and commercial communication purposes.
                  </span>
                ) : (
                  <span>
                    Autorizo el tratamiento de mis datos de contacto conforme a la <strong className="text-zinc-200">Ley 1581 de 2012</strong> de la República de Colombia y la Política de Tratamiento de Información (PTI) de NOVUX (Gustavo Alberto De La Rosa Flórez — Persona Natural con RUT) para fines exclusivos de cotización y relacionamiento comercial.
                  </span>
                )}
              </label>
            </div>

            <button
              type="submit"
              disabled={!habeasDataAccepted || isSubmitting}
              className={`w-full py-3 px-4 rounded font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                habeasDataAccepted && !isSubmitting
                  ? 'bg-[#C5A059] hover:bg-[#FFE066] text-black shadow-[0_0_20px_rgba(197,160,89,0.4)] animate-pulse'
                  : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
              }`}
            >
              <Send size={13} />
              <span>
                {isSubmitting
                  ? lang === 'en'
                    ? 'Registering Inquiry...'
                    : 'Registrando Solicitud...'
                  : lang === 'en'
                    ? 'Start Conversation on WhatsApp'
                    : 'Iniciar Conversación por WhatsApp'}
              </span>
            </button>
          </form>

          {submitted && (
            <div className="mt-4 p-3 rounded bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-mono space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="shrink-0" />
                <span>
                  {crmSynced
                    ? lang === 'en'
                      ? 'Inquiry logged in NOVUX CRM. Redirecting to corporate WhatsApp...'
                      : 'Solicitud registrada en NOVUX CRM. Redirigiendo a WhatsApp corporativo...'
                    : lang === 'en'
                      ? 'Redirecting to corporate WhatsApp with your pre-filled inquiry...'
                      : 'Redirigiendo a WhatsApp corporativo con su solicitud pre-llenada...'}
                </span>
              </div>
              <a
                href={getWhatsAppUrl(whatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-[#FFE066] hover:underline"
              >
                <span>{lang === 'en' ? 'Open WhatsApp manually if popup was blocked' : 'Abrir WhatsApp manualmente si el navegador bloqueó la ventana'}</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          )}
      </div>
    </section>
  );
}
