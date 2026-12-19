import type { ContactPayload } from './contactValidation';

export interface ContactApiResponse {
  ok: boolean;
  referenceId?: string;
  message?: string;
  error?: string;
  code?: string;
  fieldErrors?: Record<string, string>;
  status?: number;
}

export async function submitContactInquiry(
  payload: ContactPayload,
  fetchImpl: typeof fetch = fetch
): Promise<ContactApiResponse> {
  try {
    const response = await fetchImpl('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    let data: ContactApiResponse | null = null;
    try {
      data = (await response.json()) as ContactApiResponse;
    } catch {
      data = null;
    }

    if (response.ok && data?.ok) {
      return {
        ok: true,
        referenceId: data.referenceId,
        message: data.message || 'Your inquiry has been received.',
        status: response.status,
      };
    }

    return {
      ok: false,
      status: response.status,
      code: data?.code || 'API_ERROR',
      error:
        data?.error ||
        (response.status === 429
          ? 'Too many requests. Please wait a few minutes or contact us directly via WhatsApp or phone.'
          : response.status === 503
          ? 'Email delivery is currently unavailable. Please contact us directly via WhatsApp or phone.'
          : 'Unable to submit your inquiry right now. Your details have been preserved — please try again or use WhatsApp/phone.'),
      fieldErrors: data?.fieldErrors,
    };
  } catch {
    return {
      ok: false,
      status: 0,
      code: 'NETWORK_ERROR',
      error:
        'Could not reach the server. Please check your connection and try again, or contact us directly via WhatsApp or phone.',
    };
  }
}
