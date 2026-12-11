import type { InquiryPayload, InquiryResponse } from '../types/content';

const DEFAULT_CONTACT_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzMG1CTOzrwy_KK4fZ_kG_RadGKdh-kEtUyNsF2-hQl2UJzchRvMffl4jpink6HkRIE3Q/exec';

const SUBMIT_TIMEOUT_MS = 15000;

function resolveContactEndpoint(): string {
  const configured = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
  return configured || DEFAULT_CONTACT_ENDPOINT;
}

/**
 * Submit a client project inquiry to the private Apps Script endpoint.
 */
export async function submitInquiry(payload: InquiryPayload): Promise<void> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  try {
    // text/plain keeps this a simple CORS request without an OPTIONS preflight.
    const response = await fetch(resolveContactEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const result = (await response.json().catch(() => null)) as InquiryResponse | null;
    if (!response.ok || !result?.ok) {
      throw new Error(result?.error || 'Unable to save inquiry.');
    }
  } finally {
    window.clearTimeout(timeoutId);
  }
}
