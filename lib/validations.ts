// Contact form validation schema
import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be at most 80 characters."),
  email: z.string().email("Please enter a valid email address."),
  website: z
    .string()
    .optional()
    .refine(
      (val) => !val || val === "" || /^https?:\/\/.+\..+/.test(val),
      "Please enter a valid URL (https://...)."
    ),
  services: z.array(z.string()).min(0),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters.")
    .max(3000, "Message must be at most 3000 characters."),
  honeypot: z.string().max(0, "Bot detected.").optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
