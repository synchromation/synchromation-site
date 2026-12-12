import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/contact';
import { sendEnquiryEmail } from '@/lib/contact-mail';
import { createRateLimiter } from '@/lib/rate-limit';

const MAX_BODY_LENGTH = 20_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const checkRateLimit = createRateLimiter({
  limit: MAX_REQUESTS_PER_WINDOW,
  windowMs: RATE_LIMIT_WINDOW_MS,
});

function readClientAddress(request: Request): string {
  // Vercel replaces any x-forwarded-for a visitor sends with their real address.
  // Requests without the header (local development) share one allowance.
  const forwardedFor = request.headers.get('x-forwarded-for');
  return forwardedFor?.split(',')[0]?.trim() || 'unknown';
}

export async function POST(request: Request): Promise<NextResponse> {
  const rateLimit = checkRateLimit(readClientAddress(request));
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many enquiries. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } },
    );
  }

  const body = await request.text();
  if (body.length > MAX_BODY_LENGTH) {
    return NextResponse.json({ error: 'Enquiry is too long' }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: 'Enquiry is not valid JSON' }, { status: 400 });
  }

  const result = contactSchema.safeParse(payload);
  if (!result.success) {
    return NextResponse.json({ error: 'Enquiry is not valid' }, { status: 400 });
  }

  // A filled honeypot means an automated submission: report success, send nothing.
  if (result.data.website) {
    return NextResponse.json({ ok: true });
  }

  try {
    await sendEnquiryEmail(result.data);
  } catch (error) {
    console.error('Contact enquiry could not be sent:', error);
    return NextResponse.json({ error: 'Enquiry could not be sent' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
