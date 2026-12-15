declare const process: {
  env: Record<string, string | undefined>;
};

import { z } from 'zod';

interface VercelRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Please enter a valid email address'),
  company: z.string().trim().max(120).optional().default(''),
  topic: z.string().trim().min(2).max(100),
  message: z.string().trim().min(15, 'Message must be at least 15 characters').max(2000),
  website: z.string().max(0).optional().default(''),
});

const rateBucket = new Map<string, { count: number; resetAt: number }>();

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const rawIp = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  const ip = rawIp?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  const entry = rateBucket.get(ip);
  if (entry && now < entry.resetAt && entry.count >= 5) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }
  rateBucket.set(ip, {
    count: entry && now < entry.resetAt ? entry.count + 1 : 1,
    resetAt: entry && now < entry.resetAt ? entry.resetAt : now + 15 * 60 * 1000,
  });

  let rawBody = req.body;
  if (typeof rawBody === 'string') {
    try {
      rawBody = JSON.parse(rawBody);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload' });
    }
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid form submission', details: parsed.error.flatten() });
  }

  if (parsed.data.website) {
    return res.status(200).json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    return res.status(503).json({
      error: 'Email service is not configured on this server. Please use the direct mailto link.',
    });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: parsed.data.email,
        subject: `[Portfolio] ${parsed.data.topic} — ${parsed.data.name}`,
        text: [
          `Name: ${parsed.data.name}`,
          `Email: ${parsed.data.email}`,
          `Company: ${parsed.data.company || 'N/A'}`,
          `Topic: ${parsed.data.topic}`,
          '',
          parsed.data.message,
        ].join('\n'),
      }),
    });

    if (!response.ok) {
      const errBody = (await response.json().catch(() => ({}))) as { message?: string };
      console.error('Resend API error:', response.status, errBody);
      return res.status(502).json({
        error: errBody.message || 'Upstream email provider rejected the request.',
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Unexpected contact handler error:', err);
    return res.status(500).json({ error: 'Unexpected error sending message.' });
  }
}
