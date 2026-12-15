import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Please enter a valid email address'),
  company: z.string().trim().max(120).optional().default(''),
  topic: z.string().trim().min(2).max(100),
  message: z.string().trim().min(15, 'Message must be at least 15 characters').max(2000),
  website: z.string().max(0).optional().default(''), // honeypot
});

export type ContactPayload = z.infer<typeof contactSchema>;
