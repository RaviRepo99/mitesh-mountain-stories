import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Mountain, Pencil, Plus, Save, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getAdminSiteContent, saveAdminSiteContent } from "@/lib/site-content.functions";
import {
  defaultSiteContent,
  siteContentSchema,
  trekExperienceSchema,
  type SiteContent,
  type TrekExperience,
} from "@/lib/site-content-schema";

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
    <form onSubmit={handleSaveContent} className="mt-8 space-y-10">
      <section className="border border-border bg-surface p-6 sm:p-8">
        <div className="mb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Homepage</p>
          <h2 className="mt-2 text-2xl font-semibold">Your opening story</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            These words appear on the homepage. Keep the two headline fields flowing as one
            sentence.
          </p>
        </div>
        <div className="grid gap-5">
          <div className="grid gap-2">
            <Label htmlFor="home-headline">Headline</Label>
            <Input
              id="home-headline"
              required
              maxLength={140}
              value={siteDraft.homeHeadline}
              onChange={(event) =>
                setSiteDraft((current) => ({
                  ...current,
                  homeHeadline: event.currentTarget.value,
                }))
              }
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="home-accent">Highlighted name or phrase</Label>
            <Input
              id="home-accent"
              required
              maxLength={60}
              value={siteDraft.homeAccent}
              onChange={(event) =>
                setSiteDraft((current) => ({ ...current, homeAccent: event.currentTarget.value }))
              }
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="home-intro">Introduction</Label>
            <textarea
              id="home-intro"
              required
              maxLength={500}
              rows={3}
              value={siteDraft.homeIntro}
              onChange={(event) =>
                setSiteDraft((current) => ({ ...current, homeIntro: event.currentTarget.value }))
              }
              className="w-full border border-input bg-background px-3 py-2 text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="experience-intro">Trek journal introduction</Label>
            <textarea
              id="experience-intro"
              required
              maxLength={500}
              rows={3}
              value={siteDraft.experienceIntro}
              onChange={(event) =>
                setSiteDraft((current) => ({
                  ...current,
                  experienceIntro: event.currentTarget.value,
                }))
              }
              className="w-full border border-input bg-background px-3 py-2 text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </div>
      </section>

      <section className="border border-border bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Expedition journal
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Trek experiences</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Tell the story in your own words. Only published experiences appear publicly.
            </p>
          </div>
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
          <div className="mt-8 border border-border bg-background p-5 sm:p-7">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold">
                  {siteDraft.experiences.some((item) => item.id === editingExperience.id)
                    ? "Edit experience"
                    : "New experience"}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Share the details you want visitors to remember.
                </p>
              </div>
              <Button type="button" variant="ghost" onClick={() => setEditingExperience(null)}>
                Cancel
              </Button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {(
                [
                  ["title", "Experience title", "e.g. A week on the Annapurna Circuit"],
                  ["location", "Mountain or region", "e.g. Annapurna, Nepal"],
                  ["period", "When", "e.g. Spring 2025"],
                  ["altitude", "Highest point", "e.g. 5,416 m"],
                  ["duration", "Duration", "e.g. 12 days"],
                  ["difficulty", "Grade or difficulty", "e.g. Challenging"],
                ] as const
              ).map(([field, label, placeholder]) => (
                <div key={field} className="grid gap-2">
                  <Label htmlFor={`experience-${field}`}>{label}</Label>
                  <Input
                    id={`experience-${field}`}
                    required={field === "title" || field === "location"}
                    maxLength={field === "title" ? 120 : 80}
                    placeholder={placeholder}
                    value={editingExperience[field]}
                    onChange={(event) => updateExperience(field, event.currentTarget.value)}
                  />
                </div>
              ))}
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="experience-summary">Short introduction</Label>
                <textarea
                  id="experience-summary"
                  required
                  maxLength={400}
                  rows={3}
                  value={editingExperience.summary}
                  onChange={(event) => updateExperience("summary", event.currentTarget.value)}
                  className="w-full border border-input bg-surface px-3 py-2 text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="experience-story">Your story</Label>
                <textarea
                  id="experience-story"
                  required
                  maxLength={12000}
                  rows={8}
                  placeholder="Describe the route, the people, the hard moments, and what the mountain taught you."
                  value={editingExperience.story}
                  onChange={(event) => updateExperience("story", event.currentTarget.value)}
                  className="w-full border border-input bg-surface px-3 py-2 text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="experience-image">Photo URL (secure https)</Label>
                <Input
                  id="experience-image"
                  type="url"
                  placeholder="https://…"
                  value={editingExperience.imageUrl}
                  onChange={(event) => updateExperience("imageUrl", event.currentTarget.value)}
                />
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="experience-image-alt">Photo description</Label>
                <Input
                  id="experience-image-alt"
                  maxLength={200}
                  placeholder="Describe the photo for visitors using screen readers"
                  value={editingExperience.imageAlt}
                  onChange={(event) => updateExperience("imageAlt", event.currentTarget.value)}
                />
              </div>
            </div>

            <label className="mt-6 flex w-fit cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={editingExperience.published}
                onChange={(event) => updateExperience("published", event.currentTarget.checked)}
                className="size-4 accent-[var(--gold)]"
              />
              Publish this experience on the public website
            </label>

            {experienceError ? (
              <p role="alert" className="mt-5 text-sm text-destructive">
                {experienceError}
              </p>
            ) : null}
            <Button type="button" className="mt-6" onClick={saveExperience}>
              Add to draft
            </Button>
          </div>
        ) : null}

        <div className="mt-8 grid gap-3">
          {siteDraft.experiences.map((experience) => (
            <article
              key={experience.id}
              className="flex flex-col gap-4 border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center bg-surface text-gold">
                  <Mountain className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-medium">{experience.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {[experience.location, experience.period].filter(Boolean).join(" · ")}
                    {" · "}
                    {experience.published ? "Published" : "Draft"}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setExperienceError(null);
                    setEditingExperience(experience);
                  }}
                >
                  <Pencil className="mr-2 size-4" aria-hidden="true" />
                  Edit
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => deleteExperience(experience.id)}
                >
                  <Trash2 className="mr-2 size-4" aria-hidden="true" />
                  Remove
                </Button>
              </div>
            </article>
          ))}
          {siteDraft.experiences.length === 0 && !editingExperience ? (
            <div className="border border-dashed border-border px-6 py-10 text-center">
              <Mountain className="mx-auto size-7 text-gold" aria-hidden="true" />
              <p className="mt-3 font-medium">Your first mountain story starts here.</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Add a trek experience to begin building your journal.
              </p>
            </div>
          ) : null}
        </div>
      </section>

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
