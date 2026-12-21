import { describe, expect, it } from "vitest";

import {
  defaultSiteContent,
  parseStoredSiteContent,
  siteContentSchema,
} from "@/lib/site-content-schema";

const experience = {
  id: "c727b2e2-a638-4b9e-88eb-af04080cf2c8",
  title: "Annapurna trail",
  location: "Annapurna, Nepal",
  period: "",
  altitude: "",
  duration: "",
  difficulty: "",
  summary: "A first-hand trek story.",
  story: "A story from the trail.",
  imageUrl: "",
  imageAlt: "",
  published: false,
};

describe("site content validation", () => {
  it("accepts the default website content and secure image URLs", () => {
    const result = siteContentSchema.safeParse({
      ...defaultSiteContent,
      experiences: [{ ...experience, imageUrl: "https://images.example.com/trek.jpg" }],
    });

    expect(result.success).toBe(true);
  });

  it("rejects insecure and credential-bearing image URLs", () => {
    for (const imageUrl of [
      "http://images.example.com/trek.jpg",
      "https://user:password@images.example.com/trek.jpg",
    ]) {
      const result = siteContentSchema.safeParse({
        ...defaultSiteContent,
        experiences: [{ ...experience, imageUrl }],
      });

      expect(result.success).toBe(false);
    }
  });

  it("requires a real story and an explicit publish state", () => {
    const result = siteContentSchema.safeParse({
      ...defaultSiteContent,
      experiences: [{ ...experience, story: "", published: "true" }],
    });

    expect(result.success).toBe(false);
  });

  it("migrates previously saved content and keeps the existing homepage and experiences", () => {
    const stored = parseStoredSiteContent({
      homeHeadline: "A saved headline",
      homeAccent: "Mitesh",
      homeIntro: "A saved introduction.",
      experienceIntro: "Saved trek intro.",
      experiences: [{ ...experience, published: true }],
    });

    expect(stored.home.headline).toBe("A saved headline");
    expect(stored.projects.hero.intro).toBe("Saved trek intro.");
    expect(stored.experiences).toEqual([{ ...experience, published: true }]);
    expect(stored.about.hero.title).toBe(defaultSiteContent.about.hero.title);
  });

  it("rejects stored content that is neither current nor a supported legacy format", () => {
    expect(() => parseStoredSiteContent({ homeHeadline: "partial" })).toThrow(
      "Stored website content does not match a supported format.",
    );
  });
});
