import { z } from "zod";
import { moduleIds } from "@/config/modules";

export const privacyVersion = "prelaunch-v1";

const optionalString = (label: string) => z.string().trim().max(100, `${label} must be 100 characters or fewer.`).optional();

export const waitlistSchema = z.object({
  email: z.string().trim().toLowerCase().max(254, "Enter a valid email address.").pipe(z.email("Enter a valid email address.")),
  role: optionalString("Role"),
  company: optionalString("Company"),
  module: z.union([z.enum(moduleIds), z.literal("")]).optional(),
  consent: z.boolean().refine((value) => value, "Consent is required to join the waitlist."),
  website: z.string().max(0).optional(),
}).strict();

export type WaitlistInput = z.infer<typeof waitlistSchema>;
