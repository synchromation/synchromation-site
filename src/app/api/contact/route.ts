import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/contact';
import { sendEnquiryEmail } from '@/lib/contact-mail';

const MAX_BODY_LENGTH = 20_000;

export async function POST(request: Request): Promise<NextResponse> {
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
