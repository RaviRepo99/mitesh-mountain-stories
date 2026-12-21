import { createServerFn } from "@tanstack/react-start";

import { enquirySchema } from "./enquiry";

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { enquiryType, name, email, message, trap } = data;
    if (!process.env["SUPABASE_URL"] || !process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
      console.error(
        "enquiry submission unavailable: Supabase server environment is not configured",
      );
      return { ok: false, reason: "not-configured" as const };
    }
    if (trap) return { ok: true };

    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("enquiries")
      .insert({ id, enquiry_type: enquiryType, name, email, message });
    if (error) {
      console.error("enquiry insert failed", error.message);
      return { ok: false, reason: "save-failed" as const };
    }
    return { ok: true };
  });
