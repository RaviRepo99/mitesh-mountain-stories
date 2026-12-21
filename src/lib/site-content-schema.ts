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

const idSchema = z.string().trim().min(1).max(80);

const pageHeroSchema = z.object({
  eyebrow: z.string().trim().min(1).max(100),
  title: z.string().trim().min(1).max(140),
  accent: z.string().trim().min(1).max(140),
  intro: z.string().trim().min(1).max(1000),
  imageUrl: imageUrlSchema,
});

const cardSchema = z.object({
  id: idSchema,
  title: z.string().trim().min(1).max(160),
  text: z.string().trim().min(1).max(2000),
  imageUrl: imageUrlSchema,
  imageAlt: z.string().trim().max(200),
});

const featureSchema = z.object({
  id: idSchema,
  title: z.string().trim().min(1).max(160),
  accent: z.string().trim().max(160),
  body: z.string().trim().min(1).max(2000),
  imageUrl: imageUrlSchema,
  imageAlt: z.string().trim().max(200),
  linkLabel: z.string().trim().max(100),
  linkTo: z.enum(["/about", "/guiding", "/projects", "/speaking", "/enquire"]),
});

const valueCardSchema = z.object({
  id: idSchema,
  title: z.string().trim().min(1).max(120),
  text: z.string().trim().min(1).max(1000),
});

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

const navigationItemSchema = z.object({
  id: idSchema,
  label: z.string().trim().min(1).max(80),
  to: z.enum(["/about", "/guiding", "/projects", "/speaking", "/enquire"]),
});

const pageContentSchema = z.object({
  hero: pageHeroSchema,
});

export const siteContentSchema = z.object({
  brand: z.object({
    logoUrl: imageUrlSchema,
    logoAlt: z.string().trim().min(1).max(120),
  }),
  navigation: z.array(navigationItemSchema).min(1).max(10),
  footer: z.object({
    headline: z.string().trim().min(1).max(160),
    accent: z.string().trim().min(1).max(160),
    copyright: z.string().trim().min(1).max(200),
  }),
  home: z.object({
    headline: z.string().trim().min(1).max(140),
    accent: z.string().trim().min(1).max(60),
    intro: z.string().trim().min(1).max(500),
    heroEyebrow: z.string().trim().min(1).max(100),
    heroImageUrl: imageUrlSchema,
    videoPlayLabel: z.string().trim().min(1).max(100),
    journalEyebrow: z.string().trim().min(1).max(100),
    journalTitle: z.string().trim().min(1).max(140),
    journalAccent: z.string().trim().min(1).max(100),
    journalLinkLabel: z.string().trim().min(1).max(100),
    journalEmptyEyebrow: z.string().trim().min(1).max(100),
    journalEmptyTitle: z.string().trim().min(1).max(200),
    journalEmptyText: z.string().trim().min(1).max(1000),
    journalEmptyLinkLabel: z.string().trim().min(1).max(100),
    guidingHeading: z.string().trim().min(1).max(140),
    guidingAccent: z.string().trim().min(1).max(100),
    guidingEyebrow: z.string().trim().min(1).max(100),
    approachEyebrow: z.string().trim().min(1).max(100),
    quote: z.string().trim().min(1).max(1000),
    quoteAttribution: z.string().trim().min(1).max(100),
    quoteRole: z.string().trim().min(1).max(120),
    features: z.array(featureSchema).min(1).max(10),
  }),
  about: pageContentSchema.extend({
    feature: featureSchema,
    values: z.array(valueCardSchema).max(20),
  }),
  guiding: pageContentSchema.extend({
    expeditions: z.array(cardSchema).max(20),
    approachHeading: z.string().trim().min(1).max(120),
    approachAccent: z.string().trim().min(1).max(120),
    approach: z.array(valueCardSchema).max(20),
    ctaLabel: z.string().trim().min(1).max(100),
  }),
  projects: pageContentSchema.extend({
    sectionEyebrow: z.string().trim().min(1).max(100),
    sectionTitle: z.string().trim().min(1).max(140),
    sectionAccent: z.string().trim().min(1).max(100),
    sectionDescription: z.string().trim().min(1).max(1000),
    emptyEyebrow: z.string().trim().min(1).max(100),
    emptyTitle: z.string().trim().min(1).max(200),
    emptyText: z.string().trim().min(1).max(1000),
    emptyLinkLabel: z.string().trim().min(1).max(100),
  }),
  speaking: pageContentSchema.extend({
    topics: z.array(valueCardSchema).max(20),
    ctaLabel: z.string().trim().min(1).max(100),
  }),
  enquire: pageContentSchema.extend({
    types: z.array(valueCardSchema).min(1).max(10),
    form: z.object({
      heading: z.string().trim().min(1).max(100),
      accent: z.string().trim().min(1).max(100),
      typeLegend: z.string().trim().min(1).max(100),
      guidingTypeLabel: z.string().trim().min(1).max(100),
      projectTypeLabel: z.string().trim().min(1).max(100),
      speakingTypeLabel: z.string().trim().min(1).max(100),
      nameLabel: z.string().trim().min(1).max(100),
      emailLabel: z.string().trim().min(1).max(100),
      messageLabel: z.string().trim().min(1).max(100),
      submitLabel: z.string().trim().min(1).max(100),
      sendingLabel: z.string().trim().min(1).max(100),
      successTitle: z.string().trim().min(1).max(200),
      successText: z.string().trim().min(1).max(500),
      notConfiguredText: z.string().trim().min(1).max(500),
      sendErrorText: z.string().trim().min(1).max(500),
    }),
  }),
  experiences: z.array(trekExperienceSchema).max(100),
});

export type TrekExperience = z.infer<typeof trekExperienceSchema>;
export type SiteContent = z.infer<typeof siteContentSchema>;
export type ValueCard = z.infer<typeof valueCardSchema>;
export type Card = z.infer<typeof cardSchema>;
export type Feature = z.infer<typeof featureSchema>;

const defaultNavigation: SiteContent["navigation"] = [
  { id: "about", label: "About", to: "/about" },
  { id: "guiding", label: "Guiding", to: "/guiding" },
  { id: "experiences", label: "Trek Experiences", to: "/projects" },
  { id: "speaking", label: "Speaking", to: "/speaking" },
  { id: "enquire", label: "Enquire", to: "/enquire" },
];

export const defaultSiteContent: SiteContent = {
  brand: {
    logoUrl: "",
    logoAlt: "MITESH",
  },
  navigation: defaultNavigation,
  footer: {
    headline: "Find your",
    accent: "next summit",
    copyright: "© MITESH. All rights reserved.",
  },
  home: {
    headline: "Go higher than you ever believed you could, alongside",
    accent: "Mitesh",
    intro:
      "Private, one-to-one guiding on the great peaks of the Himalaya, and dependable leadership for crews and brands with work to do where the air is thin.",
    heroEyebrow: "Himalayan expeditions · Nepal",
    heroImageUrl: "",
    videoPlayLabel: "Tap to play video",
    journalEyebrow: "The expedition journal",
    journalTitle: "From the",
    journalAccent: "mountains",
    journalLinkLabel: "All trek experiences",
    journalEmptyEyebrow: "Notes from the trail",
    journalEmptyTitle: "The next story starts with your own mountain experience.",
    journalEmptyText:
      "Visit the trek journal to explore the mountains, or get in touch to plan an expedition.",
    journalEmptyLinkLabel: "Plan an expedition",
    guidingHeading: "Explore our",
    guidingAccent: "guiding services",
    guidingEyebrow: "Private guiding",
    approachEyebrow: "Our approach",
    quote: "The mountain rewards patience, preparation and a steady mind.",
    quoteAttribution: "Mitesh",
    quoteRole: "Expedition leader",
    features: [
      {
        id: "home-guiding",
        title: "One-to-one guiding,",
        accent: "our way of climbing",
        body: "Every expedition is built around a single climber. You set the goal; we shape the route, the pace and the team so that your guide's full attention stays on you.",
        imageUrl: "",
        imageAlt: "Guide checking a climber's harness on a snow slope",
        linkLabel: "Learn more",
        linkTo: "/guiding",
      },
      {
        id: "home-experiences",
        title: "Every mountain leaves",
        accent: "a story worth telling",
        body: "Explore first-hand trek and mountaineering experiences, from the first steps on the trail to the quiet moment above the clouds.",
        imageUrl: "",
        imageAlt: "Stone trail with prayer flags above a green Himalayan valley",
        linkLabel: "Learn more",
        linkTo: "/projects",
      },
      {
        id: "home-enquire",
        title: "Stand on",
        accent: "the roof of the world",
        body: "From the first training plan to the final ridge, we prepare you for the biggest climb of your life and stay with you every step of the way.",
        imageUrl: "",
        imageAlt: "Climbers crossing a ladder in an icefall",
        linkLabel: "Learn more",
        linkTo: "/enquire",
      },
    ],
  },
  about: {
    hero: {
      eyebrow: "About",
      title: "A life spent",
      accent: "in the high mountains",
      intro:
        "Mitesh leads small, personal expeditions across the Himalaya, built on careful planning and a calm head when it matters.",
      imageUrl: "",
    },
    feature: {
      id: "about-guiding",
      title: "Guiding that stays",
      accent: "personal",
      body: "Rather than large groups, each climb is planned for one person and their own ambition. That means a pace that suits you, decisions made together and a guide who knows exactly how you are doing.",
      imageUrl: "",
      imageAlt: "Guide checking a climber's harness on a snow slope",
      linkLabel: "Learn more",
      linkTo: "/guiding",
    },
    values: [
      {
        id: "preparation",
        title: "Preparation",
        text: "Summits are earned in the months before the climb begins.",
      },
      {
        id: "honesty",
        title: "Honesty",
        text: "Clear advice on what you are ready for, and what comes next.",
      },
      {
        id: "respect",
        title: "Respect",
        text: "For the mountain, the people who live beneath it and the team beside you.",
      },
    ],
  },
  guiding: {
    hero: {
      eyebrow: "Guiding",
      title: "Private expeditions,",
      accent: "planned around you",
      intro:
        "Choose the kind of climb that calls to you. We build the route, the schedule and the team to match.",
      imageUrl: "",
    },
    expeditions: [
      {
        id: "8000m-peaks",
        title: "8000m Peaks",
        text: "The highest mountains on earth, climbed with a team built around you.",
        imageUrl: "",
        imageAlt: "Snow-covered Himalayan summit at dawn",
      },
      {
        id: "technical-ridges",
        title: "Technical Ridges",
        text: "Exposed, committing lines for climbers ready to sharpen their craft.",
        imageUrl: "",
        imageAlt: "Two roped climbers on a narrow snow ridge",
      },
      {
        id: "high-passes",
        title: "High Passes",
        text: "Long days on quiet trails, crossing the great passes on foot.",
        imageUrl: "",
        imageAlt: "Stone trail with prayer flags above a green valley",
      },
      {
        id: "first-expeditions",
        title: "First Expeditions",
        text: "A first taste of altitude, with every detail of camp life taken care of.",
        imageUrl: "",
        imageAlt: "Glowing tents at base camp at dusk",
      },
    ],
    approachHeading: "Our",
    approachAccent: "approach",
    approach: [
      {
        id: "one-to-one",
        title: "One guide, one climber",
        text: "Your guide climbs beside you from the first step to the last, never a rope-length away.",
      },
      {
        id: "acclimatisation",
        title: "Patient acclimatisation",
        text: "Schedules shaped around how your body adapts, not around a fixed calendar.",
      },
      {
        id: "safety",
        title: "Safety first",
        text: "Clear turnaround rules, weather support and a plan for every stage of the climb.",
      },
      {
        id: "training",
        title: "Training",
        text: "A preparation plan that builds the fitness and rope skills the mountain will ask for.",
      },
    ],
    ctaLabel: "Start an enquiry",
  },
  projects: {
    hero: {
      eyebrow: "The expedition journal",
      title: "On the trail,",
      accent: "in the mountains",
      intro:
        "First-hand stories from the trails and high peaks of the Himalaya — told by the people who were there.",
      imageUrl: "",
    },
    sectionEyebrow: "Miles, moments, mountains",
    sectionTitle: "Stories from",
    sectionAccent: "the Himalaya",
    sectionDescription:
      "Personal field notes on the routes, people and lessons that stay with you long after the descent.",
    emptyEyebrow: "A journal in the making",
    emptyTitle: "The best stories begin with a real journey.",
    emptyText:
      "Trek and mountaineering experiences will appear here as they are added. Until then, let’s start planning your own time in the Himalaya.",
    emptyLinkLabel: "Plan a trek",
  },
  speaking: {
    hero: {
      eyebrow: "Speaking",
      title: "Stories from",
      accent: "the high places",
      intro: "Talks for companies, schools and events, drawn from real days on real mountains.",
      imageUrl: "",
    },
    topics: [
      {
        id: "leading-under-pressure",
        title: "Leading under pressure",
        text: "What thin air teaches about clear decisions and trust.",
      },
      {
        id: "building-a-team",
        title: "Building a team",
        text: "How small crews carry big goals, one rope-length at a time.",
      },
      {
        id: "turning-back",
        title: "Knowing when to turn back",
        text: "Why the bravest call on a mountain is often the quiet one.",
      },
    ],
    ctaLabel: "Book a talk",
  },
  enquire: {
    hero: {
      eyebrow: "Enquire",
      title: "Let's plan",
      accent: "your climb",
      intro:
        "Every expedition starts with a conversation. Here is what helps us give you a useful answer.",
      imageUrl: "",
    },
    types: [
      {
        id: "guiding",
        title: "Guiding enquiry",
        text: "Tell us the peak or trek you have in mind and your experience so far.",
      },
      {
        id: "project",
        title: "Project enquiry",
        text: "Share the brief, crew size and dates for your shoot or special project.",
      },
      {
        id: "speaking",
        title: "Speaking enquiry",
        text: "Let us know the event, audience and the date you are planning for.",
      },
    ],
    form: {
      heading: "Send",
      accent: "an enquiry",
      typeLegend: "Type of enquiry",
      guidingTypeLabel: "Guiding",
      projectTypeLabel: "Project",
      speakingTypeLabel: "Speaking",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Message",
      submitLabel: "Send enquiry",
      sendingLabel: "Sending…",
      successTitle: "Thank you — your enquiry has been received.",
      successText: "We have received your message.",
      notConfiguredText:
        "Online enquiries are not configured yet. Please try again later or contact us directly.",
      sendErrorText: "Your message could not be sent. Please try again.",
    },
  },
  experiences: [],
};

const legacySiteContentSchema = z
  .object({
    homeHeadline: z.string(),
    homeAccent: z.string(),
    homeIntro: z.string(),
    experienceIntro: z.string(),
    experiences: z.array(trekExperienceSchema),
  })
  .passthrough();

export function parseStoredSiteContent(value: unknown): SiteContent {
  const current = siteContentSchema.safeParse(value);
  if (current.success) return current.data;

  const legacy = legacySiteContentSchema.safeParse(value);
  if (!legacy.success) {
    throw new Error("Stored website content does not match a supported format.");
  }

  return siteContentSchema.parse({
    ...defaultSiteContent,
    home: {
      ...defaultSiteContent.home,
      headline: legacy.data.homeHeadline,
      accent: legacy.data.homeAccent,
      intro: legacy.data.homeIntro,
    },
    projects: {
      ...defaultSiteContent.projects,
      hero: {
        ...defaultSiteContent.projects.hero,
        intro: legacy.data.experienceIntro,
      },
    },
    experiences: legacy.data.experiences,
  });
}
