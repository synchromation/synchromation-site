import { createTransport } from 'nodemailer';
import { budgetLabels, projectTypeLabels, timelineLabels } from '@/lib/contact';
import type { ContactFormData } from '@/lib/contact';

const DEFAULT_SMTP_HOST = 'smtp.gmail.com';
const DEFAULT_SMTP_PORT = 465;
const DEFAULT_RECIPIENT = 'hello@synchromation.com';
const SMTP_TIMEOUT_MS = 8000;

type MailConfig = {
  host: string;
  port: number;
  user: string;
  password: string;
  recipient: string;
};

function readMailConfig(): MailConfig {
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_APP_PASSWORD;
  if (!user || !password) {
    throw new Error('SMTP_USER and SMTP_APP_PASSWORD must both be set to send enquiries');
  }

  const port = Number(process.env.SMTP_PORT ?? DEFAULT_SMTP_PORT);
  if (!Number.isInteger(port) || port <= 0) {
    throw new Error('SMTP_PORT must be a positive whole number');
  }

  return {
    host: process.env.SMTP_HOST || DEFAULT_SMTP_HOST,
    port,
    user,
    password,
    recipient: process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT,
  };
}

function formatEnquiry(enquiry: ContactFormData): string {
  return [
    'New enquiry from the synchromation.com contact form',
    '',
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Company: ${enquiry.company || 'Not given'}`,
    `Project type: ${projectTypeLabels[enquiry.projectType]}`,
    `Budget: ${budgetLabels[enquiry.budget]}`,
    `Timeline: ${timelineLabels[enquiry.timeline]}`,
    '',
    'Message:',
    enquiry.message,
  ].join('\n');
}

/** Emails one validated enquiry to the site owner. Rejects if it cannot be handed to the mail server. */
export async function sendEnquiryEmail(enquiry: ContactFormData): Promise<void> {
  const config = readMailConfig();

  const transport = createTransport({
    host: config.host,
    port: config.port,
    // Port 465 is TLS from the first byte; other ports upgrade with STARTTLS when offered.
    secure: config.port === 465,
    auth: { user: config.user, pass: config.password },
    connectionTimeout: SMTP_TIMEOUT_MS,
    greetingTimeout: SMTP_TIMEOUT_MS,
    socketTimeout: SMTP_TIMEOUT_MS,
  });

  await transport.sendMail({
    from: { name: 'Synchromation website', address: config.user },
    to: config.recipient,
    replyTo: { name: enquiry.name, address: enquiry.email },
    subject: `New enquiry from ${enquiry.name.replace(/[\r\n]+/g, ' ')}`,
    text: formatEnquiry(enquiry),
  });
}
