import { z } from 'zod';

const SINGLE_LINE = /^[^\r\n]*$/;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be 100 characters or fewer')
    .regex(SINGLE_LINE, 'Name must be on one line'),
  email: z
    .email('Please enter a valid email address')
    .max(254, 'Email must be 254 characters or fewer'),
  company: z
    .string()
    .trim()
    .max(200, 'Company must be 200 characters or fewer')
    .regex(SINGLE_LINE, 'Company must be on one line')
    .optional(),
  projectType: z.enum(
    ['ios', 'android', 'cross-platform', 'consultation', 'other'],
    'Please select a project type',
  ),
  budget: z.enum(['10k-25k', '25k-50k', '50k-100k', '100k+'], 'Please select a budget range'),
  timeline: z.enum(
    ['asap', '1-3-months', '3-6-months', '6-12-months', 'flexible'],
    'Please select a timeline',
  ),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters')
    .max(5000, 'Message must be 5,000 characters or fewer'),
  consent: z.boolean().refine((val) => val === true, 'You must agree to the privacy policy'),
  // Honeypot: hidden from people, so only automated submissions fill it in.
  website: z.string().max(200).optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const projectTypeLabels: Record<ContactFormData['projectType'], string> = {
  ios: 'iOS App',
  android: 'Android App',
  'cross-platform': 'Cross-Platform App',
  consultation: 'Consultation',
  other: 'Other',
};

export const budgetLabels: Record<ContactFormData['budget'], string> = {
  '10k-25k': '£10k - £25k',
  '25k-50k': '£25k - £50k',
  '50k-100k': '£50k - £100k',
  '100k+': '£100k+',
};

export const timelineLabels: Record<ContactFormData['timeline'], string> = {
  asap: 'ASAP',
  '1-3-months': '1-3 months',
  '3-6-months': '3-6 months',
  '6-12-months': '6-12 months',
  flexible: 'Flexible',
};
