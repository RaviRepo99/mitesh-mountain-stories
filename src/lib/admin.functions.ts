import { createServerFn } from "@tanstack/react-start";

import { assertAdminEmail } from "@/lib/admin-auth.server";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const listAdminEnquiries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    assertAdminEmail(context.claims.email);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("enquiries")
      .select("id, enquiry_type, name, email, message, created_at")
      .order("created_at", { ascending: false })
      .limit(500);

    if (error) {
      console.error("admin enquiry lookup failed", error.message);
      throw new Error("Unable to load inquiries. Check the Supabase server configuration.");
    }

    return data;
  });
