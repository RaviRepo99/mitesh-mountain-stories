import { z } from "zod";

const imageUrlSchema = z
  .string()
  .trim()
  .max(2048)
  .refine((value) => {
    if (!value) return true;

    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password;
    } catch {
      return false;
    }
  }, "Use a secure https image URL.");

export const trekExperienceSchema = z.object({
  id: z.uuid(),
  title: z.string().trim().min(1).max(120),
  location: z.string().trim().min(1).max(120),
  period: z.string().trim().max(80),
  altitude: z.string().trim().max(80),
  duration: z.string().trim().max(80),
  difficulty: z.string().trim().max(80),
  summary: z.string().trim().min(1).max(400),
  story: z.string().trim().min(1).max(12000),
  imageUrl: imageUrlSchema,
  imageAlt: z.string().trim().max(200),
  published: z.boolean(),
});

export const siteContentSchema = z.object({
  homeHeadline: z.string().trim().min(1).max(140),
  homeAccent: z.string().trim().min(1).max(60),
  homeIntro: z.string().trim().min(1).max(500),
  experienceIntro: z.string().trim().min(1).max(500),
  experiences: z.array(trekExperienceSchema).max(100),
});

export type TrekExperience = z.infer<typeof trekExperienceSchema>;
export type SiteContent = z.infer<typeof siteContentSchema>;

export const defaultSiteContent: SiteContent = {
  homeHeadline: "Go higher than you ever believed you could, alongside",
  homeAccent: "Mitesh",
  homeIntro:
    "Private, one-to-one guiding on the great peaks of the Himalaya, and dependable leadership for crews and brands with work to do where the air is thin.",
  experienceIntro:
    "First-hand stories from the trails and high peaks of the Himalaya — told by the people who were there.",
  experiences: [],
};
