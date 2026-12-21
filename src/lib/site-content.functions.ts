import { createServerFn } from "@tanstack/react-start";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertAdminEmail } from "@/lib/admin-auth.server";
import { defaultSiteContent, siteContentSchema } from "@/lib/site-content-schema";

const BUCKET_NAME = "site-content";
const CONTENT_PATH = "website/content.json";
const MAX_CONTENT_BYTES = 2 * 1024 * 1024;

type StorageErrorInfo = {
  message: string;
  statusCode?: string | undefined;
};

function isNotFound(error: StorageErrorInfo) {
  return error.statusCode === "404" || error.message.toLowerCase().includes("not found");
}

function hasStorageConfiguration() {
  return Boolean(process.env["SUPABASE_URL"] && process.env["SUPABASE_SERVICE_ROLE_KEY"]);
}

async function readSiteContent() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: bucket, error: bucketError } = await supabaseAdmin.storage.getBucket(BUCKET_NAME);

  if (bucketError) {
    if (isNotFound(bucketError)) return defaultSiteContent;
    console.error("site content bucket lookup failed", bucketError.message);
    throw new Error("Unable to load website content from storage.");
  }
  if (!bucket) return defaultSiteContent;
  if (bucket.public) {
    console.error("site content bucket must remain private");
    throw new Error("Website content storage must be private.");
  }

  const { data: file, error } = await supabaseAdmin.storage
    .from(BUCKET_NAME)
    .download(CONTENT_PATH);

  if (error) {
    if (isNotFound(error)) return defaultSiteContent;
    console.error("site content download failed", error.message);
    throw new Error("Unable to load website content from storage.");
  }

  const rawContent = await file.text();
  if (new TextEncoder().encode(rawContent).byteLength > MAX_CONTENT_BYTES) {
    console.error("site content exceeds the supported size");
    throw new Error("Website content is too large to load.");
  }

  let parsedContent: unknown;
  try {
    parsedContent = JSON.parse(rawContent);
  } catch (error) {
    console.error("site content JSON is invalid", error);
    throw new Error("Website content is invalid. Contact the site administrator.");
  }

  const result = siteContentSchema.safeParse(parsedContent);
  if (!result.success) {
    console.error("site content does not match the expected format", result.error.flatten());
    throw new Error("Website content is invalid. Contact the site administrator.");
  }

  return result.data;
}

async function ensureContentBucket() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: bucket, error: bucketError } = await supabaseAdmin.storage.getBucket(BUCKET_NAME);

  if (!bucketError && bucket) {
    if (bucket.public) {
      console.error("site content bucket must remain private");
      throw new Error("Website content storage must be private.");
    }
    return;
  }
  if (bucketError && !isNotFound(bucketError)) {
    console.error("site content bucket lookup failed", bucketError.message);
    throw new Error("Unable to prepare website content storage.");
  }

  const { error: createError } = await supabaseAdmin.storage.createBucket(BUCKET_NAME, {
    public: false,
    fileSizeLimit: MAX_CONTENT_BYTES,
    allowedMimeTypes: ["application/json"],
  });

  if (createError) {
    console.error("site content bucket creation failed", createError.message);
    throw new Error("Unable to prepare website content storage.");
  }
}

async function writeSiteContent(content: unknown) {
  const result = siteContentSchema.safeParse(content);
  if (!result.success) {
    throw new Error("Some website content is invalid. Review the fields and try again.");
  }

  const serialized = JSON.stringify(result.data);
  if (new TextEncoder().encode(serialized).byteLength > MAX_CONTENT_BYTES) {
    throw new Error("Website content exceeds the 2 MB storage limit.");
  }

  await ensureContentBucket();

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.storage
    .from(BUCKET_NAME)
    .upload(CONTENT_PATH, new Blob([serialized], { type: "application/json" }), {
      upsert: true,
      contentType: "application/json",
      cacheControl: "0",
    });

  if (error) {
    console.error("site content upload failed", error.message);
    throw new Error("Unable to save website content. Check the Supabase storage configuration.");
  }

  return result.data;
}

export const getPublicSiteContent = createServerFn({ method: "GET" }).handler(async () => {
  if (!hasStorageConfiguration()) return defaultSiteContent;
  const content = await readSiteContent();

  return {
    ...content,
    experiences: content.experiences.filter((experience) => experience.published),
  };
});

export const getAdminSiteContent = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    assertAdminEmail(context.claims.email);
    if (!hasStorageConfiguration()) {
      throw new Error(
        "Website editing is not configured. Set the Supabase server environment variables.",
      );
    }
    return readSiteContent();
  });

export const saveAdminSiteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((content: unknown) => siteContentSchema.parse(content))
  .handler(async ({ context, data }) => {
    assertAdminEmail(context.claims.email);
    if (!hasStorageConfiguration()) {
      throw new Error(
        "Website editing is not configured. Set the Supabase server environment variables.",
      );
    }
    return writeSiteContent(data);
  });
