import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).').max(80),
  email: z.string().trim().email('Please enter a valid email address.').max(120),
  subject: z.string().trim().min(2, 'Please add a short subject.').max(120),
  message: z
    .string()
    .trim()
    .min(20, 'Please write a message of at least 20 characters.')
    .max(4000),
  // Honeypot: must stay empty. Real visitors never see or fill this field.
  company: z.string().max(0).optional().default('')
});

export type ContactInput = z.infer<typeof contactSchema>;
