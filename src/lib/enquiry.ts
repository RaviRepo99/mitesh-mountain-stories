import { z } from "zod";

export const enquiryTypes = ["guiding", "project", "speaking"] as const;

export const enquirySchema = z.object({
  enquiryType: z.enum(enquiryTypes),
  name: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  message: z.string().trim().min(10, "Please write a few words about your plans").max(4000),
  trap: z.string().max(200).default(""),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
