import type { IncomingMessage, ServerResponse } from 'http';

interface LeadPayload {
  name?: string;
  companyName?: string;
  company?: string;
  email?: string;
  serviceChoice?: string;
  serviceLabel?: string;
  interest?: string;
  origen?: string;
  fecha?: string;
  honeypot?: string;
  lang?: string;
  sourcePath?: string;
  utm?: {
    source?: string;
    medium?: string;
    campaign?: string;
  };
  habeasDataAccepted?: boolean;
  timestamp?: string;
}

type VercelReq = IncomingMessage & {
  body?: LeadPayload | string;
  method?: string;
};

type VercelRes = ServerResponse & {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
};

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  let body: LeadPayload = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  } catch {
    res.status(400).json({ error: 'Invalid JSON payload' });
    return;
  }

  // Filtro silencioso anti-spam (honeypot)
  if ((body.honeypot || '').trim() !== '') {
    res.status(200).json({ captured: true, forwarded: false, sheets_forwarded: false });
    return;
  }

  const cleanName = (body.name || body.companyName || '').trim();
  const companyName = (body.companyName || body.company || cleanName).trim();
  const email = (body.email || '').trim();
  const serviceChoice = (body.serviceChoice || body.interest || 'CUSTOM').trim();
  const isRadarForm = Boolean(body.origen && body.name);

  if (!companyName || !email || (!body.habeasDataAccepted && !isRadarForm)) {
    res.status(400).json({
      error: 'Missing required fields (companyName/name, email, habeasDataAccepted)',
    });
    return;
  }

  const normalizedLead = {
    name: cleanName || companyName,
    company_name: companyName,
    company: companyName,
    email,
    service_choice: serviceChoice,
    service_label: (body.serviceLabel || serviceChoice).trim(),
    interest: (body.interest || body.serviceLabel || serviceChoice).trim(),
    origen: (body.origen || body.sourcePath || 'www.novuxops.com').trim(),
    fecha: body.fecha || new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' }),
    lang: body.lang === 'en' ? 'en' : 'es',
    source_path: (body.sourcePath || '/').trim(),
    utm_source: body.utm?.source || null,
    utm_medium: body.utm?.medium || null,
    utm_campaign: body.utm?.campaign || null,
    habeas_data_accepted: true,
    received_at: body.timestamp || new Date().toISOString(),
  };

  let forwarded = false;
  let sheetsForwarded = false;
  const webhookUrl = process.env.SALES_COPILOT_WEBHOOK_URL;
  const webhookSecret = process.env.NOVUX_WEBHOOK_SECRET || '';
  const googleSheetsUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(webhookSecret ? { 'X-Novux-Webhook-Secret': webhookSecret } : {}),
        },
        body: JSON.stringify(normalizedLead),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      forwarded = upstream.ok;
    } catch {
      forwarded = false;
    }
  }

  if (googleSheetsUrl && googleSheetsUrl.startsWith('https://')) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const sheetsRes = await fetch(googleSheetsUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(normalizedLead),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      sheetsForwarded = sheetsRes.ok || sheetsRes.status === 302;
    } catch {
      sheetsForwarded = false;
    }
  }

  console.info('[NOVUX_WEB_LEAD]', JSON.stringify({ ...normalizedLead, forwarded, sheetsForwarded }));

  res.status(200).json({
    captured: true,
    forwarded,
    sheets_forwarded: sheetsForwarded,
    service_choice: normalizedLead.service_choice,
  });
}
