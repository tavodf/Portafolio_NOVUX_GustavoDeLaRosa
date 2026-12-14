import type { IncomingMessage, ServerResponse } from 'http';

interface LeadPayload {
  companyName?: string;
  email?: string;
  serviceChoice?: string;
  serviceLabel?: string;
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

  const companyName = (body.companyName || '').trim();
  const email = (body.email || '').trim();
  const serviceChoice = (body.serviceChoice || 'CUSTOM').trim();

  if (!companyName || !email || !body.habeasDataAccepted) {
    res.status(400).json({
      error: 'Missing required fields (companyName, email, habeasDataAccepted)',
    });
    return;
  }

  const normalizedLead = {
    company_name: companyName,
    email,
    service_choice: serviceChoice,
    service_label: (body.serviceLabel || serviceChoice).trim(),
    lang: body.lang === 'en' ? 'en' : 'es',
    source_path: (body.sourcePath || '/').trim(),
    utm_source: body.utm?.source || null,
    utm_medium: body.utm?.medium || null,
    utm_campaign: body.utm?.campaign || null,
    habeas_data_accepted: true,
    received_at: body.timestamp || new Date().toISOString(),
  };

  let forwarded = false;
  const webhookUrl = process.env.SALES_COPILOT_WEBHOOK_URL;
  const webhookSecret = process.env.NOVUX_WEBHOOK_SECRET || '';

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

  console.info('[NOVUX_WEB_LEAD]', JSON.stringify({ ...normalizedLead, forwarded }));

  res.status(200).json({
    captured: true,
    forwarded,
    service_choice: normalizedLead.service_choice,
  });
}
