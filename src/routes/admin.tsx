import { useMemo, useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import { AdminContentStudio } from "@/components/site/AdminContentStudio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { listAdminEnquiries } from "@/lib/admin.functions";
import { isSupabaseBrowserConfigured } from "@/lib/supabase-client-config";

type Enquiry = Tables<"enquiries">;
type EnquiryFilter = "all" | "guiding" | "project" | "speaking";
const supabaseBrowserConfigured = isSupabaseBrowserConfigured(
  import.meta.env["VITE_SUPABASE_URL"],
  import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"],
);
const passwordResetRedirectUrl = "https://kkkkk-xi.vercel.app/admin";

const enquiryLabels: Record<string, string> = {
  guiding: "Guiding",
  project: "Project",
  speaking: "Speaking",
};

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NP", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kathmandu",
  }).format(new Date(value));
}

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Admin dashboard — MITESH" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminPage,
});

function AdminPage() {
  const fetchEnquiries = useServerFn(listAdminEnquiries);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [hasSession, setHasSession] = useState(false);
  const [sessionReady, setSessionReady] = useState(!supabaseBrowserConfigured);
  const [isPasswordRecovery, setIsPasswordRecovery] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isRequestingReset, setIsRequestingReset] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<EnquiryFilter>("all");
  const [activeTab, setActiveTab] = useState<"content" | "enquiries">("content");

  useEffect(() => {
    if (!supabaseBrowserConfigured) return;

    let active = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      setHasSession(Boolean(session));
      if (event === "PASSWORD_RECOVERY") setIsPasswordRecovery(true);
      if (!session || event === "SIGNED_IN") {
        setIsAuthorized(false);
        setEnquiries([]);
        setMessage(null);
      }
    });

    void supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setMessage(error.message);
        setHasSession(Boolean(data.session));
        setSessionReady(true);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setMessage(getErrorMessage(error));
        setSessionReady(true);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!hasSession) return;

    let active = true;
    setIsLoading(true);
    void fetchEnquiries()
      .then((rows) => {
        if (!active) return;
        setEnquiries(rows);
        setIsAuthorized(true);
        setMessage(null);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setIsAuthorized(false);
        setMessage(getErrorMessage(error));
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetchEnquiries, hasSession]);

  const visibleEnquiries = useMemo(() => {
    const query = search.trim().toLowerCase();
    return enquiries.filter((enquiry) => {
      const matchesFilter = filter === "all" || enquiry.enquiry_type === filter;
      const matchesSearch =
        query.length === 0 ||
        [enquiry.name, enquiry.email, enquiry.message].some((value) =>
          value.toLowerCase().includes(query),
        );
      return matchesFilter && matchesSearch;
    });
  }, [enquiries, filter, search]);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setIsSigningIn(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setMessage(error.message);
        return;
      }
      setPassword("");
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setIsSigningIn(false);
    }
  }

  async function handleRequestPasswordReset() {
    setMessage(null);
    setIsRequestingReset(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: passwordResetRedirectUrl,
      });
      if (error) {
        setMessage(error.message);
        return;
      }
      setMessage("If an account exists for that email, a password reset link is on its way.");
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setIsRequestingReset(false);
    }
  }

  async function handleUpdatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setIsUpdatingPassword(true);

    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        setMessage(error.message);
        return;
      }
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) {
        setMessage(`Password updated, but sign-out failed: ${signOutError.message}`);
        return;
      }
      setIsPasswordRecovery(false);
      setNewPassword("");
      setMessage("Password updated. Sign in with your new password.");
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setIsUpdatingPassword(false);
    }
  }

  async function handleSignOut() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) setMessage(error.message);
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
  }

  if (!supabaseBrowserConfigured) {
    return (
      <section className="min-h-screen px-5 pb-20 pt-36 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Private studio
          </p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Admin setup required</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Supabase isn’t configured for this deployment. Add VITE_SUPABASE_URL and
            VITE_SUPABASE_PUBLISHABLE_KEY in Vercel, plus SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY,
            SUPABASE_SERVICE_ROLE_KEY, and ADMIN_EMAILS as server environment variables, then
            redeploy. Keep the service-role key server-only.
          </p>
        </div>
      </section>
    );
  }

  if (!sessionReady) {
    return (
      <section className="min-h-screen px-5 pb-20 pt-36 sm:px-8" aria-live="polite">
        <p className="mx-auto max-w-6xl text-muted-foreground">Checking admin session…</p>
      </section>
    );
  }

  if (isPasswordRecovery && hasSession) {
    return (
      <section className="min-h-screen px-5 pb-20 pt-36 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Private studio
          </p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Set a new password</h1>
          <form
            onSubmit={handleUpdatePassword}
            className="mt-10 grid max-w-md gap-5 border border-border bg-surface p-6 sm:p-8"
          >
            <div className="grid gap-2">
              <Label htmlFor="admin-new-password">New password</Label>
              <Input
                id="admin-new-password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
                value={newPassword}
                onChange={(event) => setNewPassword(event.currentTarget.value)}
              />
            </div>
            {message ? (
              <p role="alert" className="text-sm text-destructive">
                {message}
              </p>
            ) : null}
            <Button type="submit" disabled={isUpdatingPassword}>
              {isUpdatingPassword ? "Updating password…" : "Update password"}
            </Button>
          </form>
        </div>
      </section>
    );
  }

  if (!hasSession) {
    return (
      <section className="min-h-screen px-5 pb-20 pt-36 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Private studio
          </p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Website studio</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Sign in with your authorized Supabase account to edit the website and review inquiries.
          </p>

          <form
            onSubmit={handleSignIn}
            className="mt-10 grid max-w-md gap-5 border border-border bg-surface p-6 sm:p-8"
          >
            <div className="grid gap-2">
              <Label htmlFor="admin-email">Email</Label>
              <Input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.currentTarget.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="admin-password">Password</Label>
              <Input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.currentTarget.value)}
              />
            </div>
            {message ? (
              <p role="alert" className="text-sm text-destructive">
                {message}
              </p>
            ) : null}
            <Button type="submit" disabled={isSigningIn}>
              {isSigningIn ? "Signing in…" : "Sign in"}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={isRequestingReset || !email.trim()}
              onClick={handleRequestPasswordReset}
            >
              {isRequestingReset ? "Sending reset link…" : "Forgot password? Send a reset link"}
            </Button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen px-5 pb-20 pt-36 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              MITESH · PRIVATE STUDIO
            </p>
            <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Website studio</h1>
            <p className="mt-3 text-muted-foreground">
              Shape your story and share the journeys behind every summit.
            </p>
          </div>
          <Button type="button" variant="outline" onClick={handleSignOut}>
            Sign out
          </Button>
        </div>

        {message ? (
          <p
            role="alert"
            className="mt-8 border border-destructive/40 p-4 text-sm text-destructive"
          >
            {message}
          </p>
        ) : null}

        {isLoading ? (
          <p className="mt-10 text-muted-foreground" aria-live="polite">
            Loading your studio…
          </p>
        ) : isAuthorized ? (
          <>
            <div
              className="mt-10 flex flex-wrap gap-2 border-b border-border"
              role="tablist"
              aria-label="Admin sections"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "content"}
                onClick={() => setActiveTab("content")}
                className={`border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === "content"
                    ? "border-gold text-gold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Website content
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "enquiries"}
                onClick={() => setActiveTab("enquiries")}
                className={`border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === "enquiries"
                    ? "border-gold text-gold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Inquiries ({enquiries.length})
              </button>
            </div>

            {activeTab === "content" ? (
              <AdminContentStudio />
            ) : (
              <>
                <p className="mt-8 text-muted-foreground">
                  {enquiries.length} {enquiries.length === 1 ? "inquiry" : "inquiries"}
                  {enquiries.length === 500 ? " · Showing the latest 500" : ""}
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-[minmax(0,1fr)_12rem]">
                  <div className="grid gap-2">
                    <Label htmlFor="inquiry-search">Search inquiries</Label>
                    <Input
                      id="inquiry-search"
                      type="search"
                      placeholder="Name, email or message"
                      value={search}
                      onChange={(event) => setSearch(event.currentTarget.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="inquiry-type">Type</Label>
                    <select
                      id="inquiry-type"
                      value={filter}
                      onChange={(event) => setFilter(event.currentTarget.value as EnquiryFilter)}
                      className="h-9 w-full border border-input bg-background px-3 text-sm"
                    >
                      <option value="all">All types</option>
                      <option value="guiding">Guiding</option>
                      <option value="project">Project</option>
                      <option value="speaking">Speaking</option>
                    </select>
                  </div>
                </div>

                <div className="mt-8 grid gap-4">
                  {visibleEnquiries.map((enquiry) => (
                    <article
                      key={enquiry.id}
                      className="border border-border bg-surface p-5 sm:p-7"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                          {enquiryLabels[enquiry.enquiry_type] ?? enquiry.enquiry_type}
                        </span>
                        <time
                          dateTime={enquiry.created_at}
                          className="text-sm text-muted-foreground"
                        >
                          {formatDate(enquiry.created_at)}
                        </time>
                      </div>
                      <h2 className="mt-4 text-xl font-semibold">{enquiry.name}</h2>
                      <a
                        href={`mailto:${enquiry.email}`}
                        className="mt-1 inline-block break-all text-sm text-muted-foreground underline underline-offset-4 hover:text-gold"
                      >
                        {enquiry.email}
                      </a>
                      <p className="mt-5 whitespace-pre-wrap leading-relaxed">{enquiry.message}</p>
                      <a
                        href={`mailto:${enquiry.email}?subject=${encodeURIComponent("Re: your MITESH inquiry")}`}
                        className="mt-6 inline-flex min-h-10 items-center border border-border px-4 text-sm font-medium transition-colors hover:border-gold hover:text-gold"
                      >
                        Reply by email
                      </a>
                    </article>
                  ))}
                  {visibleEnquiries.length === 0 ? (
                    <p className="border border-border bg-surface p-6 text-muted-foreground">
                      {enquiries.length === 0
                        ? "No inquiries have been submitted yet."
                        : "No inquiries match your search."}
                    </p>
                  ) : null}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="mt-10 max-w-xl border border-border bg-surface p-6">
            <p className="text-muted-foreground">
              Your session is signed in, but admin access could not be verified. Check that this
              account is included in the server-side ADMIN_EMAILS setting and that the server
              Supabase configuration is valid.
            </p>
            {message ? (
              <p role="alert" className="mt-4 text-sm text-destructive">
                {message}
              </p>
            ) : null}
            <Button type="button" variant="outline" className="mt-5" onClick={handleSignOut}>
              Sign out
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
