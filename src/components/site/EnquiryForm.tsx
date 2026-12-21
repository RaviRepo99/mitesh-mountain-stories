import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { enquirySchema, enquiryTypes } from "@/lib/enquiry";
import { submitEnquiry } from "@/lib/enquiry.functions";

const labels = { guiding: "Guiding", project: "Project", speaking: "Speaking" } as const;

export function EnquiryForm() {
  const send = useServerFn(submitEnquiry);
  const [problem, setProblem] = useState<string | null>(null);
  const mutation = useMutation({ mutationFn: send });

  if (mutation.data?.ok) {
    return (
      <div className="border-t-2 border-gold bg-surface p-8" role="status">
        <h2 className="text-2xl font-semibold">Thank you — your enquiry has been received.</h2>
        <p className="mt-3 text-muted-foreground">
          {mutation.data.notificationStatus === "failed"
            ? "Your message is saved, but our email alert could not be sent. Our team can still see your enquiry."
            : "We have received your message."}
        </p>
      </div>
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = enquirySchema.safeParse({
      enquiryType: form.get("enquiryType"),
      name: form.get("name"),
      email: form.get("email"),
      message: form.get("message"),
      trap: form.get("website") ?? "",
    });
    if (!parsed.success) {
      setProblem(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }
    setProblem(null);
    mutation.mutate({ data: parsed.data });
  }

  const failed = mutation.isError || mutation.data?.ok === false;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      <fieldset>
        <legend className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Type of enquiry
        </legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {enquiryTypes.map((type, i) => (
            <label
              key={type}
              className="cursor-pointer border border-border px-5 py-3 text-sm font-medium has-checked:border-gold has-checked:text-gold"
            >
              <input
                type="radio"
                name="enquiryType"
                value={type}
                defaultChecked={i === 0}
                className="sr-only"
              />
              {labels[type]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="enquiry-name">Name</Label>
          <Input id="enquiry-name" name="name" autoComplete="name" maxLength={120} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="enquiry-email">Email</Label>
          <Input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={200}
          />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="enquiry-message">Message</Label>
        <Textarea id="enquiry-message" name="message" rows={6} maxLength={4000} />
      </div>
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {problem || failed ? (
        <p role="alert" className="text-sm text-destructive">
          {problem ??
            (mutation.data?.ok === false && mutation.data.reason === "not-configured"
              ? "Online enquiries are not configured yet. Please try again later or contact us directly."
              : "Your message could not be sent. Please try again.")}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={mutation.isPending}
        className="justify-self-start bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {mutation.isPending ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
