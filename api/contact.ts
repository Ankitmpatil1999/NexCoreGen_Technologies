/**
 * Vercel Serverless Function: POST /api/contact
 *
 * Handles all website & product demo inquiries securely on the server:
 * - General Business Inquiry
 * - Software Development Inquiry
 * - CampusOne Demo Request
 * - FitCore Demo Request
 * - AdmissionZen Inquiry
 */

const ALLOWED_INQUIRY_TYPES = new Set([
  'General Business Inquiry',
  'Software Development Inquiry',
  'CampusOne Demo Request',
  'FitCore Demo Request',
  'AdmissionZen Inquiry',
]);

const MAX_BODY_BYTES = 16 * 1024; // 16 KB request size limit
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

// Per-instance fallback rate limit store (used when Upstash Redis is not configured)
const memoryRateLimit = new Map<string, { count: number; resetAt: number }>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s\-()]+$/;

interface IncomingReq {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface OutgoingRes {
  status: (code: number) => OutgoingRes;
  setHeader: (name: string, value: string) => void;
  json: (data: unknown) => void;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: IncomingReq): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.length > 0) {
    return realIp.trim();
  }
  return 'unknown';
}

async function checkRateLimit(ip: string): Promise<{ allowed: boolean; retryAfterSec?: number }> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  // Distributed rate limiting when Upstash Redis env vars are configured
  if (upstashUrl && upstashToken) {
    try {
      const key = `ratelimit:contact:${ip}`;
      const incrRes = await fetch(`${upstashUrl}/incr/${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${upstashToken}` },
      });
      if (incrRes.ok) {
        const incrData = (await incrRes.json()) as { result?: number };
        const count = incrData.result ?? 1;
        if (count === 1) {
          await fetch(`${upstashUrl}/pexpire/${encodeURIComponent(key)}/${RATE_LIMIT_WINDOW_MS}`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${upstashToken}` },
          });
        }
        if (count > RATE_LIMIT_MAX) {
          return { allowed: false, retryAfterSec: Math.ceil(RATE_LIMIT_WINDOW_MS / 1000) };
        }
        return { allowed: true };
      }
    } catch {
      // Fall through to in-memory limiter on transient Redis error
    }
  }

  // Fallback in-memory sliding window per warm instance
  const now = Date.now();
  const entry = memoryRateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    memoryRateLimit.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }

  entry.count += 1;
  return { allowed: true };
}

function cleanString(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export default async function handler(req: IncomingReq, res: OutgoingRes) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, code: 'METHOD_NOT_ALLOWED', error: 'Only POST requests are allowed.' });
  }

  // Enforce request size limit
  const contentLengthHeader = req.headers['content-length'];
  const contentLength =
    typeof contentLengthHeader === 'string' ? Number.parseInt(contentLengthHeader, 10) : 0;
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return res.status(413).json({
      ok: false,
      code: 'PAYLOAD_TOO_LARGE',
      error: 'Request payload is too large.',
    });
  }

  let bodyObj: Record<string, unknown>;
  try {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
        return res.status(413).json({ ok: false, code: 'PAYLOAD_TOO_LARGE', error: 'Request payload is too large.' });
      }
      bodyObj = JSON.parse(req.body) as Record<string, unknown>;
    } else if (req.body && typeof req.body === 'object') {
      const serializedSize = Buffer.byteLength(JSON.stringify(req.body), 'utf8');
      if (serializedSize > MAX_BODY_BYTES) {
        return res.status(413).json({ ok: false, code: 'PAYLOAD_TOO_LARGE', error: 'Request payload is too large.' });
      }
      bodyObj = req.body as Record<string, unknown>;
    } else {
      return res.status(400).json({ ok: false, code: 'INVALID_BODY', error: 'Invalid JSON request body.' });
    }
  } catch {
    return res.status(400).json({ ok: false, code: 'INVALID_JSON', error: 'Malformed JSON body.' });
  }

  // Honeypot spam trap: bots fill hidden "website" field
  const honeypot = cleanString(bodyObj.website, 200);
  if (honeypot.length > 0) {
    return res.status(400).json({ ok: false, code: 'SPAM_DETECTED', error: 'Submission rejected.' });
  }

  // Rate limiting
  const clientIp = getClientIp(req);
  const rateCheck = await checkRateLimit(clientIp);
  if (!rateCheck.allowed) {
    if (rateCheck.retryAfterSec) {
      res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
    }
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many inquiries submitted recently. Please wait a few minutes or contact us via WhatsApp.',
    });
  }

  // Server-side field validation
  const inquiryType = cleanString(bodyObj.inquiryType, 80);
  const fullName = cleanString(bodyObj.fullName, 120);
  const email = cleanString(bodyObj.email, 160);
  const phone = cleanString(bodyObj.phone, 30);
  const organization = cleanString(bodyObj.organization, 160);
  const service = cleanString(bodyObj.service, 100);
  const budget = cleanString(bodyObj.budget, 80);
  const description = cleanString(bodyObj.description, 3000);
  const privacyConsent = bodyObj.privacyConsent === true;

  const fieldErrors: Record<string, string> = {};

  if (!ALLOWED_INQUIRY_TYPES.has(inquiryType)) {
    fieldErrors.inquiryType = 'Invalid inquiry type.';
  }
  if (fullName.length < 2) {
    fieldErrors.fullName = 'Full name must be at least 2 characters.';
  }
  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = 'Please provide a valid email address.';
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (!PHONE_REGEX.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    fieldErrors.phone = 'Please provide a valid 10 to 15 digit phone number.';
  }
  if (!privacyConsent) {
    fieldErrors.privacyConsent = 'Privacy consent is required.';
  }

  if (
    inquiryType === 'General Business Inquiry' ||
    inquiryType === 'Software Development Inquiry'
  ) {
    if (!service) fieldErrors.service = 'Required service must be selected.';
    if (!budget) fieldErrors.budget = 'Estimated budget must be selected.';
    if (description.length < 10) {
      fieldErrors.description = 'Project description must be at least 10 characters.';
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      error: 'Please correct the highlighted fields and try again.',
      fieldErrors,
    });
  }

  // Check email provider configuration — NEVER simulate success if unconfigured
  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!resendApiKey || !toEmail || !fromEmail) {
    return res.status(503).json({
      ok: false,
      code: 'EMAIL_NOT_CONFIGURED',
      error:
        'Automated email delivery is not configured on the server yet. Your details are preserved — please reach out directly via WhatsApp or phone.',
    });
  }

  // Extract optional metadata safely
  const metadataRows: Array<[string, string]> = [];
  if (bodyObj.metadata && typeof bodyObj.metadata === 'object' && !Array.isArray(bodyObj.metadata)) {
    for (const [k, v] of Object.entries(bodyObj.metadata as Record<string, unknown>).slice(0, 10)) {
      const cleanKey = cleanString(k, 60);
      const cleanVal = cleanString(v, 300);
      if (cleanKey && cleanVal) {
        metadataRows.push([cleanKey, cleanVal]);
      }
    }
  }

  const referenceId = `NCG-${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  const tableRows: Array<[string, string]> = [
    ['Reference ID', referenceId],
    ['Inquiry Type', inquiryType],
    ['Full Name', fullName],
    ['Email', email],
    ['Phone', phone],
    ...(organization ? [['Company / Institution', organization] as [string, string]] : []),
    ...(service ? [['Required Service', service] as [string, string]] : []),
    ...(budget ? [['Estimated Budget', budget] as [string, string]] : []),
    ...metadataRows,
    ...(description ? [['Project Description', description] as [string, string]] : []),
    ['Submitted At (UTC)', submittedAt],
  ];

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #0F172A;">
      <h2 style="color: #071A3A; border-bottom: 2px solid #1769E0; padding-bottom: 8px;">
        New ${escapeHtml(inquiryType)}
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
        ${tableRows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding: 8px 12px; border: 1px solid #E2E8F0; background: #F8FAFC; font-weight: 700; width: 34%; vertical-align: top;">
              ${escapeHtml(label)}
            </td>
            <td style="padding: 8px 12px; border: 1px solid #E2E8F0; white-space: pre-wrap;">
              ${escapeHtml(value)}
            </td>
          </tr>`
          )
          .join('')}
      </table>
    </div>
  `;

  const recipients = toEmail
    .split(',')
    .map((addr) => addr.trim())
    .filter((addr) => EMAIL_REGEX.test(addr));

  if (recipients.length === 0) {
    return res.status(503).json({
      ok: false,
      code: 'EMAIL_NOT_CONFIGURED',
      error: 'Server recipient email configuration is invalid.',
    });
  }

  try {
    const providerRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: recipients,
        reply_to: email,
        subject: `[${inquiryType}] ${fullName}${organization ? ` — ${organization}` : ''} (${referenceId})`,
        html: htmlBody,
      }),
    });

    if (!providerRes.ok) {
      return res.status(502).json({
        ok: false,
        code: 'EMAIL_DELIVERY_FAILED',
        error: 'We could not deliver your inquiry right now. Please try again shortly or contact us via WhatsApp.',
      });
    }

    return res.status(200).json({
      ok: true,
      referenceId,
      message: 'Your inquiry has been submitted successfully.',
    });
  } catch {
    return res.status(502).json({
      ok: false,
      code: 'EMAIL_DELIVERY_FAILED',
      error: 'Temporary email service error. Please try again or contact us via WhatsApp.',
    });
  }
}
