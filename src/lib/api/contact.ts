import type { ContactFormData } from '@/lib/contact';

/** Posts an enquiry to the site's contact endpoint. Rejects if it was not accepted. */
export async function submitEnquiry(data: ContactFormData, signal?: AbortSignal): Promise<void> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    signal,
  });

  if (!response.ok) {
    throw new Error(`Enquiry was not sent (HTTP ${response.status})`);
  }
}
