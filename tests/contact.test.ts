import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactPayload, isValidEmail, isValidPhone } from '../src/lib/contactValidation.ts';
import { submitContactInquiry } from '../src/lib/contactApi.ts';
import handler from '../api/contact.ts';

function createMockRes() {
  let statusCode = 200;
  const headers: Record<string, string> = {};
  let jsonBody: unknown = null;

  const res = {
    status(code: number) {
      statusCode = code;
      return res;
    },
    setHeader(name: string, value: string) {
      headers[name.toLowerCase()] = value;
    },
    json(data: unknown) {
      jsonBody = data;
    },
  };

  return {
    res,
    getStatus: () => statusCode,
    getHeaders: () => headers,
    getBody: () => jsonBody as Record<string, unknown>,
  };
}

test('contactValidation: accepts valid homepage inquiry with all required fields', () => {
  const result = validateContactPayload(
    {
      inquiryType: 'Software Development Inquiry',
      fullName: 'Rahul Sharma',
      email: 'rahul@example.com',
      phone: '+91 98765 43210',
      organization: 'Acme Tech',
      service: 'Web Development',
      budget: '₹1,50,000 - ₹5,00,000',
      description: 'We need a custom multi-tenant SaaS web portal for our team.',
      privacyConsent: true,
    },
    { requireServiceAndBudget: true, requireDescription: true }
  );

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('contactValidation: rejects invalid email, invalid phone, missing service/budget, and missing consent', () => {
  assert.equal(isValidEmail('bad-email'), false);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone('abcdefghij'), false);

  const result = validateContactPayload(
    {
      inquiryType: 'Software Development Inquiry',
      fullName: 'A',
      email: 'not-an-email',
      phone: '12345',
      service: '',
      budget: '',
      description: 'short',
      privacyConsent: false,
    },
    { requireServiceAndBudget: true, requireDescription: true }
  );

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.service);
  assert.ok(result.errors.budget);
  assert.ok(result.errors.description);
  assert.ok(result.errors.privacyConsent);
});

test('contactApi: returns ok:true only on confirmed 200 API response', async () => {
  const mockFetch = (async () =>
    ({
      ok: true,
      status: 200,
      json: async () => ({ ok: true, referenceId: 'NCG-TEST1', message: 'Confirmed' }),
    }) as unknown as Response) as typeof fetch;

  const res = await submitContactInquiry(
    {
      inquiryType: 'CampusOne Demo Request',
      fullName: 'Dr. Sharma',
      email: 'dean@college.edu.in',
      phone: '+91 9876543210',
      organization: 'State Engineering College',
      privacyConsent: true,
    },
    mockFetch
  );

  assert.equal(res.ok, true);
  assert.equal(res.referenceId, 'NCG-TEST1');
});

test('contactApi: returns ok:false on 503 unconfigured email provider or network error', async () => {
  const mock503 = (async () =>
    ({
      ok: false,
      status: 503,
      json: async () => ({
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        error: 'Email delivery is not configured.',
      }),
    }) as unknown as Response) as typeof fetch;

  const res503 = await submitContactInquiry(
    {
      inquiryType: 'FitCore Demo Request',
      fullName: 'Vikram Singh',
      email: 'vikram@gym.in',
      phone: '9876543210',
      organization: 'Iron Gym',
      privacyConsent: true,
    },
    mock503
  );

  assert.equal(res503.ok, false);
  assert.equal(res503.status, 503);
  assert.equal(res503.code, 'EMAIL_NOT_CONFIGURED');

  const mockNetworkFail = (async () => {
    throw new Error('ECONNREFUSED');
  }) as unknown as typeof fetch;

  const resNet = await submitContactInquiry(
    {
      inquiryType: 'AdmissionZen Inquiry',
      fullName: 'Priya Patel',
      email: 'priya@academy.in',
      phone: '9876543210',
      description: 'Need WhatsApp broadcast integration for 5000 leads.',
      privacyConsent: true,
    },
    mockNetworkFail
  );

  assert.equal(resNet.ok, false);
  assert.equal(resNet.code, 'NETWORK_ERROR');
});

test('POST /api/contact: rejects non-POST, honeypot spam, and invalid fields', async () => {
  const getMock = createMockRes();
  await handler({ method: 'GET', headers: {} }, getMock.res);
  assert.equal(getMock.getStatus(), 405);

  const spamMock = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '10.0.0.1' },
      body: {
        inquiryType: 'General Business Inquiry',
        fullName: 'Bot User',
        email: 'bot@spam.test',
        phone: '9876543210',
        service: 'Web Development',
        budget: 'Under ₹50,000',
        description: 'Spam message body here',
        privacyConsent: true,
        website: 'https://spam-link.example',
      },
    },
    spamMock.res
  );
  assert.equal(spamMock.getStatus(), 400);
  assert.equal(spamMock.getBody().code, 'SPAM_DETECTED');

  const invalidMock = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '10.0.0.2' },
      body: {
        inquiryType: 'CampusOne Demo Request',
        fullName: 'A',
        email: 'bad',
        phone: '123',
        privacyConsent: false,
      },
    },
    invalidMock.res
  );
  assert.equal(invalidMock.getStatus(), 400);
  assert.equal(invalidMock.getBody().code, 'VALIDATION_ERROR');
});

test('POST /api/contact: returns honest 503 when email provider env vars are missing', async () => {
  const savedKey = process.env.RESEND_API_KEY;
  delete process.env.RESEND_API_KEY;

  const mock = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': '10.0.0.3' },
      body: {
        inquiryType: 'CampusOne Demo Request',
        fullName: 'Dr. Deshmukh',
        email: 'principal@college.edu.in',
        phone: '+91 9876543210',
        organization: 'Nagpur Institute of Tech',
        privacyConsent: true,
      },
    },
    mock.res
  );

  if (savedKey !== undefined) process.env.RESEND_API_KEY = savedKey;

  assert.equal(mock.getStatus(), 503);
  assert.equal(mock.getBody().ok, false);
  assert.equal(mock.getBody().code, 'EMAIL_NOT_CONFIGURED');
});

test('POST /api/contact: enforces rate limit after 5 requests from same IP', async () => {
  const ip = '10.99.99.99';
  delete process.env.RESEND_API_KEY;

  for (let i = 0; i < 5; i++) {
    const m = createMockRes();
    await handler(
      {
        method: 'POST',
        headers: { 'x-forwarded-for': ip },
        body: {
          inquiryType: 'FitCore Demo Request',
          fullName: 'Test Owner',
          email: 'owner@gym.in',
          phone: '9876543210',
          privacyConsent: true,
        },
      },
      m.res
    );
    assert.equal(m.getStatus(), 503);
  }

  const blocked = createMockRes();
  await handler(
    {
      method: 'POST',
      headers: { 'x-forwarded-for': ip },
      body: {
        inquiryType: 'FitCore Demo Request',
        fullName: 'Test Owner',
        email: 'owner@gym.in',
        phone: '9876543210',
        privacyConsent: true,
      },
    },
    blocked.res
  );
  assert.equal(blocked.getStatus(), 429);
  assert.equal(blocked.getBody().code, 'RATE_LIMITED');
});
