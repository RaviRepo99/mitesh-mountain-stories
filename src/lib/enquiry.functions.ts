import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { enquirySchema } from "./enquiry";

const typeLabels = { guiding: "Guiding", project: "Project", speaking: "Speaking" } as const;

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { enquiryType, name, email, message, trap } = data;
    if (!process.env["SUPABASE_URL"] || !process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
      console.error(
        "enquiry submission unavailable: Supabase server environment is not configured",
      );
      return { ok: false, reason: "not-configured" as const };
    }

    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("enquiries")
      .insert({ id, enquiry_type: enquiryType, name, email, message });
    if (error) {
      console.error("enquiry insert failed", error.message);
      return { ok: false, reason: "save-failed" as const };
    }
    if (trap) return { ok: true, notificationStatus: "skipped" as const };

    try {
      await notifyOwner(
        {
          subject: `New ${typeLabels[enquiryType].toLowerCase()} enquiry from the MITESH website`,
          text: `Type: ${typeLabels[enquiryType]}\nName: ${name}\nEmail: ${email}\n\n${message}`,
          replyTo: email,
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
      );
      return { ok: true, notificationStatus: "sent" as const };
    } catch (error) {
      console.error("enquiry saved but owner notification failed", error);
      return { ok: true, notificationStatus: "failed" as const };
    }
  });
