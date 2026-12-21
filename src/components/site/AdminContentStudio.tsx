import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Mountain, Plus, Save, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getAdminSiteContent, saveAdminSiteContent } from "@/lib/site-content.functions";
import {
  defaultSiteContent,
  siteContentSchema,
  trekExperienceSchema,
  type Card,
  type Feature,
  type SiteContent,
  type TrekExperience,
  type ValueCard,
} from "@/lib/site-content-schema";

type Field = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  multiline?: boolean;
  imageUrl?: boolean;
  options?: { label: string; value: string }[];
};

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

function createExperience(): TrekExperience {
  return {
    id: crypto.randomUUID(),
    title: "",
    location: "",
    period: "",
    altitude: "",
    duration: "",
    difficulty: "",
    summary: "",
    story: "",
    imageUrl: "",
    imageAlt: "",
    published: false,
  };
}

function createValueCard(prefix: string): ValueCard {
  return { id: `${prefix}-${crypto.randomUUID()}`, title: "", text: "" };
}

function createCard(prefix: string): Card {
  return { ...createValueCard(prefix), imageUrl: "", imageAlt: "" };
}

function createFeature(): Feature {
  return {
    id: `feature-${crypto.randomUUID()}`,
    title: "",
    accent: "",
    body: "",
    imageUrl: "",
    imageAlt: "",
    linkLabel: "",
    linkTo: "/about",
  };
}

function FieldGroup({ fields }: { fields: Field[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {fields.map((field) => (
        <div key={field.id} className={`grid gap-2 ${field.multiline ? "sm:col-span-2" : ""}`}>
          <Label htmlFor={field.id}>{field.label}</Label>
          {field.options ? (
            <select
              id={field.id}
              value={field.value}
              onChange={(event) => field.onChange(event.currentTarget.value)}
              className="h-10 w-full border border-input bg-background px-3 text-sm"
            >
              {field.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : field.multiline ? (
            <textarea
              id={field.id}
              rows={3}
              maxLength={field.maxLength ?? 2000}
              value={field.value}
              onChange={(event) => field.onChange(event.currentTarget.value)}
              className="w-full border border-input bg-background px-3 py-2 text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          ) : (
            <Input
              id={field.id}
              type={field.imageUrl ? "url" : "text"}
              maxLength={field.maxLength}
              value={field.value}
              onChange={(event) => field.onChange(event.currentTarget.value)}
              placeholder={field.imageUrl ? "https://…" : undefined}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function EditorSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="border border-border bg-surface p-6 sm:p-8">
      <div className="mb-7">
        <h2 className="text-2xl font-semibold">{title}</h2>
        {description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

function ItemList<T extends { id: string }>({
  title,
  items,
  onChange,
  createItem,
  children,
}: {
  title: string;
  items: T[];
  onChange: (items: T[]) => void;
  createItem: () => T;
  children: (item: T, update: (patch: Partial<T>) => void) => ReactNode;
}) {
  return (
    <div className="grid gap-5">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onChange([...items, createItem()])}
        >
          <Plus className="mr-2 size-4" aria-hidden="true" />
          Add item
        </Button>
      </div>
      {items.map((item, index) => (
        <article key={item.id} className="grid gap-4 border border-border bg-background p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium">Item {index + 1}</p>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-label={`Remove item ${index + 1}`}
              onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))}
            >
              <Trash2 className="size-4" aria-hidden="true" />
            </Button>
          </div>
          {children(item, (patch) =>
            onChange(
              items.map((current, itemIndex) =>
                itemIndex === index ? { ...current, ...patch } : current,
              ),
            ),
          )}
        </article>
      ))}
    </div>
  );
}

export function AdminContentStudio() {
  const fetchContent = useServerFn(getAdminSiteContent);
  const saveContent = useServerFn(saveAdminSiteContent);
  const [siteDraft, setSiteDraft] = useState<SiteContent>(defaultSiteContent);
  const [editingExperience, setEditingExperience] = useState<TrekExperience | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [experienceError, setExperienceError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void fetchContent()
      .then((content) => {
        if (active) setSiteDraft(content);
      })
      .catch((cause: unknown) => {
        if (active) setError(getErrorMessage(cause));
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetchContent]);

  function updateHome(patch: Partial<SiteContent["home"]>) {
    setSiteDraft((current) => ({ ...current, home: { ...current.home, ...patch } }));
  }

  function updateAbout(patch: Partial<SiteContent["about"]>) {
    setSiteDraft((current) => ({ ...current, about: { ...current.about, ...patch } }));
  }

  function updateGuiding(patch: Partial<SiteContent["guiding"]>) {
    setSiteDraft((current) => ({ ...current, guiding: { ...current.guiding, ...patch } }));
  }

  function updateProjects(patch: Partial<SiteContent["projects"]>) {
    setSiteDraft((current) => ({ ...current, projects: { ...current.projects, ...patch } }));
  }

  function updateSpeaking(patch: Partial<SiteContent["speaking"]>) {
    setSiteDraft((current) => ({ ...current, speaking: { ...current.speaking, ...patch } }));
  }

  function updateEnquire(patch: Partial<SiteContent["enquire"]>) {
    setSiteDraft((current) => ({ ...current, enquire: { ...current.enquire, ...patch } }));
  }

  function updateAboutHero(patch: Partial<SiteContent["about"]["hero"]>) {
    updateAbout({ hero: { ...siteDraft.about.hero, ...patch } });
  }

  function updateGuidingHero(patch: Partial<SiteContent["guiding"]["hero"]>) {
    updateGuiding({ hero: { ...siteDraft.guiding.hero, ...patch } });
  }

  function updateProjectsHero(patch: Partial<SiteContent["projects"]["hero"]>) {
    updateProjects({ hero: { ...siteDraft.projects.hero, ...patch } });
  }

  function updateSpeakingHero(patch: Partial<SiteContent["speaking"]["hero"]>) {
    updateSpeaking({ hero: { ...siteDraft.speaking.hero, ...patch } });
  }

  function updateEnquireHero(patch: Partial<SiteContent["enquire"]["hero"]>) {
    updateEnquire({ hero: { ...siteDraft.enquire.hero, ...patch } });
  }

  async function handleSaveContent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setError(null);
    setIsSaving(true);

    try {
      const validatedContent = siteContentSchema.parse(siteDraft);
      const savedContent = await saveContent({ data: validatedContent });
      setSiteDraft(savedContent);
      setMessage("Your changes are saved and published on the website.");
    } catch (cause) {
      setError(getErrorMessage(cause));
    } finally {
      setIsSaving(false);
    }
  }

  function saveExperience() {
    if (!editingExperience) return;

    const result = trekExperienceSchema.safeParse(editingExperience);
    if (!result.success) {
      setExperienceError(result.error.issues[0]?.message ?? "Review the experience details.");
      return;
    }

    setSiteDraft((current) => {
      const exists = current.experiences.some((item) => item.id === result.data.id);
      return {
        ...current,
        experiences: exists
          ? current.experiences.map((item) => (item.id === result.data.id ? result.data : item))
          : [result.data, ...current.experiences],
      };
    });
    setEditingExperience(null);
    setExperienceError(null);
    setMessage("Experience added to your draft. Save changes to publish it.");
  }

  function deleteExperience(id: string) {
    const experience = siteDraft.experiences.find((item) => item.id === id);
    if (!experience || !window.confirm(`Remove "${experience.title}" from the website draft?`)) {
      return;
    }

    setSiteDraft((current) => ({
      ...current,
      experiences: current.experiences.filter((item) => item.id !== id),
    }));
    setMessage("Experience removed from your draft. Save changes to confirm.");
  }

  function updateExperience<K extends keyof TrekExperience>(field: K, value: TrekExperience[K]) {
    setEditingExperience((current) => (current ? { ...current, [field]: value } : current));
  }

  if (isLoading) {
    return (
      <p className="mt-8 text-muted-foreground" aria-live="polite">
        Loading your website content…
      </p>
    );
  }

  return (
    <form onSubmit={handleSaveContent} className="mt-8 space-y-8">
      <EditorSection title="Brand, navigation and footer">
        <FieldGroup
          fields={[
            {
              id: "logo-alt",
              label: "Logo description",
              value: siteDraft.brand.logoAlt,
              onChange: (value) =>
                setSiteDraft((current) => ({
                  ...current,
                  brand: { ...current.brand, logoAlt: value },
                })),
            },
            {
              id: "logo-url",
              label: "Logo image URL (https)",
              value: siteDraft.brand.logoUrl,
              imageUrl: true,
              onChange: (value) =>
                setSiteDraft((current) => ({
                  ...current,
                  brand: { ...current.brand, logoUrl: value },
                })),
            },
            {
              id: "footer-headline",
              label: "Footer headline",
              value: siteDraft.footer.headline,
              onChange: (value) =>
                setSiteDraft((current) => ({
                  ...current,
                  footer: { ...current.footer, headline: value },
                })),
            },
            {
              id: "footer-accent",
              label: "Footer highlighted text",
              value: siteDraft.footer.accent,
              onChange: (value) =>
                setSiteDraft((current) => ({
                  ...current,
                  footer: { ...current.footer, accent: value },
                })),
            },
            {
              id: "footer-copyright",
              label: "Footer copyright",
              value: siteDraft.footer.copyright,
              onChange: (value) =>
                setSiteDraft((current) => ({
                  ...current,
                  footer: { ...current.footer, copyright: value },
                })),
            },
          ]}
        />
        <div className="mt-8">
          <ItemList
            title="Navigation links"
            items={siteDraft.navigation}
            onChange={(navigation) => setSiteDraft((current) => ({ ...current, navigation }))}
            createItem={() => ({ id: crypto.randomUUID(), label: "", to: "/about" as const })}
          >
            {(item, update) => (
              <FieldGroup
                fields={[
                  {
                    id: `${item.id}-label`,
                    label: "Link label",
                    value: item.label,
                    onChange: (value) => update({ label: value }),
                  },
                  {
                    id: `${item.id}-to`,
                    label: "Destination",
                    value: item.to,
                    onChange: (value) => update({ to: value as typeof item.to }),
                    options: [
                      { value: "/about", label: "About" },
                      { value: "/guiding", label: "Guiding" },
                      { value: "/projects", label: "Trek Experiences" },
                      { value: "/speaking", label: "Speaking" },
                      { value: "/enquire", label: "Enquire" },
                    ],
                  },
                ]}
              />
            )}
          </ItemList>
        </div>
      </EditorSection>

      <EditorSection title="Homepage">
        <FieldGroup
          fields={[
            {
              id: "home-headline",
              label: "Headline",
              value: siteDraft.home.headline,
              onChange: (value) => updateHome({ headline: value }),
              maxLength: 140,
            },
            {
              id: "home-accent",
              label: "Highlighted headline text",
              value: siteDraft.home.accent,
              onChange: (value) => updateHome({ accent: value }),
              maxLength: 60,
            },
            {
              id: "home-intro",
              label: "Introduction",
              value: siteDraft.home.intro,
              onChange: (value) => updateHome({ intro: value }),
              multiline: true,
              maxLength: 500,
            },
            {
              id: "home-hero-eyebrow",
              label: "Hero eyebrow",
              value: siteDraft.home.heroEyebrow,
              onChange: (value) => updateHome({ heroEyebrow: value }),
            },
            {
              id: "home-image",
              label: "Hero image URL (https)",
              value: siteDraft.home.heroImageUrl,
              onChange: (value) => updateHome({ heroImageUrl: value }),
              imageUrl: true,
            },
            {
              id: "home-video-play",
              label: "Video play button label",
              value: siteDraft.home.videoPlayLabel,
              onChange: (value) => updateHome({ videoPlayLabel: value }),
            },
            {
              id: "home-journal-eyebrow",
              label: "Journal eyebrow",
              value: siteDraft.home.journalEyebrow,
              onChange: (value) => updateHome({ journalEyebrow: value }),
            },
            {
              id: "home-journal-title",
              label: "Journal heading",
              value: siteDraft.home.journalTitle,
              onChange: (value) => updateHome({ journalTitle: value }),
            },
            {
              id: "home-journal-accent",
              label: "Journal highlighted text",
              value: siteDraft.home.journalAccent,
              onChange: (value) => updateHome({ journalAccent: value }),
            },
            {
              id: "home-journal-link",
              label: "Journal link label",
              value: siteDraft.home.journalLinkLabel,
              onChange: (value) => updateHome({ journalLinkLabel: value }),
            },
            {
              id: "home-guiding-heading",
              label: "Guiding section heading",
              value: siteDraft.home.guidingHeading,
              onChange: (value) => updateHome({ guidingHeading: value }),
            },
            {
              id: "home-guiding-accent",
              label: "Guiding highlighted text",
              value: siteDraft.home.guidingAccent,
              onChange: (value) => updateHome({ guidingAccent: value }),
            },
            {
              id: "home-guiding-eyebrow",
              label: "Guiding eyebrow",
              value: siteDraft.home.guidingEyebrow,
              onChange: (value) => updateHome({ guidingEyebrow: value }),
            },
            {
              id: "home-approach-eyebrow",
              label: "Approach eyebrow",
              value: siteDraft.home.approachEyebrow,
              onChange: (value) => updateHome({ approachEyebrow: value }),
            },
            {
              id: "home-quote",
              label: "Quote",
              value: siteDraft.home.quote,
              onChange: (value) => updateHome({ quote: value }),
              multiline: true,
            },
            {
              id: "home-quote-author",
              label: "Quote attribution",
              value: siteDraft.home.quoteAttribution,
              onChange: (value) => updateHome({ quoteAttribution: value }),
            },
            {
              id: "home-quote-role",
              label: "Quote role",
              value: siteDraft.home.quoteRole,
              onChange: (value) => updateHome({ quoteRole: value }),
            },
            {
              id: "home-empty-eyebrow",
              label: "Empty journal eyebrow",
              value: siteDraft.home.journalEmptyEyebrow,
              onChange: (value) => updateHome({ journalEmptyEyebrow: value }),
            },
            {
              id: "home-empty-title",
              label: "Empty journal heading",
              value: siteDraft.home.journalEmptyTitle,
              onChange: (value) => updateHome({ journalEmptyTitle: value }),
              multiline: true,
            },
            {
              id: "home-empty-text",
              label: "Empty journal text",
              value: siteDraft.home.journalEmptyText,
              onChange: (value) => updateHome({ journalEmptyText: value }),
              multiline: true,
            },
            {
              id: "home-empty-link",
              label: "Empty journal link label",
              value: siteDraft.home.journalEmptyLinkLabel,
              onChange: (value) => updateHome({ journalEmptyLinkLabel: value }),
            },
          ]}
        />
        <div className="mt-8">
          <ItemList
            title="Homepage feature rows"
            items={siteDraft.home.features}
            onChange={(features) => updateHome({ features })}
            createItem={createFeature}
          >
            {(item, update) => (
              <FieldGroup
                fields={[
                  {
                    id: `${item.id}-title`,
                    label: "Title",
                    value: item.title,
                    onChange: (value) => update({ title: value }),
                  },
                  {
                    id: `${item.id}-accent`,
                    label: "Highlighted title",
                    value: item.accent,
                    onChange: (value) => update({ accent: value }),
                  },
                  {
                    id: `${item.id}-body`,
                    label: "Description",
                    value: item.body,
                    onChange: (value) => update({ body: value }),
                    multiline: true,
                  },
                  {
                    id: `${item.id}-image`,
                    label: "Image URL (https)",
                    value: item.imageUrl,
                    onChange: (value) => update({ imageUrl: value }),
                    imageUrl: true,
                  },
                  {
                    id: `${item.id}-alt`,
                    label: "Image description",
                    value: item.imageAlt,
                    onChange: (value) => update({ imageAlt: value }),
                  },
                  {
                    id: `${item.id}-link-label`,
                    label: "Link label",
                    value: item.linkLabel,
                    onChange: (value) => update({ linkLabel: value }),
                  },
                  {
                    id: `${item.id}-link-to`,
                    label: "Link destination",
                    value: item.linkTo,
                    onChange: (value) => update({ linkTo: value as Feature["linkTo"] }),
                    options: [
                      { value: "/about", label: "About" },
                      { value: "/guiding", label: "Guiding" },
                      { value: "/projects", label: "Trek Experiences" },
                      { value: "/speaking", label: "Speaking" },
                      { value: "/enquire", label: "Enquire" },
                    ],
                  },
                ]}
              />
            )}
          </ItemList>
        </div>
      </EditorSection>

      <EditorSection title="About page">
        <FieldGroup
          fields={[
            {
              id: "about-eyebrow",
              label: "Hero eyebrow",
              value: siteDraft.about.hero.eyebrow,
              onChange: (value) => updateAboutHero({ eyebrow: value }),
            },
            {
              id: "about-title",
              label: "Hero title",
              value: siteDraft.about.hero.title,
              onChange: (value) => updateAboutHero({ title: value }),
            },
            {
              id: "about-accent",
              label: "Hero highlighted title",
              value: siteDraft.about.hero.accent,
              onChange: (value) => updateAboutHero({ accent: value }),
            },
            {
              id: "about-intro",
              label: "Hero introduction",
              value: siteDraft.about.hero.intro,
              onChange: (value) => updateAboutHero({ intro: value }),
              multiline: true,
            },
            {
              id: "about-hero-image",
              label: "Hero image URL (https)",
              value: siteDraft.about.hero.imageUrl,
              onChange: (value) => updateAboutHero({ imageUrl: value }),
              imageUrl: true,
            },
            {
              id: "about-feature-title",
              label: "Feature title",
              value: siteDraft.about.feature.title,
              onChange: (value) =>
                updateAbout({ feature: { ...siteDraft.about.feature, title: value } }),
            },
            {
              id: "about-feature-accent",
              label: "Feature highlighted title",
              value: siteDraft.about.feature.accent,
              onChange: (value) =>
                updateAbout({ feature: { ...siteDraft.about.feature, accent: value } }),
            },
            {
              id: "about-feature-body",
              label: "Feature text",
              value: siteDraft.about.feature.body,
              onChange: (value) =>
                updateAbout({ feature: { ...siteDraft.about.feature, body: value } }),
              multiline: true,
            },
            {
              id: "about-feature-image",
              label: "Feature image URL (https)",
              value: siteDraft.about.feature.imageUrl,
              onChange: (value) =>
                updateAbout({ feature: { ...siteDraft.about.feature, imageUrl: value } }),
              imageUrl: true,
            },
            {
              id: "about-feature-alt",
              label: "Feature image description",
              value: siteDraft.about.feature.imageAlt,
              onChange: (value) =>
                updateAbout({ feature: { ...siteDraft.about.feature, imageAlt: value } }),
            },
            {
              id: "about-feature-link-label",
              label: "Feature link label",
              value: siteDraft.about.feature.linkLabel,
              onChange: (value) =>
                updateAbout({ feature: { ...siteDraft.about.feature, linkLabel: value } }),
            },
            {
              id: "about-feature-link-to",
              label: "Feature link destination",
              value: siteDraft.about.feature.linkTo,
              onChange: (value) =>
                updateAbout({
                  feature: { ...siteDraft.about.feature, linkTo: value as Feature["linkTo"] },
                }),
              options: [
                { value: "/about", label: "About" },
                { value: "/guiding", label: "Guiding" },
                { value: "/projects", label: "Trek Experiences" },
                { value: "/speaking", label: "Speaking" },
                { value: "/enquire", label: "Enquire" },
              ],
            },
          ]}
        />
        <div className="mt-8">
          <ItemList
            title="About values"
            items={siteDraft.about.values}
            onChange={(values) => updateAbout({ values })}
            createItem={() => createValueCard("value")}
          >
            {(item, update) => (
              <FieldGroup
                fields={[
                  {
                    id: `${item.id}-title`,
                    label: "Title",
                    value: item.title,
                    onChange: (value) => update({ title: value }),
                  },
                  {
                    id: `${item.id}-text`,
                    label: "Text",
                    value: item.text,
                    onChange: (value) => update({ text: value }),
                    multiline: true,
                  },
                ]}
              />
            )}
          </ItemList>
        </div>
      </EditorSection>

      <EditorSection title="Guiding page">
        <FieldGroup
          fields={[
            {
              id: "guiding-eyebrow",
              label: "Hero eyebrow",
              value: siteDraft.guiding.hero.eyebrow,
              onChange: (value) => updateGuidingHero({ eyebrow: value }),
            },
            {
              id: "guiding-title",
              label: "Hero title",
              value: siteDraft.guiding.hero.title,
              onChange: (value) => updateGuidingHero({ title: value }),
            },
            {
              id: "guiding-accent",
              label: "Hero highlighted title",
              value: siteDraft.guiding.hero.accent,
              onChange: (value) => updateGuidingHero({ accent: value }),
            },
            {
              id: "guiding-intro",
              label: "Hero introduction",
              value: siteDraft.guiding.hero.intro,
              onChange: (value) => updateGuidingHero({ intro: value }),
              multiline: true,
            },
            {
              id: "guiding-image",
              label: "Hero image URL (https)",
              value: siteDraft.guiding.hero.imageUrl,
              onChange: (value) => updateGuidingHero({ imageUrl: value }),
              imageUrl: true,
            },
            {
              id: "guiding-approach-heading",
              label: "Approach heading",
              value: siteDraft.guiding.approachHeading,
              onChange: (value) => updateGuiding({ approachHeading: value }),
            },
            {
              id: "guiding-approach-accent",
              label: "Approach highlighted text",
              value: siteDraft.guiding.approachAccent,
              onChange: (value) => updateGuiding({ approachAccent: value }),
            },
            {
              id: "guiding-cta",
              label: "Enquiry link label",
              value: siteDraft.guiding.ctaLabel,
              onChange: (value) => updateGuiding({ ctaLabel: value }),
            },
          ]}
        />
        <div className="mt-8 grid gap-8">
          <ItemList
            title="Expedition cards"
            items={siteDraft.guiding.expeditions}
            onChange={(expeditions) => updateGuiding({ expeditions })}
            createItem={() => createCard("expedition")}
          >
            {(item, update) => (
              <FieldGroup
                fields={[
                  {
                    id: `${item.id}-title`,
                    label: "Title",
                    value: item.title,
                    onChange: (value) => update({ title: value }),
                  },
                  {
                    id: `${item.id}-text`,
                    label: "Description",
                    value: item.text,
                    onChange: (value) => update({ text: value }),
                    multiline: true,
                  },
                  {
                    id: `${item.id}-image`,
                    label: "Image URL (https)",
                    value: item.imageUrl,
                    onChange: (value) => update({ imageUrl: value }),
                    imageUrl: true,
                  },
                  {
                    id: `${item.id}-alt`,
                    label: "Image description",
                    value: item.imageAlt,
                    onChange: (value) => update({ imageAlt: value }),
                  },
                ]}
              />
            )}
          </ItemList>
          <ItemList
            title="Approach cards"
            items={siteDraft.guiding.approach}
            onChange={(approach) => updateGuiding({ approach })}
            createItem={() => createValueCard("approach")}
          >
            {(item, update) => (
              <FieldGroup
                fields={[
                  {
                    id: `${item.id}-title`,
                    label: "Title",
                    value: item.title,
                    onChange: (value) => update({ title: value }),
                  },
                  {
                    id: `${item.id}-text`,
                    label: "Text",
                    value: item.text,
                    onChange: (value) => update({ text: value }),
                    multiline: true,
                  },
                ]}
              />
            )}
          </ItemList>
        </div>
      </EditorSection>

      <EditorSection title="Trek experiences page">
        <FieldGroup
          fields={[
            {
              id: "projects-eyebrow",
              label: "Hero eyebrow",
              value: siteDraft.projects.hero.eyebrow,
              onChange: (value) => updateProjectsHero({ eyebrow: value }),
            },
            {
              id: "projects-title",
              label: "Hero title",
              value: siteDraft.projects.hero.title,
              onChange: (value) => updateProjectsHero({ title: value }),
            },
            {
              id: "projects-accent",
              label: "Hero highlighted title",
              value: siteDraft.projects.hero.accent,
              onChange: (value) => updateProjectsHero({ accent: value }),
            },
            {
              id: "projects-intro",
              label: "Hero introduction",
              value: siteDraft.projects.hero.intro,
              onChange: (value) => updateProjectsHero({ intro: value }),
              multiline: true,
            },
            {
              id: "projects-image",
              label: "Hero image URL (https)",
              value: siteDraft.projects.hero.imageUrl,
              onChange: (value) => updateProjectsHero({ imageUrl: value }),
              imageUrl: true,
            },
            {
              id: "projects-section-eyebrow",
              label: "Stories eyebrow",
              value: siteDraft.projects.sectionEyebrow,
              onChange: (value) => updateProjects({ sectionEyebrow: value }),
            },
            {
              id: "projects-section-title",
              label: "Stories heading",
              value: siteDraft.projects.sectionTitle,
              onChange: (value) => updateProjects({ sectionTitle: value }),
            },
            {
              id: "projects-section-accent",
              label: "Stories highlighted text",
              value: siteDraft.projects.sectionAccent,
              onChange: (value) => updateProjects({ sectionAccent: value }),
            },
            {
              id: "projects-section-description",
              label: "Stories description",
              value: siteDraft.projects.sectionDescription,
              onChange: (value) => updateProjects({ sectionDescription: value }),
              multiline: true,
            },
            {
              id: "projects-empty-eyebrow",
              label: "Empty journal eyebrow",
              value: siteDraft.projects.emptyEyebrow,
              onChange: (value) => updateProjects({ emptyEyebrow: value }),
            },
            {
              id: "projects-empty-title",
              label: "Empty journal heading",
              value: siteDraft.projects.emptyTitle,
              onChange: (value) => updateProjects({ emptyTitle: value }),
              multiline: true,
            },
            {
              id: "projects-empty-text",
              label: "Empty journal text",
              value: siteDraft.projects.emptyText,
              onChange: (value) => updateProjects({ emptyText: value }),
              multiline: true,
            },
            {
              id: "projects-empty-link",
              label: "Empty journal link label",
              value: siteDraft.projects.emptyLinkLabel,
              onChange: (value) => updateProjects({ emptyLinkLabel: value }),
            },
          ]}
        />
      </EditorSection>

      <EditorSection title="Speaking page">
        <FieldGroup
          fields={[
            {
              id: "speaking-eyebrow",
              label: "Hero eyebrow",
              value: siteDraft.speaking.hero.eyebrow,
              onChange: (value) => updateSpeakingHero({ eyebrow: value }),
            },
            {
              id: "speaking-title",
              label: "Hero title",
              value: siteDraft.speaking.hero.title,
              onChange: (value) => updateSpeakingHero({ title: value }),
            },
            {
              id: "speaking-accent",
              label: "Hero highlighted title",
              value: siteDraft.speaking.hero.accent,
              onChange: (value) => updateSpeakingHero({ accent: value }),
            },
            {
              id: "speaking-intro",
              label: "Hero introduction",
              value: siteDraft.speaking.hero.intro,
              onChange: (value) => updateSpeakingHero({ intro: value }),
              multiline: true,
            },
            {
              id: "speaking-image",
              label: "Hero image URL (https)",
              value: siteDraft.speaking.hero.imageUrl,
              onChange: (value) => updateSpeakingHero({ imageUrl: value }),
              imageUrl: true,
            },
            {
              id: "speaking-cta",
              label: "Enquiry link label",
              value: siteDraft.speaking.ctaLabel,
              onChange: (value) => updateSpeaking({ ctaLabel: value }),
            },
          ]}
        />
        <div className="mt-8">
          <ItemList
            title="Speaking topics"
            items={siteDraft.speaking.topics}
            onChange={(topics) => updateSpeaking({ topics })}
            createItem={() => createValueCard("topic")}
          >
            {(item, update) => (
              <FieldGroup
                fields={[
                  {
                    id: `${item.id}-title`,
                    label: "Title",
                    value: item.title,
                    onChange: (value) => update({ title: value }),
                  },
                  {
                    id: `${item.id}-text`,
                    label: "Text",
                    value: item.text,
                    onChange: (value) => update({ text: value }),
                    multiline: true,
                  },
                ]}
              />
            )}
          </ItemList>
        </div>
      </EditorSection>

      <EditorSection title="Enquiry page and form">
        <FieldGroup
          fields={[
            {
              id: "enquire-eyebrow",
              label: "Hero eyebrow",
              value: siteDraft.enquire.hero.eyebrow,
              onChange: (value) => updateEnquireHero({ eyebrow: value }),
            },
            {
              id: "enquire-title",
              label: "Hero title",
              value: siteDraft.enquire.hero.title,
              onChange: (value) => updateEnquireHero({ title: value }),
            },
            {
              id: "enquire-accent",
              label: "Hero highlighted title",
              value: siteDraft.enquire.hero.accent,
              onChange: (value) => updateEnquireHero({ accent: value }),
            },
            {
              id: "enquire-intro",
              label: "Hero introduction",
              value: siteDraft.enquire.hero.intro,
              onChange: (value) => updateEnquireHero({ intro: value }),
              multiline: true,
            },
            {
              id: "enquire-image",
              label: "Hero image URL (https)",
              value: siteDraft.enquire.hero.imageUrl,
              onChange: (value) => updateEnquireHero({ imageUrl: value }),
              imageUrl: true,
            },
          ]}
        />
        <div className="mt-8 grid gap-8">
          <ItemList
            title="Enquiry types"
            items={siteDraft.enquire.types}
            onChange={(types) => updateEnquire({ types })}
            createItem={() => createValueCard("enquiry-type")}
          >
            {(item, update) => (
              <FieldGroup
                fields={[
                  {
                    id: `${item.id}-title`,
                    label: "Type label",
                    value: item.title,
                    onChange: (value) => update({ title: value }),
                  },
                  {
                    id: `${item.id}-text`,
                    label: "Description",
                    value: item.text,
                    onChange: (value) => update({ text: value }),
                    multiline: true,
                  },
                ]}
              />
            )}
          </ItemList>
          <EditorSection title="Enquiry form labels">
            <FieldGroup
              fields={[
                {
                  id: "form-heading",
                  label: "Form heading",
                  value: siteDraft.enquire.form.heading,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, heading: value } }),
                },
                {
                  id: "form-accent",
                  label: "Form highlighted heading",
                  value: siteDraft.enquire.form.accent,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, accent: value } }),
                },
                {
                  id: "form-legend",
                  label: "Enquiry type legend",
                  value: siteDraft.enquire.form.typeLegend,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, typeLegend: value } }),
                },
                {
                  id: "form-guiding-type",
                  label: "Guiding enquiry option",
                  value: siteDraft.enquire.form.guidingTypeLabel,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, guidingTypeLabel: value } }),
                },
                {
                  id: "form-project-type",
                  label: "Project enquiry option",
                  value: siteDraft.enquire.form.projectTypeLabel,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, projectTypeLabel: value } }),
                },
                {
                  id: "form-speaking-type",
                  label: "Speaking enquiry option",
                  value: siteDraft.enquire.form.speakingTypeLabel,
                  onChange: (value) =>
                    updateEnquire({
                      form: { ...siteDraft.enquire.form, speakingTypeLabel: value },
                    }),
                },
                {
                  id: "form-name",
                  label: "Name field label",
                  value: siteDraft.enquire.form.nameLabel,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, nameLabel: value } }),
                },
                {
                  id: "form-email",
                  label: "Email field label",
                  value: siteDraft.enquire.form.emailLabel,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, emailLabel: value } }),
                },
                {
                  id: "form-message",
                  label: "Message field label",
                  value: siteDraft.enquire.form.messageLabel,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, messageLabel: value } }),
                },
                {
                  id: "form-submit",
                  label: "Submit button",
                  value: siteDraft.enquire.form.submitLabel,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, submitLabel: value } }),
                },
                {
                  id: "form-sending",
                  label: "Sending button",
                  value: siteDraft.enquire.form.sendingLabel,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, sendingLabel: value } }),
                },
                {
                  id: "form-success-title",
                  label: "Success heading",
                  value: siteDraft.enquire.form.successTitle,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, successTitle: value } }),
                },
                {
                  id: "form-success-text",
                  label: "Success message",
                  value: siteDraft.enquire.form.successText,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, successText: value } }),
                },
                {
                  id: "form-not-configured",
                  label: "Not configured message",
                  value: siteDraft.enquire.form.notConfiguredText,
                  onChange: (value) =>
                    updateEnquire({
                      form: { ...siteDraft.enquire.form, notConfiguredText: value },
                    }),
                  multiline: true,
                },
                {
                  id: "form-error",
                  label: "Send error message",
                  value: siteDraft.enquire.form.sendErrorText,
                  onChange: (value) =>
                    updateEnquire({ form: { ...siteDraft.enquire.form, sendErrorText: value } }),
                  multiline: true,
                },
              ]}
            />
          </EditorSection>
        </div>
      </EditorSection>

      <EditorSection title="Trek experiences">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-2xl text-sm text-muted-foreground">
            Add stories as drafts, then save the whole website to publish them.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setExperienceError(null);
              setEditingExperience(createExperience());
            }}
          >
            <Plus className="mr-2 size-4" aria-hidden="true" />
            Add experience
          </Button>
        </div>

        {editingExperience ? (
          <div className="mt-8 grid gap-5 border border-border bg-background p-5 sm:grid-cols-2 sm:p-7">
            {(
              [
                ["title", "Experience title"],
                ["location", "Mountain or region"],
                ["period", "When"],
                ["altitude", "Highest point"],
                ["duration", "Duration"],
                ["difficulty", "Grade or difficulty"],
                ["summary", "Short introduction"],
                ["story", "Your story"],
                ["imageUrl", "Photo URL (https)"],
                ["imageAlt", "Photo description"],
              ] as const
            ).map(([field, label]) => (
              <div
                key={field}
                className={`grid gap-2 ${field === "summary" || field === "story" ? "sm:col-span-2" : ""}`}
              >
                <Label htmlFor={`experience-${field}`}>{label}</Label>
                {field === "summary" || field === "story" ? (
                  <textarea
                    id={`experience-${field}`}
                    rows={field === "story" ? 8 : 3}
                    value={editingExperience[field]}
                    onChange={(event) => updateExperience(field, event.currentTarget.value)}
                    className="w-full border border-input bg-background px-3 py-2 text-sm"
                  />
                ) : (
                  <Input
                    id={`experience-${field}`}
                    type={field === "imageUrl" ? "url" : "text"}
                    value={editingExperience[field]}
                    onChange={(event) => updateExperience(field, event.currentTarget.value)}
                  />
                )}
              </div>
            ))}
            <label className="flex items-center gap-3 text-sm sm:col-span-2">
              <input
                type="checkbox"
                checked={editingExperience.published}
                onChange={(event) => updateExperience("published", event.currentTarget.checked)}
                className="size-4 accent-[var(--gold)]"
              />
              Publish this experience
            </label>
            {experienceError ? (
              <p role="alert" className="text-sm text-destructive sm:col-span-2">
                {experienceError}
              </p>
            ) : null}
            <div className="flex gap-3 sm:col-span-2">
              <Button type="button" onClick={saveExperience}>
                Add to draft
              </Button>
              <Button type="button" variant="ghost" onClick={() => setEditingExperience(null)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : null}

        <div className="mt-8 grid gap-3">
          {siteDraft.experiences.map((experience) => (
            <article
              key={experience.id}
              className="flex flex-col gap-4 border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-4">
                <Mountain className="size-5 shrink-0 text-gold" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="truncate font-medium">{experience.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {experience.published ? "Published" : "Draft"}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setExperienceError(null);
                    setEditingExperience(experience);
                  }}
                >
                  Edit
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => deleteExperience(experience.id)}
                >
                  Remove
                </Button>
              </div>
            </article>
          ))}
          {siteDraft.experiences.length === 0 ? (
            <p className="border border-dashed border-border p-8 text-center text-muted-foreground">
              No experiences yet. Add one above.
            </p>
          ) : null}
        </div>
      </EditorSection>

      {message ? (
        <p role="status" className="border border-gold/40 bg-surface p-4 text-sm">
          {message}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="border border-destructive/40 p-4 text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">Save changes to update your public website.</p>
        <Button type="submit" disabled={isSaving}>
          <Save className="mr-2 size-4" aria-hidden="true" />
          {isSaving ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
